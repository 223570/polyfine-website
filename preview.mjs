import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createResumeMailer } from './resume-mail.mjs';

try { process.loadEnvFile(new URL('./.env', import.meta.url)); }
catch (error) { if (error.code !== 'ENOENT') throw error; }
const root = fileURLToPath(new URL('./dist/', import.meta.url));
const comparisonPage = new URL('./preview-compare.html', import.meta.url);
const host = process.env.POLYFINE_BIND_HOST || '127.0.0.1';
const allowComparison = host === '127.0.0.1' && process.env.POLYFINE_INDEXABLE !== '1' && process.env.NODE_ENV !== 'production';
const mailer = createResumeMailer(process.env, host);
const verifyMail = process.argv.includes('--verify-mail');
if (verifyMail && !mailer.siteConfig.resumeEnabled) {
  console.error('简历投递暂未启用。请先配置 QQ 邮箱 SMTP 授权码。');
  process.exitCode = 1;
} else if (verifyMail) {
  try {
    await mailer.verify();
    console.log(mailer.localMailbox ? '本地 SMTP 已连通。' : 'QQ SMTP 连接和邮箱授权校验通过。');
  } catch (error) {
    console.error('SMTP 连接或邮箱授权校验失败。', error.code || 'SMTP_ERROR');
    process.exitCode = 1;
  }
} else {
  const port = Number(process.argv[2] || process.env.POLYFINE_PORT || 4290);
  createServer({requestTimeout:45000, headersTimeout:15000}, handleRequest)
    .listen(port, host, () => console.log(`Polyfine: http://${host}:${port}/`));
}
const mime = {
  '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.txt':'text/plain; charset=utf-8', '.xml':'application/xml; charset=utf-8',
  '.jpg':'image/jpeg', '.png':'image/png', '.webp':'image/webp', '.svg':'image/svg+xml',
};

const noCache = {'Cache-Control':'no-store'};
function jsonResponse(response, status, payload, headers = {}) {
  response.writeHead(status, {...noCache, 'Content-Type':'application/json; charset=utf-8', ...headers});
  response.end(JSON.stringify(payload));
}

async function handleRequest(request,response) {
  const url = new URL(request.url,'http://localhost');
  if (url.pathname === '/api/website-config' && request.method === 'GET') {
    jsonResponse(response, 200, mailer.siteConfig);
    return;
  }
  if (url.pathname === '/api/website-resume' && request.method === 'POST') {
    if (!mailer.siteConfig.resumeEnabled) {
      jsonResponse(response, 503, {error:'unavailable'}, {Connection:'close'});
      return;
    }
    try {
      await mailer.submit(request);
      jsonResponse(response, 200, {ok:true});
    } catch (error) {
      const status = error.status || 503;
      if (status === 503) console.error('Resume email failed:', error.code || 'SMTP_ERROR');
      jsonResponse(response, status, {error:status === 503 ? 'mail' : error.code}, {Connection:'close'});
    }
    return;
  }
  if (!['GET','HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow:'GET, HEAD' }).end();
    return;
  }
  try {
    const slug = decodeURIComponent(url.pathname);
    const comparison = slug === '/__preview/' && allowComparison;
    const file = comparison ? fileURLToPath(comparisonPage)
      : path.resolve(root, '.' + (slug.endsWith('/') ? slug + 'index.html' : slug));
    const relative = path.relative(root, file);
    if (!comparison && (!relative || relative.startsWith('..') || path.isAbsolute(relative))) {
      throw new Error('Invalid path');
    }
    const bytes = await readFile(file);
    response.writeHead(200, {...noCache,'Content-Type':mime[path.extname(file)] || 'application/octet-stream'});
    response.end(request.method === 'HEAD' ? undefined : bytes);
  } catch {
    response.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'}).end('Page not found');
  }
}
