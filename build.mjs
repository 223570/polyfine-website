import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  brand, company, categories, applications, applicationParts, industrialApplicationNotes, applicationDetailPhotoAlt, applicationValidation,
  materials, processes, properties, adhesion, materialValidationTests, selectionValidation,
  products, productionProducts, capabilities, flameRetardantTests, manufacturingExamples, researchProjectGroups, researchTestMethods, publicPatentGroups, laboratoryEquipment, industryNews, articles, careerAreas, jobs,
} from './src/content.mjs';

process.chdir(dirname(fileURLToPath(import.meta.url)));
const reviewOrigin = 'https://polyfine-v7-review.choicedish4.chatgpt.site';
const hosting = new URL(process.env.POLYFINE_ORIGIN || reviewOrigin);
if (!hosting.pathname.endsWith('/')) hosting.pathname += '/';
const indexable = process.env.POLYFINE_INDEXABLE === '1';
const staticPages = process.env.POLYFINE_STATIC_PAGES === '1';
const publicContact = staticPages ? {
  phone:(process.env.POLYFINE_CONTACT_PHONE ?? '').trim(),
  email:(process.env.POLYFINE_CONTACT_EMAIL ?? '').trim(),
  resumeEnabled:false,
} : null;
if (staticPages && (!process.env.POLYFINE_ORIGIN || !/^[^\s@<>,;]+@(?:qq\.com|foxmail\.com)$/i.test(publicContact.email))) {
  throw new Error('静态官网需要配置正式网址和完整的 QQ 联系邮箱。');
}
const outputDir = 'dist';
const assetsDir = `${outputDir}/assets`;
const assetVersion = file => createHash('sha256').update(readFileSync(`src/${file}`)).digest('hex').slice(0, 10);
const styleVersion = assetVersion('site.css');
const scriptVersion = assetVersion('site.js');
const brandName = `${brand.en} ${brand.zh}`;
const englishBrandName = `${brand.en} ${brand.descriptor}`;
const contentStatus = {
  company:['公司资料','Company information'],
  registered:['公开登记资料','Public registration record'],
  category:['登记业务类别','Registered business category'],
  production:['现生产产品','Current production'],
  recruitment:['岗位方向','Career paths'],
};
const esc = (value = '') => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const json = (value) => JSON.stringify(value).replaceAll('<', '\\u003c');
const pairs = (object) => Object.entries(object);
const workflowRoute = 'manufacturing';
const researchRoute = 'manufacturing/research';
const laboratoryRoute = 'manufacturing/laboratory';
const resumeRoute = 'careers/resume';
const resumeTitle = ['填写简历','Complete your application'];
const resumeMethods = {
  attachment:['上传简历','Upload résumé'],
  manual:['手动填写','Enter manually'],
};
const resumeDescription = ['选择意向岗位，上传简历或直接填写经历。','Choose a role and upload your résumé or enter your experience.'];
const productionCatalog = 'products#production-products';
const selectionCatalog = 'products/selection';
const selectionResultsRoute = `${selectionCatalog}/all`;
const selectionCatalogTitle = ['产品查找器','Product finder'];
const selectionGuideTitle = ['选型指南','Material selection guides'];
const selectionResultsTitle = ['全部选型','All material options'];
const selectionCatalogDescription = ['按关键词、基材或应用查找在产产品与材料选型指南。','Find current products and material selection guides by keyword, substrate or application.'];
const catalogProducts = [...productionProducts,...products];
const workflowTitle = ['工艺与验证','Process & validation'];
const researchTitle = ['研发与实验','Research & testing'];
const researchProjectsTitle = ['研发项目','Research projects'];
const publicPatentsTitle = ['公开专利','Public patents'];
const laboratoryTitle = ['实验室设备','Laboratory equipment'];
const laboratoryOverview = `${researchRoute}#lab-equipment`;
const laboratoryGroups = pairs(laboratoryEquipment);
const flameRetardantLinks = [
  ['product/pp-flame-retardant-masterbatch',['查看 PP 阻燃母粒','View PP Flame Retardant Masterbatch']],
  [`${laboratoryRoute}#lab-fire`,['查看燃烧与安全试验设备','View flammability assessment equipment']],
];
const laboratoryDevices = laboratoryGroups.flatMap(([,group])=>group.devices);
const laboratoryDescription = [
  `按用途浏览聚美实验室的 ${laboratoryDevices.length} 项设备与模块。`,
  `Browse ${laboratoryDevices.length} laboratory instruments and modules by use.`,
];
const laboratoryHighlights = {
  mechanical:'E13', flow:'E20', thermal:'E02', analytical:'E10',
  fire:'E01', preparation:'E25', auxiliary:'E27',
};
const laboratoryImage = (id, image) => image ?? `lab-${id.toLowerCase()}.jpg`;
const laboratoryDetailImage = (id, image) => image ?? `lab-detail-${id.toLowerCase()}.webp`;
const laboratoryDeviceAnchor = id => `lab-device-${id.toLowerCase()}`;
const imageFiles = {
  1:'polymer-pellets.webp', 2:'protective-film.webp', 4:'production-line.webp', 5:'materials-lab.webp',
  11:'extruded-profiles.webp', 12:'plastic-components.webp', 14:'extruded-profiles.webp',
  15:'film-layers.webp', 16:'pigment-particles.webp',
  heroPellets:'hero-pellets.webp', heroFilm:'hero-protective-film.webp',
  heroProcess:'hero-moulding.webp',
  exploreProducts:'explore-products.jpg', exploreApplications:'explore-applications.jpg',
  exploreManufacturing:'explore-manufacturing.jpg', exploreServices:'explore-services.jpg',
  aboutMaterials:'about-industrial-extrusion.webp',
  exploreAbout:'explore-about.jpg', exploreCareers:'explore-careers.jpg',
  manufacturingResearch:'manufacturing-research.jpg', manufacturingProcess:'manufacturing-process.jpg',
  manufacturingTesting:'manufacturing-testing.jpg',
  insightFilmSelection:'insights-protective-film-peel.jpg', insightMaterialSelection:'insights-material-selection.jpg',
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
  zoom:'<circle cx="10.7" cy="10.7" r="5.7"/><path d="m15 15 4 4m-11-8.3h5.4m-2.7-2.7v5.4"/>',
  world:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  phone:'<path d="M7 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3l-5-2-1.5 2.5a13 13 0 0 1-8-8L9 8 7 3Z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 13h6m-6 4h6"/>',
  upload:'<path d="M12 15V4m-4 4 4-4 4 4M4 14v6h16v-6"/>',
  pause:'<path d="M9 6v12m6-12v12"/>',
  play:'<path d="m9 6 9 6-9 6V6Z"/>',
  arrowdown:'<path d="M12 4v15m-6-6 6 6 6-6"/>',
  research:'<path d="M9 3h6M10 3v6l-5.1 8.5A2.3 2.3 0 0 0 7 21h10a2.3 2.3 0 0 0 2.1-3.5L14 9V3M8 13h8"/>',
  production:'<path d="M3 21V10l6 4v-4l6 4V4h4l2 17H3Zm4-3h1m4 0h1m4 0h1"/>',
  sales:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12c5.5 3 12.5 3 18 0m-9 1v3"/>',
};
const icon = (name) => `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
const industryNewsTitle = ['行业动态','Industry news'];
const industryNewsRoute = 'insights/industry-news';
const industryNewsArchiveTitle = ['全部行业动态','All industry news'];
const industryNewsArchiveDescription = ['按日期浏览材料、加工与行业标准动态。','Browse materials, processing and industry standards news by date.'];
const industryNewsByDate = [...industryNews].sort((a,b)=>b.date.localeCompare(a.date));
const technicalInsightsTitle = ['技术洞察','Technical insights'];
const productsLabel = ['产品中心','Products'];
const manufacturingLabel = ['研发与制造','R&D & manufacturing'];
const collaborationLabel = ['技术协作','Technical collaboration'];
const collaborationRoute = 'manufacturing#technical-collaboration';
const workflowTitles = {
  selection:['材料选型','Material selection'],
  sampling:['试样与加工','Sampling & processing'],
  validation:['性能验证','Performance validation'],
};
const aboutSectionTitles = {
  company:['企业概况','Company overview'],
  'about-business':['主要业务','Business areas'],
  story:['发展历程与资质','Milestones & credentials'],
  'company-news':['新闻与洞察','News & insights'],
};
const aboutHistoryRoute = 'about/history';
const aboutRegistrationRoute = 'about/registration';
const aboutRegistrationTitle = ['企业登记信息','Company registration'];
const aboutHistoryDescription = ['查看聚美的发展历程、企业资质与公开专利入口。','Explore Polyfine’s milestones, credentials and public patent records.'];
const aboutRegistrationDescription = ['查看芜湖聚美新材料科技有限公司的工商登记信息及主要登记业务。','View the registration and principal registered activities of Wuhu Jumei New Material Technology Co., Ltd.'];
const applicationOverviewTitle = ['应用总览','Application overview'];
const industrialSupportRoute = 'applications/industrial-support';
const industrialSupportTitle = ['工业与配套','Industrial applications'];
const industrialSupportDescription = ['从设备制件、包装物流、建筑建材到定制配套，按用途查看选材与验证要点。','Explore material selection and validation for industrial components, packaging, construction materials and custom projects.'];
const industrialApplicationIds = Object.keys(industrialApplicationNotes);
const applicationOverviewIds = Object.keys(applications).filter(id=>!Object.hasOwn(industrialApplicationNotes,id));
const applicationMenuLinks = (ids) => ids.map(id=>[`applications/${id}`,applications[id].slice(0,2)]);
const menu = [
  { id:'about', title:['关于我们','About us'], sections:[
      {name:['企业信息','Company information'],route:'about',links:[
        ['about#company',aboutSectionTitles.company],
        ['about#about-business',aboutSectionTitles['about-business']],
        [aboutHistoryRoute,aboutSectionTitles.story],
        [aboutRegistrationRoute,aboutRegistrationTitle],
      ]},
      {name:aboutSectionTitles['company-news'],route:'insights',links:[
        ['insights#industry-news',industryNewsTitle],
        ['insights#technical-insights',technicalInsightsTitle],
      ]},
    ] },
  { id:'products', title:productsLabel, relatedSections:['product'], sections:[
      {name:['在产产品','Current products'],route:'products',
        links:productionProducts.map(product=>[`product/${product.id}`,product.name])},
      {name:selectionCatalogTitle,route:selectionCatalog,accent:true,links:[
        [`${selectionCatalog}#material-selection`,selectionGuideTitle],
      ]},
    ] },
  { id:'manufacturing', title:[manufacturingLabel[0],'R&D & Mfg.'], sections:[
      {name:workflowTitle,route:workflowRoute,links:[
        [`${workflowRoute}#workflow-selection`,workflowTitles.selection],
        [`${workflowRoute}#workflow-sampling`,workflowTitles.sampling],
        [`${workflowRoute}#workflow-validation`,workflowTitles.validation],
      ]},
      {name:researchTitle,route:researchRoute,links:[
        [`${researchRoute}#research-projects`,researchProjectsTitle],
        [`${researchRoute}#public-patents`,publicPatentsTitle],
        [laboratoryRoute,laboratoryTitle],
        [`${laboratoryRoute}#lab-fire`,['燃烧与安全试验','Flammability & fire safety']],
      ]},
    ] },
  { id:'applications', title:['应用领域','Applications'], sections:[
      {name:applicationOverviewTitle,route:'applications',links:applicationMenuLinks(applicationOverviewIds)},
      {name:industrialSupportTitle,route:industrialSupportRoute,links:applicationMenuLinks(industrialApplicationIds)},
    ] },
  { id:'careers', title:['招聘专栏','Careers'], sections:[
      {name:contentStatus.recruitment,route:'careers',
        links:pairs(careerAreas).map(([id,area])=>[`careers#career-${id}`,area.name])},
      {name:resumeTitle,route:resumeRoute,accent:true,
        links:pairs(resumeMethods).map(([method,label])=>[`${resumeRoute}?method=${method}`,label])},
    ] },
];

const routes = new Map();
const add = (id, title, desc, render, parents = []) => routes.set(id, {title, desc, render, parents});
const displaySections = new Set(['products','product','manufacturing','applications']);
const isRecruitmentRoute = route => route === 'careers' || route.startsWith('careers/');
const productLink = (id) => `product/${id}`;
const appLink = (id) => `applications/${id}`;
const careerPath = (id) => `careers#career-${id}`;
const productNames = Object.fromEntries(products.map((p)=>[p.id, p.name]));
function pageStatus(route) {
  const [group, id] = route.split('/');
  if (group === 'products' && id) return contentStatus.category;
  if (group === 'product' && productionProducts.some(product=>product.id===id)) return contentStatus.production;
  if (group === 'about') return contentStatus.company;
}
const labels = {
  products:productsLabel, applications:['应用领域','Applications'], manufacturing:manufacturingLabel,
  about:['关于我们','About us'], careers:['招聘专栏','Careers'],
  contact:['联系我们','Contact'], insights:['新闻与洞察','News & insights'],
  search:['搜索','Search'], all:['全部','All'],
};
const titles = {
  products:labels.products, applications:applicationOverviewTitle,
  about:[`关于${brand.zh}`,`About ${brand.en}`], careers:labels.careers, insights:labels.insights,
};
const descriptions = {
  products:['了解聚美在产材料的用途、产品信息和生产现场。','Explore the uses, specifications and production of Polyfine materials.'],
  applications:['从汽车、家电、电子电气与消费电子的典型零部件出发，了解材料的用途和验证方向。','Explore typical parts and material validation in automotive, appliances, electrical equipment and consumer electronics.'],
  workflow:['了解聚美如何从材料选型出发，制备试样并验证性能。','Explore how Polyfine selects materials, prepares specimens and validates performance.'],
  research:['查看聚美的材料研发项目、公开专利和实验室设备。','Explore Polyfine’s materials research, public patents and laboratory equipment.'],
  about:[`${company.legalName}成立于2020年，注册地位于安徽省芜湖市湾沚区。`,`Established in 2020, ${brand.en} is registered in Wanzhi District, Wuhu, Anhui, China.`],
  careers:['了解聚美各团队的岗位方向、职责与任职要求。','Explore career paths, responsibilities and requirements across Polyfine’s teams.'],
  insights:['关注高分子材料、塑料加工和相关标准的行业动态，阅读材料选型与加工指南。','Follow developments in polymer materials, plastics processing and industry standards, and read technical guides.'],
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
    const relativePath = posix.relative(dir, outputPath(page, locale));
    // GitHub Pages serves the same file at both paths, but browsers cache each URL separately.
    const href = staticPages ? (relativePath.replace(/index\.html$/, '') || './') : relativePath;
    return href + suffix;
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
  return `<a class="brand" href="${c.link()}" aria-label="${esc(c.t(`${brandName}首页`, `${brand.en} home`))}"${navigation && !c.route?' aria-current="page"':''} translate="no">
    ${navigation
      ? `<img class="nav-wordmark" src="${c.asset('polyfine-logo-original.png')}" width="675" height="230" alt="">`
      : `<span class="wordmark" aria-hidden="true"><span class="wordmark-latin"><span class="wordmark-lead">${esc(lead)}</span><strong class="wordmark-emphasis">${esc(emphasis)}</strong><span class="wordmark-descriptor">${esc(brand.descriptor)}</span></span><span class="wordmark-zh" lang="zh-CN">${Array.from(brand.zh, character => `<span>${esc(character)}</span>`).join('')}</span></span>`}
  </a>`;
}
function statusBadge(c, label, record = false) {
  return label ? `<span class="content-status${record ? ' content-status-record' : ''}">${esc(c.pick(label))}</span>` : '';
}
function header(c) {
  const {t,pick,link,textLink,route,lang}=c;
  const section = route.split('/')[0];
  return `<a class="skip" href="#main">${t('跳至正文','Skip to content')}</a>
  <header class="site-header site-header--split"><div class="masthead">
    <div class="wrap nav-shell">
      ${wordmark(c, { navigation: true })}
      <nav id="site-nav" aria-label="${t('主导航','Main navigation')}">${menu.map((group)=>{
          const currentSection = group.id===section || group.relatedSections?.includes(section);
          return `
        <details class="nav-group">
          <summary${currentSection?' class="current"':''}><span class="nav-label">${esc(pick(group.title))}</span>${icon('down')}</summary>
          <div class="mega">
            <div class="mega-content">
              ${group.sections.map(({name,route:destination,accent,links})=>`<div class="mega-section">
                <h2${accent?' class="mega-heading-accent"':''}>${textLink(destination,pick(name))}</h2>${links?.length?`
                <ul>${links.map(([url,title])=>`<li><a href="${esc(link(url))}">${esc(pick(title))}</a></li>`).join('')}</ul>`:''}
              </div>`).join('')}
            </div>
          </div>
        </details>`;}).join('')}
        <button class="mobile-contact nav-contact" type="button" data-contact-trigger aria-haspopup="dialog" aria-controls="contact-dialog" hidden>${pick(labels.contact)}${icon('phone')}</button>
      </nav>
      <div class="nav-tools">
        <button type="button" class="nav-tool icon-button" data-open="search-dialog" aria-label="${t('搜索','Search')}">${icon('search')}</button>
        <a class="nav-tool locale" data-locale href="${link(route,lang==='en'?'zh':'en')}" hreflang="${lang==='en'?'zh-CN':'en'}" aria-label="${t('切换至英文','Switch to Chinese')}">${icon('world')}<span>${t('EN','中文')}</span></a>
        <button class="nav-contact" type="button" data-contact-trigger aria-haspopup="dialog" aria-controls="contact-dialog" hidden>${pick(labels.contact)}${icon('phone')}</button>
        <button class="mobile-toggle icon-button" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="${t('打开菜单','Open menu')}" data-menu-toggle>${icon('menu')}${icon('close')}</button>
      </div>
    </div>
    <button type="button" class="navigation-backdrop" hidden tabindex="-1" aria-label="${t('关闭菜单','Close menu')}"></button>
  </div></header>`;
}
function footer(c) {
  const { t,pick,link }=c;
  const displayPage = displaySections.has(c.route.split('/')[0]);
  const companyPages = displayPage ? ['about','insights'] : ['about','insights','careers'];
  const footerGroups = [
    {title:t('产品与技术','Products & technology'), links:['products','applications','manufacturing'].map(route=>[route,labels[route]])},
    {title:displayPage?t('关于聚美','About Polyfine'):t('企业与人才','Company & people'), links:companyPages.map(route=>[route,labels[route]])},
    {title:t('协作与联系','Collaboration & contact'), links:[[collaborationRoute,collaborationLabel]],contact:true},
  ];
  const searchData = [...routes].filter(([route])=>!displayPage || !isRecruitmentRoute(route)).map(([route,page])=>({
    title:[pick(pageStatus(route)),pick(page.title)].filter(Boolean).join(' · '), description:pick(page.desc), href:link(route),
    keywords:route===workflowRoute?pick(manufacturingLabel):catalogProducts.find(p=>productLink(p.id)===route)?.code ?? '',
  }));
  return `<footer class="site-footer"><div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">${wordmark(c)}<p>${t('材料、制品与技术服务','Materials, parts and technical services')}</p></div>
      <nav class="footer-nav" aria-label="${t('页脚导航','Footer navigation')}">
        ${footerGroups.map(({title,links,contact})=>`<div class="footer-nav-group">
          <h2>${title}</h2>
          <ul>${links.map(([route,label])=>`<li><a href="${link(route)}"${route===c.route?' aria-current="page"':''}>${pick(label)}</a></li>`).join('')}${contact?`<li hidden><button type="button" data-contact-trigger aria-haspopup="dialog" aria-controls="contact-dialog">${pick(labels.contact)}</button></li>`:''}</ul>
        </div>`).join('')}
      </nav>
    </div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} <span lang="zh-CN">${esc(company.legalName)}</span></span></div>
  </div></footer>
  <dialog id="contact-dialog" class="contact-dialog" aria-labelledby="contact-dialog-title">
    <div class="contact-card-details">
      <div class="dialog-top"><h2 id="contact-dialog-title">${t('联系我们','Contact us')}</h2><button class="icon-button" type="button" data-close autofocus aria-label="${t('关闭','Close')}">${icon('close')}</button></div>
      <dl class="contact-methods">
        <div data-contact-phone hidden><dt>${t('联系电话','Phone')}</dt><dd><a class="contact-telephone"><bdi></bdi></a></dd></div>
        <div data-contact-email hidden><dt>${t('电子邮箱','Email')}</dt><dd><a class="contact-email"><bdi></bdi></a></dd></div>
      </dl>
    </div>
    <div class="contact-card-actions">
      <a class="button button-solid contact-call" hidden>${icon('phone')}${t('拨打电话','Call now')}</a>
      <a class="button button-outline contact-mail" hidden>${icon('mail')}${t('发送邮件','Send email')}</a>
    </div>
  </dialog>
  <dialog id="search-dialog" class="search-dialog" aria-labelledby="search-title">
    <div class="dialog-top"><h2 id="search-title">${displayPage?t('搜索展示内容','Search site content'):t('全站搜索','Search the site')}</h2><button class="icon-button" type="button" data-close aria-label="${t('关闭','Close')}">${icon('close')}</button></div>
    <label for="site-search">${t('产品、材料、应用或栏目','Product, material, application or page')}</label>
    <div class="search-field">${icon('search')}<input id="site-search" type="search" placeholder="${t('搜索产品、材料或应用领域','Search products, materials or applications')}" autofocus></div>
    <p class="search-status" aria-live="polite"></p><ul class="site-search-results"></ul>
  </dialog>
  <script type="application/json" id="search-index">${json(searchData)}</script>`;
}

function crumbs(c, parents, name) {
  return `<nav class="crumbs" aria-label="${c.t('当前位置','Breadcrumb')}"><a class="crumb-home" href="${c.link()}">${c.t('首页','Home')}</a>${parents.map(([id,title])=>`<span aria-hidden="true">/</span><a href="${c.link(id)}">${esc(c.pick(title))}</a>`).join('')}<span aria-hidden="true">/</span><span aria-current="page">${esc(name)}</span></nav>`;
}
function pageIntro(c, title, {groups = []} = {}) {
  return `<section id="page-intro" class="page-intro"><div class="wrap">${crumbs(c,groups,title)}
    <div class="intro-layout"><h1>${esc(title)}</h1></div>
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
function home(c) {
  const { t,pick,picture,button,textLink }=c;
  const slides = [
    { route:'about', action:['了解聚美','About Polyfine'], title:[['从配方到制品，','From formulation to finished parts,'],['认识聚美。','get to know Polyfine.']],
      tag:['高分子材料与塑料加工','Polymers & plastics processing'], text:['我们从事高分子材料研发与塑料加工，用实验验证材料性能。','We develop and process polymer materials and evaluate how they perform.'], image:'heroPellets' },
    { route:'applications', action:['查看应用领域','Explore applications'], title:[['从制件用途出发，','Start with the part.'],['了解材料如何选用。','See how materials are selected.']],
      tag:['材料应用','Material applications'], text:['从家电外壳、电气部件到中空玻璃暖边条，了解不同制件的选材关注点。','From appliance housings and electrical components to warm-edge spacers, explore what matters when selecting a material.'], image:'heroFilm' },
    { route:'manufacturing', action:['查看研发与制造','Explore R&D and manufacturing'], title:[['让工艺需求，','Turn process needs'],['落实为制造方案。','into production plans.']],
      tag:['研发与制造','R&D & manufacturing'], text:['从材料配方、试样准备到加工与性能检验，了解聚美的研发与制造工作。','See how Polyfine approaches formulation, sample preparation, processing and performance verification.'], image:'heroProcess' },
  ];
  const currentProducts = new Intl.ListFormat(t('zh-CN','en')).format(productionProducts.map(product=>pick(product.name)));
  const features = [
    [productionCatalog,t('在产产品','Current products'),'exploreProducts',currentProducts+t('。','.')],
    ['manufacturing',pick(labels.manufacturing),'exploreManufacturing',t('了解材料研发、加工工艺和实验室验证。','Explore materials development, processing and laboratory validation.')],
    ['applications',pick(labels.applications),'exploreApplications',t('从具体零部件和使用条件了解材料应用。','Explore applications through individual parts and their operating conditions.')],
  ];
  return `<section class="hero" aria-label="${t('首页主题轮播','Homepage highlights')}" aria-roledescription="${t('轮播','carousel')}">
    ${slides.map((slide,i)=>`<article id="hero-slide-${i+1}" class="hero-slide${i===0?' is-active':''}"${i?' inert':''}>
      <div class="hero-art">${picture(slide.image,'',i?'fetchpriority="low"':'fetchpriority="high"')}</div>
      <div class="wrap hero-body"><div class="hero-content">
        <p class="hero-tag">${pick(slide.tag)}</p>
        <${i===0?'h1':'h2'}>${pick(slide.title[0])}<br><em>${pick(slide.title[1])}</em></${i===0?'h1':'h2'}>
        <p class="hero-lead">${pick(slide.text)}</p>
        <div class="actions">${button(slide.route,pick(slide.action),'blush')}</div>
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
  <section class="wrap block home-explore" id="product-finder" aria-labelledby="home-explore-title">
    <h2 id="home-explore-title">${t('走进聚美','Discover Polyfine')}</h2>
    <div class="tiles three">${features.map(([route,name,image,intro])=>tile(c,{route,name,image,intro})).join('')}</div>
  </section>
  <section class="wrap block home-explore home-careers" id="join-polyfine" aria-labelledby="home-careers-title">
    <header class="section-head">
      <h2 id="home-careers-title">${t('加入聚美','Join Polyfine')}</h2>
      ${textLink('careers#roles',t('查看全部岗位方向','Explore all career paths'))}
    </header>
    <div class="tiles three">${pairs(careerAreas).map(([id,area])=>tile(c,{route:careerPath(id),name:pick(area.name),intro:pick(area.description)})).join('')}</div>
  </section>`;
}

function optionList(c, collection, {searchable = false} = {}) {
  return pairs(collection).map(([key,value])=>{
    const searchLabels = searchable ? ` data-search-labels="${esc(value.slice(0,2).join(' '))}"` : '';
    return `<option value="${key}"${searchLabels}>${c.pick(value)}</option>`;
  }).join('');
}
function productShowcase(c) {
  const {pick,picture,t,textLink}=c;
  return `<div class="product-showcase">
    ${pageIntro(c,pick(titles.products))}
    <div class="wrap product-finder-entry" id="material-selection">${textLink(selectionCatalog,pick(selectionCatalogTitle))}</div>
    <section class="wrap block showcase-production" id="production-products">
      ${sectionHead(t('在产产品','Current production'))}
      <div class="showcase-product-grid">
        ${productionProducts.map(product=>{
          const name=pick(product.name);
          return `<details class="showcase-product" name="showcase-products">
            <summary aria-labelledby="showcase-${product.id} showcase-action-${product.id}">
              <h3 class="showcase-product-summary" aria-labelledby="showcase-${product.id}">
                <span class="showcase-product-photo">${picture(product.photos.packaging,'','width="1086" height="1448" loading="lazy"')}</span>
                <span class="showcase-product-copy">
                  <span class="showcase-product-name" id="showcase-${product.id}">${esc(name)}</span>
                  <span class="showcase-product-intro">${esc(pick(product.intro))}</span>
                  <span class="showcase-product-action text-link" id="showcase-action-${product.id}">${t('产品信息与照片','Product information and photos')}${icon('down')}</span>
                </span>
              </h3>
            </summary>
            <div class="showcase-product-details">
              <div class="showcase-product-facts"><h4>${t('产品用途与信息','Product use and specifications')}</h4>
              <p>${esc(pick(product.purpose))}</p>
              ${productionSpecs(c,product)}</div>
              <div class="showcase-product-gallery"><h4>${t('颗粒与生产现场','Pellets and production')}</h4>
              ${productionGallery(c,product)}</div>
              ${textLink(productLink(product.id),t('查看完整产品详情','View full product details'))}
            </div>
          </details>`;
        }).join('')}
      </div>
    </section>
    <section class="wrap block" aria-labelledby="product-research-title">
      <div class="enquiry-band product-research-band">
        <div>
          <h2 id="product-research-title">${t('产品背后的研发与验证','Research and validation behind our products')}</h2>
          <p>${t('从 PP 阻燃母粒出发，了解材料选型和试样验证。','Explore material selection and specimen evaluation through PP flame-retardant masterbatch.')}</p>
        </div>
        <div class="actions">
          ${textLink('manufacturing#flame-retardant-materials',pick(capabilities['flame-retardant-materials']))}
          ${textLink(`${researchRoute}#research-projects`,pick(researchProjectsTitle))}
          ${textLink(laboratoryRoute,pick(laboratoryTitle))}
        </div>
      </div>
    </section>
  </div>`;
}

function catalog(c, category) {
  const { t,pick,link,textLink }=c;
  const current = categories[category];
  const fullResults = c.route === selectionResultsRoute;
  const previewLimit = c.route === selectionCatalog ? 6 : 0;
  const catalogItems=catalogProducts.filter(p=>!category||p.category===category);
  const inProduction = fullResults ? [] : catalogItems.filter(p=>p.photos);
  const selections = catalogItems.filter(p=>!p.photos);
  const shortened = previewLimit > 0 && selections.length > previewLimit;
  const resultCount = shortened
    ? t(`显示 ${previewLimit} 项，共 ${selections.length} 项`, `Showing ${previewLimit} of ${selections.length}`)
    : t(`${selections.length} 项`,`${selections.length} options`);
  const renderRow = (p, index) => {
    const production=Boolean(p.photos);
    const route=productLink(p.id);
    const href=link(route);
    const keywords=[...p.name,p.code,...(materials[p.material]||[]),...categories[p.category].slice(0,2),
      ...(properties[p.property]||[]),...(p.use||[]).flatMap(id=>applications[id].slice(0,2)),...(production?contentStatus.production:[])];
    const filterData = `data-product="${p.id}" data-q="${esc(keywords.join(' '))}" data-family="${categoryFamily[p.category]}" data-material="${p.material||''}" data-use="${p.use?.join(' ')||''}" data-process="${p.process||''}" data-property="${p.property||''}" data-adhesion="${p.adhesion||''}" data-featured="${p.featured?'1':''}"`;
    if (production) return `<li class="product-row" ${filterData}>${textLink(route,esc(pick(p.name)))}</li>`;
    const selectionFacts = [
      [t('基材','Substrate'),pick(materials[p.material])],
      [t('性能方向','Performance focus'),pick(properties[p.property])],
    ].filter(([,value])=>value);
    return `<article class="product-row" ${filterData}${previewLimit && index >= previewLimit ? ' hidden' : ''}>
                <div class="selection-row-copy">
                  <h3><a href="${href}">${esc(pick(p.name))}${icon('right')}</a></h3>
                  ${selectionFacts.length ? `<dl class="selection-facts">${selectionFacts.map(([label,value])=>`<div><dt class="sr-only">${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>` : ''}
                </div>
                <label class="check-label"><input type="checkbox" data-compare="${p.id}" aria-label="${t('对比','Compare')} ${esc(pick(p.name))}"> ${t('对比','Compare')}</label>
              </article>`;
  };
  const summary = selections.map(({id,name,code,material,category,process,use,property,adhesion:adhesionId})=>({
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
    dropdown('family',t('业务方向','Business area'),families,!category),
    dropdown('process',t('加工方式','Processing method'),processes,category!=='films'),
    dropdown('property',t('性能方向','Property'),properties,!['films','feedstock'].includes(category)),
    dropdown('adhesion',t('粘性','Adhesion'),adhesion,category==='films'||!category),
    `<label class="check-label"><input name="featured" type="checkbox" value="1"> ${t('仅显示精选条目','Featured entries only')}</label>`,
  ].join('');
  return `${pageIntro(c,current?pick(current):pick(fullResults ? selectionResultsTitle : selectionCatalogTitle),{
    groups:[['products',labels.products]],
  })}
    <div class="wrap block catalog">
      <form id="product-filters" role="search" aria-label="${pick(selectionCatalogTitle)}">
        <h2 class="catalog-filter-title">${t('筛选条目','Filter entries')}</h2>
        <div class="catalog-primary-filters">
            <div class="filter-keyword">
              <label for="catalog-keyword">${t('关键词','Keyword')}</label>
              <div class="search-field">${icon('search')}<input id="catalog-keyword" name="q" type="search" placeholder="${t('名称、材料或编号','Name, material or code')}">
                <button type="button" class="catalog-field-clear" aria-label="${t('清除关键词','Clear keyword')}" hidden>${icon('close')}</button>
              </div>
            </div>${[
              dropdown('material',t('材料 / 基材','Material / substrate'),materials),
              dropdown('use',t('应用领域','Application'),applications),
            ].join('')}
        </div>
        <details class="more-filters">
          <summary>${t('更多筛选','More filters')}${icon('down')}</summary>
          <div class="catalog-advanced-filters">
            <div class="catalog-refinements">${moreFilters}</div>
            <nav class="category-links" aria-label="${t('条目分类','Catalogue categories')}"><a href="${link(fullResults ? selectionResultsRoute : selectionCatalog)}" ${category?'':'aria-current="page"'}>${t('全部条目','All entries')}</a>
              ${pairs(categories).map(([id,d])=>`<a href="${link('products/'+id)}" ${category===id?'aria-current="page"':''}>${pick(d)}</a>`).join('')}
            </nav>
          </div>
        </details>
        <div class="catalog-filter-summary" data-filter-summary hidden>
          <ul class="active-filters" data-active-filters aria-label="${t('已选筛选条件','Active filters')}"></ul>
          <button type="reset" class="catalog-reset">${t('重置筛选','Reset filters')}</button>
        </div>
      </form>
      <div class="product-list">${inProduction.length ? `
        <section class="catalog-production" id="production-products" aria-labelledby="production-products-title">
          <h2 id="production-products-title">${t('在产产品','Current production')}</h2>
          <ul class="production-list">${inProduction.map(renderRow).join('\n            ')}</ul>
        </section>` : ''}
        <section class="result-list" id="material-selection" aria-labelledby="results-title"${previewLimit ? ` data-preview-limit="${previewLimit}"` : ''}>
          <div class="result-head">
            <div><h2 id="results-title" tabindex="-1">${pick(selectionGuideTitle)}</h2><p data-result-count aria-live="polite">${resultCount}</p></div>
            <div class="catalog-result-actions">${previewLimit ? `
              <a class="catalog-results-link" data-results-link href="${link(selectionResultsRoute)}"${shortened ? '' : ' hidden'}>${t('查看全部选型','View all options')}</a>` : ''}${fullResults ? `
              <a class="catalog-results-link" data-results-link href="${link(selectionCatalog)}">${t('返回查找器','Back to finder')}</a>` : ''}
              <button type="button" class="button button-outline compare-open" data-open="compare-dialog" disabled>${t('对比选型','Compare selections')} <span data-compare-count hidden>0</span></button>
            </div>
          </div>
          <p class="muted" data-compare-status aria-live="polite"></p>
          <div class="selection-list">${selections.map(renderRow).join('\n            ')}</div>
          <div class="empty-state" data-no-products hidden><h3>${t('没有符合条件的选型条目','No matching material options')}</h3><button type="reset" form="product-filters" class="button button-outline">${t('清除筛选','Clear filters')}</button></div>
        </section>
      </div>
    </div>${current?`
    <section class="wrap block related">${sectionHead(t('相关应用','Related applications'))}<div class="tiles three">${[...new Set(catalogItems.flatMap(p=>p.use||[]))].slice(0,3).map((id)=>applicationTile(c,[id,applications[id]])).join('')}</div></section>`:''}
    <dialog id="compare-dialog" class="compare-dialog" aria-labelledby="compare-title"><div class="dialog-top"><h2 id="compare-title">${t('材料选型对比','Compare material options')}</h2><button type="button" class="icon-button" data-close aria-label="${t('关闭','Close')}">${icon('close')}</button></div>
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

function disclosureHeading(tag, title, targetId, headingId = '') {
  const label = esc(title);
  return `<${tag}${headingId ? ` id="${headingId}"` : ''} class="disclosure-heading"><span>${label}</span><button class="disclosure-toggle" type="button" aria-controls="${targetId}" aria-expanded="false" hidden><span>${label}</span>${icon('down')}</button></${tag}>`;
}

function productionSpecs(c,product) {
  return `<dl class="spec-list">${product.details.filter(([,value])=>value).map(([key,value])=>`<div><dt>${esc(c.pick(key))}</dt><dd>${esc(c.pick(value))}</dd></div>`).join('')}</dl>`;
}
function productionGallery(c,product) {
  const {t,pick,picture}=c;
  const name=pick(product.name);
  const information=[
    {photo:product.photos.pellets,label:t('颗粒外观','Pellet close-up'),cropLeft:product.cropPelletsLeft},
    {photo:product.photos.line,label:t('生产出料现场','Discharge during production')},
  ];
  return `<div class="tiles production-gallery">${information.map(({photo,label,cropLeft})=>`<figure>
      <div class="production-photo${cropLeft?' production-photo-crop-left':''}">${picture(photo,esc(`${name} · ${label}`))}</div><figcaption>${label}</figcaption>
    </figure>`).join('')}</div>`;
}
function productionDetail(c,product) {
  const {t,pick,picture,textLink}=c;
  const name=pick(product.name);
  const purposeTitle=t('产品用途','Product use');
  const productionTitle=t('生产过程','Production process');
  const researchTitle=t('研发与验证','Research & validation');
  const {summary,tests,link:[researchPath,researchLink]}=product.research;
  return `${pageIntro(c,name,{
    groups:[['products',labels.products]],
  })}
  ${detailSectionNav(c,[['specs',purposeTitle],['production-gallery',productionTitle],['product-research',researchTitle]])}
  <section class="wrap block production-overview" id="specs" aria-labelledby="production-purpose-title">
    <div>
      <h2 id="production-purpose-title">${purposeTitle}</h2>
      <p class="production-detail-copy">${esc(pick(product.purpose))}</p>
      ${productionSpecs(c,product)}
    </div>
    <figure class="production-pack">${picture(product.photos.packaging,t(`${name}包装`,`${name} packaging`),'width="1086" height="1448" loading="lazy"')}</figure>
  </section>
  <section class="wrap block" id="production-gallery" aria-labelledby="production-process-title">
    <header class="section-head">
      <div><h2 id="production-process-title">${productionTitle}</h2>
      <p class="production-detail-copy">${esc(pick(product.production))}</p></div>
    </header>
    ${productionGallery(c,product)}
  </section>
  <section class="wrap block production-research" id="product-research" aria-labelledby="production-research-title">
    <header class="section-head">
      <div><h2 id="production-research-title">${researchTitle}</h2>
      <p class="production-detail-copy">${esc(pick(summary))}</p></div>
    </header>${tests?`\n    ${validationLinks(c,tests.map(key=>[key]))}`:''}
    <div class="production-detail-links">
      ${textLink(researchPath,pick(researchLink))}
      ${textLink(productionCatalog,t('返回产品展示','Back to the product showcase'))}
    </div>
  </section>`;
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
  return `${pageIntro(c,pick(p.name),{
    groups:[['products',labels.products],[`products/${p.category}`,category.slice(0,2)]],
  })}
  ${detailSectionNav(c,[['specs',t('选型信息','Selection criteria')],...(tests.length?[['selection-validation',t('验证项目','Validation methods')]]:[]),['related-selections',t('相关选型','Related options')]])}
  <div class="wrap block detail-grid" id="specs">
    <section><h2>${t('选型与技术信息','Selection & technical information')}</h2>
      <p class="detail-summary">${esc(pick(p.intro))}</p>
      <dl class="spec-list">${characteristics.map(([key,value])=>`<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>
      <div data-disclosure="mobile">
        ${disclosureHeading('h3',t('需要确认的技术参数','Parameters to confirm'),'selection-parameters')}
        <ul class="checklist" id="selection-parameters">${p.specs.map(item=>`<li>${pick(item)}</li>`).join('')}</ul>
      </div>
      <div class="notice">${t('牌号、技术参数及供货以正式资料为准。','Refer to approved documents for grades, specifications and availability.')}</div>
    </section>
    <aside class="related-aside"><h2>${t('典型应用方向','Relevant applications')}</h2>${p.use.map(id=>textLink(appLink(id),pick(applications[id]))).join('')}${currentProduct?textLink(productLink(currentProduct.id),t(`查看在产产品：${pick(currentProduct.name)}`,`View current product: ${pick(currentProduct.name)}`)):''}</aside>
  </div>${tests.length?`
  <section class="wrap block validation-section" id="selection-validation">${sectionHead(t('验证项目','Validation methods'))}${validationLinks(c,tests.map(key=>[key]))}</section>`:''}
  <section class="wrap block related" id="related-selections">${sectionHead(t('相关材料选型','Related material options'),'',textLink(`products/${p.category}`,t('返回分类','Back to category')))}<div class="tiles three">
    ${related.map(item=>tile(c,{route:productLink(item.id),name:pick(item.name),intro:pick(item.intro)})).join('')}</div>
  </section>`;
}

function applicationLandingPage(c) {
  const {t,pick,link,picture}=c;
  const industrial = c.route === industrialSupportRoute;
  const ids = industrial ? industrialApplicationIds : applicationOverviewIds;
  const title = industrial ? industrialSupportTitle : applicationOverviewTitle;
  const peerRoute = industrial ? 'applications' : industrialSupportRoute;
  const peerTitle = industrial ? applicationOverviewTitle : industrialSupportTitle;
  return `<div class="application-landing">
    ${pageIntro(c,pick(title))}
    <div class="wrap block application-landing-content">
      <div class="application-peer-nav"><a class="application-peer-link" href="${esc(link(peerRoute))}">${esc(pick(peerTitle))}</a></div>
      <div class="application-landing-grid">
        ${ids.map(id=>`<section class="application-landing-item" id="${id}" aria-labelledby="application-${id}-title">
          <a class="application-landing-link" href="${esc(link(appLink(id)))}">
            <figure class="application-landing-image">${picture(applicationImages[id],'','width="960" height="600" loading="lazy" decoding="async"')}</figure>
            <h2 id="application-${id}-title">${esc(pick(applications[id]))}</h2>
          </a>
          <div class="application-landing-copy">
            <p class="application-landing-uses">${esc(applicationParts[id].map(pick).join(t('、',' · ')))}</p>
            <p>${esc(pick(industrialApplicationNotes[id] ?? applications[id].slice(2,4)))}</p>
          </div>
        </section>`).join('\n        ')}
      </div>
    </div>
  </div>`;
}
function applicationDetail(c,id,d) {
  const {t,pick,textLink}=c;
  const related=products.filter(p=>p.use.includes(id)).sort((a,b)=>Number(!!b.featured)-Number(!!a.featured)).slice(0,3);
  const currentProducts=productionProducts.filter(p=>p.use?.includes(id));
  const relatedArticle=pairs(articles).find(([,article])=>article[9]===id);
  const group=Object.hasOwn(industrialApplicationNotes,id)
    ? [industrialSupportRoute,industrialSupportTitle] : ['applications',applicationOverviewTitle];
  return `${pageIntro(c,pick(d),{groups:[group]})}
    ${detailSectionNav(c,[['application-overview',t('应用部位','Typical parts')],['application-validation',t('验证项目','Validation methods')],['application-selection',t('材料选型','Material selection')]])}
    <div class="wrap block application-overview" id="application-overview">
      <figure class="application-detail-photo">${c.picture(applicationDetailImage(id),pick(applicationDetailPhotoAlt[id]),'width="960" height="600"')}</figure>
      <div class="application-overview-copy">
        <p>${esc(pick(d.slice(2,4)))}</p>
        <section data-disclosure="mobile">
          ${disclosureHeading('h2',t('应用部位','Typical parts and uses'),'application-parts')}
          <ul class="checklist" id="application-parts">${applicationParts[id].map(item=>`<li>${esc(pick(item))}</li>`).join('')}</ul>
        </section>
        <section data-disclosure="mobile">
          ${disclosureHeading('h2',t('选型与验证要点','Selection and validation criteria'),'application-criteria')}
          <ul class="checklist" id="application-criteria">${d[c.lang==='en'?6:5].map(item=>`<li>${esc(item)}</li>`).join('')}</ul>
        </section>
      </div>
    </div>
    <section class="wrap block validation-section" id="application-validation">${sectionHead(t('验证项目','Validation methods'))}${validationLinks(c,applicationValidation[id])}</section>
    <section class="wrap block related" id="application-selection">${sectionHead(t('相关材料选型','Related material options'),'',textLink(`${selectionCatalog}?use=${id}`,t('查看全部相关选型','View all material options for this application')))}<div class="tiles three">${related.map(p=>tile(c,{route:productLink(p.id),name:pick(p.name),intro:pick(p.intro)})).join('')}</div></section>${currentProducts.length?`
    <section class="wrap block inline-story">${t('相关在产产品','Related current products')} ${currentProducts.map(p=>textLink(productLink(p.id),pick(p.name))).join('')}</section>`:''}
    ${relatedArticle?`<section class="wrap block inline-story">${c.t('延伸阅读','Further reading')} ${c.textLink(`insights/${relatedArticle[0]}`,c.pick(relatedArticle[1].slice(2,4)))}</section>`:''}`;
}

function researchProjects(c) {
  const {t,pick,textLink}=c;
  return `<details class="manufacturing-resource" name="manufacturing-resources">
    ${researchResourceSummary('research-projects',pick(researchProjectsTitle),t('材料改性、功能材料与试验分析','Polymer modification, functional materials, trials and analysis'))}
    <div class="manufacturing-resource-content research-project-content">
      <div class="research-project-grid">
        ${researchProjectGroups.map(({title,topics},index)=>`<article class="research-project" id="research-project-${index + 1}">
          <h4>${esc(pick(title))}</h4>
          <p>${esc(topics.map(pick).join(t('、', ', ')))}</p>
        </article>`).join('')}
      </div>
      <section class="research-test-methods" aria-labelledby="research-methods-title">
        <h4 id="research-methods-title">${t('试验与分析方向','Trials & analysis')}</h4>
        <dl>
          ${researchTestMethods.map(([method,focus],index)=>`<div id="research-method-${index + 1}">
            <dt>${esc(pick(method))}</dt>
            <dd>${esc(pick(focus))}</dd>
          </div>`).join('')}
        </dl>
      </section>
      ${textLink('#public-patents',pick(publicPatentsTitle))}
    </div>
  </details>`;
}

function researchResourceSummary(id,title,description) {
  return `<summary id="${id}" aria-labelledby="${id}-title">
    <h3 class="manufacturing-resource-summary">
      <span class="manufacturing-resource-title" id="${id}-title">${esc(title)}</span>
      <span class="manufacturing-resource-description">${esc(description)}</span>
      <span class="manufacturing-resource-arrow">${icon('down')}</span>
    </h3>
  </summary>`;
}

function publicPatents(c) {
  const {t,pick,lang}=c;
  const patentUrl = (number) => `https://patents.google.com/patent/${number}/${lang}`;
  return `<details class="manufacturing-resource" name="manufacturing-resources">
    ${researchResourceSummary('public-patents',pick(publicPatentsTitle),t('发明申请、实用新型与专利转让','Invention applications, utility models and patent transfers'))}
    <div class="manufacturing-resource-content">
    <div class="patent-register">
      ${publicPatentGroups.map(({title,dateLabel,records,open})=>`<details class="patent-group" name="manufacturing-patent-groups"${open?' open':''}>
        <summary><span>${esc(pick(title))}<small>${t(`${records.length} 项`,`${records.length} records`)}</small></span>${icon('down')}</summary>
        <ul class="patent-list" role="list">
          ${records.map(([number,date,name,transferRecord])=>`<li class="patent-entry">
            <a class="patent-document" href="${esc(patentUrl(number))}" target="_blank" rel="noopener">
              <div>
                <h4 class="patent-title">${esc(pick(name))}</h4>
                <span class="patent-meta"><span>${number}</span><span>${esc(pick(dateLabel))} <time datetime="${date}">${date}</time></span></span>
              </div>
              ${icon('diagonal')}
            </a>${transferRecord?`<a class="patent-transfer-link" href="${esc(patentUrl(transferRecord))}" target="_blank" rel="noopener" aria-label="${t('查阅转让记录','View transfer record')} ${number}">${t('转让记录','Transfer record')}${icon('diagonal')}</a>`:''}
          </li>`).join('')}
        </ul>
      </details>`).join('')}
    </div>
    </div>
  </details>`;
}

function workflowPage(c) {
  const {t,pick,textLink}=c;
  const capability = (id, ...related) => ({
    id,
    title: capabilities[id].slice(0,2),
    description: capabilities[id].slice(2,4),
    links: related,
  });
  const sections = [
    {id:'research', stage:'workflow-selection', title:workflowTitles.selection, image:'manufacturingResearch',
      description:['从制件用途、基材和成型方式出发，结合壁厚、使用环境与目标性能，确定候选材料和需要验证的项目。','Use the part application, base resin and forming process, along with wall thickness, operating conditions and performance targets, to identify candidate materials and checks.'],
      detailsLabel:['查看选材与配方','Explore material selection and formulation'],
      cards:[capability('materials-development',textLink(`${researchRoute}#research-projects`,pick(researchProjectsTitle)),textLink('applications',t('查看材料应用','Explore material applications')))]},
    {id:'production', stage:'workflow-sampling', title:workflowTitles.sampling, image:'manufacturingProcess',
      description:['根据图纸、样件或目标规格准备挤出和注塑试样，核对关键尺寸、表面状态和装配匹配。','Prepare extrusion and injection-moulded specimens using drawings, reference parts or target specifications. Check key dimensions, surface finish and assembly fit.'],
      detailsLabel:['查看制样与加工方式','Explore specimen preparation and processing'],
      cards:[capability('processing',textLink(productionCatalog,t('查看在产产品','View current products')))]},
    {id:'testing', stage:'workflow-validation', anchor:'quality', title:workflowTitles.validation, image:'manufacturingTesting',
      description:['根据试样和目标性能选择试验方法，记录试验条件和验证结果。','Select methods based on the specimen and performance targets, then record the conditions and results.'],
      detailsLabel:['查看性能检验与质量控制','Explore performance checks and quality control'],
      tests: flameRetardantTests,
      cards:[
      capability('flame-retardant-materials',...flameRetardantLinks.map(([route,label])=>textLink(route,pick(label)))),
      {id:'workflow-quality-control', title:['质量控制','Quality control'],
        description:['围绕来料、加工过程和成品核对关键参数，按约定的试样与检验方案记录验证结果。','Check key parameters for incoming materials, processing and finished products, then document the results against the agreed sampling and inspection plan.'],
        links:[textLink(laboratoryRoute,t('浏览实验室设备','Explore laboratory equipment'))]},
    ]},
  ];
  return `<div class="manufacturing-page">${pageIntro(c,pick(workflowTitle))}
    <section class="wrap manufacturing-workflow" id="technical-collaboration" aria-label="${t('研发与制造流程','R&D and manufacturing process')}">
    ${sections.map(({id,stage,anchor,title,image,description,detailsLabel,tests,cards})=>`<section class="manufacturing-stage" aria-labelledby="${stage}">
    <div class="manufacturing-stage-lead">
      <div class="manufacturing-stage-photo">${c.picture(image)}</div>
      <div class="manufacturing-stage-copy">
        <h2 id="${stage}">${esc(pick(title))}</h2>
        <p>${esc(pick(description))}</p>${tests?`
        <div class="manufacturing-tests" id="flame-retardant-materials">
          <h3>${t('阻燃试验','Flammability assessment')}</h3>
          <ul class="manufacturing-test-list" role="list">${tests.map(test=>`<li>${esc(pick(test))}</li>`).join('')}</ul>
        </div>`:''}
        <details class="manufacturing-overview-section" name="manufacturing-directions">
          <summary id="${id}">${esc(pick(detailsLabel))}${icon('down')}</summary>
          <div class="manufacturing-direction-content"${anchor?` id="${anchor}"`:''}>
            <div class="manufacturing-cards">${[...cards,...(manufacturingExamples[id] ?? [])].map((card,index)=>{
              const detailId = `manufacturing-${id}-detail-${index + 1}`;
              return `<article class="manufacturing-card" data-disclosure="mobile"${card.id && card.id!=='flame-retardant-materials'?` id="${card.id}"`:''}>
              ${disclosureHeading('h3',pick(card.title),detailId)}
              <div id="${detailId}">
                <p>${esc(pick(card.description))}</p>${card.links?.length?`
                <div class="manufacturing-card-links">${card.links.join('')}</div>`:''}
              </div>
              </article>`;}).join('')}</div>
          </div>
        </details>
      </div>
    </div>
    </section>`).join('')}
    </section>
    <div class="wrap manufacturing-peer">${textLink(researchRoute,pick(researchTitle))}</div>
    </div>`;
}

function researchPage(c) {
  const {t,pick,textLink}=c;
  return `<div class="manufacturing-page">${pageIntro(c,pick(researchTitle))}
    <section class="wrap manufacturing-lab-overview" id="lab-equipment" aria-labelledby="manufacturing-lab-title">
      <div>
        <h2 id="manufacturing-lab-title">${t('实验室能力','Laboratory capabilities')}</h2>
        <p>${t('涵盖样品制备、材料性能测定和燃烧安全试验。','Explore sample preparation, materials analysis and flammability assessment.')}</p>
        <div class="manufacturing-lab-links">
          ${textLink(laboratoryRoute,pick(laboratoryTitle))}
          ${textLink(`${laboratoryRoute}#lab-fire`,pick(laboratoryEquipment.fire.title))}
        </div>
      </div>
      <dl class="manufacturing-lab-counts">
        <div><dt>${t('设备分类','Equipment categories')}</dt><dd>${laboratoryGroups.length}</dd></div>
        <div><dt>${t('设备与模块','Instruments & modules')}</dt><dd>${laboratoryDevices.length}</dd></div>
      </dl>
    </section>
    <section class="wrap manufacturing-resources" aria-labelledby="manufacturing-resources-title">
      <h2 id="manufacturing-resources-title">${t('研发资料','Research resources')}</h2>
      <div class="manufacturing-resource-grid">
        ${researchProjects(c)}
        ${publicPatents(c)}
      </div>
    </section>
    <div class="wrap manufacturing-peer">${textLink(workflowRoute,pick(workflowTitle))}</div>
    </div>`;
}
function laboratoryPage(c) {
  const {t,pick}=c;
  // Several detail files were upscaled from small originals. Limit the display of those softer photos.
  const photoMaxEdges = {
    E01:560, E02:560, E04:560, E06:560, E15:560, E17:560, E20:560, E23:560, E32:560, A01:560,
    E05:680, E12:680, E18:680, E37:680, A02:680,
  };
  const deviceFigure = ({id,name,image,detailImage}, featured = false) => {
    const label = pick(name);
    const photo = esc(c.asset(laboratoryImage(id,image)));
    const fullPhoto = esc(c.asset(laboratoryDetailImage(id,detailImage)));
    return `<figure class="lab-equipment-card${featured?' lab-equipment-card--featured':''}" id="${laboratoryDeviceAnchor(id)}" data-equipment-id="${id}">
              <a class="lab-equipment-image" href="${fullPhoto}"${photoMaxEdges[id] ? ` data-photo-max-edge="${photoMaxEdges[id]}"` : ''} aria-label="${esc(t(`放大查看 ${label}照片`,`Enlarge photo of ${label}`))}">
                <img src="${photo}" alt="" loading="lazy" decoding="async">
                <span class="lab-equipment-zoom">${icon('zoom')}</span>
              </a>
              <figcaption><h3>${esc(label)}</h3></figcaption>
            </figure>`;
  };
  return `${pageIntro(c,pick(laboratoryTitle),{groups:[[researchRoute,researchTitle]]})}
    <div class="wrap block lab-directory">
      <p class="lab-directory-count">${t(`${laboratoryDevices.length} 项设备与模块`,`${laboratoryDevices.length} instruments and modules`)}</p>
      <nav class="category-links" aria-label="${t('设备分类','Equipment categories')}">
        ${laboratoryGroups.map(([id,{title}])=>`<a href="#lab-${id}">${esc(pick(title))}</a>`).join('')}
      </nav>
      ${laboratoryGroups.map(([id,{title,devices}])=>{
        const featured = devices.find(device=>device.id===laboratoryHighlights[id]) ?? devices[0];
        return `<section class="lab-equipment-group" id="lab-${id}" aria-labelledby="lab-title-${id}">
          <h2 id="lab-title-${id}">${esc(pick(title))}</h2>
          <div class="lab-equipment-display">
            ${deviceFigure(featured,true)}
            ${devices.filter(device=>device!==featured).map(device=>deviceFigure(device)).join('\n            ')}
          </div>
        </section>`;
      }).join('\n      ')}
    </div>
    <dialog id="lab-photo-dialog" aria-labelledby="lab-photo-title">
      <h2 id="lab-photo-title" hidden></h2>
      <button type="button" class="icon-button" data-close autofocus aria-label="${t('关闭照片','Close photo')}">${icon('close')}</button>
      <img alt="">
    </dialog>`;
}
function aboutPage(c) {
  const {t,pick,textLink,picture}=c;
  const overview = t(
    '芜湖聚美新材料科技有限公司以聚美为品牌，业务涵盖高分子材料研发、塑料加工及相关技术服务。',
    'Wuhu Jumei New Material Technology Co., Ltd. operates under the Polyfine brand and works in polymer development, plastics processing and related technical services.',
  );
  const directory = [
    ['about-business',aboutSectionTitles['about-business'],[
      ['products',labels.products],
      ['manufacturing',labels.manufacturing],
      ['applications',labels.applications],
    ]],
    ['about-more',['了解更多','Explore more'],[
      [aboutHistoryRoute,aboutSectionTitles.story],
      ['insights',labels.insights],
      ['careers#roles',labels.careers],
    ]],
  ];
  return `${pageIntro(c,pick(titles.about))}
    <section class="wrap block about-overview" id="company" aria-labelledby="about-overview-title">
      <div class="about-overview-grid">
        <div class="about-overview-copy">
          <h2 id="about-overview-title">${esc(pick(aboutSectionTitles.company))}</h2>
          <p>${esc(overview)}</p>
          <dl class="about-facts">
            <div><dt>${t('成立日期','Established')}</dt><dd><time datetime="2020-08-06">${esc(pick(company.incorporationDate))}</time></dd></div>
            <div><dt>${t('注册地','Registered location')}</dt><dd>${t('安徽芜湖 · 湾沚区','Wanzhi, Wuhu, Anhui')}</dd></div>
          </dl>
          ${textLink(aboutRegistrationRoute,t('查看企业登记信息','View company registration'))}
        </div>
        <figure class="about-material-image">
          ${picture('aboutMaterials',t('AI 生成的高分子材料挤出生产线','AI-generated view of a polymer extrusion line'),'width="1536" height="1024" fetchpriority="high"')}
        </figure>
      </div>
    </section>
    <nav class="wrap about-directory" aria-label="${t('浏览公司及业务','Explore the company and its business')}">
      ${directory.map(([id,title,links])=>`<div class="about-directory-row" id="${id}">
        <h2>${esc(pick(title))}</h2>
        <ul>${links.map(([path,label])=>`<li>${textLink(path,pick(label))}</li>`).join('')}</ul>
      </div>`).join('')}
    </nav>`;
}
function aboutMilestones(c) {
  const {t,textLink}=c;
  return [
    {year:2020, title:t('在芜湖成立','Established in Wuhu'),
      description:t('公司于 8 月 6 日登记成立。','The company was incorporated on 6 August.'),
      action:textLink(aboutRegistrationRoute,t('查看登记信息','View registration details'))},
    ...company.technologySmeListings.map(({year,batch,number,source})=>({
      year,
      title:t('科技型中小企业入库','Technology-based SME listing'),
      description:t(`列入安徽省当年第 ${batch} 批名单，入库编号 ${number}。`,`Listed in Anhui’s batch ${batch} under registration number ${number}.`),
      action:aboutSourceLink(source,t(`查看 ${year} 年名单`,`View ${year} listing`)),
    })),
    {year:2025, title:t('母粒筛选专利授权公告','Masterbatch screening patent grant'),
      description:t('母粒筛选装置获实用新型授权公告，公告号 CN223115613U。','The masterbatch screening device was published as a utility model grant, CN223115613U.'),
      action:aboutSourceLink('https://patents.google.com/patent/CN223115613U/'+c.lang,t('查看授权公告','View grant publication'))},
    {year:2026, title:t('材料相关发明申请公开','Materials patent applications published'),
      description:t('硅负极材料及其粘结剂相关发明申请公开。','Invention applications concerning silicon anode materials and a related binder were published.'),
      action:textLink(`${researchRoute}#public-patents`,t('查看公开专利','View public patents'))},
  ];
}
function aboutHistoryPage(c) {
  const {t,pick,textLink}=c;
  const {highTechFiling}=company;
  const milestones=aboutMilestones(c);
  return `${pageIntro(c,pick(aboutSectionTitles.story),{groups:[['about',titles.about]]})}
    <section class="wrap block about-story" id="story">
      ${sectionHead(t('发展历程','Milestones'))}
      <div class="about-timeline">
        <div class="about-year-nav" role="navigation" aria-label="${t('按年份浏览发展历程','Browse milestones by year')}">
          ${milestones.map(({year})=>`<a id="year-${year}" href="#milestone-${year}"><span>${year}</span><span class="about-year-dot" aria-hidden="true"></span></a>`).join('')}
        </div>
        <div class="about-timeline-panels">
          ${milestones.map(({year,title,description,action})=>`<article id="milestone-${year}" class="about-timeline-entry">
            <time class="about-timeline-year" datetime="${year}">${year}</time>
            <div class="about-timeline-copy">
              <h3>${esc(title)}</h3>
              <p>${esc(description)}</p>
              ${action}
            </div>
          </article>`).join('')}
        </div>
      </div>
    </section>
    <section class="wrap block about-credential-section" aria-labelledby="about-credentials-title">
        <h2 id="about-credentials-title">${t('企业资质与专利','Credentials & patents')}</h2>
        <div class="about-credentials">
          <article>
            <h3 id="filing-title">${t('高新技术企业备案','High-tech enterprise filing')}</h3>
            <p>${t(
              `列入安徽省 2025 年补充备案高新技术企业名单。证书编号 ${highTechFiling.number}，发证日期 2025 年 12 月 8 日。`,
              `Listed in Anhui’s supplementary 2025 high-tech enterprise filing. Certificate ${highTechFiling.number} was issued on 8 December 2025.`,
            )}</p>
            ${aboutSourceLink(highTechFiling.source,t('查看补充备案名单','View the supplementary filing'))}
          </article>
          <article>
            <h3>${esc(pick(publicPatentsTitle))}</h3>
            <p>${t('查阅材料及加工工艺相关的发明申请公开、实用新型授权公告和专利转让记录。','Read published invention applications, utility model grants and transfer records related to materials and processing.')}</p>
            ${textLink(`${researchRoute}#public-patents`,t('浏览专利目录','Browse the patent register'))}
          </article>
        </div>
    </section>`;
}
function aboutRegistrationPage(c) {
  const {t,pick}=c;
  return `${pageIntro(c,pick(aboutRegistrationTitle),{groups:[['about',titles.about]]})}
      <div class="wrap block company-records">
        <section aria-labelledby="registration-title">
          <h2 id="registration-title">${t('工商登记','Registration details')}</h2>
          <dl class="spec-list">
            <div><dt>${t('登记名称','Registered company name')}</dt><dd lang="zh-CN">${esc(company.legalName)}</dd></div>
            <div><dt>${t('统一社会信用代码','Unified social credit code')}</dt><dd>${esc(company.creditCode)}</dd></div>
            <div><dt>${t('成立日期','Established')}</dt><dd><time datetime="2020-08-06">${esc(pick(company.incorporationDate))}</time></dd></div>
            <div><dt>${t('注册地址','Registered address')}</dt><dd>${esc(pick(company.registrationAddress))}</dd></div>
          </dl>
          ${aboutSourceLink(company.registrationSource,t('查看工商资料','View the registration profile'))}
        </section>
        <section id="business-scope" aria-labelledby="registered-scope-title" data-disclosure="mobile">
          ${disclosureHeading('h2',t('主要登记业务','Principal registered activities'),'business-scope-details','registered-scope-title')}
          <ul class="checklist" id="business-scope-details">${company.registeredScopeSummary.map(line=>`<li>${esc(pick(line))}</li>`).join('')}</ul>
        </section>
      </div>`;
}
function aboutSourceLink(url,label) {
  return `<a class="text-link" href="${esc(url)}">${esc(label)}${icon('diagonal')}</a>`;
}
function industryNewsItems(c,items,{preview = false} = {}) {
  const {t,pick,lang}=c;
  const formatDate=new Intl.DateTimeFormat(lang==='zh'?'zh-CN':'en-GB',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'});
  const heading = preview ? 'h3' : 'h2';
  return `<ul class="industry-news-list${preview?' industry-news-list--preview':''}">${items.map(({date,topic,publisher,title,summary,source}, index)=>{
    const label=pick(title);
    const lead = preview && index===0;
    return `<li${lead?' class="industry-news-lead"':''}>
      <article>
        <a class="industry-news-link" href="${esc(source)}" aria-label="${esc(t(`查看原文 · ${label}`,`Read original · ${label}`))}">
          <div class="industry-news-meta">
            <time datetime="${date}">${formatDate.format(new Date(`${date}T00:00:00Z`))}</time>
            <span>${esc(pick(publisher))}</span>
            <span class="industry-news-topic">${esc(pick(topic))}</span>
          </div>
          <${heading} class="industry-news-headline">${esc(label)}</${heading}>${!preview||lead?`
          <p class="industry-news-summary">${esc(pick(summary))}</p>`:''}${lead?`
          <span class="industry-news-action">${t('查看原文','Read original')}${icon('diagonal')}</span>`:''}
        </a>
      </article>
    </li>`;
  }).join('')}</ul>`;
}
function insightPage(c) {
  const {t,pick,textLink}=c;
  return `${pageIntro(c,pick(titles.insights))}
    <section class="wrap block" id="industry-news">
      ${sectionHead(pick(industryNewsTitle),'',textLink(industryNewsRoute,t('查看全部动态','View all industry news')))}
      ${industryNewsItems(c,industryNewsByDate.slice(0,3),{preview:true})}
    </section>
    <section class="wrap block" id="technical-insights">
      ${sectionHead(pick(technicalInsightsTitle))}
      <div class="tiles technical-insight-grid">${pairs(articles).map(entry=>articleTile(c,entry)).join('')}</div>
    </section>`;
}
function industryNewsPage(c) {
  return `${pageIntro(c,c.pick(industryNewsArchiveTitle),{groups:[['insights',titles.insights]]})}
    <div class="wrap block industry-news-archive">${industryNewsItems(c,industryNewsByDate)}</div>`;
}
function articlePage(c,d) {
  const { t,pick,textLink }=c;
  return `${pageIntro(c,pick(d.slice(2,4)),{groups:[['insights',labels.insights]]})}
    <div class="wrap block detail-grid"><article class="prose">
    <p class="detail-summary">${esc(pick(d.slice(4,6)))}</p>${d[7].map((item,index)=>`<section data-disclosure="mobile">
      ${disclosureHeading('h2',pick(item),`article-detail-${index + 1}`)}
      <p id="article-detail-${index + 1}">${pick(item.slice(2,4))}</p>
    </section>`).join('')}</article>
    <aside class="related-aside"><h2>${t('相关资料','Related reading')}</h2>${textLink(productLink(d[8]),pick(productNames[d[8]]))}${textLink(appLink(d[9]),pick(applications[d[9]]))}</aside></div>`;
}
function careersPage(c) {
  const {t,pick,link,textLink}=c;
  const title = pick(titles.careers);
  const currentProductsLink = [productionCatalog,['了解在产产品','Explore current products']];
  const workLinks = {
    research: [
      currentProductsLink,
      [`${researchRoute}#research-projects`,researchProjectsTitle],
      [laboratoryOverview,['实验室验证','Laboratory validation']],
      [laboratoryRoute,laboratoryTitle],
    ],
    production: [
      currentProductsLink,
      ['manufacturing#production',['试样与加工','Sampling & processing']],
    ],
    sales: [
      ['applications',labels.applications],
      [collaborationRoute,collaborationLabel],
    ],
  };
  const jobCard = job => `<details class="job" id="${job.id}" data-job="${job.id}" data-job-keywords="${esc(pick(job.keywords))}">
              <summary class="job-summary"><span>${esc(pick(job.name))}</span>${icon('down')}</summary>
              <div class="job-detail">
                <div class="job-detail-grid">
                  <div>
                    <h4>${t('岗位职责','Responsibilities')}</h4>
                    <ul>${job.responsibilities.map(item=>`<li>${esc(pick(item))}</li>`).join('')}</ul>
                  </div>
                  <div>
                    <h4>${t('任职要求','Requirements')}</h4>
                    <ul>${job.requirements.map(item=>`<li>${esc(pick(item))}</li>`).join('')}</ul>
                  </div>
                </div>
                <a class="button button-outline job-action" href="${link(`${resumeRoute}?role=${job.id}`)}" aria-label="${esc(`${pick(resumeTitle)} · ${pick(job.name)}`)}">${pick(resumeTitle)}${icon('right')}</a>
              </div>
            </details>`;
  return `${pageIntro(c,title)}
    <section class="wrap block career-roles" id="roles" aria-labelledby="career-results-title">
      <header class="career-heading" id="people">
        <div>
          <h2 id="career-results-title" tabindex="-1">${pick(contentStatus.recruitment)}</h2>
          <p>${t('正式招聘岗位和投递方式以公司发布为准。','Refer to company announcements for current vacancies and application instructions.')}</p>
          ${textLink('about',t('了解聚美','About Polyfine'))}
        </div>
        <form class="career-search" id="career-search" role="search" aria-label="${t('搜索岗位方向','Search career paths')}" hidden>
          <label for="career-keyword" class="sr-only">${t('岗位名称或关键词','Job title or keyword')}</label>
          <div class="career-search-row">
            <div class="search-field career-search-field">${icon('search')}
              <input id="career-keyword" name="q" type="search" autocomplete="off" maxlength="120" placeholder="${t('岗位名称或关键词','Job title or keyword')}" aria-controls="career-results">
              <button type="button" class="career-clear" data-job-clear aria-label="${t('清除关键词','Clear keyword')}" hidden>${icon('close')}</button>
            </div>
            <button type="submit" class="button button-solid">${t('搜索','Search')}</button>
          </div>
        </form>
      </header>
      <p class="career-count" role="status" data-job-count></p>
      <div class="career-results" id="career-results">
        ${pairs(careerAreas).map(([id,area])=>`<div class="career-overview">
        <button class="career-area" id="career-${id}-toggle" type="button" aria-labelledby="career-${id}-name" aria-describedby="career-${id}-description" aria-expanded="false" aria-controls="career-${id}" hidden>
          <span class="career-area-icon">${icon(id)}</span>
          <span class="career-area-copy"><span class="career-area-name" id="career-${id}-name">${esc(pick(area.name))}</span>
          <span class="career-area-description" id="career-${id}-description">${esc(pick(area.description))}</span></span>
          <span class="career-area-arrow">${icon('down')}</span>
        </button>
        <ul class="career-role-preview" role="list">
          ${Object.keys(area.disciplines).map(discipline=>jobs.find(job=>job.area===id && job.discipline===discipline)).filter(Boolean).map(job=>`<li>
            ${textLink(`#${job.id}`,pick(job.name))}
            <p>${esc(pick(job.responsibilities[0]))}</p>
          </li>`).join('')}
        </ul>
        </div>
        <section class="career-panel" id="career-${id}" aria-labelledby="career-${id}-toggle">
          <noscript><p class="career-panel-name">${esc(pick(area.name))}</p></noscript>${workLinks[id]?`
          <div class="career-panel-links">
            ${workLinks[id].map(([route,label])=>textLink(route,pick(label))).join('\n            ')}
          </div>`:''}
          ${pairs(area.disciplines).map(([discipline,name])=>`<section class="career-discipline">
            <h3>${esc(pick(name))}</h3>
            ${jobs.filter(job=>job.area===id && job.discipline===discipline).map(jobCard).join('\n            ')}
          </section>`).join('\n          ')}
        </section>`).join('\n        ')}
        <div class="career-empty" data-job-empty hidden>
          <p>${t('没有匹配的岗位方向。请试试其他关键词，或查看全部方向。','No matching career paths. Try a different keyword or view all paths.')}</p>
          <button type="button" class="button button-outline" data-job-reset>${t('查看全部方向','View all paths')}</button>
        </div>
      </div>
    </section>`;
}

function resumePage(c) {
  const {t,pick,link}=c;
  const email = publicContact?.email ?? '';
  const roleOptions = Object.fromEntries(jobs.map(job=>[job.id,job.name]));
  const educationLevels = {
    secondary:['高中或中专','Secondary or vocational school'],
    associate:['大专','Associate degree'],
    bachelor:['本科','Bachelor’s degree'],
    master:['硕士','Master’s degree'],
    doctorate:['博士','Doctorate'],
    other:['其他','Other'],
  };
  const monthRange = (prefix, addLabel) => {
    const errorId = `resume-${prefix}-dates-error`;
    const monthAttributes = 'type="month" pattern="[0-9]{4}-(0[1-9]|1[0-2])" placeholder="YYYY-MM"';
    return `<div class="form-wide resume-date-range">
      <label>${t('开始月份','Start month')}<input name="${prefix}Start" ${monthAttributes}></label>
      <label>${t('结束月份','End month')}<input name="${prefix}End" ${monthAttributes} aria-describedby="${errorId}"></label>
      <button class="resume-record-add" type="button" data-add-resume-record aria-label="${esc(addLabel)}" title="${esc(addLabel)}">+</button>
      <p class="form-wide resume-field-error" id="${errorId}" aria-live="polite"></p>
    </div>`;
  };
  const repeatableSection = (title, fields) => `<fieldset class="resume-details resume-record-section">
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
  </fieldset>`;
  const educationFields = `<div class="form-grid resume-fields resume-education">
    <label>${t('学校','School')}<input name="educationSchool" maxlength="120"></label>
    <label>${t('专业','Field of study')}<input name="educationMajor" maxlength="120"></label>
    <label>${t('学历','Qualification')}<select name="educationLevel"><option value="">${t('请选择','Select a qualification')}</option>${optionList(c,educationLevels)}</select></label>
    ${monthRange('education',t('添加教育经历','Add education'))}
  </div>`;
  const experienceFields = `<div class="form-grid resume-fields">
    ${monthRange('experience',t('添加工作或实习经历','Add work or internship experience'))}
    <label class="form-wide">${t('工作内容','Work details')}<textarea name="experience" rows="3" maxlength="2000" placeholder="${t('单位、岗位及主要职责','Organisation, role and key responsibilities')}"></textarea></label>
  </div>`;
  return `${pageIntro(c,pick(resumeTitle),{groups:[['careers',labels.careers]]})}
    <div class="wrap block resume-layout">
      <div class="resume-content">
        <p class="resume-notice" id="resume-notice" role="status"${publicContact?'':' hidden'}>
          ${t('在线投递暂未开放。','Online applications are currently closed.')}
          <span class="resume-notice-email"${email?'':' hidden'}>${t('请将简历发送至','Please email your résumé to')} <a${email?` href="mailto:${encodeURIComponent(email).replace('%40','@')}"`:''}>${esc(email)}</a></span>
        </p>
        <noscript>${t('请启用 JavaScript 填写简历。','Enable JavaScript to complete your application.')}</noscript>
        <form id="resume-form" hidden method="post" enctype="multipart/form-data">
          <div class="resume-section">
            <h2><label for="resume-role">${t('意向岗位','Role of interest')} <span aria-hidden="true">*</span></label></h2>
            <select class="resume-role" id="resume-role" name="role" required><option value="">${t('请选择意向岗位','Select a role')}</option>${optionList(c,roleOptions)}</select>
          </div>
          <section class="resume-section" aria-labelledby="resume-personal-title">
            <h2 id="resume-personal-title">${t('基本信息','Personal details')}</h2>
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
          </section>
          <section class="resume-section" aria-labelledby="resume-content-title">
            <h2 id="resume-content-title">${t('简历内容','Résumé')}</h2>
            <div>
              <div class="resume-methods" role="radiogroup" aria-label="${t('简历填写方式','Résumé entry method')}">
                ${pairs(resumeMethods).map(([method,label])=>`<label><input class="sr-only" type="radio" name="resumeMethod" value="${method}"${method==='attachment'?' checked':''}><span>${esc(pick(label))}</span></label>`).join('\n                ')}
              </div>
              <div class="resume-attachment">
                <div class="resume-file-panel">
                  <div class="resume-file-info">
                    <span class="resume-file-icon">${icon('file')}</span>
                    <div>
                      <p class="resume-file-name" id="resume-file-name" role="status"></p>
                      <p class="resume-file-drop-hint">${t('将简历拖到此处','Drop your résumé here')}</p>
                      <p id="resume-attachment-help">${t('PDF 或 Word（.doc、.docx），不超过 5 MB','PDF or Word (.doc, .docx), up to 5 MB')}</p>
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
                ${repeatableSection(t('教育背景','Education'),educationFields)}
                ${repeatableSection(t('工作或实习经历','Work or internship experience'),experienceFields)}
                <fieldset class="resume-details">
                  <legend>${t('项目与技能','Projects and skills')}</legend>
                  <div class="form-grid resume-fields">
                    <label>${t('项目经历','Project experience')}<textarea name="projects" rows="3" maxlength="2000" placeholder="${t('项目名称、承担的工作和成果，课程项目也可以','Project, your contributions and outcomes. Coursework counts.')}"></textarea></label>
                    <label>${t('技能与证书','Skills and certifications')}<textarea name="skills" rows="3" maxlength="1800" placeholder="${t('专业软件、实验技能、语言能力或资格证书','Software, laboratory skills, languages or certifications')}"></textarea></label>
                    <label class="form-wide">${t('其他（选填）','Other information (optional)')}<textarea name="other" rows="2" maxlength="1800" placeholder="${t('可补充获奖情况、志愿经历或作品链接','Awards, volunteering or portfolio links')}"></textarea></label>
                  </div>
                </fieldset>
              </fieldset>
            </div>
          </section>
          <div class="resume-inset resume-actions">
            <div class="actions">
              <button class="button button-solid" type="submit" disabled>${t('投递简历','Submit application')}${icon('right')}</button>
              <a class="text-link" href="${link('careers#roles')}">${icon('left')}${t('返回岗位列表','Back to career paths')}</a>
            </div>
            <p class="resume-status" role="status" tabindex="-1"></p>
          </div>
        </form>
      </div>
    </div>`;
}

add('', ['从材料出发，让制造更进一步','Materials that take manufacturing further'], [`${brandName}聚焦塑料材料、保护膜、制品与技术服务。`,`${brand.en} focuses on plastic materials, protective films, parts and technical services.`],home);
add('products',titles.products,descriptions.products,productShowcase);
add(selectionCatalog,selectionCatalogTitle,selectionCatalogDescription,c=>catalog(c),[['products',labels.products]]);
add(selectionResultsRoute,selectionResultsTitle,selectionCatalogDescription,c=>catalog(c),[['products',labels.products]]);
for(const [id,d] of pairs(categories)) add(`products/${id}`,d.slice(0,2),d.slice(2,4),c=>catalog(c,id),[['products',labels.products]]);
for(const p of products) add(productLink(p.id),p.name,p.intro,c=>productDetail(c,p),[['products',labels.products],[`products/${p.category}`,categories[p.category].slice(0,2)]]);
for(const product of productionProducts) add(productLink(product.id),product.name,product.intro,c=>productionDetail(c,product),[['products',labels.products],[`products/${product.category}`,categories[product.category].slice(0,2)]]);
add('applications',titles.applications,descriptions.applications,applicationLandingPage);
add(industrialSupportRoute,industrialSupportTitle,industrialSupportDescription,applicationLandingPage);
for(const [id,d] of pairs(applications)) add(appLink(id),d.slice(0,2),d.slice(2,4),c=>applicationDetail(c,id,d),[['applications',labels.applications]]);
add(workflowRoute,workflowTitle,descriptions.workflow,workflowPage);
add(researchRoute,researchTitle,descriptions.research,researchPage);
add(laboratoryRoute,laboratoryTitle,laboratoryDescription,laboratoryPage,[[researchRoute,researchTitle]]);
add('about',titles.about,descriptions.about,aboutPage);
add(aboutHistoryRoute,aboutSectionTitles.story,aboutHistoryDescription,aboutHistoryPage,[['about',titles.about]]);
add(aboutRegistrationRoute,aboutRegistrationTitle,aboutRegistrationDescription,aboutRegistrationPage,[['about',titles.about]]);
add('insights',titles.insights,descriptions.insights,insightPage);
add(industryNewsRoute,industryNewsArchiveTitle,industryNewsArchiveDescription,industryNewsPage,[['insights',titles.insights]]);
for(const [id,d] of pairs(articles)) add(`insights/${id}`,d.slice(2,4),d.slice(4,6),c=>articlePage(c,d),[['insights',labels.insights]]);
add('careers',titles.careers,descriptions.careers,careersPage);
add(resumeRoute,resumeTitle,resumeDescription,resumePage,[['careers',labels.careers]]);

function aboutLegacyNavigation(c) {
  const anchors = {
    story:`${aboutHistoryRoute}#story`,
    'about-credentials-title':`${aboutHistoryRoute}#about-credentials-title`,
    'filing-title':`${aboutHistoryRoute}#filing-title`,
    'registration-title':`${aboutRegistrationRoute}#registration-title`,
    'business-scope':`${aboutRegistrationRoute}#business-scope`,
    'registered-scope-title':`${aboutRegistrationRoute}#registered-scope-title`,
    'company-news':'insights#industry-news',
    'join-polyfine':'careers#roles',
  };
  for (const {year} of aboutMilestones(c)) {
    const anchor = `milestone-${year}`;
    anchors[anchor] = anchors[`year-${year}`] = `${aboutHistoryRoute}#${anchor}`;
  }
  return movedSectionNavigation(c,anchors);
}

function movedSectionNavigation(c,anchors) {
  const destinations = Object.fromEntries(pairs(anchors).map(([anchor,route])=>[anchor,c.link(route)]));
  return `<script>
{
  const movedSections = ${json(destinations)};
  function openMovedSection() {
    const anchor = location.hash.slice(1);
    if (!Object.hasOwn(movedSections, anchor)) return;
    const target = new URL(movedSections[anchor], location.href);
    target.search = location.search;
    location.replace(target.href);
  }
  openMovedSection();
  window.addEventListener('hashchange', openMovedSection);
}
</script>`;
}

function manufacturingLegacyNavigation(c) {
  const anchors = [
    'lab-equipment', 'manufacturing-lab-title', 'manufacturing-resources-title', 'research-projects',
    'public-patents', 'research-projects-title', 'public-patents-title', 'research-methods-title',
    ...researchProjectGroups.map((_,index)=>`research-project-${index + 1}`),
    ...researchTestMethods.map((_,index)=>`research-method-${index + 1}`),
  ];
  return movedSectionNavigation(c,Object.fromEntries(anchors.map(anchor=>[anchor,`${researchRoute}#${anchor}`])));
}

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
<meta name="theme-color" content="#f7f1f4">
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
<link rel="stylesheet" href="${c.asset('site.css')}?v=${styleVersion}">
<link rel="expect" href="#${route?'page-intro':'hero-slide-1'}" blocking="render" media="(prefers-reduced-motion: no-preference)">
${route==='products'?`<script>
{
  const params = new URLSearchParams(location.search);
  const filters = ['q', 'family', 'material', 'use', 'process', 'property', 'adhesion', 'featured'];
  if (filters.some(key => params.has(key) || params.has(key + '-text'))) {
    location.replace(${json(c.link(selectionCatalog))} + location.search + location.hash);
  }
}
</script>`:''}
${route==='about'?aboutLegacyNavigation(c):''}
${route===workflowRoute?manufacturingLegacyNavigation(c):''}
${route==='applications'?movedSectionNavigation(c,Object.fromEntries(industrialApplicationIds.map(id=>[id,`${industrialSupportRoute}#${id}`]))):''}
${publicContact?`<script id="static-website-config" type="application/json">${json(publicContact)}</script>`:''}
<script src="${c.asset('site.js')}?v=${scriptVersion}" defer></script>${route===aboutHistoryRoute?`\n<script src="${c.asset('about-timeline.js')}" defer></script>`:''}
<title>${esc(title)}</title>
</head>
<body id="top"${route ? '' : ' class="home-page"'}>
${header(c)}<main id="main" tabindex="-1">${page.render(c)}</main>${footer(c)}
</body></html>`;
}
for(const [route,page] of routes) {
  for(const lang of ['zh','en']) {
    const file=`${outputDir}/${outputPath(route,lang)}`;
    mkdirSync(dirname(file),{recursive:true});
    writeFileSync(file,pageDocument(route,lang,page));
  }
}
function writeRedirect(c,destination,title) {
  const file=`${outputDir}/${outputPath(c.route,c.lang)}`;
  const href=c.link(destination);
  mkdirSync(dirname(file),{recursive:true});
  writeFileSync(file,`<!doctype html>
<html lang="${c.t('zh-CN','en')}"><head><meta charset="utf-8">
<meta name="robots" content="noindex, follow">
<meta http-equiv="refresh" content="0; url=${esc(href)}">
<link rel="canonical" href="${esc(canonical(destination.split('#')[0],c.lang))}">
<title>${esc(c.pick(title))}</title>
<script>location.replace(${json(href)});</script></head>
<body><a href="${esc(href)}">${esc(c.pick(title))}</a></body></html>`);
}

for (const lang of ['zh','en']) {
  writeRedirect(context('contact',lang),'about#contact',labels.contact);

  const c=context('services',lang);
  const file=`${outputDir}/${outputPath('services',lang)}`;
  const destination=c.link(collaborationRoute);
  const legacySections={selection:'workflow-selection',development:'workflow-sampling',support:'workflow-validation',trade:'workflow-selection'};
  mkdirSync(dirname(file),{recursive:true});
  writeFileSync(file,`<!doctype html>
<html lang="${c.t('zh-CN','en')}"><head><meta charset="utf-8">
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${esc(canonical('manufacturing',lang))}">
<title>${esc(c.pick(manufacturingLabel))}</title>
<script>
  const legacySections = ${json(legacySections)};
  const anchor = location.hash.slice(1);
  location.replace(Object.hasOwn(legacySections,anchor)
    ? ${json(c.link('manufacturing'))} + '#' + legacySections[anchor]
    : ${json(destination)});
</script></head>
<body><a href="${esc(destination)}">${esc(c.pick(manufacturingLabel))}</a></body></html>`);
}
for(const file of ['site.css','site.js','about-timeline.js','favicon.svg','polyfine-logo-original.png']) copyFileSync('src/'+file,`${assetsDir}/${file}`);
const laboratoryPhotos = laboratoryDevices.flatMap(({id,image,detailImage}) => [laboratoryImage(id,image), laboratoryDetailImage(id,detailImage)]);
for (const filename of new Set([...Object.values(imageFiles),...Object.values(applicationImages),...Object.keys(applications).map(applicationDetailImage),...productionProducts.flatMap(product=>Object.values(product.photos)),...laboratoryPhotos])) {
  if (!readFileSync(`${assetsDir}/${filename}`).length) throw new Error(`Empty image: ${filename}`);
}
writeFileSync(`${outputDir}/robots.txt`,`User-agent: *\n${indexable?'Allow: /':'Disallow: /'}\n${indexable?'Sitemap: '+new URL('sitemap.xml',hosting)+'\n':''}`);
writeFileSync(`${outputDir}/sitemap.xml`,`<?xml version="1.0" encoding="utf-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...routes.keys()].flatMap(route=>['zh','en'].map(lang=>`<url><loc>${esc(canonical(route,lang))}</loc></url>`)).join('')}</urlset>\n`);
console.log(`Built ${routes.size} routes in both languages.`);
