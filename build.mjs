import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  brand, company, categories, applications, applicationParts, applicationDetailPhotoAlt, applicationValidation,
  materials, processes, properties, adhesion, materialValidationTests, selectionValidation,
  products, productionProducts, capabilities, flameRetardantTests, manufacturingExamples, laboratoryEquipment, services, articles, jobs,
} from './src/content.mjs';

process.chdir(dirname(fileURLToPath(import.meta.url)));
const hosting = new URL(process.env.POLYFINE_ORIGIN || 'https://polyfine-v7-review.choicedish4.chatgpt.site');
const indexable = process.env.POLYFINE_INDEXABLE === '1';
const brandName = `${brand.en} ${brand.zh}`;
const englishBrandName = `${brand.en} ${brand.descriptor}`;
const resumeDemoEmail = 'recruitment@example.com';
const contentStatus = {
  company:['公司资料','Company information'],
  registered:['公开登记资料','Public registration record'],
  category:['登记业务类别','Registered business category'],
  production:['现生产产品','Current production'],
  recruitment:['岗位方向示例','Illustrative career path'],
};
const esc = (value = '') => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const json = (value) => JSON.stringify(value).replaceAll('<', '\\u003c');
const pairs = (object) => Object.entries(object);
const laboratoryRoute = 'manufacturing/laboratory';
const resumeRoute = 'careers/resume';
const resumeTitle = ['填写简历','Fill in your résumé'];
const resumeDescription = ['选择意向岗位并填写简历。','Choose a role and fill in your résumé.'];
const productionCatalog = 'products/pellets#production-products';
const catalogProducts = [...productionProducts,...products];
const laboratoryTitle = ['实验室设备','Laboratory equipment'];
const laboratoryParent = 'manufacturing#quality';
const qualityTitle = capabilities.quality.slice(0,2);
const laboratoryGroups = pairs(laboratoryEquipment);
const flameRetardantLinks = [
  ['product/pp-flame-retardant-masterbatch',['查看 PP 阻燃母粒','View PP Flame Retardant Masterbatch']],
  [`${laboratoryRoute}#lab-fire`,['查看燃烧与安全测试设备','View flammability testing equipment']],
];
const laboratoryDevices = laboratoryGroups.flatMap(([,group])=>group.devices);
const laboratoryDescription = [
  `按用途浏览聚美实验室的 ${laboratoryDevices.length} 项设备与模块。`,
  `Browse ${laboratoryDevices.length} laboratory instruments and modules by use.`,
];
const laboratoryImage = (id, image) => image ?? `lab-${id.toLowerCase()}.jpg`;
const laboratoryDeviceAnchor = id => `lab-device-${id.toLowerCase()}`;
const imageFiles = {
  1:'polymer-pellets.webp', 2:'protective-film.webp', 4:'production-line.webp', 5:'materials-lab.webp',
  11:'extruded-profiles.webp', 12:'plastic-components.webp', 14:'extruded-profiles.webp',
  15:'film-layers.webp', 16:'pigment-particles.webp',
  heroPellets:'hero-pellets.webp', heroFilm:'hero-protective-film.webp',
  heroProcess:'hero-moulding.webp',
  exploreProducts:'explore-products.jpg', exploreApplications:'explore-applications.jpg',
  exploreManufacturing:'explore-manufacturing.jpg', exploreServices:'explore-services.jpg',
  exploreAbout:'explore-about.jpg', exploreCareers:'explore-careers.jpg',
  manufacturingResearch:'manufacturing-research.jpg', manufacturingProcess:'manufacturing-process.jpg',
  manufacturingTesting:'manufacturing-testing.jpg',
};
const applicationImages = Object.fromEntries(pairs(applications).map(([id])=>[id,`application-${id}.jpg`]));
const applicationDetailImage = id => `application-detail-${id}.jpg`;
const families = {
  materials:['材料与助剂','Materials & additives'],
  plastics:['薄膜与塑料制品','Films & plastic products'],
};
const categoryFamily = {
  pellets:'materials', feedstock:'materials', additives:'materials', colors:'materials',
  films:'plastics', packaging:'plastics', parts:'plastics',
};
const shapes = {
  right:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  left:'<path d="M20 12H5m6-6-6 6 6 6"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  diagonal:'<path d="M6 18 18 6M8 6h10v10"/>',
  search:'<circle cx="10.7" cy="10.7" r="5.7"/><path d="m15 15 4 4"/>',
  world:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  chat:'<path d="M5 5h14v11H9l-4 3V5Zm3 5h8m-8 3h5"/>',
  file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 13h6m-6 4h6"/>',
  upload:'<path d="M12 15V4m-4 4 4-4 4 4M4 14v6h16v-6"/>',
  pause:'<path d="M9 6v12m6-12v12"/>',
  play:'<path d="m9 6 9 6-9 6V6Z"/>',
  arrowdown:'<path d="M12 4v15m-6-6 6 6 6-6"/>',
};
const icon = (name) => `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
const manufacturingMenuItems = pairs(capabilities).map(([id,data])=>({
  route:`manufacturing#${id}`,
  name:data.slice(0,2),
  description:data.slice(2,4),
  children:[
    ...(id==='flame-retardant-materials'?flameRetardantLinks:[]),
    ...(id==='quality'?[[laboratoryRoute,laboratoryTitle],...laboratoryGroups.map(([groupId,{title}])=>[`${laboratoryRoute}#lab-${groupId}`,title])]:[]),
    [`contact?type=technical&topic=${id}`,['沟通此项需求','Discuss this requirement']],
  ],
}));
const serviceContact = (id, service) => `contact?type=${service.enquiryType}&topic=${id}`;
const servicesLabel = ['定制与服务','Customisation & services'];
const menu = [
  { id:'products', title:['产品中心','Products'], media:1,
    overviewLabel:['产品查找器','Product finder'],
    feature:['products',['产品查找器','Product finder']], shortcut:['contact?type=pricing',['询价与样品','Pricing and samples']],
    items:[
      {route:'products#production-products', name:['现生产产品','Current production'],
        description:['查看聚美现有产品与技术资料。','Explore products made by Polyfine and their technical information.'],
        children:productionProducts.map(product=>[`product/${product.id}`,product.name])},
      {route:'products#material-selection', name:['材料选型','Material selection'],
        description:['按基材、应用和目标性能查找材料，并对比选型要点。','Find materials by substrate, application and performance target, and compare selection criteria.'],
        children:[
          ['products?property=flame#material-selection',['阻燃选型','Flame retardancy']],
          ['products?property=stiffness#material-selection',['增强选型','Reinforcement for stiffness']],
          ['products?property=impact#material-selection',['耐冲击选型','Impact resistance']],
        ]},
    ] },
  { id:'applications', title:['应用领域','Applications'], media:12,
    feature:['products',['产品查找器','Product finder']],
    items:pairs(applications).map(([id,d])=>({route:`applications/${id}`,name:d.slice(0,2),description:d.slice(2,4),
      children:[[`products?use=${id}`,['查看相关选型','Find related material options']],[`contact?use=${id}`,['咨询应用需求','Discuss this application']]]})) },
  { id:'manufacturing', title:['研发与制造','R&D & manufacturing'], media:5,
    feature:[laboratoryParent,qualityTitle],
    items:manufacturingMenuItems },
  { id:'services', title:servicesLabel, media:4,
    feature:['contact?type=technical',['提交技术需求','Technical enquiry']],
    items:pairs(services).map(([id,service])=>({
      route:`services#${id}`, name:service.name, description:service.summary,
      children:[[serviceContact(id,service),['沟通此项需求','Discuss this requirement']]],
    })) },
  { id:'about', title:['关于我们','About us'], media:4,
    feature:['about#business-scope',['主要登记业务','Principal registered activities']],
    items:[
      {route:'about#company',name:['公司简介','Company profile'],
        description:['聚美成立于2020年，注册于安徽芜湖。业务涵盖高分子材料、塑料加工与技术服务。','Founded in 2020 and registered in Wuhu, Anhui, Polyfine focuses on polymer materials, plastics processing and technical services.'],
        children:[['about#registration-title',['查看企业登记信息','View company registration details']],['manufacturing',['了解研发与制造','Explore R&D and manufacturing']]]},
      {route:'about#story',name:['发展历程与资质','Milestones & credentials'],
        children:[['about#filing-title',['高新技术企业备案','High-tech enterprise filing']]]},
      {route:'insights',name:['新闻与案例','News & insights'],children:pairs(articles).map(([id,d])=>[`insights/${id}`,d.slice(2,4)])},
      {route:'contact',name:['联系我们','Contact'],
        description:['按需求进入询盘页面，整理产品、用途或技术要求。','Choose an enquiry type to prepare your product, application or technical requirements.'],
        children:[['contact?type=pricing',['产品询价','Product pricing']],['contact?type=sample',['样品申请','Sample request']],['contact?type=technical',['技术咨询','Technical enquiry']]]},
    ] },
  { id:'careers', title:['招聘专栏','Careers'], media:5,
    feature:[resumeRoute,resumeTitle],
    items:[
      {route:'careers#roles',name:contentStatus.recruitment,children:jobs.map(job=>[`${resumeRoute}?role=${job.id}`,job.name])},
      {route:'careers#people',name:['职业方向','Career paths']},
    ] },
];

const routes = new Map();
const add = (id, title, desc, render, parents = []) => routes.set(id, {title, desc, render, parents});
const productLink = (id) => `product/${id}`;
const appLink = (id) => `applications/${id}`;
const productNames = Object.fromEntries(products.map((p)=>[p.id, p.name]));
function pageStatus(route) {
  const [group, id] = route.split('/');
  if (group === 'products' && id) return contentStatus.category;
  if (group === 'product' && productionProducts.some(product=>product.id===id)) return contentStatus.production;
  if (group === 'about') return contentStatus.company;
}
const labels = {
  products:['产品中心','Product centre'], applications:['应用领域','Applications'], manufacturing:['研发与制造','R&D & manufacturing'],
  services:servicesLabel, about:['关于我们','About us'], careers:['招聘专栏','Careers'],
  contact:['联系我们','Contact'], insights:['新闻与洞察','News & insights'],
  search:['搜索','Search'], all:['全部','All'],
};
const titles = {
  products:['产品查找器','Product finder'], applications:labels.applications, manufacturing:labels.manufacturing, services:labels.services,
  about:[`关于${brand.zh}`,`About ${brand.en}`], careers:labels.careers, contact:labels.contact, insights:labels.insights,
};
const descriptions = {
  products:['查看聚美在产产品，按基材、应用或性能筛选材料选型方向。','See products made by Polyfine and filter material options by substrate, application or performance.'],
  applications:['从部件用途、成型工艺和目标性能入手，查找适合的材料选型与验证方向。','Find material options and validation criteria based on the part, moulding process and performance requirements.'],
  manufacturing:['了解聚美的材料研发、制造工艺及实验室验证方向。','Explore materials development, manufacturing processes and laboratory testing at Polyfine.'],
  services:['查看材料选型、定制打样、加工与售后、进出口合作所需的资料、交付内容和周期确认方式。','See what to prepare, what Polyfine delivers and how timing is agreed for material selection, custom sampling, processing support and international trade.'],
  about:[`${company.legalName}成立于2020年，注册地位于安徽省芜湖市湾沚区。`,`Established in 2020, ${brand.en} is registered in Wanzhi District, Wuhu, Anhui, China.`],
  careers:['以下岗位供了解职业方向。当前招聘岗位和投递方式以公司发布为准。','These examples illustrate career paths. Refer to company announcements for openings and how to apply.'],
  contact:['整理产品询价、选型、样品及技术合作所需的信息。','Prepare the details needed for pricing, material selection, samples or technical collaboration.'],
  insights:['查看塑料材料、保护膜及加工工艺的技术指南与应用示例。','Explore technical guides and practical examples for plastics, films and processing methods.'],
};

function outputPath(route, lang) {
  return `${lang === 'en' ? 'en/' : ''}${route ? route + '/' : ''}index.html`;
}
function context(route, lang) {
  const dir = posix.dirname(outputPath(route, lang));
  const pick = (value) => value?.[lang === 'en' ? 1 : 0] ?? '';
  const t = (zh, en) => pick([zh,en]);
  function link(destination = '', locale = lang) {
    if (destination.startsWith('#')) return destination;
    const [, page, suffix] = destination.match(/^([^?#]*)(.*)$/);
    if (locale === lang && page === route && suffix.startsWith('#')) return suffix;
    return posix.relative(dir, outputPath(page, locale)) + suffix;
  }
  function asset(filename) { return posix.relative(dir, 'assets/' + filename); }
  function picture(id, alt = '', options = '') {
    return `<img src="${asset(imageFiles[id] ?? id)}" alt="${esc(alt)}" decoding="async" ${options || 'loading="lazy"'}>`;
  }
  function button(destination, title, variant = 'solid', arrow = 'right') {
    return `<a class="button button-${variant}" href="${esc(link(destination))}">${esc(title)}${icon(arrow)}</a>`;
  }
  function textLink(destination, title) {
    return `<a class="text-link" href="${esc(link(destination))}">${esc(title)}${icon('right')}</a>`;
  }
  return { route, lang, pick, t, link, asset, picture, button, textLink };
}

function wordmark(c, { navigation = false } = {}) {
  const [lead, emphasis] = [brand.en.slice(0, 4), brand.en.slice(4).toUpperCase()];
  return `<a class="brand" href="${c.link()}" aria-label="${esc(c.t(`${brandName}首页`, `${brand.en} home`))}" translate="no">
    ${navigation
      ? `<img class="nav-wordmark" src="${c.asset('polyfine-logo-original.png')}" width="675" height="230" alt="">`
      : `<span class="wordmark" aria-hidden="true"><span class="wordmark-latin"><span class="wordmark-lead">${esc(lead)}</span><strong class="wordmark-emphasis">${esc(emphasis)}</strong><span class="wordmark-descriptor">${esc(brand.descriptor)}</span></span><span class="wordmark-zh" lang="zh-CN">${esc(brand.zh)}</span></span>`}
  </a>`;
}
function statusBadge(c, label, record = false) {
  return label ? `<span class="content-status${record ? ' content-status-record' : ''}">${esc(c.pick(label))}</span>` : '';
}
function header(c) {
  const {t,pick,link,picture,textLink,route,lang}=c;
  return `<a class="skip" href="#main">${t('跳至正文','Skip to content')}</a>
  <header class="site-header site-header--split"><div class="masthead">
    <div class="wrap nav-shell">
      ${wordmark(c, { navigation: true })}
      <nav id="site-nav" aria-label="${t('主导航','Main navigation')}">
        <a class="nav-home" href="${route ? link() : '#top'}"${route ? '' : ' aria-current="page"'}>${t('首页','Home')}</a>${menu.map((group)=>{
          const {items}=group;
          const selected = items.findIndex(item=>item.route===route || item.children?.some(([url])=>url===route));
          const activeIndex = selected >= 0 ? selected : 0;
          const menuItemLink = (destination) => {
            const href=link(destination);
            return group.id==='products' && href.startsWith('#') ? link(group.id)+href : href;
          };
          return `
        <details class="nav-group">
          <summary${route.split('/')[0]===group.id||(route.startsWith('product/')&&group.id==='products')?' class="current"':''}>${pick(group.title)}${icon('down')}</summary>
          <div class="mega"><div class="wrap mega-grid">
            <div class="mega-categories">
              <a class="mega-overview" href="${link(group.id)}">${group.overviewLabel?esc(pick(group.overviewLabel)):`${t('浏览','Explore ')}${pick(group.title)}`}${icon('right')}</a>
              ${items.map((item,i)=>{
                const current = route===item.route ? ' aria-current="page"' : '';
                const active = i===activeIndex?' data-menu-active':'';
                return `<a href="${esc(menuItemLink(item.route))}" data-menu-choice="${i}" aria-controls="nav-${group.id}-${i}"${active}${current}>${pick(item.name)}${icon('right')}</a>`;
              }).join('')}
            </div>
            <div class="mega-children">${items.map((item,i)=>`<div id="nav-${group.id}-${i}" data-menu-panel="${i}" ${i===activeIndex?'':'hidden'}>
              <h2><a href="${esc(menuItemLink(item.route))}">${pick(item.name)}</a></h2>${item.description?`<p>${esc(pick(item.description))}</p>`:''}${item.children?.length?`
              <ul>${item.children.map(([url,title,status])=>`<li>${textLink(url,status?`${pick(status)} · ${pick(title)}`:pick(title))}</li>`).join('')}</ul>`:''}
            </div>`).join('')}</div>
            <div class="mega-aside">
              <a class="mega-feature" href="${esc(link(group.feature[0]))}">${picture(group.media)}<span>${esc(pick(group.feature[1]))}${icon('diagonal')}</span></a>${group.shortcut?`
              ${textLink(group.shortcut[0],pick(group.shortcut[1]))}`:''}
            </div>
          </div></div>
        </details>`;}).join('')}
        <a class="mobile-contact nav-contact" href="${link('contact')}">${t('联系顾问','Contact us')}${icon('diagonal')}</a>
      </nav>
      <div class="nav-tools">
        <button type="button" class="nav-tool icon-button" data-open="search-dialog" aria-label="${t('搜索','Search')}">${icon('search')}</button>
        <a class="nav-tool locale" data-locale href="${link(route,lang==='en'?'zh':'en')}" hreflang="${lang==='en'?'zh-CN':'en'}" aria-label="${t('切换至英文','Switch to Chinese')}">${icon('world')}<span>${t('EN','中文')}</span></a>
        <a class="nav-contact" href="${link('contact')}">${t('联系顾问','Contact')}${icon('diagonal')}</a>
        <button class="mobile-toggle icon-button" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="${t('打开菜单','Open menu')}" data-menu-toggle>${icon('menu')}${icon('close')}</button>
      </div>
    </div>
    <button type="button" class="navigation-backdrop" hidden tabindex="-1" aria-label="${t('关闭菜单','Close menu')}"></button>
  </div></header>`;
}
function footer(c) {
  const { t,pick,link }=c;
  const footerGroups = [
    {title:t('产品与技术','Products & technology'), routes:['products','applications','manufacturing']},
    {title:t('企业与人才','Company & people'), routes:['about','insights','careers']},
    {title:t('服务与联系','Service & contact'), routes:['services','contact']},
  ];
  const searchData = Array.from(routes, ([route,page])=>({
    title:[pick(pageStatus(route)),pick(page.title)].filter(Boolean).join(' · '), description:pick(page.desc), href:link(route),
    keywords:catalogProducts.find(p=>productLink(p.id)===route)?.code ?? '',
  }));
  return `<footer class="site-footer"><div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">${wordmark(c)}<p>${t('材料、制品与技术服务','Materials, parts and technical services')}</p></div>
      <nav class="footer-nav" aria-label="${t('页脚导航','Footer navigation')}">
        ${footerGroups.map(({title,routes})=>`<div class="footer-nav-group">
          <h2>${title}</h2>
          <ul>${routes.map(route=>`<li><a href="${link(route)}"${route===c.route?' aria-current="page"':''}>${pick(labels[route])}</a></li>`).join('')}</ul>
        </div>`).join('')}
      </nav>
    </div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} <span lang="zh-CN">${esc(company.legalName)}</span></span><span>${t('内部评审版','Internal review')}</span></div>
  </div></footer>
  <button type="button" class="advisor-trigger" data-open="advisor-dialog"${c.route ? '' : ' hidden'}>${icon('chat')}${t('联系顾问','Talk to an advisor')}</button>
  <dialog id="advisor-dialog" class="advisor-dialog" aria-labelledby="advisor-title">
    <div class="dialog-top"><h2 id="advisor-title">${t('联系顾问','Talk to an advisor')}</h2><button class="icon-button" type="button" data-close aria-label="${t('关闭','Close')}">${icon('close')}</button></div>
    <p>${t('询价、样品、选型或技术合作。告诉我们您需要什么。','Request pricing, samples, selection guidance or technical collaboration.')}</p>
    ${brand.email ? `<p><a class="text-link" href="mailto:${esc(brand.email)}">${esc(brand.email)}</a></p>\n    ` : ''}${c.button('contact',t('填写询盘','Prepare an enquiry'))}
  </dialog>
  <dialog id="search-dialog" class="search-dialog" aria-labelledby="search-title">
    <div class="dialog-top"><h2 id="search-title">${t('全站搜索','Search the site')}</h2><button class="icon-button" type="button" data-close aria-label="${t('关闭','Close')}">${icon('close')}</button></div>
    <label for="site-search">${t('产品、材料、应用或栏目','Product, material, application or page')}</label>
    <div class="search-field">${icon('search')}<input id="site-search" type="search" placeholder="${t('例如：保护膜、PP、工业制造','For example: protective film, PP, industrial')}" autofocus></div>
    <p class="search-status" aria-live="polite"></p><ul class="site-search-results"></ul>
  </dialog>
  <script type="application/json" id="search-index">${json(searchData)}</script>`;
}

function crumbs(c, parents, name) {
  return `<nav class="crumbs" aria-label="${c.t('当前位置','Breadcrumb')}"><a href="${c.link()}">${c.t('首页','Home')}</a>${parents.map(([id,title])=>`<span aria-hidden="true">/</span><a href="${c.link(id)}">${esc(c.pick(title))}</a>`).join('')}<span aria-hidden="true">/</span><span aria-current="page">${esc(name)}</span></nav>`;
}
function pageIntro(c, title, desc, {groups = [], code, compact = false, action = ''} = {}) {
  const productCode=code?`<span class="intro-meta">${esc(code)}</span>`:'';
  return `<section class="page-intro${compact?' page-intro--compact':''}"><div class="wrap">${crumbs(c,groups,title)}
    <div class="intro-layout${action?' intro-layout--action':''}"><div><div class="intro-title"><h1>${esc(title)}</h1>${productCode}</div>${desc?`<p>${esc(desc)}</p>`:''}</div>${action}</div>
  </div></section>`;
}
function sectionHead(title, desc = '', action = '') {
  return `<header class="section-head"><div><h2>${title}</h2>${desc?`<p>${desc}</p>`:''}</div>${action}</header>`;
}
function detailSectionNav(c, items) {
  return `<nav class="wrap detail-section-nav" aria-label="${c.t('本页导航','On this page')}">${items.map(([id,label])=>`<a href="#${id}">${esc(label)}</a>`).join('')}</nav>`;
}
function validationLinks(c, entries) {
  return `<ul class="validation-links">${entries.map(([key,...description])=>{
    const [device,...name]=materialValidationTests[key];
    return `<li><a href="${esc(c.link(`${laboratoryRoute}#${laboratoryDeviceAnchor(device)}`))}">${esc(c.pick(name))}</a>${description.length?`<p>${esc(c.pick(description))}</p>`:''}</li>`;
  }).join('')}</ul>`;
}
function tile(c, { route, name, intro, image, heading = 'h3' }) {
  return `<a class="editorial-tile" href="${esc(c.link(route))}">${image?`<div class="tile-photo">${c.picture(image)}</div>`:''}
    <div class="tile-copy"><div class="tile-title"><${heading}>${name}</${heading}><span>${icon('diagonal')}</span></div>${intro?`<p>${intro}</p>`:''}</div></a>`;
}
function articleTile(c, [id,d]) {
  return tile(c,{route:`insights/${id}`,name:c.pick(d.slice(2,4)),intro:c.pick(d.slice(4,6)),image:d[6]});
}
function applicationTile(c, [id,d]) {
  return tile(c,{route:appLink(id),name:c.pick(d),intro:c.pick(d.slice(2,4))});
}
function enquiry(c, {
  title = c.route ? c.t('聊聊您的项目','Tell us about your project') : c.t('联系我们','Contact us'),
  description = c.t('提供产品用途、加工工艺或目标规格，方便我们了解您的需求。','Share your application, process or target specifications so we can understand your needs.'),
  destination = 'contact',
  action = c.t('联系顾问','Talk to an advisor'),
} = {}) {
  return `<section class="wrap enquiry-band" id="project-enquiry" aria-labelledby="project-enquiry-title">
    <div><h2 id="project-enquiry-title">${esc(title)}</h2><p>${esc(description)}</p></div>
    <a class="button button-solid" href="${esc(c.link(destination))}">${esc(action)}</a>
  </section>`;
}

function home(c) {
  const { t,pick,picture,button }=c;
  const slides = [
    { title:[['从材料出发，','It starts with materials.'],['让制造更进一步。','Take manufacturing further.']],
      tag:['高分子材料与塑料加工','Polymers & plastics processing'], text:['从塑料粒子与功能薄膜，到塑料制品与技术服务。','From polymer pellets and functional films to plastic parts and technical services.'],
      image:'heroPellets', primary:['探索产品','Explore products'], url:'products', secondary:['按应用查找','Browse applications'], alternate:'applications' },
    { title:[['从一层薄膜，','Start with a film.'],['守护产品表面。','Protect the surface.']],
      tag:['保护膜与包装材料','Protective films & packaging'], text:['结合被贴表面、加工环境和保护周期，选择适合的薄膜与包装材料。','Find film and packaging materials based on substrate, processing and exposure time.'],
      image:'heroFilm', primary:['浏览保护膜','Explore protective films'], url:'products/films', secondary:['查看相关应用','Explore applications'], alternate:'applications/electronics' },
    { title:[['让工艺需求，','Turn process needs'],['落实为制造方案。','into production plans.']],
      tag:['研发与制造','R&D & manufacturing'], text:['围绕材料、目标制品与产线条件，沟通加工工艺与试样验证需求。','Discuss processing and sample validation based on materials, the intended part and production conditions.'],
      image:'heroProcess', primary:['了解研发与制造','Explore manufacturing'], url:'manufacturing', secondary:['咨询技术需求','Discuss your project'], alternate:'contact?type=technical' },
  ];
  const features = [
    ['products',t('产品查找器','Product finder'),'exploreProducts'],
    ['applications',t('应用领域','Applications'),'exploreApplications'],
    ['manufacturing',t('研发与制造','R&D & manufacturing'),'exploreManufacturing'],
    ['services',pick(servicesLabel),'exploreServices'],
    ['about',t('关于我们','About us'),'exploreAbout'],
    ['careers',t('招聘专栏','Careers'),'exploreCareers'],
  ];
  return `<section class="hero" aria-label="${t('首页主题轮播','Homepage highlights')}" aria-roledescription="${t('轮播','carousel')}">
    ${slides.map((slide,i)=>`<article id="hero-slide-${i+1}" class="hero-slide${i===0?' is-active':''}"${i?' inert':''}>
      <div class="hero-art">${picture(slide.image,'',i?'fetchpriority="low"':'fetchpriority="high"')}</div>
      <div class="wrap hero-body"><div class="hero-content">
        <p class="hero-tag">${pick(slide.tag)}</p>
        <${i===0?'h1':'h2'}>${pick(slide.title[0])}<br><em>${pick(slide.title[1])}</em></${i===0?'h1':'h2'}>
        <p class="hero-lead">${pick(slide.text)}</p>
        <div class="actions">${button(slide.url,pick(slide.primary),'blush')}${button(slide.alternate,pick(slide.secondary),'ghost')}</div>
      </div></div>
    </article>`).join('')}
    <div class="hero-nav">
      <div class="hero-pagination" role="group" aria-label="${t('轮播控制','Carousel controls')}">
        <span class="sr-only hero-status" aria-live="polite">${t(`第 1 张，共 ${slides.length} 张`,`Slide 1 of ${slides.length}`)}</span>
        <button class="hero-arrow" type="button" data-slide="-1" aria-label="${t('上一张','Previous slide')}">${icon('left')}</button>
        <div class="hero-indicators">${slides.map((slide,i)=>`<button type="button" class="hero-indicator" data-select-slide="${i}" aria-label="${t('查看','Show ')}${pick(slide.tag)}" aria-controls="hero-slide-${i+1}"${i===0?' aria-current="true"':''}><span><i></i></span></button>`).join('')}</div>
        <button class="hero-arrow" type="button" data-slide="1" aria-label="${t('下一张','Next slide')}">${icon('right')}</button>
        <button class="hero-arrow hero-play" type="button" data-play aria-pressed="true" aria-label="${t('暂停轮播','Pause carousel')}">${icon('pause')}${icon('play')}</button>
      </div>
      <a href="#product-finder" class="hero-scroll" aria-label="${t('向下浏览','Scroll down')}">${icon('arrowdown')}</a>
    </div>
  </section>
  <section class="wrap home-explore" id="product-finder" aria-labelledby="home-explore-title">
    <h2 id="home-explore-title">${t(`探索${brand.zh}`,`Explore ${brand.en}`)}</h2>
    <div class="tiles three">${features.map(([route,name,image])=>tile(c,{route,name,image})).join('')}</div>
  </section>
  ${enquiry(c)}`;
}

function optionList(c, collection, {searchable = false} = {}) {
  return pairs(collection).map(([key,value])=>{
    const searchLabels = searchable ? ` data-search-labels="${esc(value.slice(0,2).join(' '))}"` : '';
    return `<option value="${key}"${searchLabels}>${c.pick(value)}</option>`;
  }).join('');
}
function catalog(c, category) {
  const { t,pick,link,textLink }=c;
  const current = categories[category];
  const catalogItems=catalogProducts.filter(p=>!category||p.category===category);
  const groups = [
    {id:'production-products', title:t('现生产产品','Current production'), layout:'production-list', items:catalogItems.filter(p=>p.photos)},
    {id:'material-selection', title:t('材料选型','Material selection'), layout:'selection-list', items:catalogItems.filter(p=>!p.photos)},
  ].filter(group=>group.items.length);
  const showGroupTitles = groups.length > 1;
  const resultTitle = groups.length === 1 ? groups[0].title : t('产品与选型','Products & material selection');
  const rowHeading = showGroupTitles ? 'h4' : 'h3';
  const renderRow = (p) => {
    const production=Boolean(p.photos);
    const route=productLink(p.id);
    const href=link(route);
    const selectionFacts = production ? [] : [
      [t('基材','Substrate'),pick(materials[p.material])],
      [t('性能方向','Performance focus'),pick(properties[p.property])],
      [t('应用领域','Applications'),p.use.map(id=>pick(applications[id])).join(' · ')],
    ].filter(([,value])=>value);
    const keywords=[...p.name,p.code,...(materials[p.material]||[]),...categories[p.category].slice(0,2),
      ...(properties[p.property]||[]),...(p.use||[]).flatMap(id=>applications[id].slice(0,2)),...(production?contentStatus.production:[])];
    return `<article class="product-row${production?' product-row-production':''}" data-product="${p.id}" data-q="${esc(keywords.join(' '))}" data-family="${categoryFamily[p.category]}" data-material="${p.material||''}" data-use="${p.use?.join(' ')||''}" data-process="${p.process||''}" data-property="${p.property||''}" data-adhesion="${p.adhesion||''}" data-featured="${p.featured?'1':''}">${production?`
                <a href="${href}" class="product-thumb production-pack" tabindex="-1" aria-hidden="true">${c.picture(p.photos.packaging)}</a>`:''}
                <div class="product-row-copy">
                  <${rowHeading}><a href="${href}">${esc(pick(p.name))}</a></${rowHeading}>${production?'':`
                  <dl class="selection-facts">${selectionFacts.map(([label,value])=>`<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>
                  <p>${esc(pick(p.intro))}</p>`}
                  <div class="product-row-actions">${textLink(route,t('查看详情','View details'))}${production?'':`<label class="check-label"><input type="checkbox" data-compare="${p.id}" aria-label="${t('对比','Compare')} ${pick(p.name)}"> ${t('加入对比','Add to comparison')}</label>`}</div>
                </div>
              </article>`;
  };
  const summary = catalogItems.filter(p=>!p.photos).map(({id,name,code,material,category,process,use,property,adhesion:adhesionId})=>({
    id, name:pick(name), code, category:pick(categories[category]), material:pick(materials[material]), process:pick(processes[process]),
    use:use.map(i=>pick(applications[i])).join(' · '), property:pick(properties[property]), adhesion:pick(adhesion[adhesionId]),
    href:link(productLink(id)),
  }));
  const dropdown = (key, name, collection, condition = true) => condition ? `
            <div class="catalog-filter">
              <label id="catalog-filter-${key}-label" for="catalog-filter-${key}">${name}</label>
              <select id="catalog-filter-${key}" name="${key}"><option value="">${t('不限','Any')}</option>${optionList(c,collection,{searchable:true})}</select>
            </div>` : '';
  const moreFilters = [
    dropdown('process',t('加工方式','Processing method'),processes,category!=='films'),
    dropdown('property',t('性能方向','Property'),properties,!['films','feedstock'].includes(category)),
    dropdown('adhesion',t('粘性','Adhesion'),adhesion,category==='films'||!category),
  ].join('');
  return `${pageIntro(c,current?pick(current):pick(titles.products),current?pick(current.slice(2,4)):pick(descriptions.products),{
    groups:current?[['products',labels.products]]:[],
  })}
    <div class="wrap block catalog">
      <nav class="category-links" aria-label="${t('产品分类','Product categories')}"><a href="${link('products')}" ${category?'':'aria-current="page"'}>${t('全部产品','All products')}</a>
        ${pairs(categories).map(([id,d])=>`<a href="${link('products/'+id)}" ${category===id?'aria-current="page"':''}>${pick(d)}</a>`).join('')}</nav>
      <div class="catalog-layout">
        <aside class="filters"><div class="filter-head"><h2>${t('筛选产品','Filter products')}</h2><button type="reset" form="product-filters">${t('重置','Reset')}</button></div>
          <form id="product-filters" role="search">
            <div class="filter-keyword">
              <label for="catalog-keyword">${t('关键词','Keyword')}</label>
              <div class="search-field">${icon('search')}<input id="catalog-keyword" name="q" type="search" placeholder="${t('名称、材料或编号','Name, material or code')}">
                <button type="button" class="catalog-field-clear" aria-label="${t('清除关键词','Clear keyword')}" hidden>${icon('close')}</button>
              </div>
            </div>${[
              dropdown('family',t('业务方向','Business area'),families,!category),
              dropdown('material',t('材料 / 基材','Material / substrate'),materials),
              dropdown('use',t('应用领域','Application'),applications),
            ].join('')}
            ${moreFilters?`<details class="more-filters"><summary>${t('更多筛选','More filters')}${icon('down')}</summary><div>${moreFilters}</div></details>`:''}
            <label class="check-label"><input name="featured" type="checkbox" value="1"> ${t('仅显示精选条目','Featured entries only')}</label>
          </form>
        </aside>
        <section class="result-list" aria-labelledby="results-title">
          <div class="result-head"><div><h2 id="results-title" tabindex="-1">${resultTitle}</h2><p data-result-count aria-live="polite">${t(`共 ${catalogItems.length} 个条目`,`${catalogItems.length} entries`)}</p></div>
          <button type="button" class="button button-outline compare-open" data-open="compare-dialog" disabled>${t('对比选型','Compare selections')} <span data-compare-count>0</span></button></div>
          <ul class="active-filters" data-active-filters aria-label="${t('已选筛选条件','Active filters')}" hidden></ul>
          <div class="product-list">${groups.map(({id,title,layout,items})=>`
            <section class="catalogue-group" id="${id}" aria-labelledby="${showGroupTitles?id+'-title':'results-title'}">${showGroupTitles?`
              <h3 id="${id}-title">${title}</h3>`:''}
              <div class="${layout}">${items.map(renderRow).join('\n              ')}</div>
            </section>`).join('')}</div>
          <div class="empty-state" data-no-products hidden><h3>${t('没有符合条件的条目','No matching entries')}</h3><button type="reset" form="product-filters" class="button button-outline">${t('清除筛选','Clear filters')}</button></div>
          <p class="muted" data-compare-status aria-live="polite"></p>
        </section>
      </div>
    </div>${current?`
    <section class="wrap block related">${sectionHead(t('相关应用','Related applications'))}<div class="tiles three">${[...new Set(catalogItems.flatMap(p=>p.use||[]))].slice(0,3).map((id)=>applicationTile(c,[id,applications[id]])).join('')}</div></section>`:''}
    ${enquiry(c)}
    <dialog id="compare-dialog" class="compare-dialog" aria-labelledby="compare-title"><div class="dialog-top"><h2 id="compare-title">${t('选型示例对比','Compare selection examples')}</h2><button type="button" class="icon-button" data-close aria-label="${t('关闭','Close')}">${icon('close')}</button></div>
      <p>${t('实际供货及参数以正式资料为准。','Refer to approved documents for availability and specifications.')}</p>
      <div class="table-scroll" tabindex="0" aria-label="${t('产品对比表','Product comparison table')}"><table><thead></thead><tbody></tbody></table></div>
    </dialog>
    <template id="catalog-combobox">
      <div class="filter-combo">
        <div class="filter-combo-field">
          <input type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="${t('输入后按回车','Type, then Enter')}">
          <button type="button" class="catalog-field-clear" hidden>${icon('close')}</button>
          <button type="button" class="filter-combo-toggle" tabindex="-1" aria-expanded="false">${icon('down')}</button>
        </div>
        <div class="filter-combo-menu" hidden>
          <ul class="filter-combo-options" role="listbox"></ul>
          <p class="filter-combo-empty" role="status" hidden>${t('没有匹配的选项','No matching options')}</p>
        </div>
      </div>
    </template>
    <script type="application/json" id="catalog-data">${json(summary)}</script>`;
}

function productionDetail(c,product) {
  const {t,pick,button,picture,textLink}=c;
  const name=pick(product.name);
  const information=[
    {photo:product.photos.pellets,label:t('颗粒外观','Pellet close-up'),cropLeft:product.cropPelletsLeft},
    {photo:product.photos.line,label:t('生产出料现场','Discharge during production')},
  ];
  return `${pageIntro(c,name,'',{
    groups:[['products',labels.products],[`products/${product.category}`,categories[product.category].slice(0,2)]],
    code:product.code, compact:true, action:button(`contact?product=${product.id}&type=pricing`,t('询价与样品','Pricing and samples')),
  })}
  ${detailSectionNav(c,[['specs',t('产品信息','Product information')],['production-gallery',t('颗粒与生产','Pellets & production')],['project-enquiry',t('项目咨询','Project enquiry')]])}
  <section class="wrap block detail-grid" id="specs">
    <div>
      ${sectionHead(t('产品信息','Product information'))}
      <dl class="spec-list">${product.details.filter(([,value])=>value).map(([key,value])=>`<div><dt>${pick(key)}</dt><dd>${pick(value)}</dd></div>`).join('')}</dl>
      <div class="actions">${textLink(`contact?product=${product.id}&type=technical`,t('咨询技术资料','Ask for technical documentation'))}</div>
    </div>
    <figure class="production-pack">${picture(product.photos.packaging,t(`${name}包装`,`${name} packaging`),'width="1086" height="1448" loading="lazy"')}</figure>
  </section>
  <section class="wrap block" id="production-gallery">
    ${sectionHead(t('颗粒外观与生产现场','Pellet appearance and production'),'',textLink(productionCatalog,t('返回塑料粒子','Back to plastic pellets')))}
    <div class="tiles production-gallery">${information.map(({photo,label,cropLeft})=>`<figure>
      <div class="production-photo${cropLeft?' production-photo-crop-left':''}">${picture(photo,`${name} · ${label}`)}</div><figcaption>${label}</figcaption>
    </figure>`).join('')}</div>
  </section>${enquiry(c)}`;
}

function productDetail(c,p) {
  const { t,pick,button,textLink }=c;
  const category=categories[p.category];
  const related=[...products.filter(item=>item.id!==p.id&&item.use.some(id=>p.use.includes(id))),
    ...products.filter(item=>item.id!==p.id&&item.category===p.category&&!item.use.some(id=>p.use.includes(id)))].slice(0,3);
  const currentProduct = productionProducts.find(item=>item.id===p.relatedProduct);
  const tests = selectionValidation[p.property] ?? [];
  const characteristics = [
    [t('产品类别','Category'),pick(category)], [t('材料 / 基材','Material / substrate'),pick(materials[p.material])],
    [t('加工方式','Processing method'),pick(processes[p.process])], [t('性能方向','Selection property'),pick(properties[p.property])],
    [t('粘性方向','Adhesion'),pick(adhesion[p.adhesion])],
  ].filter(([, value])=>value);
  return `${pageIntro(c,pick(p.name),pick(p.intro),{
    groups:[['products',labels.products],[`products/${p.category}`,category.slice(0,2)]],
    compact:true, action:button(`contact?product=${p.id}&type=pricing`,t('按此方向咨询','Enquire about this use')),
  })}
  ${detailSectionNav(c,[['specs',t('选型信息','Selection criteria')],...(tests.length?[['selection-validation',t('验证项目','Validation tests')]]:[]),['related-selections',t('相关选型','Related options')],['project-enquiry',t('项目咨询','Project enquiry')]])}
  <div class="wrap block detail-grid" id="specs">
    <section><h2>${t('选型与技术信息','Selection & technical information')}</h2>
      <dl class="spec-list">${characteristics.map(([key,value])=>`<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>
      <h3>${t('需要确认的技术参数','Parameters to confirm')}</h3><ul class="checklist">${p.specs.map(item=>`<li>${pick(item)}</li>`).join('')}</ul>
      <div class="notice">${t('牌号、技术参数及供货以正式资料为准。','Refer to approved documents for grades, specifications and availability.')}</div>
      ${textLink(`contact?product=${p.id}&type=technical`,t('咨询技术资料','Ask for technical documentation'))}
    </section>
    <aside class="related-aside"><h2>${t('典型应用方向','Relevant applications')}</h2>${p.use.map(id=>textLink(appLink(id),pick(applications[id]))).join('')}${currentProduct?textLink(productLink(currentProduct.id),t(`查看在产产品：${pick(currentProduct.name)}`,`View current product: ${pick(currentProduct.name)}`)):''}</aside>
  </div>${tests.length?`
  <section class="wrap block validation-section" id="selection-validation">${sectionHead(t('验证项目','Validation tests'))}${validationLinks(c,tests.map(key=>[key]))}</section>`:''}
  <section class="wrap block related" id="related-selections">${sectionHead(t('相关材料选型','Related material options'),'',textLink(`products/${p.category}`,t('返回分类','Back to category')))}<div class="tiles three">
    ${related.map(item=>tile(c,{route:productLink(item.id),name:pick(item.name),intro:pick(item.intro)})).join('')}</div>
  </section>${enquiry(c)}`;
}

function applicationsPage(c) {
  const {pick}=c;
  return `${pageIntro(c,pick(titles.applications),pick(descriptions.applications),{compact:true})}
    <div class="wrap block application-grid">
      ${pairs(applications).map(([id,d])=>`<article id="${id}">${tile(c,{
        route:appLink(id), name:esc(pick(d)), intro:esc(pick(d.slice(2,4))), image:applicationImages[id], heading:'h2',
      })}</article>`).join('\n      ')}
    </div>${enquiry(c)}`;
}
function applicationDetail(c,id,d) {
  const {t,pick,textLink}=c;
  const related=products.filter(p=>p.use.includes(id)).sort((a,b)=>Number(!!b.featured)-Number(!!a.featured)).slice(0,3);
  const currentProducts=productionProducts.filter(p=>p.use?.includes(id));
  const relatedArticle=pairs(articles).find(([,article])=>article[9]===id);
  return `${pageIntro(c,pick(d),pick(d.slice(2,4)),{groups:[['applications',labels.applications]],compact:true})}
    ${detailSectionNav(c,[['application-overview',t('应用部位','Typical parts')],['application-validation',t('验证项目','Validation tests')],['application-selection',t('材料选型','Material selection')],['project-enquiry',t('项目咨询','Project enquiry')]])}
    <div class="wrap block application-overview" id="application-overview">
      <figure class="application-detail-photo">${c.picture(applicationDetailImage(id),pick(applicationDetailPhotoAlt[id]),'width="960" height="600"')}</figure>
      <div class="application-overview-copy">
        <section><h2>${t('应用部位','Typical parts and uses')}</h2><ul class="checklist">${applicationParts[id].map(item=>`<li>${esc(pick(item))}</li>`).join('')}</ul></section>
        <section><h2>${t('选型与验证要点','Selection and validation criteria')}</h2><ul class="checklist">${d[c.lang==='en'?6:5].map(item=>`<li>${esc(item)}</li>`).join('')}</ul></section>
      </div>
    </div>
    <section class="wrap block validation-section" id="application-validation">${sectionHead(t('验证项目','Validation tests'))}${validationLinks(c,applicationValidation[id])}</section>
    <section class="wrap block related" id="application-selection">${sectionHead(t('相关材料选型','Related material options'),'',textLink(`products?use=${id}`,t('查看全部相关选型','View all material options for this application')))}<div class="tiles three">${related.map(p=>tile(c,{route:productLink(p.id),name:pick(p.name),intro:pick(p.intro)})).join('')}</div></section>${currentProducts.length?`
    <section class="wrap block inline-story">${t('相关在产产品','Related current products')} ${currentProducts.map(p=>textLink(productLink(p.id),pick(p.name))).join('')}</section>`:''}
    ${relatedArticle?`<section class="wrap block inline-story">${c.t('延伸阅读','Further reading')} ${c.textLink(`insights/${relatedArticle[0]}`,c.pick(relatedArticle[1].slice(2,4)))}</section>`:''}
    ${enquiry(c,{
      title:c.t('讨论您的应用需求','Discuss your application'),
      destination:`contact?use=${id}&type=technical`,
      action:c.t('发起咨询','Prepare an enquiry'),
    })}`;
}

function manufacturingPage(c) {
  const {t,pick,textLink}=c;
  const capability = (id, ...related) => ({
    id,
    title: capabilities[id].slice(0,2),
    description: capabilities[id].slice(2,4),
    links: [textLink(`contact?type=technical&topic=${id}`,t('沟通此项需求','Discuss this requirement')), ...related],
  });
  const sections = [
    {id:'research', title:['研发方向','Research & development'], image:'manufacturingResearch', cards:[
      capability('materials-development',textLink(productionCatalog,t('查看现生产产品','View current production'))),
      {
        ...capability('flame-retardant-materials',...flameRetardantLinks.map(([route,label])=>textLink(route,pick(label)))),
        tests: flameRetardantTests,
      },
    ]},
    {id:'production', title:['工艺与制造','Processes & manufacturing'], image:'manufacturingProcess', cards:[
      capability('processing'),
    ]},
    {id:'testing', anchor:'quality', title:qualityTitle, image:'manufacturingTesting', cards:[
      {id:'lab-equipment', title:laboratoryTitle, description:laboratoryDescription, links:[textLink(laboratoryRoute,t('查看全部设备','View all equipment'))]},
      {title:['质量控制','Quality control'],
        description:['围绕来料、加工过程和成品核对关键参数，按约定的试样与测试方案记录验证结果。','Check key parameters for incoming materials, processing and finished products, then document the results against the agreed sampling and test plan.'],
        links:[textLink('services',pick(servicesLabel))]},
    ]},
  ];
  return `<div class="manufacturing-page">${pageIntro(c,pick(titles.manufacturing),pick(descriptions.manufacturing))}
    <nav class="wrap manufacturing-jump" aria-label="${t('研发与制造栏目','R&D and manufacturing sections')}">
      ${sections.map(({id,anchor,title})=>`<a href="#${anchor||id}">${esc(pick(title))}</a>`).join('')}
    </nav>
    ${sections.map(({id,anchor,title,image,cards})=>`<section class="wrap manufacturing-section" id="${id}" aria-labelledby="manufacturing-title-${id}">
      <header class="section-head"${anchor?` id="${anchor}"`:''}>
        <h2 id="manufacturing-title-${id}">${esc(pick(title))}</h2>
      </header>
      <div class="manufacturing-section-layout">
        <figure>${c.picture(image)}</figure>
        <div class="manufacturing-cards">${[...cards,...manufacturingExamples[id]].map(card=>`<article class="manufacturing-card"${card.id?` id="${card.id}"`:''}>
          <h3>${esc(pick(card.title))}</h3>
          <p>${esc(pick(card.description))}</p>${card.tests?`
          <ul class="manufacturing-test-list">${card.tests.map(test=>`<li>${esc(pick(test))}</li>`).join('')}</ul>`:''}${card.links?.length?`
          <div class="manufacturing-card-links">${card.links.join('')}</div>`:''}
        </article>`).join('')}</div>
      </div>
    </section>`).join('')}
    </div>${enquiry(c)}`;
}
function laboratoryPage(c) {
  const {t,pick}=c;
  return `${pageIntro(c,pick(laboratoryTitle),pick(laboratoryDescription),{groups:[['manufacturing',labels.manufacturing],[laboratoryParent,qualityTitle]]})}
    <div class="wrap block lab-directory">
      <nav class="category-links" aria-label="${t('设备分类','Equipment categories')}">
        ${laboratoryGroups.map(([id,{title}])=>`<a href="#lab-${id}">${esc(pick(title))}</a>`).join('')}
      </nav>
      ${laboratoryGroups.map(([id,{title,devices}])=>`<section class="lab-equipment-group" id="lab-${id}" aria-labelledby="lab-title-${id}">
        <h2 id="lab-title-${id}">${esc(pick(title))}</h2>
        <div class="tiles lab-equipment-grid">
          ${devices.map(({id,name,image,model,imageNote})=>`<figure class="lab-equipment-card" id="${laboratoryDeviceAnchor(id)}" data-equipment-id="${id}">
            <div class="lab-equipment-image"><img src="${esc(c.asset(laboratoryImage(id,image)))}" alt="${esc(pick(name))}" loading="lazy" decoding="async"></div>
            <figcaption><h3>${esc(pick(name))}</h3>${model?`<p>${esc(pick(model))}</p>`:''}${imageNote?`<p class="lab-image-note">${esc(pick(imageNote))}</p>`:''}</figcaption>
          </figure>`).join('\n          ')}
        </div>
      </section>`).join('\n      ')}
    </div>${enquiry(c)}`;
}
function servicesPage(c) {
  const {t,pick}=c;
  return `${pageIntro(c,pick(titles.services),pick(descriptions.services),{compact:true})}
    <div class="wrap block direction-grid">
      ${pairs(services).map(([id,service])=>`<section class="direction-section" id="${id}" aria-labelledby="direction-${id}-title">
        <h2 id="direction-${id}-title">${esc(pick(service.name))}</h2>
        <dl class="service-details">
          <div><dt>${t('客户要提供什么','What to provide')}</dt><dd>${esc(pick(service.input))}</dd></div>
          <div><dt>${t('聚美能交付什么','What Polyfine delivers')}</dt><dd>${esc(pick(service.deliverable))}</dd></div>
          <div><dt>${t('服务范围与周期','Scope and timing')}</dt><dd>${esc(pick(service.scope))}</dd></div>
        </dl>
        ${c.textLink(serviceContact(id,service),t('沟通此项需求','Discuss this requirement'))}
      </section>`).join('\n      ')}
    </div>${enquiry(c)}`;
}
function aboutPage(c) {
  const {t,pick,textLink}=c;
  const {highTechFiling}=company;
  const overview = t(`${englishBrandName}（聚美）是${company.legalName}使用的品牌。公司业务围绕高分子材料、塑料加工与技术服务。`,`${englishBrandName} is the brand of the company registered in Wuhu, Anhui. Its business covers polymer materials, plastics processing and technical services.`);
  return `${pageIntro(c,pick(titles.about),pick(descriptions.about))}
    <section class="wrap block company-overview" id="company">
      ${sectionHead(t('企业概况','Company overview'),esc(overview))}
      <div class="company-records">
        <section aria-labelledby="registration-title">
          <h3 id="registration-title">${esc(pick(contentStatus.registered))}</h3>
          <dl class="spec-list">
            <div><dt>${t('登记名称','Registered company name')}</dt><dd lang="zh-CN">${esc(company.legalName)}</dd></div>
            <div><dt>${t('成立日期','Established')}</dt><dd>${esc(pick(company.incorporationDate))}</dd></div>
            <div><dt>${t('统一社会信用代码','Unified social credit code')}</dt><dd>${esc(company.creditCode)}</dd></div>
            <div><dt>${t('注册地址','Registered address')}</dt><dd>${esc(pick(company.registrationAddress))}</dd></div>
          </dl>
          <a class="text-link" href="${esc(company.registrationSource)}">${t('查看公开工商资料','View the public registration profile')}</a>
        </section>
        <section aria-labelledby="business-scope">
          <h3 id="business-scope">${t('主要登记业务','Principal registered activities')}</h3>
          <ul class="checklist">${company.registeredScopeSummary.map(line=>`<li>${esc(pick(line))}</li>`).join('')}</ul>
        </section>
      </div>
    </section>
    <section class="wrap block" id="story">
      ${sectionHead(t('发展历程与资质','Milestones & credentials'))}
      <div class="company-records">
        <section aria-labelledby="filing-title">
          <h3 id="filing-title">${t('高新技术企业备案','High-tech enterprise filing')}</h3>
          <p>${t(`列入安徽省2025年补充备案高新技术企业名单，公开编号 ${esc(highTechFiling.number)}。`,`Listed in Anhui’s supplementary 2025 high-tech enterprise filing under certificate number ${esc(highTechFiling.number)}.`)}</p>
          <a class="text-link" href="${esc(highTechFiling.source)}">${t('查看公开名单','View the published list')}</a>
        </section>
      </div>
    </section>
    <section class="wrap block related">${sectionHead(t('新闻与洞察','News & insights'),'',textLink('insights',t('浏览全部','See all')))}<div class="tiles three">${pairs(articles).map(entry=>articleTile(c,entry)).join('')}</div></section>${enquiry(c)}`;
}
function insightPage(c) {
  return `${pageIntro(c,c.pick(titles.insights),c.pick(descriptions.insights))}
    <section class="wrap block tiles three">${pairs(articles).map(entry=>articleTile(c,entry)).join('')}</section>${enquiry(c)}`;
}
function articlePage(c,d) {
  const { t,pick,textLink }=c;
  return `${pageIntro(c,pick(d.slice(2,4)),pick(d.slice(4,6)),{groups:[['insights',labels.insights]]})}
    <div class="wrap block detail-grid"><article class="prose">${d[7].map(item=>`<section><h2>${pick(item)}</h2><p>${pick(item.slice(2,4))}</p></section>`).join('')}</article>
    <aside class="related-aside"><h2>${t('相关示例','Related examples')}</h2>${textLink(productLink(d[8]),pick(productNames[d[8]]))}${textLink(appLink(d[9]),pick(applications[d[9]]))}</aside></div>${enquiry(c)}`;
}
function careersPage(c) {
  const {t,pick,link}=c;
  const title = pick(titles.careers);
  const roleTypes = [...new Set(jobs.map(job=>pick(job.type)))];
  const action = `<a class="button button-outline resume-entry" id="resume" href="${link(resumeRoute)}">${pick(resumeTitle)}${icon('right')}</a>`;
  return `${pageIntro(c,title,t('浏览聚美的研发、生产与商务职业方向。','Explore careers in research, manufacturing and sales at Polyfine.'),{action})}
    <div class="wrap">
      <form class="career-search" id="career-search" role="search" aria-label="${t('搜索岗位方向','Search career paths')}" hidden>
        <label for="career-keyword" class="sr-only">${t('岗位名称或关键词','Job title or keyword')}</label>
        <div class="career-search-row">
          <div class="search-field career-search-field">${icon('search')}
            <input id="career-keyword" name="q" type="search" autocomplete="off" maxlength="120" placeholder="${t('岗位名称或关键词','Job title or keyword')}" aria-controls="career-results">
            <button type="button" class="career-clear" data-job-clear aria-label="${t('清除关键词','Clear keyword')}" hidden>${icon('close')}</button>
          </div>
          <button type="submit" class="button button-solid">${t('搜索','Search')}</button>
        </div>
        <div class="career-filters" role="group" aria-label="${t('按岗位方向筛选','Filter by career path')}">
          <button type="button" data-job-type="" aria-pressed="true">${t('全部方向','All paths')}</button>
          ${roleTypes.map(type=>`<button type="button" data-job-type="${esc(type)}" aria-pressed="false">${esc(type)}</button>`).join('')}
        </div>
      </form>
    </div>
    <section class="wrap block career-roles" id="roles" aria-labelledby="career-results-title">
      <header class="section-head" id="people"><div>
        <h2 id="career-results-title" tabindex="-1">${pick(contentStatus.recruitment)}</h2>
        <p>${t('实际招聘岗位和投递方式以公司发布为准。','Refer to company announcements for openings and how to apply.')}</p>
      </div><p class="career-count" role="status" data-job-count></p></header>
      <div class="career-results" id="career-results">
        ${jobs.map(job=>`<article class="job" id="${job.id}" data-job="${job.id}" data-job-category="${esc(pick(job.type))}" data-job-keywords="${esc(pick(job.keywords))}">
          <div class="job-copy"><p class="job-type">${esc(pick(job.type))}</p><h3>${esc(pick(job.name))}</h3><p>${esc(pick(job.text))}</p></div>
          <a class="button button-outline job-action" href="${link(`${resumeRoute}?role=${job.id}`)}" aria-label="${esc(t(`填写简历 · ${job.name[0]}`,`Fill in a résumé · ${job.name[1]}`))}">${t('填写简历','Fill in a résumé')}</a>
        </article>`).join('')}
        <div class="career-empty" data-job-empty hidden>
          <p>${t('没有匹配的岗位方向。请试试其他关键词，或查看全部方向。','No matching career paths. Try a different keyword or view all paths.')}</p>
          <button type="button" class="button button-outline" data-job-reset>${t('查看全部方向','View all paths')}</button>
        </div>
      </div>
    </section>`;
}

function resumePage(c) {
  const {t,pick,link}=c;
  const roleOptions = Object.fromEntries(jobs.map(job=>[job.id,job.name]));
  const educationLevels = {
    secondary:['高中或中专','Secondary or vocational school'],
    associate:['大专','Associate degree'],
    bachelor:['本科','Bachelor’s degree'],
    master:['硕士','Master’s degree'],
    doctorate:['博士','Doctorate'],
    other:['其他','Other'],
  };
  const monthRange = (prefix) => {
    const errorId = `resume-${prefix}-dates-error`;
    const monthAttributes = 'type="month" pattern="[0-9]{4}-(0[1-9]|1[0-2])" placeholder="YYYY-MM"';
    return `<div class="form-wide resume-date-range">
      <label>${t('开始月份','Start month')}<input name="${prefix}Start" ${monthAttributes}></label>
      <label>${t('结束月份','End month')}<input name="${prefix}End" ${monthAttributes} aria-describedby="${errorId}"></label>
      <p class="form-wide resume-field-error" id="${errorId}" aria-live="polite"></p>
    </div>`;
  };
  const repeatableSection = (title, addLabel, fields) => `<fieldset class="resume-details resume-record-section">
    <legend>${title}</legend>
    <div class="resume-record-list"><div class="resume-record">${fields}</div></div>
    <template>
      <div class="resume-record" data-resume-extra role="group">
        <div class="resume-record-actions">
          <button class="resume-record-remove" type="button" data-remove-resume-record>${t('移除此条','Remove this entry')}</button>
        </div>
        ${fields}
      </div>
    </template>
    <button class="button button-outline resume-record-add" type="button" data-add-resume-record>${addLabel}</button>
  </fieldset>`;
  const educationFields = `<div class="form-grid resume-fields resume-education">
    <label>${t('学校','School')}<input name="educationSchool" maxlength="120"></label>
    <label>${t('专业','Field of study')}<input name="educationMajor" maxlength="120"></label>
    <label>${t('学历','Qualification')}<select name="educationLevel"><option value="">${t('请选择','Select a qualification')}</option>${optionList(c,educationLevels)}</select></label>
    ${monthRange('education')}
  </div>`;
  const experienceFields = `<div class="form-grid resume-fields">
    ${monthRange('experience')}
    <label class="form-wide">${t('工作内容','Work details')}<textarea name="experience" rows="3" maxlength="2000" placeholder="${t('单位、岗位及主要职责','Organisation, role and key responsibilities')}"></textarea></label>
  </div>`;
  return `${pageIntro(c,pick(resumeTitle),'',{groups:[['careers',labels.careers]],compact:true})}
    <div class="wrap block">
      <div class="resume-content">
        <form id="resume-form" method="post" aria-describedby="resume-demo">
          <div class="form-grid resume-fields">
            <label class="form-wide">${t('意向岗位','Role of interest')} <span aria-hidden="true">*</span><select name="role" required><option value="">${t('请选择意向岗位','Select a role')}</option>${optionList(c,roleOptions)}</select></label>
          </div>
          <fieldset class="resume-details">
            <legend>${t('基本信息','Personal details')}</legend>
            <div class="form-grid resume-fields">
              <label>${t('姓名','Name')} <span aria-hidden="true">*</span><input name="name" maxlength="100" required></label>
              <div>
                <label>${t('电子邮箱','Email')} <span aria-hidden="true">*</span><input name="email" type="email" maxlength="200" aria-describedby="resume-email-error" required></label>
                <p class="resume-field-error" id="resume-email-error" aria-live="polite"></p>
              </div>
              <div>
                <label>${t('联系电话','Phone')} <span aria-hidden="true">*</span><input name="phone" type="tel" maxlength="40" aria-describedby="resume-phone-error" required></label>
                <p class="resume-field-error" id="resume-phone-error" aria-live="polite"></p>
              </div>
              <label>${t('所在城市','City')}<input name="city" maxlength="100"></label>
            </div>
          </fieldset>
          <fieldset class="resume-details">
            <legend>${t('简历内容','Résumé')}</legend>
            <div class="resume-methods">
              <label><input class="sr-only" type="radio" name="resumeMethod" value="attachment" checked><span>${t('上传简历','Upload résumé')}</span></label>
              <label><input class="sr-only" type="radio" name="resumeMethod" value="manual"><span>${t('手动填写','Enter manually')}</span></label>
            </div>
            <div class="resume-attachment">
              <div class="resume-file-panel">
                <div class="resume-file-info">
                  <span class="resume-file-icon">${icon('file')}</span>
                  <div>
                    <p class="resume-file-name" id="resume-file-name" role="status"></p>
                    <p class="resume-file-drop-hint">${t('也可将简历拖到此处','You can also drop a résumé here')}</p>
                    <p id="resume-attachment-help">${t('PDF 或 Word（.doc、.docx）','PDF or Word (.doc, .docx)')}</p>
                  </div>
                </div>
                <div class="resume-attachment-controls">
                  <div class="resume-file-picker">
                    <input id="resume-attachment" name="attachment" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" aria-describedby="resume-attachment-help resume-attachment-error" required>
                    <label class="button button-outline" for="resume-attachment">${icon('upload')}<span data-choose-label="${t('选择简历文件','Choose résumé file')}" data-replace-label="${t('更换文件','Replace file')}">${t('选择简历文件','Choose résumé file')}</span></label>
                  </div>
                  <button class="resume-file-remove" type="button" data-remove-attachment hidden>${t('移除附件','Remove file')}</button>
                </div>
              </div>
              <p class="resume-field-error" id="resume-attachment-error" aria-live="polite"></p>
            </div>
            <fieldset class="resume-details resume-manual" aria-describedby="resume-manual-help resume-manual-error" hidden disabled>
              <legend class="sr-only">${t('手动填写简历','Enter your résumé manually')}</legend>
              <p class="resume-manual-help" id="resume-manual-help">${t('至少填写一项。仍在读或在职时，可留空结束月份。','Fill in at least one field. Leave the end month blank if you are still studying or working there.')}</p>
              <p class="resume-field-error" id="resume-manual-error" aria-live="polite"></p>
              ${repeatableSection(t('教育背景','Education'),t('＋ 添加教育经历','＋ Add education'),educationFields)}
              ${repeatableSection(t('工作或实习经历','Work or internship experience'),t('＋ 添加工作或实习经历','＋ Add work or internship'),experienceFields)}
              <fieldset class="resume-details">
                <legend>${t('项目与技能','Projects and skills')}</legend>
                <div class="form-grid resume-fields">
                  <label>${t('项目经历','Project experience')}<textarea name="projects" rows="3" maxlength="2000" placeholder="${t('项目名称、承担的工作和成果，课程项目也可以','Project, your contributions and outcomes. Coursework counts.')}"></textarea></label>
                  <label>${t('技能与证书','Skills and certifications')}<textarea name="skills" rows="3" maxlength="1800" placeholder="${t('如专业软件、实验技能、语言能力或资格证书','For example, software, laboratory skills, languages or certifications')}"></textarea></label>
                  <label class="form-wide">${t('其他（选填）','Other information (optional)')}<textarea name="other" rows="2" maxlength="1800" placeholder="${t('可补充获奖情况、志愿经历或作品链接','For example, awards, volunteering or a portfolio link')}"></textarea></label>
                </div>
              </fieldset>
            </fieldset>
          </fieldset>
          <div class="actions">
            <button class="button button-solid" type="submit" disabled>${t('提交简历','Submit résumé')}</button>
            <a class="button button-outline" href="${link('careers#roles')}">${t('返回岗位列表','Back to career paths')}</a>
          </div>
          <p class="resume-status" role="status"></p>
          <noscript><p>${t('请启用 JavaScript 体验表单。','Enable JavaScript to use the demo form.')}</p></noscript>
        </form>
        <aside class="notice resume-note" id="resume-demo">
          <p><strong>${t('招聘表单演示','Recruitment form demo')}</strong> · ${t('请使用虚拟资料。邮件发送已关闭。','Use fictional information. Email sending is disabled.')}</p>
          <p>${t('演示邮箱','Demo recipient')} <strong>${esc(resumeDemoEmail)}</strong></p>
        </aside>
      </div>
    </div>`;
}

function contactPage(c) {
  const {t,pick}=c;
  const types = {
    pricing:['产品询价','Product pricing'], technical:['技术咨询','Technical enquiry'], sample:['样品申请','Sample request'],
    custom:['定制加工','Custom processing'], trade:['进出口合作','International trade'], other:['其他合作','Other enquiries'],
  };
  const topics = Object.fromEntries([
    ...pairs(capabilities).map(([id,entry])=>[id,pick(entry)]),
    ...pairs(services).map(([id,service])=>[id,pick(service.name)]),
  ]);
  const productionNames=Object.fromEntries(productionProducts.map(product=>[product.id,product.name]));
  return `${pageIntro(c,pick(titles.contact),pick(descriptions.contact))}
    <div class="wrap block contact-layout">
      <aside><h2>${t('让沟通从具体需求开始','Start with specific requirements')}</h2><p>${t('提供材料、应用、目标规格或图纸，可以帮助明确选型和验证条件。','Share the materials, application, target specifications or drawings to clarify selection and testing requirements.')}</p>
      ${brand.email?`<p><a href="mailto:${esc(brand.email)}">${esc(brand.email)}</a></p>`:`<div class="notice">${t('当前支持生成、复制和下载询盘草稿。正式接收渠道待企业确认。','You can generate, copy or download an enquiry draft. The company contact channel is pending confirmation.')}</div>`}
      ${brand.whatsapp?`<p><a href="https://wa.me/${esc(brand.whatsapp.replace(/\D/g,''))}">WhatsApp</a></p>`:''}
      ${brand.wechat?`<p>WeChat · ${esc(brand.wechat)}</p>`:''}<dl class="spec-list">
        <div><dt>${t('注册地址','Registered address')}</dt><dd>${esc(pick(company.registrationAddress))} ${statusBadge(c,contentStatus.registered,true)}</dd></div>
      </dl>
      ${c.textLink('about#company',t('查看企业登记资料','View company registration details'))}</aside>
      <section class="contact-form"><h2>${t('填写询盘','Prepare an enquiry')}</h2>
        <form id="inquiry-form" method="post" data-recipient="${esc(brand.email)}" data-enquiry-subject="${esc(t(`${brandName} · 业务询盘`, `${brandName} · Business enquiry`))}" data-enquiry-file="${esc(brand.en)}-enquiry.txt">
          <div class="form-grid">
            <label>${t('姓名','Name')} <span aria-hidden="true">*</span><input name="name" autocomplete="name" maxlength="100" required></label>
            <label>${t('电子邮箱','Email')} <span aria-hidden="true">*</span><input name="email" type="email" autocomplete="email" maxlength="200" required></label>
            <label>${t('公司名称','Company')}<input name="company" autocomplete="organization" maxlength="140"></label>
            <label>${t('需求类型','Enquiry type')} <span aria-hidden="true">*</span><select name="type" required><option value="">${t('请选择','Select a type')}</option>${optionList(c,types)}</select></label>
            <label>${t('关联产品','Related product')}<select name="product"><option value="">${t('暂未确定','Undecided')}</option><optgroup label="${pick(contentStatus.production)}">${optionList(c,productionNames)}</optgroup><optgroup label="${t('选型示例','Selection examples')}">${optionList(c,productNames)}</optgroup></select></label>
            <label>${t('应用场景','Application')}<select name="use"><option value="">${t('暂未确定','Undecided')}</option>${optionList(c,applications)}</select></label>
            <label>${t('预计用量 / 数量','Expected volume / quantity')}<input name="quantity" maxlength="100"></label>
            <label>${t('关联主题','Related topic')}<input name="topic" maxlength="120"></label>
            <label class="form-wide">${t('需求说明','Requirements')} <span aria-hidden="true">*</span><textarea name="message" rows="5" maxlength="3000" required placeholder="${t('例如目标规格、工艺条件、交付地点或样品需求','For example: specifications, process conditions, destination or sample needs')}"></textarea></label>
          </div>
          <button class="button button-solid" type="submit" disabled>${t('生成询盘草稿','Create enquiry draft')}${icon('right')}</button>
          <noscript><p>${t('请启用 JavaScript 生成草稿。','Enable JavaScript to create a draft.')}</p></noscript>
        </form>
      </section>
    </div>
    <dialog id="draft-dialog" class="draft-dialog" aria-labelledby="draft-title">
      <div class="dialog-top"><h2 id="draft-title">${t('询盘草稿','Enquiry draft')}</h2><button class="icon-button" type="button" data-close aria-label="${t('关闭','Close')}">${icon('close')}</button></div>
      <p>${t('草稿已在当前页面生成，尚未发送。','Your draft was created on this page and has not been sent.')}</p>
      <textarea aria-label="${t('询盘草稿','Enquiry draft')}" id="draft-text" rows="10" readonly></textarea>
      <div class="actions"><button type="button" class="button button-solid" data-copy>${t('复制草稿','Copy draft')}</button><button type="button" class="button button-outline" data-download>${t('下载 TXT','Download TXT')}</button>${brand.email?`<a class="button button-outline" data-send>${t('打开邮件应用','Open email app')}</a>`:''}</div>
      <p class="muted draft-status" aria-live="polite"></p>
    </dialog>
    <script type="application/json" id="topic-index">${json(topics)}</script>`;
}

add('', ['从材料出发，让制造更进一步','Materials that take manufacturing further'], [`${brandName}聚焦塑料材料、保护膜、制品与技术服务。`,`${brand.en} focuses on plastic materials, protective films, parts and technical services.`],home);
add('products',titles.products,descriptions.products,c=>catalog(c));
for(const [id,d] of pairs(categories)) add(`products/${id}`,d.slice(0,2),d.slice(2,4),c=>catalog(c,id),[['products',labels.products]]);
for(const p of products) add(productLink(p.id),p.name,p.intro,c=>productDetail(c,p),[['products',labels.products],[`products/${p.category}`,categories[p.category].slice(0,2)]]);
for(const product of productionProducts) add(productLink(product.id),product.name,product.intro,c=>productionDetail(c,product),[['products',labels.products],[`products/${product.category}`,categories[product.category].slice(0,2)]]);
add('applications',titles.applications,descriptions.applications,applicationsPage);
for(const [id,d] of pairs(applications)) add(appLink(id),d.slice(0,2),d.slice(2,4),c=>applicationDetail(c,id,d),[['applications',labels.applications]]);
add('manufacturing',titles.manufacturing,descriptions.manufacturing,manufacturingPage);
add(laboratoryRoute,laboratoryTitle,laboratoryDescription,laboratoryPage,[['manufacturing',labels.manufacturing]]);
add('services',titles.services,descriptions.services,servicesPage);
add('about',titles.about,descriptions.about,aboutPage);
add('insights',titles.insights,descriptions.insights,insightPage);
for(const [id,d] of pairs(articles)) add(`insights/${id}`,d.slice(2,4),d.slice(4,6),c=>articlePage(c,d),[['insights',labels.insights]]);
add('careers',titles.careers,descriptions.careers,careersPage);
add(resumeRoute,resumeTitle,resumeDescription,resumePage,[['careers',labels.careers]]);
add('contact',titles.contact,descriptions.contact,contactPage);

function canonical(path,lang) { return new URL(outputPath(path,lang).replace(/index\.html$/, ''),hosting).href; }
function pageDocument(route, lang, page) {
  const c=context(route,lang);
  const title=`${c.pick(page.title)} | ${brandName}`;
  const langTag=lang==='en'?'en':'zh-CN';
  const url=canonical(route,lang);
  return `<!doctype html>
<html lang="${langTag}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${esc(c.pick(page.desc))}">
<meta name="robots" content="${indexable?'index, follow':'noindex, nofollow'}">
<meta name="theme-color" content="#fbf0f4">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(brandName)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(c.pick(page.desc))}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${new URL('assets/'+imageFiles.heroPellets,hosting)}">
<link rel="canonical" href="${esc(url)}">
<link rel="alternate" hreflang="zh-CN" href="${esc(canonical(route,'zh'))}">
<link rel="alternate" hreflang="en" href="${esc(canonical(route,'en'))}">
<link rel="icon" href="${c.asset('favicon.svg')}" type="image/svg+xml">
<link rel="stylesheet" href="${c.asset('site.css')}">
<script src="${c.asset('site.js')}" defer></script>
<title>${esc(title)}</title>
</head>
<body id="top"${route ? '' : ' class="home-page"'}>
${header(c)}<main id="main" tabindex="-1">${page.render(c)}</main>${footer(c)}
</body></html>`;
}
for(const [route,page] of routes) {
  for(const lang of ['zh','en']) {
    const file='dist/'+outputPath(route,lang);
    mkdirSync(dirname(file),{recursive:true});
    writeFileSync(file,pageDocument(route,lang,page));
  }
}
for(const file of ['site.css','site.js','favicon.svg','polyfine-logo-original.png']) copyFileSync('src/'+file,'dist/assets/'+file);
for (const filename of new Set([...Object.values(imageFiles),...Object.values(applicationImages),...Object.keys(applications).map(applicationDetailImage),...productionProducts.flatMap(product=>Object.values(product.photos)),...laboratoryDevices.map(({id,image})=>laboratoryImage(id,image))])) {
  if (!readFileSync('dist/assets/'+filename).length) throw new Error(`Empty image: ${filename}`);
}
writeFileSync('dist/robots.txt',`User-agent: *\n${indexable?'Allow: /':'Disallow: /'}\n${indexable?'Sitemap: '+new URL('sitemap.xml',hosting)+'\n':''}`);
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="utf-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...routes.keys()].flatMap(route=>['zh','en'].map(lang=>`<url><loc>${esc(canonical(route,lang))}</loc></url>`)).join('')}</urlset>\n`);
console.log(`Built ${routes.size} routes in both languages.`);
