import nodemailer from 'nodemailer';
import { createHash } from 'node:crypto';
import { jobs } from './src/content.mjs';

const resumeLimit = 5 * 1024 * 1024;
const requestLimit = resumeLimit + 256 * 1024;
const roles = new Map(jobs.map(job => [job.id, job.name[0]]));
const education = [['educationSchool', '学校', 120], ['educationMajor', '专业', 120], ['educationLevel', '学历', 32], ['educationStart', '开始月份', 7], ['educationEnd', '结束月份', 7]];
const experience = [['experienceStart', '开始月份', 7], ['experienceEnd', '结束月份', 7], ['experience', '工作或实习内容', 2000]];
const qualifications = {secondary:'高中或中专', associate:'大专', bachelor:'本科', master:'硕士', doctorate:'博士', other:'其他'};
const fileTypes = {
  pdf: ['application/pdf', '255044462d'],
  doc: ['application/msword', 'd0cf11e0a1b11ae1'],
  docx: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', '504b0304'],
};

class ResumeError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

function readText(form, key, limit) {
  const values = form.getAll(key);
  const text = values[0] ?? '';
  if (typeof text !== 'string' || text.length > limit || values.length > 1) throw new ResumeError(400, 'fields');
  return text.trim();
}

function validPhone(phone) {
  const number = phone.normalize('NFKC').replace(/[\s()-]/g, '').replace(/^00/, '+');
  if (number.startsWith('+86')) {
    const national = number.slice(3);
    return /^1[3-9]\d{9}$/.test(national) || /^0?(?:10|2\d|[3-9]\d{2})[2-9]\d{6,7}$/.test(national);
  }
  if (number.startsWith('+')) return /^\+[1-9]\d{6,14}$/.test(number);
  return /^1[3-9]\d{9}$/.test(number) || /^(?:0(?:10|2\d|[3-9]\d{2}))?[2-9]\d{6,7}$/.test(number);
}

function manualSections(form, fields, title) {
  const names = new Set(fields.map(([key]) => key));
  const indices = new Set(['']);
  for (const key of form.keys()) {
    const [field, index] = key.split('-');
    if (names.has(field) && /^[1-9]\d{0,3}$/.test(index ?? '')) indices.add(`-${index}`);
  }
  const sections = [];
  for (const suffix of indices) {
    const values = fields.map(([key, label, max]) => [key, label, readText(form, key + suffix, max)]);
    const dates = values.filter(([key]) => /Start$|End$/.test(key)).map(([, , value]) => value);
    if (dates.some(date => date && !/^\d{4}-(0[1-9]|1[0-2])$/.test(date)) || (dates.every(Boolean) && dates[0] > dates[1])) {
      throw new ResumeError(400, 'dates');
    }
    const lines = [];
    for (const [key, label, value] of values) {
      if (!value) continue;
      if (key === 'educationLevel' && !Object.hasOwn(qualifications, value)) throw new ResumeError(400, 'fields');
      lines.push(`${label}：${key === 'educationLevel' ? qualifications[value] : value}`);
    }
    if (lines.length) sections.push([title, ...lines].join('\n'));
  }
  return sections;
}

async function readApplication(request) {
  const contentType = request.headers['content-type'] ?? '';
  if (!/^multipart\/form-data\s*;/i.test(contentType)) throw new ResumeError(400, 'fields');
  if (Number(request.headers['content-length']) > requestLimit) throw new ResumeError(413, 'size');
  const chunks = [];
  let bytes = 0;
  for await (const chunk of request.iterator({destroyOnReturn:false})) {
    bytes += chunk.length;
    if (bytes > requestLimit) throw new ResumeError(413, 'size');
    chunks.push(chunk);
  }
  let form;
  try {
    form = await new Response(Buffer.concat(chunks, bytes), {headers:{'content-type':contentType}}).formData();
  } catch {
    throw new ResumeError(400, 'fields');
  }
  const role = roles.get(readText(form, 'role', 100));
  const name = readText(form, 'name', 100);
  const email = readText(form, 'email', 200);
  const phone = readText(form, 'phone', 40);
  const city = readText(form, 'city', 100);
  if (!role || !name || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) || !validPhone(phone)) {
    throw new ResumeError(400, 'fields');
  }
  const method = readText(form, 'resumeMethod', 20);
  const text = [`意向岗位：${role}`, `姓名：${name}`, `电子邮箱：${email}`, `联系电话：${phone}`];
  if (city) text.push(`所在城市：${city}`);
  const attachments = [];
  if (method === 'attachment') {
    const files = form.getAll('attachment');
    const [file] = files;
    if (files.length !== 1 || !(file instanceof File) || !file.size) throw new ResumeError(422, 'file');
    if (file.size > resumeLimit) throw new ResumeError(413, 'size');
    const extension = file.name.toLowerCase().match(/\.(pdf|docx?)$/)?.[1];
    if (!extension) throw new ResumeError(422, 'file');
    const [contentType, signature] = fileTypes[extension];
    const content = Buffer.from(await file.arrayBuffer());
    if (!content.subarray(0, signature.length / 2).equals(Buffer.from(signature, 'hex'))) throw new ResumeError(422, 'file');
    attachments.push({filename:file.name.replace(/[\/\\\u0000-\u001f\u007f]/g, '_'), contentType, content});
  } else if (method === 'manual') {
    const details = [
      ...manualSections(form, education, '教育背景'),
      ...manualSections(form, experience, '工作或实习经历'),
    ];
    for (const [key, label, size] of [['projects','项目经历',2000], ['skills','技能与证书',1800], ['other','其他',1800]]) {
      const value = readText(form, key, size);
      if (value) details.push(`${label}：${value}`);
    }
    if (!details.length) throw new ResumeError(400, 'fields');
    text.push('', details.join('\n\n'));
  } else {
    throw new ResumeError(400, 'fields');
  }
  return {
    subject:`聚美官网简历 · ${role} · ${name.replace(/\s+/g, ' ')}`,
    replyTo:{address:email}, text:text.join('\n'), attachments,
  };
}

function applicationFingerprint({attachments, ...message}) {
  const hash = createHash('sha256').update(JSON.stringify(message));
  for (const file of attachments) hash.update(JSON.stringify(file.filename)).update(file.content);
  return hash.digest('hex');
}

export function createResumeMailer(env, bindHost) {
  const email = (env.POLYFINE_CONTACT_EMAIL ?? '').trim();
  const phone = (env.POLYFINE_CONTACT_PHONE ?? '').trim();
  const localMailbox = /^[a-z\d-]+@qq\.invalid$/i.test(email);
  const officialMailbox = /^[a-z\d_+-]+(?:\.[a-z\d_+-]+)*@(?:qq\.com|foxmail\.com)$/i.test(email);
  if (!email || email.length > 254 || !(localMailbox || officialMailbox)) throw new Error('请配置完整的 POLYFINE_CONTACT_EMAIL。');
  if (phone && !/^(?:1[3-9]\d{9}|\+[1-9]\d{7,14})$/.test(phone)) throw new Error('POLYFINE_CONTACT_PHONE 格式无效。');
  if (localMailbox && (!['127.0.0.1', '::1'].includes(bindHost) || env.POLYFINE_INDEXABLE === '1' || env.NODE_ENV === 'production')) {
    throw new Error('公开运行时请配置正式 QQ 邮箱。');
  }
  const pass = env.POLYFINE_QQ_SMTP_AUTH_CODE?.trim();
  const siteConfig = {phone, email, resumeEnabled:localMailbox || Boolean(pass)};
  if (!siteConfig.resumeEnabled) return {siteConfig};
  const transport = nodemailer.createTransport({
    ...(localMailbox ? {host:'127.0.0.1', port:1025, ignoreTLS:true}
      : {host:'smtp.qq.com', port:465, secure:true, auth:{user:email, pass}}),
    disableFileAccess:true, disableUrlAccess:true,
    connectionTimeout:8000, greetingTimeout:8000, socketTimeout:20000,
  });
  let processing = 0;
  const accepted = new Map();
  const sending = new Map();
  return {
    siteConfig,
    localMailbox,
    verify:() => transport.verify(),
    async submit(request) {
      const origin = URL.parse(request.headers.origin ?? '');
      if (!origin || !['http:', 'https:'].includes(origin.protocol) || origin.host !== request.headers.host) {
        throw new ResumeError(403, 'origin');
      }
      const now = Date.now();
      for (const [key, time] of accepted) if (now - time >= 3600000) accepted.delete(key);
      if (processing >= 6 || accepted.size + processing >= 50) throw new ResumeError(429, 'limit');
      processing++;
      try {
        const message = await readApplication(request);
        const key = applicationFingerprint(message);
        if (accepted.has(key)) return;
        const pending = sending.get(key);
        if (pending) return await pending;
        const delivery = transport.sendMail({from:{name:'聚美官网', address:email}, to:{address:email}, ...message}).then(result => {
          if (!result.accepted.includes(email)) throw new ResumeError(503, 'mail');
          accepted.set(key, Date.now());
        });
        sending.set(key, delivery);
        try { await delivery; }
        finally { sending.delete(key); }
      } finally {
        processing--;
      }
    },
  };
}
