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
    ['区分外观件、内衬和靠近热源的部件', '明确目标壁厚、工作温度及阻燃试验条件', '用试样确认表面质感、色差、收缩和变形'], ['Distinguish visible parts, liners and components near heat sources', 'Define wall thickness, operating temperature and flammability test conditions', 'Check surface finish, colour, shrinkage and distortion on samples']],
  electrical: ['电子电气', 'Electrical & electronic equipment', '面向电气外壳、端子罩和绝缘支撑件，按部件用途评估阻燃材料与加工条件。', 'Evaluate flame-retardant materials and processing conditions for enclosures, terminal covers and insulating supports.', 12,
    ['确认基材、试样厚度及目标阻燃要求', '按部件用途确定燃烧、氧指数或灼热丝试验条件', '核对耐热、尺寸稳定性及绝缘要求'], ['Confirm the base resin, sample thickness and flammability requirements', 'Define burning, oxygen index or glow-wire test conditions by part function', 'Review heat resistance, dimensional stability and insulation requirements']],
  electronics: ['消费电子与表面保护', 'Consumer electronics & surface protection', '围绕电子外壳、透明盖件和装配防护，评估注塑材料外观、色差及保护膜的贴合与剥离表现。', 'Evaluate moulded finish, colour variation and film adhesion or peel behaviour for electronic housings, clear covers and assembly protection.', 12,
    ['明确外壳材料、纹理和目标色样', '按盖件用途确认透光率、雾度或外观要求', '在实际表面验证贴合、剥离与残胶'], ['Define the housing material, texture and target colour', 'Set transmission, haze or appearance requirements for covers', 'Verify film adhesion, peel and residue on the actual surface']],
  industrial: ['工业制件', 'Industrial components', '面向设备外壳、支架和周转制件，根据载荷、加工方式与使用环境评估材料。', 'Select materials for equipment housings, brackets and reusable handling parts based on loads, processing and service conditions.', 4,
    ['明确部件受力、使用温度和加工方式', '按图纸核对关键尺寸与装配公差', '结合试件评估增强、增韧和加工流动性'], ['Define loads, operating temperature and processing method', 'Review critical dimensions and assembly tolerances against drawings', 'Assess reinforcement, toughness and flow on trial parts']],
  packaging: ['包装与物流', 'Packaging & logistics', '围绕周转容器、包装薄膜及表面防护，按承载、摩擦和加工要求选材。', 'Select materials for reusable containers, packaging films and surface protection based on loads, friction and processing needs.', 2,
    ['确认承载、尺寸和使用周转条件', '明确薄膜厚度、滑爽性和加工要求', '按实际包装与运输条件验证试样'], ['Define loads, dimensions and handling conditions', 'Specify film thickness, slip and converting requirements', 'Check samples under actual packaging and transit conditions']],
  building: ['建筑建材', 'Construction materials', '面向型材、板材及中空玻璃暖边条等配套用途，评估材料、粘结和加工适配性。', 'Assess material, bonding and processing requirements for profiles, sheets and insulating-glass warm-edge spacers.', 11,
    ['确认基材、截面尺寸和粘结界面', '结合使用环境明确耐候、温度或燃烧要求', '核对挤出条件及安装尺寸'], ['Confirm the substrate, cross-section and bonding interface', 'Set weathering, temperature or fire requirements for the service conditions', 'Review extrusion conditions and installation dimensions']],
  custom: ['定制与配套', 'Custom projects', '按零件图、目标样件或性能要求讨论配方、打样和验证。', 'Discuss formulation, sampling and validation using drawings, target parts or performance requirements.', 5,
    ['提供图纸、样件、基材或目标色样', '明确关键性能、使用环境和成型方式', '商定试样尺寸、测试项目和验收指标'], ['Share drawings, samples, the base resin or a colour swatch', 'Define critical properties, exposure and moulding method', 'Agree sample dimensions, tests and acceptance criteria']],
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
  impact: ['E09', '摆锤冲击试验', 'Pendulum impact test'],
  weathering: ['E33', '紫外线耐候试验', 'UV weathering test'],
  heat: ['E02', '热变形温度测定', 'Heat deflection temperature test'],
  burning: ['E01', '水平与垂直燃烧试验', 'Horizontal and vertical flammability test'],
  oxygen: ['E08', '氧指数测定', 'Oxygen index test'],
  glow: ['E23', '灼热丝试验', 'Glow-wire test'],
  optics: ['E21', '透光率与雾度测定', 'Transmittance and haze measurement'],
  flow: ['E19', '熔体质量流动速率测定', 'Melt mass-flow rate test'],
  tensile: ['E12', '拉伸性能试验', 'Tensile test'],
  smoke: ['E22', '建材烟密度测试', 'Smoke density test for building materials'],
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
    ['flow', '在相同测试条件下比较挤出或注塑基材的熔体流动性。', 'Compare melt flow of extrusion or injection-moulding resins under the same test conditions.'],
  ],
  building: [
    ['weathering', '针对有日照暴露要求的型材记录老化前后的外观变化。', 'Track appearance changes in profiles with sunlight exposure requirements.'],
    ['smoke', '有烟密度要求时，按建材用途和试样条件安排测试。', 'Where smoke density is specified, plan testing around the construction use and specimen conditions.'],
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
    intro: ['可咨询样品及牌号技术资料。', 'Contact us for samples and grade-specific technical data.'],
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
    intro: ['净重 25 kg/袋。', 'Net weight is 25 kg per bag.'],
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
    specs:[['PP 基材牌号与母粒添加量','PP grade and masterbatch loading'],['目标阻燃要求、试样厚度及测试条件','Flammability target, specimen thickness and test conditions'],['加工流动性与制件外观','Melt flow and part appearance']],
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
    intro:['按树脂体系、成型温度及燃烧测试要求筛选阻燃体系，同时评估配方对加工和机械性能的影响。','Screen flame-retardant systems by resin, processing temperature and fire-test requirements, then check their impact on processing and mechanical properties.'],
    specs:[['基材与阻燃体系的相容性','Compatibility between resin and flame-retardant system'],['添加量、加工温度与试样厚度','Loading, processing temperature and sample thickness'],['阻燃试验项目与机械性能要求','Flammability tests and mechanical requirements']],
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
  { id:'pp-injection', code:'DEMO-PP-01', category:'pellets', material:'pp', process:'injection', use:['automotive','packaging','industrial'], property:'impact', featured:true, name:['增韧 PP 注塑选型','Impact-modified PP selection'], intro:['面向有抗冲击要求的注塑件，从使用温度、部件壁厚和加工流动性比较增韧方案。','Compare impact modification options for injection-moulded parts by operating temperature, wall thickness and melt flow.'], specs:[['熔体质量流动速率','Melt mass-flow rate'],['目标温度下的缺口冲击强度','Notched impact strength at the target temperature'],['成型收缩率','Mould shrinkage']] },
  { id:'pe-extrusion', code:'DEMO-PE-02', category:'pellets', material:'pe', process:'extrusion', use:['packaging','building'], property:'slip', name:['PE 挤出粒子','PE extrusion pellets'], intro:['用于讨论薄膜或型材挤出的聚乙烯选型，需结合加工设备和制品要求。','A polyethylene selection example for film or profile extrusion, subject to equipment and part requirements.'], specs:[['密度','Density'],['熔体质量流动速率','Melt mass-flow rate']] },
  { id:'abs-moulding', code:'DEMO-ABS-03', category:'pellets', material:'abs', process:'injection', use:['appliances','industrial','electronics'], property:'impact', name:['ABS 外壳材料选型','ABS housing material selection'], intro:['面向家电、消费电子和工业设备外壳，核对冲击、耐热、表面质感与后处理要求。','Review impact, heat resistance, finish and post-processing for appliance, consumer electronics and industrial housings.'], specs:[['缺口冲击强度','Notched impact strength'],['热变形温度','Heat deflection temperature'],['外观与后处理要求','Appearance and finishing requirements']] },
  { id:'pc-clear', code:'DEMO-PC-04', category:'pellets', material:'pc', process:'injection', use:['electronics','automotive'], property:'clear', name:['透明 PC 粒子','Clear PC pellets'], intro:['面向透明制件的材料选型方向。可按透光、外观、尺寸及加工条件讨论。','A material direction for clear parts. Discuss transmission, appearance, dimensions and processing.'], specs:[['透光率','Light transmission'],['雾度','Haze']] },
  { id:'injection-housing', code:'DEMO-PT-01', category:'parts', material:'abs', process:'injection', use:['electronics','industrial'], property:'impact', name:['定制注塑外壳','Custom moulded housings'], intro:['以图纸、样件和装配要求为依据，评估材料、模具及加工路径。','Evaluate resin, tooling and process from drawings, samples and assembly needs.'], specs:[['关键尺寸和公差','Critical dimensions and tolerances'],['表面要求','Surface requirements']] },
  { id:'extruded-profile', code:'DEMO-PT-02', category:'parts', material:'pe', process:'extrusion', use:['building','custom'], name:['挤出塑料型材','Extruded plastic profiles'], intro:['围绕截面尺寸、长度及装配方式沟通定制型材。','Discuss custom profiles around cross-section, length and assembly.'], specs:[['型材截面','Cross-section'],['直线度','Straightness']] },
  { id:'pe-protective-film', code:'DEMO-FM-01', category:'films', material:'pe', process:'lamination', use:['electronics','building','industrial'], property:'peel', adhesion:'low', featured:true, name:['PE 表面保护膜','PE surface protection film'], intro:['用于表面临时保护的薄膜选型示例。选型取决于被贴表面、保护周期及撕除方式。','An example for temporary surface protection. Selection depends on substrate, exposure and removal.'], specs:[['膜厚及宽度','Thickness and width'],['剥离力与测试条件','Peel force and test conditions'],['适用基材','Suitable substrates']] },
  { id:'pet-protective-film', code:'DEMO-FM-02', category:'films', material:'pet', process:'lamination', use:['electronics','industrial'], property:'peel', adhesion:'medium', name:['PET 工艺保护膜','PET process protection film'], intro:['用于讨论装配、周转和加工时的表面防护。以贴合测试与外观验证作为选择依据。','Discuss protection during assembly, handling and processing. Validate with lamination and appearance checks.'], specs:[['膜厚','Film thickness'],['剥离表现','Peel behaviour']] },
  { id:'pe-packaging', code:'DEMO-PK-01', category:'packaging', material:'pe', process:'converting', use:['packaging'], property:'clear', name:['塑料包装薄膜','Plastic packaging film'], intro:['用于讨论包装尺寸、材料和加工方式，需根据产品形态与运输要求评估。','Discuss dimensions, materials and conversion based on the product and transport needs.'], specs:[['长宽及卷径','Dimensions and roll diameter'],['包装及加工要求','Packing and conversion requirements']] },
  { id:'pp-feedstock', code:'DEMO-RM-01', category:'feedstock', material:'pp', process:'compounding', use:['industrial','custom'], name:['PP 基础原料','PP base resin'], intro:['用于启动原料选型和采购沟通，后续结合配方、制品及工艺确认实际牌号。','Start a feedstock sourcing discussion, then confirm the actual grade with formulation and process details.'], specs:[['基础树脂与牌号','Base resin and grade'],['供货条件','Supply conditions']] },
  { id:'slip-additive', code:'DEMO-AD-01', category:'additives', material:'blend', process:'compounding', use:['packaging','custom'], property:'slip', name:['薄膜滑爽助剂','Film slip additive'], intro:['围绕薄膜摩擦表现、相容性与工艺条件讨论配方及验证方案。','Discuss formulation and qualification for film friction, compatibility and process conditions.'], specs:[['载体及混配条件','Carrier and compounding conditions'],['摩擦系数及测试条件','Coefficient of friction and test conditions']] },
  { id:'polymer-pigment', code:'DEMO-PG-01', category:'colors', material:'blend', process:'compounding', use:['industrial','custom'], property:'tint', name:['塑料着色颜料','Plastics colour pigment'], intro:['根据树脂、色板和加工条件讨论着色与试样方向。','Discuss colour matching and sampling based on the resin, colour swatch and processing conditions.'], specs:[['色差与对色条件','Colour difference and viewing conditions'],['分散性','Dispersion']] },
];

export const capabilities = {
  'materials-development': ['材料研发与配方', 'Material & formulation development', '围绕基材、添加体系和目标性能建立选材与验证路径。', 'Build a selection and validation path around base resin, additives and target performance.', 5, true],
  'flame-retardant-materials': ['阻燃材料与性能验证', 'Flame-retardant materials & performance testing', '结合塑料基材、加工条件和目标阻燃要求，讨论阻燃材料选型、试样制备及燃烧性能测试。', 'Discuss flame-retardant material selection, specimen preparation and flammability testing based on the base resin, processing conditions and target requirements.', 5, true],
  'processing': ['加工与制品制造', 'Processing & parts manufacturing', '结合图纸、样件和批量需求，评估注塑、挤出和其他加工路线。', 'Evaluate injection moulding, extrusion and other routes with drawings, samples and expected volumes.', 14, false],
  'quality': ['实验设备与质量控制', 'Laboratory equipment & quality control', '按用途查看实验室设备，了解来料、过程和成品的检测与核对要点。', 'Browse laboratory equipment by use and see what to check for incoming materials, processing and finished products.', 5, false],
};

export const flameRetardantTests = [
  ['水平与垂直燃烧试验', 'Horizontal and vertical flammability test'],
  ['氧指数测定', 'Oxygen index test'],
  ['灼热丝试验', 'Glow-wire test'],
  ['针焰试验', 'Needle-flame test'],
  ['建材烟密度测试', 'Smoke density test for building materials'],
];

export const manufacturingExamples = {
  research: [
    {
      title: ['PP 改性配方筛选', 'PP formulation screening'],
      description: ['以耐冲击和加工流动性为目标，对照不同配方的试样表现。', 'Compare sample formulations against impact resistance and processing flow targets.'],
    },
    {
      title: ['功能母粒分散验证', 'Functional masterbatch dispersion'],
      description: ['在相同加工条件下比较试片的外观、分散均匀性和色差。', 'Compare sample appearance, dispersion and colour variation under the same processing conditions.'],
    },
  ],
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
      title: ['力学性能验证', 'Mechanical performance testing'],
      description: ['按约定的制样和测试条件，对照不同材料试样的拉伸与冲击表现。', 'Compare tensile and impact behaviour under agreed specimen preparation and test conditions.'],
    },
    {
      title: ['热性能验证', 'Thermal performance testing'],
      description: ['根据使用温度和材料体系，选定热变形或维卡软化等测试方向。', 'Select tests such as heat deflection or Vicat softening based on the operating temperature and material.'],
    },
  ],
};

export const laboratoryEquipment = {
  mechanical: {
    title:['力学性能','Mechanical testing'],
    devices:[
      {id:'E12', name:['双柱落地式电子万能试验机','Dual-column floor-standing universal tester'], image:'lab-e12-alternate.jpg'},
      {id:'E13', name:['电子万能试验机','Universal testing machine'], image:'lab-e13-alternate.jpg'},
      {id:'E09', name:['摆锤冲击试验机','Pendulum impact tester'], image:'lab-e09-xc-jc.jpg'},
    ],
  },
  flow: {
    title:['加工、流动与流变','Processing, flow & rheology'],
    devices:[
      {id:'E19', name:['熔体流动速率仪','Melt flow rate tester'], image:'lab-e19-mfi-1211.jpg'},
      {id:'E20', name:['熔体流动速率仪','Melt flow rate tester']},
      {id:'E06', name:['无转子硫化仪','Moving die rheometer'], image:'lab-e06-front.jpg'},
      {id:'E34', name:['高温数字旋转粘度计','High-temperature digital rotational viscometer'], image:'lab-e34-selected.webp'},
      {id:'E35', name:['粘度计温度控制器','Viscometer temperature controller'], image:'lab-e35-selected.webp'},
      {"id":"E07","name":["注塑机","Injection moulding machine"],"model":["伊之密 UN160SKII","Yizumi UN160SKII"],"image":"lab-e07-selected.webp","imageNote":["原厂展会实拍","Manufacturer exhibition photo"]},
      {"id":"E39","name":["平板硫化机","Platen vulcanizing press"],"image":"lab-e39-selected.webp","imageNote":["卓胜同厂机型参考图","Reference photo of a Zhuosheng model"]},
      {"id":"E42","name":["挤出压延设备","Extrusion and calendering equipment"],"image":"lab-e42-selected.webp","imageNote":["普同三辊压延机｜辊组结构参考","Potop three-roll calender · roll assembly reference"]},
      {"id":"E38","name":["小型挤出吹膜试验装置","Small-scale extrusion and blown-film test system"],"image":"lab-e38-selected.webp","imageNote":["普同吹膜线｜结构参考图","Potop blown-film line · configuration reference"]},
      {"id":"E40","name":["小型塑料挤出机","Small plastic extruder"],"image":"lab-e40-selected.webp","imageNote":["ChemDict 平台｜外观参考图","ChemDict listing · appearance reference"]},
    ],
  },
  thermal: {
    title:['热性能与环境试验','Thermal & environmental testing'],
    devices:[
      {id:'E02', name:['热变形与维卡软化点测定仪','Heat deflection and Vicat tester']},
      {id:'E14', name:['氧化诱导期测试仪','Oxidation induction time tester'], image:'lab-e14-candidate.jpg'},
      {id:'E03', name:['高温高湿箱','Temperature and humidity chamber'], image:'lab-e03-alternate.jpg'},
      {id:'E15', name:['真空干燥箱','Vacuum drying oven'], image:'lab-e15-alternate.jpg'},
      {id:'E18', name:['电热鼓风干燥箱','Forced-air drying oven'], image:'lab-e18-alternate.jpg'},
      {id:'E30', name:['差示扫描量热仪','Differential scanning calorimeter'], image:'lab-e30-selected.webp'},
      {id:'E31', name:['热重分析仪','Thermogravimetric analyser'], image:'lab-e31-selected.webp'},
      {id:'E33', name:['紫外线耐候老化试验箱','UV weathering test chamber'], image:'lab-e33-selected.webp'},
    ],
  },
  analytical: {
    title:['分析、含水率与光学','Analysis, moisture & optics'],
    devices:[
      {id:'E21', name:['透过率雾度仪','Haze and transmittance meter'], image:'lab-e21-th-100-front.jpg'},
      {id:'E04', name:['HPLC 分离模块','HPLC separations module']},
      {id:'E05', name:['示差折光检测器','Refractive index detector']},
      {id:'E10', name:['电子卤素水分快速测定仪','Halogen moisture analyser'], image:'lab-halogen-open.jpg'},
      {id:'E28', name:['电子分析天平','Electronic analytical balance'], image:'lab-e28-selected.webp'},
      {id:'E32', name:['双量程电子分析天平','Dual-range analytical balance'], image:'lab-e32-selected.webp'},
    ],
  },
  fire: {
    title:['燃烧与安全测试','Flammability & fire testing'],
    devices:[
      {id:'E01', name:['水平垂直燃烧试验仪','Horizontal and vertical flammability tester']},
      {id:'E08', name:['氧指数测定仪','Oxygen index tester'], image:'lab-e08-front.jpg'},
      {id:'E17', name:['针焰试验机','Needle flame tester']},
      {id:'E22', name:['建材烟密度测试仪','Smoke density tester for building materials'], image:'lab-e22-alternate.jpg'},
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
      {"id":"E37","name":["箱式干燥机","Cabinet dryer"],"image":"lab-e37-selected.webp","imageNote":["台达 TTCD-5 同厂候选图","SINTD TTCD-5 · same-manufacturer reference"]},
      {"id":"E41","name":["料斗式干燥机","Hopper dryer"],"image":"lab-e41-selected.webp","imageNote":["G-Plas 外观参考图","G-Plas appearance reference"]},
    ],
  },
  auxiliary: {
    title:['辅助设备','Auxiliary equipment'],
    devices:[
      {id:'A01', name:['智能不锈钢电热板','Stainless steel laboratory hotplate'], image:'lab-a01-series.jpg'},
      {id:'A02', name:['压缩气体钢瓶柜','Compressed gas cylinder cabinet'], image:'lab-a02-alternate.jpg'},
      {id:'A04', name:['指针式橡胶硬度计','Dial rubber durometer']},
      {id:'E27', name:['透明双手套口操作箱','Clear dual-port glove box'], image:'lab-e27-selected.webp'},
      {id:'A05', name:['灰白双门钢瓶安全柜','Grey double-door gas cylinder cabinet'], image:'lab-a05-selected.webp'},
      {"id":"A06","name":["移动式工业冷风机","Portable industrial air cooler"],"image":"lab-a06-selected.webp","imageNote":["雷豹 MFC16000 同品牌候选图","LEBON MFC16000 · same-brand reference"]},
    ],
  },
};

export const services = {
  selection: {
    name: ['材料选型', 'Material selection'],
    summary: ['按基材、成型工艺和阻燃目标筛选材料。', 'Shortlist materials by base resin, forming process and flame-retardancy target.'],
    enquiryType: 'technical',
    input: ['制品用途、基材及牌号、注塑或挤出等加工方式、目标阻燃标准及等级、最小壁厚。如有无卤、颜色或力学性能要求，请一并提供。', 'Share the part application, base resin and grade, processing method such as injection moulding or extrusion, target flammability standard and rating, and minimum wall thickness. Include any halogen-free, colour or mechanical requirements.'],
    deliverable: ['给出候选材料或 PP 阻燃母粒的选型建议，列明可提供的牌号资料、建议验证的试样厚度和测试项目。', 'We recommend candidate materials or PP flame-retardant masterbatch grades and identify available grade data, suggested specimen thicknesses and tests.'],
    scope: ['覆盖基材匹配、阻燃目标和加工适配性评估。实际阻燃表现按双方约定的制样和测试条件验证。', 'We assess base resin compatibility, flame-retardancy targets and processing fit. Performance is verified under agreed specimen preparation and test conditions.'],
  },
  development: {
    name: ['定制打样', 'Custom development & sampling'],
    summary: ['确认样料规格、试样数量和验收项目。', 'Define sample specifications, quantities and acceptance criteria.'],
    enquiryType: 'sample',
    input: ['图纸、参考样件或目标规格，拟用基材、样品数量、关键验收指标和期望到样日期。使用客户基材时，请注明牌号及可提供的数量。', 'Share a drawing, reference part or target specification, plus the intended resin, sample quantity, key acceptance criteria and requested arrival date. For customer-supplied resin, include the grade and available quantity.'],
    deliverable: ['评估后确认打样方案、出样日期和检测项目，按约定交付样料或试样及相应的测试记录。', 'After review, we confirm the sampling plan, sample-ready date and agreed tests, then deliver sample material or test specimens and the corresponding test records as agreed.'],
    scope: ['按项目确认样品形式、数量和验收方法。收到完整资料及所需来料后确认出样周期，复样或第三方检测时间单独确认。', 'Sample format, quantity and acceptance criteria are agreed per project. We confirm the lead time after receiving the full brief and any required materials. Repeat samples and third-party testing have separate schedules.'],
  },
  support: {
    name: ['加工与售后', 'Processing & after-sales support'],
    summary: ['评估试产条件，协助排查已供批次的加工或质量异常。', 'Review trial conditions and help investigate processing or quality issues for supplied batches.'],
    enquiryType: 'technical',
    input: ['加工方式、设备、关键工艺参数、计划数量及验收要求。反馈异常时，请补充订单号或批号、问题照片或样件，以及异常出现时的工况。', 'Share the process, equipment, key settings, planned volume and acceptance criteria. For an issue, include the order or batch number, photos or affected samples, and operating conditions when it occurred.'],
    deliverable: ['确认可承接的加工环节和试产条件。对已供批次的异常，协助核查批次和工艺记录，反馈排查结果、调整建议及复验安排。', 'We confirm which processing steps we can handle and the trial conditions. For issues with supplied batches, we help review batch and process records and share findings, recommended adjustments and any retest plan.'],
    scope: ['涵盖加工可行性评估、试产沟通和已供批次的技术排查。加工排期在规格及数量确认后确定，售后处理时间根据现场资料和复验需要确认。', 'Support covers processing feasibility, trial coordination and technical investigation of supplied batches. We schedule processing once specifications and quantities are agreed and confirm the after-sales timeline after reviewing site information and retest needs.'],
  },
  trade: {
    name: ['进出口合作', 'International trade'],
    summary: ['确认供货、随货文件及跨境交付条件。', 'Confirm supply, shipment documents and cross-border delivery terms.'],
    enquiryType: 'trade',
    input: ['进出口方向、产品或牌号、采购量、目的国家或地区及港口或交货地、期望交期，以及贸易条款和随货文件要求。', 'Specify import or export, product or grade, order volume, destination country or region and port or delivery point, requested delivery date, trade terms and required shipment documents.'],
    deliverable: ['确认可供规格、包装和起订量，反馈报价、预计备货或出运时间及可提供的文件清单。', 'We confirm available specifications, packaging and minimum order quantity, then provide a quote, an estimated readiness or dispatch date and a list of available documents.'],
    scope: ['按订单确认供货、包装、单证和物流责任。备货或生产、国际运输及清关的预计时间分别确认。', 'Supply, packing, documentation and logistics responsibilities are agreed per order. Estimates for stock preparation or production, international transit and customs clearance are confirmed separately.'],
  },
};

export const articles = {
  'film-selection': ['应用案例示例', 'Illustrative case', '表面保护膜如何选型？', 'How do you select a protective film?', '以假设的项目需求说明选膜流程，包括基材、贴合与剥离、运输和仓储。', 'A hypothetical project shows how substrate, adhesion, removal, transport and storage inform film selection.', 2, [
    ['描述被贴表面','Describe the substrate','先确认材料、涂层、表面粗糙度及可提供的样件。保护膜的适配性需要在真实表面上确认。','Confirm the material, coating, roughness and available samples. Check compatibility on the actual surface.'],
    ['确定保护窗口','Define the protection window','记录贴覆温度、存放环境、持续时间以及撕除方式。据此确定试样和测试条件。','Record application temperature, storage conditions, duration and removal method to define test conditions.'],
    ['以样件验证','Validate on samples','从剥离表现、残胶与外观记录选择结果，再讨论规格与用量。','Review peel behaviour, adhesive residue and appearance before confirming specifications and volume.'],
  ], 'pe-protective-film', 'electronics'],
  'selection-checklist': ['技术专栏', 'Technical guide', '塑料材料询价前，准备哪些资料？', 'What to prepare for a plastics enquiry', '整理产品用途、工艺、目标性能与预计用量，有助于一次说明采购需求。', 'Collect application, process, performance targets and expected volume for a clearer enquiry.', 1, [
    ['应用与工艺','Application and process','说明制品功能、使用环境、现有设备及加工方式。','Describe the part, service environment, existing equipment and processing method.'],
    ['技术与商务条件','Technical and commercial requirements','整理必需的测试项目、可用的对标牌号、样品数量和预计采购计划。','List required tests, benchmark grades, sample quantities and anticipated purchasing plans.'],
  ], 'pp-injection', 'industrial'],
};

export const jobs = [
  { id:'research', type:['研发技术','Research & engineering'], name:['材料研发工程师','Materials development engineer'], text:['材料选型、配方验证和试样协调。','Material selection, formulation testing and sample coordination.'], keywords:['高分子 改性 实验','polymer R&D lab'] },
  { id:'production', type:['生产制造','Manufacturing'], name:['生产工艺与质量专员','Production and quality specialist'], text:['工艺验证、质量记录及异常分析。','Process verification, quality records and issue analysis.'], keywords:['质检 品控 品质','QC QA inspection'] },
  { id:'sales', type:['销售运营','Sales & operations'], name:['国内与国际业务专员','Domestic and international sales specialist'], text:['客户需求、产品资料和跨部门协调。','Customer requirements, product documentation and cross-functional coordination.'], keywords:['商务 外贸','commercial trade'] },
];
