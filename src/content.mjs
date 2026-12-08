// Content shared by the Chinese and English static pages.
export const brand = { zh: '聚美', en: 'Polyfine', descriptor: 'New Materials', email: '', whatsapp: '', wechat: '' };
export const company = {
  legalName: '芜湖聚美新材料科技有限公司',
  incorporationDate: ['2020年8月6日', '6 August 2020'],
  registrationAddress: ['安徽省芜湖市湾沚区安徽新芜经济开发区红杨路18号', 'No. 18 Hongyang Road, Anhui Xinwu Economic Development Zone, Wanzhi District, Wuhu, Anhui, China'],
  creditCode: '91340221MA2W31DR20',
  registeredScopeSummary: [
    ['塑料粒子、塑料制品和保护膜相关研发、加工、销售及技术咨询与服务。', 'Research and development, processing, sales and related technical services for plastic pellets, plastic products and protective films.'],
    ['包装材料加工和销售，以及塑料原料、助剂、染料与颜料销售。', 'Processing and sale of packaging materials, and sale of plastic feedstock, additives, dyes and pigments.'],
    ['货物或技术进出口。', 'Import and export of goods or technology.'],
  ],
  registrationSource: 'https://m.yupao.com/qiye/s-exg2d9znlbeq.html',
  technologySmeListings: [
    {
      year: 2023,
      batch: 9,
      number: '2023340221A0027258',
      source: 'https://qccdata.qichacha.com/TechnologyCompany/38b4c77a75df278b9e27b2cd39d38a51.pdf#page=80',
    },
    {
      year: 2024,
      batch: 1,
      number: '2024340221A0002984',
      source: 'https://www.sme.com.cn/api/pub/download/file/sme_file_1727066844763.pdf#page=140',
    },
  ],
  highTechFiling: {
    number: 'GR202534007187',
    source: 'https://m.sme-gov.cn/anhui/news/165765.html',
  },
};
export const categories = {
  pellets: ['塑料粒子', 'Plastic pellets', '经营范围涵盖塑料粒子研发、加工及销售。询盘可提供目标制品、加工方式及所需性能。', 'The business scope covers R&D, processing and sale of plastic pellets. Share the intended part, process and required properties when enquiring.', 1],
  parts: ['塑料制品', 'Plastic products', '经营范围涵盖塑料制品研发、加工及销售。可提供图纸、样件及装配要求，便于确认加工需求。', 'The business scope covers R&D, processing and sale of plastic products. Drawings, samples and assembly requirements help define the job.', 12],
  films: ['保护膜', 'Protective films', '经营范围涵盖保护膜研发、加工及销售。选型可从被贴材料、使用时间、膜厚和剥离要求开始。', 'The business scope covers R&D, processing and sale of protective films. Start with the substrate, protection period, thickness and removal requirements.', 2],
  packaging: ['包装材料', 'Packaging materials', '经营范围涵盖包装材料加工及销售。可结合包装形式、包材尺寸与储运条件沟通。', 'The business scope covers processing and sale of packaging materials. Share the pack format, dimensions and transport or storage conditions.', 2],
  feedstock: ['塑料原料', 'Plastic feedstock', '经营范围涵盖塑料原料销售。询盘可提供已有牌号、配方要求或目标制品。', 'The business scope includes sale of plastic feedstock. Share an existing grade, formulation requirements or information about the intended part.', 1],
  additives: ['塑料助剂', 'Plastic additives', '经营范围涵盖塑料助剂销售。选型可从基材、加工条件和希望改善的性能开始。', 'The business scope includes sale of plastics additives. Start with the base resin, processing conditions and the property you want to improve.', 15],
  colors: ['染料与颜料', 'Dyes & pigments', '经营范围涵盖染料与颜料销售。可提供目标色样、基材和加工温度，以便沟通着色需求。', 'The business scope includes sale of dyes and pigments. Share a target swatch, substrate and processing temperature when discussing colour requirements.', 16],
};

export const applications = {
  automotive: ['汽车零部件', 'Automotive components', '从内饰、外饰与功能件的装配条件出发，评估改性 PP 的刚韧平衡、成型收缩及使用环境要求。', 'Assess the stiffness–toughness balance, mould shrinkage and service conditions of modified PP for trim and functional parts.', 14,
    ['明确部件壁厚、装配公差和使用温度', '按部件位置确认冲击、耐候或阻燃要求', '用试件核对收缩、翘曲和装配表现'], ['Define wall thickness, tolerances and service temperature', 'Set impact, weathering or flammability requirements by part location', 'Check shrinkage, warpage and fit on trial parts']],
  appliances: ['家用电器', 'Home appliances', '围绕家电外壳、内衬和功能件，按部件位置评估阻燃、耐热、韧性和外观要求。', 'Assess flammability, heat resistance, toughness and appearance for appliance housings, liners and functional parts.', 12,
    ['区分外观件、内衬和靠近热源的部件', '明确目标壁厚、工作温度及阻燃试验条件', '用试样确认表面质感、色差、收缩和变形'], ['Distinguish visible parts, liners and components near heat sources', 'Define wall thickness, operating temperature and flammability assessment conditions', 'Check surface finish, colour, shrinkage and distortion on samples']],
  electrical: ['电子电气', 'Electrical & electronic equipment', '面向电气外壳、端子罩和绝缘支撑件，按部件用途评估阻燃材料与加工条件。', 'Evaluate flame-retardant materials and processing conditions for enclosures, terminal covers and insulating supports.', 12,
    ['确认基材、试样厚度及目标阻燃要求', '按部件用途确定燃烧、氧指数或灼热丝试验条件', '核对耐热、尺寸稳定性及绝缘要求'], ['Confirm the base resin, sample thickness and flammability requirements', 'Define burning, oxygen index or glow-wire trial conditions by part function', 'Review heat resistance, dimensional stability and insulation requirements']],
  electronics: ['消费电子与表面保护', 'Consumer electronics & surface protection', '围绕电子外壳、透明盖件和装配防护，评估注塑材料外观、色差及保护膜的贴合与剥离表现。', 'Evaluate moulded finish, colour variation and film adhesion or peel behaviour for electronic housings, clear covers and assembly protection.', 12,
    ['明确外壳材料、纹理和目标色样', '按盖件用途确认透光率、雾度或外观要求', '在实际表面验证贴合、剥离与残胶'], ['Define the housing material, texture and target colour', 'Set transmission, haze or appearance requirements for covers', 'Verify film adhesion, peel and residue on the actual surface']],
  industrial: ['工业制件', 'Industrial components', '面向设备外壳、支架和周转制件，根据载荷、加工方式与使用环境评估材料。', 'Select materials for equipment housings, brackets and reusable handling parts based on loads, processing and service conditions.', 4,
    ['明确部件受力、使用温度和加工方式', '按图纸核对关键尺寸与装配公差', '结合试件评估增强、增韧和加工流动性'], ['Define loads, operating temperature and processing method', 'Review critical dimensions and assembly tolerances against drawings', 'Assess reinforcement, toughness and flow on trial parts']],
  packaging: ['包装与物流', 'Packaging & logistics', '围绕周转容器、包装薄膜及表面防护，按承载、摩擦和加工要求选材。', 'Select materials for reusable containers, packaging films and surface protection based on loads, friction and processing needs.', 2,
    ['确认承载、尺寸和使用周转条件', '明确薄膜厚度、滑爽性和加工要求', '按实际包装与运输条件验证试样'], ['Define loads, dimensions and handling conditions', 'Specify film thickness, slip and converting requirements', 'Check samples under actual packaging and transit conditions']],
  building: ['建筑建材', 'Construction materials', '面向型材、板材及中空玻璃暖边条等配套用途，评估材料、粘结和加工适配性。', 'Assess material, bonding and processing requirements for profiles, sheets and insulating-glass warm-edge spacers.', 11,
    ['确认基材、截面尺寸和粘结界面', '结合使用环境明确耐候、温度或燃烧要求', '核对挤出条件及安装尺寸'], ['Confirm the substrate, cross-section and bonding interface', 'Set weathering, temperature or fire requirements for the service conditions', 'Review extrusion conditions and installation dimensions']],
  custom: ['定制与配套', 'Custom projects', '按零件图、目标样件或性能要求讨论配方、打样和验证。', 'Discuss formulation, sampling and validation using drawings, target parts or performance requirements.', 5,
    ['提供图纸、样件、基材或目标色样', '明确关键性能、使用环境和成型方式', '商定试样尺寸、试验项目和验收指标'], ['Share drawings, samples, the base resin or a colour swatch', 'Define critical properties, exposure and moulding method', 'Agree specimen dimensions, assessment methods and acceptance criteria']],
};

export const applicationParts = {
  automotive: [['内饰饰板与饰盖', 'Interior trim panels and covers'], ['外饰盖件', 'Exterior covers'], ['支架与功能件', 'Brackets and functional parts']],
  appliances: [['家电外壳与面板', 'Appliance housings and panels'], ['内衬与风道件', 'Liners and air duct parts'], ['电机与电气部件罩壳', 'Motor and electrical covers']],
  electrical: [['电气外壳', 'Electrical enclosures'], ['端子防护罩', 'Terminal covers'], ['绝缘支撑件', 'Insulating supports']],
  electronics: [['消费电子外壳', 'Consumer electronics housings'], ['透明盖件', 'Clear covers'], ['装配与运输保护膜', 'Assembly and transit protection films']],
  industrial: [['设备罩壳', 'Equipment covers'], ['支架与支撑件', 'Brackets and supports'], ['周转制件', 'Reusable handling parts']],
  packaging: [['周转容器', 'Reusable containers'], ['包装薄膜', 'Packaging films'], ['临时表面防护', 'Temporary surface protection']],
  building: [['中空玻璃暖边条', 'Insulating-glass warm-edge spacers'], ['挤出型材', 'Extruded profiles'], ['板材表面防护', 'Sheet surface protection']],
  custom: [['功能母粒配方', 'Functional masterbatch formulations'], ['着色与配色', 'Colouring and colour matching'], ['定制塑料部件', 'Custom plastic parts']],
};

export const industrialApplicationNotes = {
  industrial: [
    '装配孔、卡扣和支撑面需要同时考虑载荷、温度和公差。对反复搬运或可能碰撞的部件，可结合试件核对尺寸与抗冲击表现。',
    'Consider loads, temperature and tolerances together for mounting holes, clips and supports. Use trial parts to check fit and impact behaviour where repeated handling or knocks are expected.',
  ],
  packaging: [
    '周转箱重点核对堆码和反复搬运条件。托盘缠绕膜还要结合货物棱角、膜厚与运输方式，检查耐穿刺和载荷稳定性。',
    'Check stacking and repeated handling conditions for reusable crates. For pallet stretch wrap, consider load edges, film thickness and transit conditions when checking puncture resistance and load stability.',
  ],
  building: [
    '户外型材可结合日照和温度变化核对外观与尺寸。暖边间隔条需匹配中空玻璃的截面尺寸，并核对与密封材料的粘结界面。',
    'Check how sunlight and temperature changes affect the finish and dimensions of outdoor profiles. Match warm-edge spacers to the insulating glass cross-section and review compatibility with the sealant.',
  ],
  custom: [
    '从图纸、样件或色样确定装配、外观和性能要求。打样时记录基材、配方和加工条件，便于比较调整前后的制件表现。',
    'Use drawings, part samples or colour swatches to define fit, appearance and performance requirements. Record the base resin, formulation and processing conditions so trial parts can be compared after changes.',
  ],
};

export const applicationDetailPhotoAlt = {
  automotive: ['注塑车门内饰板及其卡扣和加强筋', 'Moulded interior door trim with clips and reinforcing ribs'],
  appliances: ['家电导风壳体与风道格栅', 'Appliance air duct housing and grille'],
  electrical: ['电气端子防护罩与塑料绝缘支撑件', 'Electrical terminal cover and insulating supports'],
  electronics: ['消费电子设备的注塑后壳与透明盖件', 'Moulded consumer electronics back housing and transparent cover'],
  industrial: ['带加强筋和安装孔的注塑支撑托架', 'Moulded support bracket with reinforcing ribs and mounting holes'],
  packaging: ['塑料周转箱的堆码卡位、加强筋和提手', 'Reusable plastic crate with stacking lugs, reinforcing ribs and handle'],
  building: ['聚合物暖边间隔条试样及角接件', 'Polymer warm-edge spacer samples and a corner connector'],
  custom: ['带定位柱和卡扣的定制注塑组件试样', 'Custom moulded component samples with locating posts and clips'],
};

export const materialValidationTests = {
  impact: ['E09', '摆锤冲击试验', 'Pendulum impact measurement'],
  weathering: ['E33', '紫外线耐候试验', 'UV weathering assessment'],
  heat: ['E02', '热变形温度测定', 'Heat deflection temperature measurement'],
  burning: ['E01', '水平与垂直燃烧试验', 'Horizontal and vertical flammability assessment'],
  oxygen: ['E08', '氧指数测定', 'Oxygen index measurement'],
  glow: ['E23', '灼热丝试验', 'Glow-wire method'],
  optics: ['E21', '透光率与雾度测定', 'Transmittance and haze measurement'],
  flow: ['E19', '熔体质量流动速率测定', 'Melt mass-flow rate measurement'],
  tensile: ['E12', '拉伸性能试验', 'Tensile property measurement'],
  smoke: ['E22', '建材烟密度测定', 'Smoke density measurement for building materials'],
};

export const applicationValidation = {
  automotive: [
    ['impact', '比较饰板和支架材料在目标温度下的抗冲击表现。', 'Compare impact behaviour of trim and bracket materials at the target temperature.'],
    ['weathering', '针对外饰件记录紫外老化前后的外观变化。', 'Track appearance changes in exterior trim before and after UV exposure.'],
  ],
  appliances: [
    ['heat', '比较靠近热源的风道或外壳候选材料的耐热性。', 'Compare heat resistance of candidate resins for ducts or housings near heat sources.'],
    ['burning', '按部件所在位置和目标壁厚确认试样的燃烧表现。', 'Check flammability at the target wall thickness for the part location.'],
  ],
  electrical: [
    ['burning', '对照端子保护件和电气外壳的目标厚度检验燃烧表现。', 'Check flammability at the target thickness of terminal covers and electrical enclosures.'],
    ['oxygen', '在相同制样条件下比较不同配方维持燃烧所需的氧浓度。', 'Compare the oxygen concentration needed to sustain burning in specimens prepared under the same conditions.'],
    ['glow', '按电气部件用途确认试样受规定热源作用时的表现。', 'Evaluate how specimens respond to the specified heat source for the electrical application.'],
  ],
  electronics: [
    ['optics', '比较透明盖片及薄膜在目标厚度下的透光和雾度。', 'Compare transmission and haze of clear covers and films at the target thickness.'],
    ['impact', '核对外壳候选材料的抗冲击表现。', 'Check impact behaviour of candidate housing materials.'],
  ],
  industrial: [
    ['tensile', '比较支架和罩壳候选材料的拉伸强度及伸长率。', 'Compare tensile strength and elongation of candidate materials for brackets and housings.'],
    ['impact', '针对周转和装配中的碰撞工况比较试样的抗冲击表现。', 'Compare impact behaviour for expected handling and assembly conditions.'],
  ],
  packaging: [
    ['tensile', '按薄膜加工方向与使用要求比较拉伸强度和伸长率。', 'Compare film tensile strength and elongation by processing direction and end-use requirements.'],
    ['flow', '在相同试验条件下比较挤出或注塑基材的熔体流动性。', 'Compare melt flow of extrusion or injection-moulding resins under the same assessment conditions.'],
  ],
  building: [
    ['weathering', '针对有日照暴露要求的型材记录老化前后的外观变化。', 'Track appearance changes in profiles with sunlight exposure requirements.'],
    ['smoke', '有烟密度要求时，按建材用途和试样条件安排试验。', 'Where smoke density is specified, plan the assessment around the construction use and specimen conditions.'],
  ],
  custom: [
    ['flow', '用同一条件比较不同配方的流动性，协助确定打样条件。', 'Compare formulation flow under the same conditions to inform sample processing.'],
    ['tensile', '结合样件用途比较配方调整前后的强度和伸长率。', 'Compare strength and elongation before and after formulation changes for the intended use.'],
  ],
};

export const selectionValidation = {
  flame: ['burning', 'oxygen', 'glow'],
  stiffness: ['tensile', 'impact', 'flow'],
  impact: ['impact', 'tensile'],
  clear: ['optics'],
};

export const materials = { pp: ['PP · 聚丙烯', 'PP · Polypropylene'], pe: ['PE · 聚乙烯', 'PE · Polyethylene'], abs: ['ABS', 'ABS'], pc: ['PC · 聚碳酸酯', 'PC · Polycarbonate'], pet: ['PET · 聚酯', 'PET · Polyester'], blend: ['复合材料', 'Blends'] };
export const processes = { injection: ['注塑', 'Injection moulding'], extrusion: ['挤出', 'Extrusion'], lamination: ['贴合', 'Lamination'], compounding: ['混配', 'Compounding'], converting: ['分切与加工', 'Converting'] };
export const properties = { flame: ['阻燃', 'Flame retardancy'], stiffness: ['增强刚性', 'Reinforcement for stiffness'], impact: ['耐冲击', 'Impact resistance'], dispersion: ['分散', 'Dispersion'], tint: ['着色', 'Colouring'], clear: ['透明', 'Transparency'], peel: ['可剥离', 'Peelability'], slip: ['滑爽性', 'Slip'] };
export const adhesion = { low: ['低粘', 'Low tack'], medium: ['中粘', 'Medium tack'] };

export const productionProducts = [
  {
    id: 'pp-flame-retardant-masterbatch',
    category: 'pellets',
    material: 'pp',
    property: 'flame',
    name: ['PP 阻燃母粒', 'PP Flame Retardant Masterbatch'],
    intro: ['以聚丙烯为基材的阻燃母粒。', 'A flame-retardant masterbatch based on polypropylene.'],
    purpose: [
      '用于聚丙烯（PP）材料的阻燃改性。聚美的选型资料涉及家电和电气注塑件，选材时会考虑 PP 基材、制件壁厚和目标阻燃要求。',
      'Used to modify the flammability of polypropylene (PP). Polyfine’s selection guide covers moulded appliance and electrical parts and considers the PP grade, wall thickness and flammability target.',
    ],
    production: [
      '现场照片记录了出料环节，浅色颗粒收集在设备下方的接料盘内。旁边的近照展示了颗粒的颜色和形态。',
      'The production photo shows light-coloured pellets collected in a tray below the equipment outlet. The close-up shows their colour and shape.',
    ],
    research: {
      summary: [
        '聚美开展 PP 阻燃材料研发。下面是实验室可开展的三项相关试验，分别观察试样的燃烧表现、维持燃烧所需的氧浓度，以及受规定热源作用时的表现。',
        'Polyfine studies flame-retardant PP. Its laboratory can run the three procedures below to observe burning behaviour, measure the oxygen concentration needed to sustain burning and assess the response to a specified heat source.',
      ],
      tests: selectionValidation.flame,
      link: ['manufacturing#flame-retardant-materials', ['查看阻燃材料与性能验证', 'Explore flame-retardant materials and validation']],
    },
    details: [
      [['性能方向', 'Performance focus'], ['高分散、低析出', 'High dispersion, low bloom']],
      [['阻燃等级', 'Flame-retardancy rating'], null],
      [['产品牌号', 'Grade'], null],
    ],
    photos: {
      packaging: 'production-pp-masterbatch-pack.jpg',
      pellets: 'production-pp-masterbatch-pellets.jpg',
      line: 'production-pp-masterbatch-line-clean.png',
    },
  },
  {
    id: 'polymer-adhesive-resin-gp-921bk',
    category: 'pellets',
    material: 'pp',
    code: 'GP-921BK',
    use: ['building'],
    cropPelletsLeft: true,
    name: ['高分子粘结树脂', 'Polymer Adhesive Resin'],
    intro: ['PP 暖边条树脂，牌号 GP-921BK。', 'GP-921BK grade of PP warm-edge spacer resin.'],
    purpose: [
      'GP-921BK 用于中空玻璃暖边条。暖边条是中空玻璃边缘的配套部件，材料选型时关注粘结性能和加工适配性。',
      'GP-921BK is a resin for warm-edge spacers in insulating glass. These spacers fit around the edges of the glass unit. Material selection considers adhesion and processing compatibility.',
    ],
    production: [
      '现场记录展示了黑色颗粒从设备出料后在接料槽内的状态。颗粒近照可以看到该树脂的外观。',
      'The production photo shows the black pellets in the collection tray after discharge. The close-up shows the appearance of this resin.',
    ],
    research: {
      summary: [
        '聚美的研发记录包含粘结剂方向。GP-921BK 的专项试验项目及数据待产品资料确认。',
        'Polyfine’s research records include work on adhesives. Grade-specific assessment methods and results for GP-921BK are pending confirmation.',
      ],
      link: ['manufacturing/research#research-projects', ['查看粘结相关研发项目', 'Explore related adhesives research']],
    },
    details: [
      [['牌号', 'Grade'], ['GP-921BK', 'GP-921BK']],
      [['产品品名', 'Product name'], ['PP 暖边条树脂', 'PP warm-edge spacer resin']],
      [['性能方向', 'Performance focus'], ['高粘性、低温度', 'High adhesion, low temperature']],
    ],
    photos: {
      packaging: 'production-gp-921bk-pack.jpg',
      pellets: 'production-gp-921bk-pellets.jpg',
      line: 'production-gp-921bk-line-retouched.jpg',
    },
  },
  {
    id: 'hoda-masterbatch-c-1g',
    category: 'pellets',
    code: 'C-1G',
    name: ['HODA 母粒', 'HODA Masterbatch'],
    intro: ['C-1G 型母粒，净重 25 kg/袋。', 'C-1G masterbatch, with a net weight of 25 kg per bag.'],
    purpose: [
      '这款母粒的型号为 C-1G。现有产品资料记录了添加量范围，具体功能和适用制品待产品技术资料确认。',
      'The model is C-1G. The available product information gives the addition range. Its intended function and end uses are pending confirmation.',
    ],
    production: [
      '现场照片记录了 C-1G 的出料环节，出料口下方的接料盘内可见浅灰色颗粒。近照展示了颗粒的外观。',
      'The production photo shows light-grey C-1G pellets collected in a tray below the outlet. The close-up shows their appearance.',
    ],
    research: {
      summary: [
        'C-1G 的专项试验项目及结果待产品资料确认。聚美实验室的加工与流变、热性能等检测设备可按用途浏览。',
        'Product-specific assessments and results for C-1G are pending confirmation. See the laboratory equipment by measurement area, including processing and rheology and thermal performance.',
      ],
      link: ['manufacturing/laboratory', ['查看实验室检测设备', 'View laboratory equipment']],
    },
    details: [
      [['型号', 'Model'], ['C-1G', 'C-1G']],
      [['添加量范围', 'Addition range'], ['0.2%–1.5%，以技术资料为准', '0.2%–1.5%, subject to the technical documentation']],
      [['净重', 'Net weight'], ['25 kg/袋', '25 kg per bag']],
      [['正式品名及功能', 'Formal product name and function'], null],
    ],
    photos: {
      packaging: 'production-hoda-c-1g-pack.jpg',
      pellets: 'production-hoda-c-1g-pellets.jpg',
      line: 'production-hoda-c-1g-line-natural.png',
    },
  },
];

export const products = [
  {
    id:'pp-flame-retardant-selection', category:'pellets', material:'pp', process:'injection',
    use:['electrical','appliances'], property:'flame', featured:true,
    name:['PP 阻燃母粒选型', 'PP flame-retardant masterbatch selection'],
    intro:['面向家电和电气注塑件，结合 PP 基材、目标壁厚与阻燃要求筛选母粒添加方案。','Select a masterbatch formulation for moulded appliance and electrical parts based on the PP grade, wall thickness and flammability target.'],
    specs:[['PP 基材牌号与母粒添加量','PP grade and masterbatch loading'],['目标阻燃要求、试样厚度及试验条件','Flammability target, specimen thickness and assessment conditions'],['加工流动性与制件外观','Melt flow and part appearance']],
    relatedProduct:'pp-flame-retardant-masterbatch',
  },
  {
    id:'pc-flame-retardant-selection', category:'pellets', material:'pc', process:'injection',
    use:['electrical','electronics'], property:'flame',
    name:['阻燃 PC 材料选型', 'Flame-retardant PC selection'],
    intro:['用于比较电子外壳、罩盖和电气支撑件的 PC 材料方向，重点核对阻燃、耐热与冲击要求。','Compare PC options for electronic housings, covers and electrical supports with attention to flammability, heat resistance and impact.'],
    specs:[['制件壁厚与目标阻燃要求','Part wall thickness and flammability target'],['热变形温度与冲击强度','Heat deflection temperature and impact strength'],['成型外观与尺寸稳定性','Moulded appearance and dimensional stability']],
  },
  {
    id:'pp-reinforcement-selection', category:'pellets', material:'pp', process:'injection',
    use:['automotive','appliances','industrial'], property:'stiffness', featured:true,
    name:['增强 PP 材料选型','Reinforced PP selection'],
    intro:['面向饰板、支架和功能件，比较增强方案对刚性、成型收缩和装配尺寸的影响。','Compare how reinforcement affects stiffness, shrinkage and fit in trim panels, brackets and functional parts.'],
    specs:[['弯曲模量与冲击强度','Flexural modulus and impact strength'],['增强方式与加工流动性','Reinforcement type and melt flow'],['成型收缩率与翘曲','Mould shrinkage and warpage']],
  },
  {
    id:'flame-retardant-additive-selection', category:'additives', process:'compounding',
    use:['electrical','appliances','custom'], property:'flame',
    name:['阻燃剂配方选型','Flame-retardant additive selection'],
    intro:['按树脂体系、成型温度及燃烧试验要求筛选阻燃体系，同时评估配方对加工和机械性能的影响。','Screen flame-retardant systems by resin, processing temperature and flammability requirements, then check their impact on processing and mechanical properties.'],
    specs:[['基材与阻燃体系的相容性','Compatibility between resin and flame-retardant system'],['添加量、加工温度与试样厚度','Loading, processing temperature and sample thickness'],['阻燃试验项目与机械性能要求','Flammability assessment methods and mechanical requirements']],
  },
  {
    id:'dispersant-selection', category:'additives', process:'compounding',
    use:['industrial','custom'], property:'dispersion',
    name:['分散剂选型','Dispersant selection'],
    intro:['用于颜料、填料或阻燃粉体混配，结合载体树脂和加工条件评估分散均匀性与制件外观。','Assess dispersion uniformity and part appearance when compounding pigments, fillers or flame-retardant powders with the chosen carrier and process.'],
    specs:[['载体树脂与粉体类型','Carrier resin and powder type'],['添加量与混配条件','Loading and compounding conditions'],['分散均匀性、色点和表面状态','Dispersion uniformity, specks and surface finish']],
  },
  {
    id:'colour-masterbatch-selection', category:'colors', process:'compounding',
    use:['appliances','electronics','packaging','custom'], property:'tint',
    name:['色母粒配色选型','Colour masterbatch selection'],
    intro:['围绕目标色样、基材本色和最终制件的表面质感，确定载体与打样条件。','Select a carrier and sampling conditions against the target swatch, natural resin colour and finished-part texture.'],
    specs:[['目标色样与对色光源','Target swatch and viewing illuminant'],['载体树脂、加工温度与添加比例','Carrier resin, processing temperature and loading'],['色差、覆盖力与分散性','Colour difference, hiding power and dispersion']],
  },
  { id:'pp-injection', category:'pellets', material:'pp', process:'injection', use:['automotive','packaging','industrial'], property:'impact', featured:true, name:['增韧 PP 注塑选型','Impact-modified PP selection'], intro:['面向有抗冲击要求的注塑件，从使用温度、部件壁厚和加工流动性比较增韧方案。','Compare impact modification options for injection-moulded parts by operating temperature, wall thickness and melt flow.'], specs:[['熔体质量流动速率','Melt mass-flow rate'],['目标温度下的缺口冲击强度','Notched impact strength at the target temperature'],['成型收缩率','Mould shrinkage']] },
  { id:'pe-extrusion', category:'pellets', material:'pe', process:'extrusion', use:['packaging','building'], property:'slip', name:['PE 挤出粒子','PE extrusion pellets'], intro:['用于讨论薄膜或型材挤出的聚乙烯选型，需结合加工设备和制品要求。','Polyethylene selection for film or profile extrusion depends on equipment and part requirements.'], specs:[['密度','Density'],['熔体质量流动速率','Melt mass-flow rate']] },
  { id:'abs-moulding', category:'pellets', material:'abs', process:'injection', use:['appliances','industrial','electronics'], property:'impact', name:['ABS 外壳材料选型','ABS housing material selection'], intro:['面向家电、消费电子和工业设备外壳，核对冲击、耐热、表面质感与后处理要求。','Review impact, heat resistance, finish and post-processing for appliance, consumer electronics and industrial housings.'], specs:[['缺口冲击强度','Notched impact strength'],['热变形温度','Heat deflection temperature'],['外观与后处理要求','Appearance and finishing requirements']] },
  { id:'pc-clear', category:'pellets', material:'pc', process:'injection', use:['electronics','automotive'], property:'clear', name:['透明 PC 粒子','Clear PC pellets'], intro:['面向透明制件的材料选型方向。可按透光、外观、尺寸及加工条件讨论。','A material direction for clear parts. Discuss transmission, appearance, dimensions and processing.'], specs:[['透光率','Light transmission'],['雾度','Haze']] },
  { id:'injection-housing', category:'parts', material:'abs', process:'injection', use:['electronics','industrial'], property:'impact', name:['定制注塑外壳','Custom moulded housings'], intro:['以图纸、样件和装配要求为依据，评估材料、模具及加工路径。','Evaluate resin, tooling and process from drawings, samples and assembly needs.'], specs:[['关键尺寸和公差','Critical dimensions and tolerances'],['表面要求','Surface requirements']] },
  { id:'extruded-profile', category:'parts', material:'pe', process:'extrusion', use:['building','custom'], name:['挤出塑料型材','Extruded plastic profiles'], intro:['围绕截面尺寸、长度及装配方式沟通定制型材。','Discuss custom profiles around cross-section, length and assembly.'], specs:[['型材截面','Cross-section'],['直线度','Straightness']] },
  { id:'pe-protective-film', category:'films', material:'pe', process:'lamination', use:['electronics','building','industrial'], property:'peel', adhesion:'low', featured:true, name:['PE 表面保护膜','PE surface protection film'], intro:['为表面临时保护选用薄膜时，需考虑被贴表面、保护周期及撕除方式。','For temporary surface protection, select the film according to the substrate, exposure and removal method.'], specs:[['膜厚及宽度','Thickness and width'],['剥离力与试验条件','Peel force and assessment conditions'],['适用基材','Suitable substrates']] },
  { id:'pet-protective-film', category:'films', material:'pet', process:'lamination', use:['electronics','industrial'], property:'peel', adhesion:'medium', name:['PET 工艺保护膜','PET process protection film'], intro:['用于讨论装配、周转和加工时的表面防护。以贴合试验与外观检查作为选择依据。','Discuss protection during assembly, handling and processing. Validate with lamination and appearance checks.'], specs:[['膜厚','Film thickness'],['剥离表现','Peel behaviour']] },
  { id:'pe-packaging', category:'packaging', material:'pe', process:'converting', use:['packaging'], property:'clear', name:['塑料包装薄膜','Plastic packaging film'], intro:['用于讨论包装尺寸、材料和加工方式，需根据产品形态与运输要求评估。','Discuss dimensions, materials and conversion based on the product and transport needs.'], specs:[['长宽及卷径','Dimensions and roll diameter'],['包装及加工要求','Packing and conversion requirements']] },
  { id:'pp-feedstock', category:'feedstock', material:'pp', process:'compounding', use:['industrial','custom'], name:['PP 基础原料','PP base resin'], intro:['用于启动原料选型和采购沟通，后续结合配方、制品及工艺确认实际牌号。','Start a feedstock sourcing discussion, then confirm the actual grade with formulation and process details.'], specs:[['基础树脂与牌号','Base resin and grade'],['供货条件','Supply conditions']] },
  { id:'slip-additive', category:'additives', material:'blend', process:'compounding', use:['packaging','custom'], property:'slip', name:['薄膜滑爽助剂','Film slip additive'], intro:['围绕薄膜摩擦表现、相容性与工艺条件讨论配方及验证方案。','Discuss formulation and qualification for film friction, compatibility and process conditions.'], specs:[['载体及混配条件','Carrier and compounding conditions'],['摩擦系数及试验条件','Coefficient of friction and assessment conditions']] },
  { id:'polymer-pigment', category:'colors', material:'blend', process:'compounding', use:['industrial','custom'], property:'tint', name:['塑料着色颜料','Plastics colour pigment'], intro:['根据树脂、色板和加工条件讨论着色与试样方向。','Discuss colour matching and sampling based on the resin, colour swatch and processing conditions.'], specs:[['色差与对色条件','Colour difference and viewing conditions'],['分散性','Dispersion']] },
];

export const capabilities = {
  'materials-development': ['材料研发与配方', 'Material & formulation development', '围绕基材、添加体系和目标性能建立选材与验证路径。', 'Build a selection and validation path around base resin, additives and target performance.', 5, true],
  'flame-retardant-materials': ['阻燃材料与性能验证', 'Flame-retardant materials & performance validation', '结合塑料基材、加工条件和目标阻燃要求，讨论阻燃材料选型、试样制备及燃烧性能检验。', 'Discuss flame-retardant material selection, specimen preparation and flammability assessment based on the base resin, processing conditions and target requirements.', 5, true],
  'processing': ['加工与制品制造', 'Processing & parts manufacturing', '结合图纸、样件和批量需求，评估注塑、挤出和其他加工路线。', 'Evaluate injection moulding, extrusion and other routes with drawings, samples and expected volumes.', 14, false],
  'quality': ['实验设备与质量控制', 'Laboratory equipment & quality control', '按用途查看实验室设备，了解来料、过程和成品的检测与核对要点。', 'Browse laboratory equipment by use and see what to check for incoming materials, processing and finished products.', 5, false],
};

export const flameRetardantTests = [
  ['水平与垂直燃烧试验', 'Horizontal and vertical flammability assessment'],
  ['氧指数测定', 'Oxygen index measurement'],
  ['灼热丝试验', 'Glow-wire method'],
  ['针焰试验', 'Needle-flame method'],
  ['建材烟密度测定', 'Smoke density measurement for building materials'],
];

export const manufacturingExamples = {
  production: [
    {
      title: ['挤出型材试样', 'Extruded profile samples'],
      description: ['依据截面图试制小样，核对关键尺寸、表面状态和装配匹配。', 'Prepare samples from a section drawing and check key dimensions, surface finish and fit.'],
    },
    {
      title: ['注塑制件试样', 'Injection-moulded part samples'],
      description: ['结合材料、模具和装配要求，检查试样的成型外观及关键尺寸。', 'Review sample appearance and key dimensions against material, mould and assembly requirements.'],
    },
  ],
  testing: [
    {
      title: ['力学性能验证', 'Mechanical performance evaluation'],
      description: ['按约定的制样和试验条件，对照不同材料试样的拉伸与冲击表现。', 'Compare tensile and impact behaviour under agreed specimen preparation and assessment conditions.'],
    },
    {
      title: ['热性能验证', 'Thermal performance evaluation'],
      description: ['根据使用温度和材料体系，选定热变形或维卡软化等检测方向。', 'Select methods such as heat deflection or Vicat softening based on the operating temperature and material.'],
    },
  ],
};

export const researchProjectGroups = [
  {
    title: ['玻纤增强', 'Glass-fibre reinforcement'],
    topics: [
      ['PA／PA6 玻纤增强', 'Glass-fibre-reinforced PA and PA6'],
      ['TPU 玻纤增强', 'Glass-fibre-reinforced TPU'],
    ],
  },
  {
    title: ['聚合物改性', 'Polymer modification'],
    topics: [
      ['塑料合金', 'Polymer blends'],
      ['热塑性聚酰胺弹性体（TPAE）', 'Thermoplastic polyamide elastomers (TPAE)'],
      ['PP 成核', 'PP nucleation'],
      ['接枝改性', 'Graft modification'],
    ],
  },
  {
    title: ['加工助剂与着色', 'Processing additives & colourants'],
    topics: [
      ['分散剂与扩链剂', 'Dispersants and chain extenders'],
      ['二氧化钛与酞菁蓝', 'Titanium dioxide and phthalocyanine blue'],
    ],
  },
  {
    title: ['导电与抗静电', 'Conductivity & antistatic materials'],
    topics: [
      ['碳纳米管与炭黑复配导电', 'Carbon nanotube and carbon black conductive blends'],
      ['PP 碳纳米管母粒与分散', 'Carbon nanotube masterbatch and dispersion in PP'],
      ['ABS 碳纳米管与 PS／石墨复合', 'Carbon nanotubes in ABS and PS–graphite composites'],
      ['石墨烯膜与抗静电材料', 'Graphene films and antistatic materials'],
    ],
  },
  {
    title: ['阻燃与耐候', 'Flame retardancy & weathering'],
    topics: [
      ['PP 阻燃与次磷酸铝', 'Flame-retardant PP and aluminium hypophosphite'],
      ['PA 抗紫外', 'UV resistance in PA'],
      ['光稳定母粒与抗老化', 'Light-stabilising masterbatches and ageing resistance'],
    ],
  },
  {
    title: ['粘结与乳液', 'Adhesives & emulsions'],
    topics: [
      ['粘结剂', 'Adhesives'],
      ['乳液制备', 'Emulsion preparation'],
    ],
  },
  {
    title: ['阻隔、隔热与抗菌', 'Barrier, insulation & antimicrobial materials'],
    topics: [
      ['阻氧材料', 'Oxygen barrier materials'],
      ['隔热气凝胶', 'Thermal-insulation aerogels'],
      ['抗菌材料', 'Antimicrobial materials'],
    ],
  },
  {
    title: ['其他材料与工艺', 'Other materials & processes'],
    topics: [
      ['浇铸尼龙', 'Cast nylon'],
      ['有机硅聚合', 'Silicone polymerisation'],
      ['冷补沥青与裂解', 'Cold-patch asphalt and pyrolysis'],
    ],
  },
];

export const researchTestMethods = [
  [['差示扫描量热（DSC）', 'Differential scanning calorimetry (DSC)'], ['熔融与结晶等热行为', 'Melting, crystallisation and other thermal behaviour']],
  [['热重分析（TG）', 'Thermogravimetric analysis (TG)'], ['样品质量随温度的变化', 'Changes in sample mass with temperature']],
  [['凝胶渗透色谱（GPC）', 'Gel permeation chromatography (GPC)'], ['聚合物分子量及分布', 'Polymer molecular weight and distribution']],
  [['高温 pH 测量', 'High-temperature pH measurement'], ['高温条件下的酸碱性', 'Acidity or alkalinity at elevated temperatures']],
];

const screwSupportPatentTitle = [
  '一种螺杆支撑装置及具有该装置的双螺杆挤出机',
  'Screw support device and twin-screw extruder incorporating it',
];

export const publicPatentGroups = [
  {
    title: ['发明申请公开', 'Published invention applications'],
    dateLabel: ['公开日', 'Publication date'],
    open: true,
    records: [
      ['CN122552435A', '2026-08-11', ['一种基于快速焦耳热的石墨负载硅负极材料的制备方法及应用', 'Preparation and application of graphite-supported silicon anode material using rapid Joule heating']],
      ['CN122234317A', '2026-06-19', ['一种星型结构阻燃橡胶基粘结剂制备方法、产品及其在硅负极中的应用', 'Preparation of a star-structured flame-retardant rubber-based binder and its use in silicon anodes']],
    ],
  },
  {
    title: ['实用新型授权公告', 'Granted utility models'],
    dateLabel: ['授权公告日', 'Grant publication date'],
    records: [
      ['CN223934122U', '2026-02-24', ['一种吹塑产品瓶口废料切除装置', 'Device for trimming blow-moulded bottle necks']],
      ['CN223604732U', '2025-11-28', ['一种水循环切粒仓', 'Water-circulating pelletising chamber']],
      ['CN223573558U', '2025-11-21', ['一种母粒气力转运设备', 'Pneumatic masterbatch transfer equipment']],
      ['CN223573532U', '2025-11-21', ['一种塑料粉碎机的粉碎辊', 'Crushing roller for a plastics crusher']],
      ['CN223466676U', '2025-10-24', ['一种加料料斗', 'Feed hopper']],
      ['CN223302185U', '2025-09-05', ['一种挤出机牵引机构', 'Extruder haul-off mechanism']],
      ['CN223223696U', '2025-08-15', ['一种塑料粉碎装置', 'Plastics crushing device']],
      ['CN223171332U', '2025-08-01', ['一种粉末物料过筛装置', 'Powder sieving device']],
      ['CN223147517U', '2025-07-25', ['一种塑料瓶加工装置', 'Plastic bottle processing device']],
      ['CN223115613U', '2025-07-18', ['一种母粒筛选装置', 'Masterbatch screening device']],
      ['CN222972718U', '2025-06-13', ['一种挤出机喂料装置', 'Extruder feeding device']],
      ['CN222891628U', '2025-05-23', ['一种吹瓶机自适应从动瓶夹', 'Self-adjusting bottle clamp for blow moulding']],
      ['CN222789434U', '2025-04-25', ['一种直线式磁选装置', 'Linear magnetic separation device']],
      ['CN222664811U', '2025-03-25', ['一种物料抽吸装置', 'Material suction device']],
      ['CN222568380U', '2025-03-07', ['一种冷却振动筛', 'Cooling vibratory screen']],
    ],
  },
  {
    title: ['受让发明专利', 'Transferred invention patents'],
    dateLabel: ['转让登记生效日', 'Transfer registration effective date'],
    records: [
      ['CN105109015B', '2025-11-03', screwSupportPatentTitle, 'CN105109015A'],
      ['CN105034318B', '2025-10-31', screwSupportPatentTitle, 'CN105034318A'],
      ['CN105172101B', '2025-10-31', screwSupportPatentTitle, 'CN105172101A'],
      ['CN104999646B', '2025-10-31', screwSupportPatentTitle, 'CN104999646A'],
      ['CN105014909B', '2025-10-31', screwSupportPatentTitle, 'CN105014909A'],
    ],
  },
];

export const laboratoryEquipment = {
  mechanical: {
    title:['力学性能','Mechanical properties'],
    devices:[
      {id:'E12', name:['双柱落地式电子万能试验机','Dual-column floor-standing universal tester'], image:'lab-e12-clean.webp'},
      {id:'E13', name:['电子万能试验机','Universal materials tester'], image:'lab-e13-alternate.jpg'},
      {id:'E09', name:['摆锤冲击试验机','Pendulum impact measurementer'], image:'lab-e09-xc-jc.jpg'},
    ],
  },
  flow: {
    title:['加工、流动与流变','Processing, flow & rheology'],
    devices:[
      {id:'E19', name:['熔体流动速率仪','Melt flow rate tester'], image:'lab-e19-clean.webp'},
      {id:'E20', name:['熔体流动速率仪','Melt flow rate tester']},
      {id:'E06', name:['无转子硫化仪','Moving die rheometer'], image:'lab-e06-front.jpg'},
      {id:'E34', name:['高温数字旋转粘度计','High-temperature digital rotational viscometer'], image:'lab-e34-selected.webp'},
      {id:'E35', name:['粘度计温度控制器','Viscometer temperature controller'], image:'lab-e35-selected.webp'},
      {"id":"E07","name":["注塑机","Injection moulding machine"],"image":"lab-e07-selected.webp"},
      {"id":"E39","name":["平板硫化机","Platen vulcanizing press"],"image":"lab-e39-selected.webp"},
      {"id":"E42","name":["挤出压延设备","Extrusion and calendering equipment"],"image":"lab-e42-selected.webp"},
      {"id":"E38","name":["小型挤出吹膜试验装置","Small-scale extrusion and blown-film trial system"],"image":"lab-e38-selected.webp"},
      {"id":"E40","name":["小型塑料挤出机","Small plastic extruder"],"image":"lab-e40-selected.webp"},
    ],
  },
  thermal: {
    title:['热性能与环境试验','Thermal & environmental evaluation'],
    devices:[
      {id:'E02', name:['热变形与维卡软化点测定仪','Heat deflection and Vicat tester']},
      {id:'E14', name:['氧化诱导期测定仪','Oxidation induction time tester'], image:'lab-e14-candidate.jpg'},
      {id:'E03', name:['高温高湿箱','Temperature and humidity chamber'], image:'lab-e03-alternate.jpg'},
      {id:'E15', name:['真空干燥箱','Vacuum drying oven'], image:'lab-e15-alternate.jpg'},
      {id:'E18', name:['电热鼓风干燥箱','Forced-air drying oven'], image:'lab-e18-clean.webp'},
      {id:'E30', name:['差示扫描量热仪','Differential scanning calorimeter'], image:'lab-e30-selected.webp'},
      {id:'E31', name:['热重分析仪','Thermogravimetric analyser'], image:'lab-e31-selected.webp'},
      {id:'E33', name:['紫外线耐候老化试验箱','UV weathering chamber'], image:'lab-e33-selected.webp'},
    ],
  },
  analytical: {
    title:['分析、含水率与光学','Analysis, moisture & optics'],
    devices:[
      {id:'E21', name:['透过率雾度仪','Haze and transmittance meter'], image:'lab-e21-th-100-front.jpg'},
      {id:'E04', name:['HPLC 分离模块','HPLC separations module']},
      {id:'E05', name:['示差折光检测器','Refractive index detector'], image:'lab-e05-clean.webp'},
      {id:'E10', name:['电子卤素水分快速测定仪','Halogen moisture analyser'], image:'lab-halogen-open.jpg'},
      {id:'E28', name:['电子分析天平','Electronic analytical balance'], image:'lab-e28-selected.webp'},
      {id:'E32', name:['双量程电子分析天平','Dual-range analytical balance'], image:'lab-e32-selected.webp'},
    ],
  },
  fire: {
    title:['燃烧与安全试验','Flammability & fire safety'],
    devices:[
      {id:'E01', name:['水平垂直燃烧试验仪','Horizontal and vertical flammability assessmenter']},
      {id:'E08', name:['氧指数测定仪','Oxygen index measurementer'], image:'lab-e08-front.jpg'},
      {id:'E17', name:['针焰试验机','Needle flame tester']},
      {id:'E22', name:['建材烟密度测定仪','Smoke density tester for building materials'], image:'lab-e22-alternate.jpg'},
      {id:'E23', name:['灼热丝试验仪','Glow wire tester']},
    ],
  },
  preparation: {
    title:['样品制备','Sample preparation'],
    devices:[
      {id:'E24', name:['方形集热式磁力搅拌器','Rectangular heating magnetic stirrer'], image:'lab-e24-selected.webp'},
      {id:'E25', name:['台式旋转蒸发器','Benchtop rotary evaporator'], image:'lab-e25-selected.webp'},
      {id:'E26', name:['圆形集热式磁力搅拌器','Round heating magnetic stirrer'], image:'lab-e26-selected.webp'},
      {id:'E29', name:['四联磁力搅拌器','Four-position magnetic stirrer'], image:'lab-e29-selected.webp'},
      {id:'E36', name:['立式电动分散／均质装置','Stand-mounted disperser / homogeniser'], image:'lab-e36-selected.webp'},
      {"id":"E37","name":["箱式干燥机","Cabinet dryer"],"image":"lab-e37-selected.webp"},
      {"id":"E41","name":["料斗式干燥机","Hopper dryer"],"image":"lab-e41-selected.webp"},
    ],
  },
  auxiliary: {
    title:['辅助设备','Auxiliary equipment'],
    devices:[
      {id:'A01', name:['智能不锈钢电热板','Stainless steel laboratory hotplate'], image:'lab-a01-series.jpg'},
      {id:'A02', name:['压缩气体钢瓶柜','Compressed gas cylinder cabinet'], image:'lab-a02-clean.webp'},
      {id:'A04', name:['指针式橡胶硬度计','Dial rubber durometer']},
      {id:'E27', name:['透明双手套口操作箱','Clear dual-port glove box'], image:'lab-e27-selected.webp'},
      {id:'A05', name:['灰白双门钢瓶安全柜','Grey double-door gas cylinder cabinet'], image:'lab-a05-selected.webp'},
      {"id":"A06","name":["移动式工业冷风机","Portable industrial air cooler"],"image":"lab-a06-selected.webp"},
    ],
  },
};

export const serviceTopics = {
  selection: ['材料选型', 'Material selection'],
  development: ['定制打样', 'Custom development & sampling'],
  support: ['加工与售后', 'Processing & after-sales support'],
  trade: ['进出口合作', 'International trade'],
};

export const industryNews = [
  {
    date:'2026-12-01',
    topic:['颜料与助剂','Pigments & additives'],
    publisher:['DIC','DIC'],
    title:['太阳化学推出涂料用生物基黑色颜料','Sun Chemical introduces a bio-based black pigment for coatings'],
    summary:['太阳化学推出以木材来源原料制备的黑色颜料 Paliotol Beyond Black L 0090，面向涂料应用。','Sun Chemical introduced Paliotol Beyond Black L 0090, a black pigment made from wood-derived feedstock for coatings applications.'],
    source:'https://www.dic-global.com/en/news/2026/products/20261201181028.html',
  },
  {
    date:'2026-11-26',
    topic:['材料创新','Materials innovation'],
    publisher:['阿科玛','Arkema'],
    title:['阿科玛生物基尼龙与胶粘剂获中法创新奖','Arkema’s bio-based nylon and adhesive receive a France-China innovation award'],
    summary:['此次获奖的两款材料由阿科玛中法研发团队合作开发，分别为低密度聚酰胺 11 和含生物基成分的瞬干胶。','The award recognised two products developed by Arkema’s French and Chinese R&D teams: low-density polyamide 11 and an instant adhesive with bio-based content.'],
    source:'https://www.arkema.com/global/en/media/newslist/news/global/innovation/2026/20261126-arkema-honored-at-the-12-th-france-china-committee/',
  },
  {
    date:'2026-11-25',
    topic:['研发动态','Research & development'],
    publisher:['诺力昂','Nouryon'],
    title:['诺力昂启用天津聚合物创新中心','Nouryon opens its Tianjin polymer innovation centre'],
    summary:['该中心面向 PVC、电缆料、聚合物改性和塑料回收企业，提供与应用团队共同开发和评估材料的场所。','The centre enables PVC producers, cable compounders, polymer modifiers and recyclers to work with application specialists to develop and evaluate materials.'],
    source:'https://www.nouryon.com/newsroom/news-overview/2026/nouryon-opens-tianjin-innovation-center-to-bring-polymer-product-development-closer-to-customers-in-china',
  },
  {
    date:'2026-11-18',
    topic:['电子电气','Electrical & electronics'],
    publisher:['塞拉尼斯','Celanese'],
    title:['塞拉尼斯南京液晶聚合物扩建设备投产','Celanese commissions its Nanjing liquid crystal polymer expansion'],
    summary:['塞拉尼斯在南京新增液晶聚合物（LCP）聚合及混配能力，面向高速连接器等电子电气应用。','Celanese added local polymerisation and compounding capacity for liquid crystal polymers (LCPs), serving applications such as high-speed connectors.'],
    source:'https://www.celanese.com/news-and-media/2026/november/celanese-commissions-nanjing-lcp-expansion-support-accelerating-ai-infrastructure-growth',
  },
  {
    date:'2026-11-03',
    topic:['阻燃材料','Flame retardancy'],
    publisher:['Envalior','Envalior'],
    title:['Envalior 推出面向金属包覆成型的无卤阻燃 PBT','Envalior introduces halogen-free flame-retardant PBT for metal overmoulding'],
    summary:['新发布的两个 PBT 牌号面向含金属部件的嵌件注塑和包覆成型，重点考虑快速温度变化下的机械表现。','The two PBT grades are designed for insert and overmoulding with metal parts, with mechanical performance under rapid temperature changes in mind.'],
    source:'https://www.envalior.com/en-us/insights/press-release/envalior-closes-performance-gap-with-next-generation-halogen-free-flame-retardant-pbt',
  },
  {
    date:'2026-11-01',
    topic:['标准动态','Standards'],
    publisher:['国家标准全文公开系统','China’s National Standards portal'],
    title:['《再生塑料产销管理体系要求》开始实施','China’s recycled plastics chain-of-custody standard takes effect'],
    summary:['推荐性国家标准 GB/T 47982-2026 于 7 月 30 日发布、11 月 1 日实施，对再生塑料产销管理体系提出要求。','Recommended national standard GB/T 47982-2026 was issued on 30 July and took effect on 1 November. It specifies requirements for recycled plastics chain-of-custody management.'],
    source:'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=F7671DC7880BDF24DCF1CE7724A316E5',
  },
  {
    date:'2026-10-16',
    topic:['塑料循环利用','Plastics circularity'],
    publisher:['巴斯夫','BASF'],
    title:['巴斯夫两项 PA6 回收试点获得行业奖项认可','Two BASF PA6 recycling pilots receive industry award recognition'],
    summary:['巴斯夫披露，两项聚酰胺 6 回收工艺已完成试点验证，并获得 MATERIALICA 奖及 Fakuma 创新奖亚军。','BASF reported that two polyamide 6 recycling pilots received recognition, one winning a MATERIALICA Award and the other placing second at the Fakuma Innovation Award.'],
    source:'https://www.basf.com/global/en/media/news-releases/2026/10/p-26-177',
  },
  {
    date:'2026-09-21',
    topic:['行业展会','Industry exhibitions'],
    publisher:['CHINAPLAS 主办方','CHINAPLAS organiser'],
    title:['CHINAPLAS 2027 国际橡塑展公布深圳展期','CHINAPLAS announces Shenzhen dates for its 2027 exhibition'],
    summary:['主办方宣布展会将于 2027 年 4 月 13 至 16 日在深圳国际会展中心（宝安）举办，涵盖前沿材料、智能制造和循环经济。','The organiser announced that the fair will run from 13 to 16 April 2027 at the Shenzhen World Exhibition & Convention Center in Bao’an, covering advanced materials, smart manufacturing and circularity.'],
    source:'https://www.chinaplasonline.com/CPS/press/show-press-release-details/simp/56102',
  },
];

export const articles = {
  'film-selection': ['选型指南', 'Material selection guide', '表面保护膜如何选型？', 'How do you select a protective film?', '从基材、贴合与剥离、运输和仓储条件出发，说明如何选择表面保护膜。', 'Select a surface protection film based on substrate, adhesion, removal, transport and storage conditions.', 2, [
    ['描述被贴表面','Describe the substrate','先确认材料、涂层、表面粗糙度及可提供的样件。保护膜的适配性需要在真实表面上确认。','Confirm the material, coating, roughness and available samples. Check compatibility on the actual surface.'],
    ['确定保护窗口','Define the protection window','记录贴覆温度、存放环境、持续时间以及撕除方式。据此确定试样和试验条件。','Record application temperature, storage conditions, duration and removal method to define assessment conditions.'],
    ['以样件验证','Validate on samples','从剥离表现、残胶与外观记录选择结果，再讨论规格与用量。','Review peel behaviour, adhesive residue and appearance before confirming specifications and volume.'],
  ], 'pe-protective-film', 'electronics'],
  'selection-checklist': ['技术专栏', 'Technical guide', '塑料材料询价前，准备哪些资料？', 'What to prepare for a plastics enquiry', '整理产品用途、工艺、目标性能与预计用量，有助于一次说明采购需求。', 'Collect application, process, performance targets and expected volume for a clearer enquiry.', 'insightMaterialSelection', [
    ['应用与工艺','Application and process','说明制品功能、使用环境、现有设备及加工方式。','Describe the part, service environment, existing equipment and processing method.'],
    ['技术与商务条件','Technical and commercial requirements','整理必需的试验项目、可用的对标牌号、样品数量和预计采购计划。','List required assessments, benchmark grades, sample quantities and anticipated purchasing plans.'],
  ], 'pp-injection', 'industrial'],
};

export const careerAreas = {
  research:{
    name:['研发技术','Research & engineering'],
    description:['材料配方、应用验证与性能检验。','Formulation, application trials and performance verification.'],
    disciplines:{
      materials:['材料研发','Materials development'],
      validation:['应用与验证','Applications & validation'],
    },
  },
  production:{
    name:['生产制造','Manufacturing'],
    description:['加工工艺、生产操作与质量检验。','Processing, production operations and quality inspection.'],
    disciplines:{
      quality:['工艺与质量','Process & quality'],
      operations:['生产操作','Production operations'],
    },
  },
  sales:{
    name:['销售运营','Sales & operations'],
    description:['应用沟通、产品资料与订单跟进。','Application needs, product information and order coordination.'],
    disciplines:{
      business:['国内与国际业务','Domestic & international business'],
      delivery:['订单与交付','Orders & delivery'],
    },
  },
};

export const jobs = [
  {
    id:'research', area:'research', discipline:'materials',
    name:['材料研发工程师','Materials development engineer'],
    responsibilities:[
      ['根据制品的性能和加工要求，筛选基材及添加剂。','Select base materials and additives based on part performance and processing requirements.'],
      ['设计配方试验，协调制样，比较试验结果并调整方案。','Design formulation trials, coordinate sample preparation, compare results and refine formulations.'],
      ['记录配方、工艺条件及验证结论，支持后续试产。','Document formulations, processing conditions and findings to support pilot production.'],
    ],
    requirements:[
      ['具备高分子材料、化工或相关专业基础，了解塑料改性原理。','Foundation in polymers, chemical engineering or a related field, with knowledge of plastics modification.'],
      ['能设计对比试验，分析材料性能数据。','Ability to design comparative trials and interpret material performance data.'],
      ['能清楚记录实验过程并与检测和生产团队沟通。','Ability to document experiments clearly and communicate with laboratory and production teams.'],
    ],
    keywords:['高分子 改性 实验','polymer R&D lab'],
  },
  {
    id:'applications-engineer', area:'research', discipline:'validation',
    name:['应用技术工程师','Applications engineer'],
    responsibilities:[
      ['梳理客户制品的用途、加工条件和目标性能，提出材料选型建议。','Clarify part applications, processing conditions and performance targets to recommend materials.'],
      ['跟进打样、试制和应用验证，记录材料在加工及使用中的表现。','Follow sampling, pilot runs and application trials, and document material behaviour during processing and use.'],
      ['协调实验室和生产团队分析验证问题，反馈调整建议。','Work with laboratory and production teams to investigate trial issues and propose adjustments.'],
    ],
    requirements:[
      ['具备材料或塑料加工基础，能理解制品规格和工艺条件。','Foundation in materials or plastics processing and ability to interpret part specifications and process conditions.'],
      ['能根据试样表现和试验结果判断材料适用性。','Ability to assess material suitability using sample performance and assessment results.'],
      ['能与客户及内部团队清楚沟通验证条件和结论。','Ability to communicate validation conditions and findings clearly to customers and internal teams.'],
    ],
    keywords:['材料应用 选型 打样 验证','materials applications selection sampling validation'],
  },
  {
    id:'materials-testing', area:'research', discipline:'validation',
    name:['材料检测技术员','Materials laboratory technician'],
    responsibilities:[
      ['按试验要求制备、标识和管理试样。','Prepare, label and manage specimens according to laboratory instructions.'],
      ['依照操作规程开展力学、阻燃或其他材料性能检验。','Carry out mechanical, flame-retardancy or other material evaluations according to operating procedures.'],
      ['核对试验数据，维护原始记录并反馈设备或数据异常。','Check laboratory data, maintain original records and report equipment or data issues.'],
    ],
    requirements:[
      ['具备材料、化学或实验检测相关基础。','Foundation in materials, chemistry or laboratory analysis.'],
      ['能按规程使用常见实验设备，遵守实验室安全要求。','Ability to use common laboratory equipment as instructed and follow laboratory safety procedures.'],
      ['能准确记录试样信息、试验条件和数据。','Ability to record specimen details, assessment conditions and data accurately.'],
    ],
    keywords:['实验室 检测 阻燃 力学 试验','lab laboratory analysis flame retardancy mechanical'],
  },
  {
    id:'production', area:'production', discipline:'quality',
    name:['生产工艺与质量专员','Production and quality specialist'],
    responsibilities:[
      ['跟进试产和工艺验证，整理生产参数及作业记录。','Follow pilot runs and process validation, and maintain production parameters and work records.'],
      ['核对过程质量记录，分析工艺和质量异常。','Review in-process quality records and analyse process and quality issues.'],
      ['协调生产、检验和研发人员跟进纠正措施并验证效果。','Coordinate corrective actions with production, inspection and R&D teams and verify their effectiveness.'],
    ],
    requirements:[
      ['了解塑料加工流程、主要工艺参数及常见质量问题。','Understanding of plastics processing, key process parameters and common quality issues.'],
      ['能整理生产和检验数据，协助分析异常原因。','Ability to organise production and inspection data and help identify root causes.'],
      ['能编写清楚的记录并跟进跨部门改进事项。','Ability to maintain clear records and follow up on improvements across teams.'],
    ],
    keywords:['质检 品控 品质','QC QA inspection'],
  },
  {
    id:'quality-inspector', area:'production', discipline:'quality',
    name:['质量检验员','Quality inspector'],
    responsibilities:[
      ['按检验规程对来料、过程样品和成品进行抽样检查。','Sample and inspect incoming materials, in-process specimens and finished products according to inspection procedures.'],
      ['记录批次、测量结果和判定，确保检验记录可追溯。','Record batch numbers, measurements and decisions so inspections remain traceable.'],
      ['标识不合格品，反馈质量异常并跟进复检。','Identify nonconforming items, report quality issues and follow up on reinspection.'],
    ],
    requirements:[
      ['能读懂检验要求，按标准完成抽样、测量和记录。','Ability to interpret inspection requirements and follow sampling, measurement and recordkeeping procedures.'],
      ['了解常用量具和检测设备的基本操作。','Familiarity with basic operation of common measuring and inspection equipment.'],
      ['能准确核对批次信息并及时报告异常。','Ability to verify batch information accurately and report issues promptly.'],
    ],
    keywords:['质检 品控 来料 成品 检测','QC QA incoming finished product inspection'],
  },
  {
    id:'plastics-operator', area:'production', discipline:'operations',
    name:['塑料加工操作员','Plastics processing operator'],
    responsibilities:[
      ['按作业指导完成备料、设备点检和生产操作。','Prepare materials, check equipment and carry out production operations according to work instructions.'],
      ['核对工艺参数，记录产量、批次及设备运行情况。','Check process parameters and record output, batch details and equipment operation.'],
      ['做好现场交接，及时报告设备和产品异常。','Complete shift handovers and report equipment or product issues promptly.'],
    ],
    requirements:[
      ['能理解作业指导并按规程操作加工设备。','Ability to follow work instructions and operate processing equipment according to procedures.'],
      ['遵守现场安全要求，能识别并报告常见异常。','Ability to follow workplace safety procedures and recognise and report common issues.'],
      ['能准确填写生产记录，有塑料加工设备操作经验者优先。','Ability to keep accurate production records. Experience with plastics processing equipment is preferred.'],
    ],
    keywords:['机台 产线 塑料 加工 生产','machine line plastics processing manufacturing operator'],
  },
  {
    id:'sales', area:'sales', discipline:'business',
    name:['国内与国际业务专员','Domestic and international sales specialist'],
    responsibilities:[
      ['跟进国内及海外客户的询价、样品和合作需求。','Follow up on pricing requests, samples and business enquiries from domestic and overseas customers.'],
      ['整理报价及产品资料，协调内部团队确认交期和交付条件。','Prepare quotations and product materials, then confirm lead times and delivery terms with internal teams.'],
      ['维护客户沟通记录，跟进交易资料及合作进展。','Maintain customer communication records and follow up on trade documents and business progress.'],
    ],
    requirements:[
      ['了解 B2B 销售及外贸流程，能核对报价与订单信息。','Understanding of B2B sales and international trade processes, with ability to check quotations and order details.'],
      ['能用英语处理日常业务邮件和客户沟通。','Ability to handle routine business correspondence and customer communication in English.'],
      ['具备资料整理和跨部门跟进能力。','Ability to organise documents and follow up across teams.'],
    ],
    keywords:['商务 外贸','commercial trade'],
  },
  {
    id:'technical-sales', area:'sales', discipline:'business',
    name:['技术销售工程师','Technical sales engineer'],
    responsibilities:[
      ['了解客户的材料用途、加工条件和目标性能。','Identify customers’ material applications, processing conditions and performance targets.'],
      ['协调技术团队提供选型建议和样品，跟进试用反馈。','Coordinate recommendations and samples with the technical team and follow up on trial feedback.'],
      ['整理项目需求、沟通记录和商务进度。','Maintain project requirements, communication records and sales progress.'],
    ],
    requirements:[
      ['了解高分子材料或塑料加工，能读懂常见产品资料。','Knowledge of polymers or plastics processing and ability to interpret common product documentation.'],
      ['能梳理客户需求，并清楚解释材料性能与适用条件。','Ability to clarify customer needs and explain material performance and conditions of use.'],
      ['具备客户沟通和项目跟进能力。','Ability to communicate with customers and follow projects through.'],
    ],
    keywords:['客户 销售 选型 样品','customer sales material selection samples'],
  },
  {
    id:'order-operations', area:'sales', discipline:'delivery',
    name:['订单运营专员','Order operations coordinator'],
    responsibilities:[
      ['核对订单规格、数量和交期，维护订单与发货记录。','Verify order specifications, quantities and due dates, and maintain order and shipment records.'],
      ['协调生产、仓储和物流安排，向客户同步交付进度。','Coordinate with production, warehousing and logistics, and keep customers informed of delivery progress.'],
      ['跟进交付异常，整理发货单据及相关资料。','Follow up on delivery issues and organise shipment paperwork.'],
    ],
    requirements:[
      ['了解订单处理和物流交付流程，能准确核对单据。','Understanding of order handling and logistics workflows, with ability to check documents accurately.'],
      ['能使用表格工具跟踪订单和交期。','Ability to use spreadsheets to track orders and delivery dates.'],
      ['具备跨部门协调和交付异常跟进能力。','Ability to coordinate across teams and follow up on delivery issues.'],
    ],
    keywords:['跟单 交付 发货 物流','order fulfilment shipping delivery logistics'],
  },
];
