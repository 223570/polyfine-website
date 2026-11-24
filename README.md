# Polyfine 聚美 · 官网 V7 评审版

用浏览器打开 `dist/index.html` 即可操作。也可以运行 `node preview.mjs`，通过浏览器访问终端显示的网址。预览和构建均使用 Node.js 内置模块，无需安装 npm 依赖。

## 内容维护

- `src/content.mjs` 保存业务分类、演示产品、应用、研发能力、技术文章、岗位与联系方式。中英文内容成对维护。产品的 `featured` 字段控制导航推荐、标签和筛选。
- `build.mjs` 负责导航、页面模板及构建。修改内容或样式后执行 `node build.mjs`，将 `dist` 整体放到静态托管服务。
- `dist/assets` 保存工业配图。首页轮播使用三张 `hero-*.webp`，「探索聚美」的六个栏目各用一张专属 `explore-*.jpg`。这些图片为生成的编辑配图。
- 评审版使用 `noindex`。正式发布时，在构建环境设置 `POLYFINE_ORIGIN` 为真实域名、`POLYFINE_INDEXABLE=1` 后重新构建。页面已有标题、描述、canonical、双语 hreflang 与站点地图。

## 评审范围

企业登记信息和公开备案附有资料来源。选型内容与岗位方向仍为评审资料。询盘可生成、复制或下载本地草稿。填写正式业务邮箱后可从草稿打开邮件客户端。

招聘页支持选择岗位并填写简历。评审版使用 recruitment@example.com 演示收件地址，模拟提交只在页面上显示反馈，不发送邮件，也不保存简历。正式自动投递需要配置公司收件地址和服务端发信渠道。

<details>
<summary>查看首页图片的 ImageGen 提示词</summary>

**hero-pellets.webp**

Landscape 3:2 brand editorial photo backdrop for a polymer materials company. Commercial macro photography of vividly coloured real injection-moulding resin pellets and translucent masterbatch, mostly rounded short cylinders, with a fine loose spill flowing diagonally across a deep indigo worktop from the lower middle toward the upper right. Tangible glossy details and subtle manufacturing marks. Rich sunflower orange, coral, wine purple, and cobalt pellets with touches of lime and cyan, clustered by color with a few natural overlaps. Clear visual hierarchy, the major colorful sweep should fill most of the frame and upper-right; keep the lower-left quadrant relatively dark blue-violet and visually quiet for website text. Realistic studio softbox lighting, shallow depth of field and softened farther edges, high quality tactile editorial design. Full bleed, no logo, no text, no border, no type or interface, no floating orbs.

**hero-protective-film.webp**

Landscape 3:2 editorial photo backdrop for a plastics company. Photoreal studio macro photograph of layered translucent polymer protection film, with a wide sheet peeling and curling off a glossy turquoise roll, an overlapping coral pink and violet tinted sheet, and warm golden highlights from colored lighting. Thick tactile reflections and fine peel edges, like real PET and PE sheets. Graphic broad curves and spacious composition, the brightest roll and curling edges from center toward top-right, darker petrol purple lower-left space for white web copy. Shallow depth of field toward the back, richer colors but realistic optics. Corporate design photography, cinematic photographed industrial material, full bleed, no people, no text, no logo, no UI.

**hero-moulding.webp**

Landscape 3:2 photo backdrop, high-end editorial photograph about plastics manufacturing. In a real materials development studio, close-up of a precisely milled gunmetal injection mould tool and a neatly fanned arrangement of actual small moulded polymer test swatches with a satin finish. Violet, cobalt, warm orange, chartreuse and warm vermilion accents across the swatches. Show the materials and machining together, large and tangible, a distinct diagonal composition with the metallic fixture and color samples occupying the right and upper thirds. Let the lower left go quiet and dark blue for a website caption. Shallow depth of field with soft foreground and background, refined photographic lighting, crisp-enough shapes, professional industrial realism, no person, no diagrams, no text, no labels, no logos, no UI.

**careers-team.webp**

Landscape 3:2 commercial editorial photography for a recruitment card on a polymer manufacturing website. Two real-looking East Asian manufacturing engineers, one woman and one man, in clean slate blue work jackets and clear protective glasses, working together at a modern industrial quality-control station beside a plastic processing line. Natural upright stance, one holding a small orange polymer profile sample and discussing it. Layered background of credible production equipment; warm light from one side and subtle cool industrial accents. Candid and calm, uncluttered editorial composition for a rectangular card, leave enough room above heads for cropping. No logos, no text, no identifying marks. This is illustrative stock-style photography of a fictional team.

</details>
