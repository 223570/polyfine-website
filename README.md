# Polyfine 聚美 · 官网 V7

使用 Node.js 24 或更高版本。运行 `pnpm install --frozen-lockfile`、`pnpm build` 和 `pnpm start`。官网服务同时提供页面和简历投递接口，默认网址为 `http://127.0.0.1:4290/`。

## 内容维护

- `src/content.mjs` 保存业务分类、产品、应用、研发能力、技术文章和岗位。中英文内容成对维护。产品的 `featured` 字段控制导航推荐、标签和筛选。
- `build.mjs` 负责导航、页面模板及构建。修改内容或样式后执行 `pnpm build`。上线时运行 `pnpm start`，由 HTTPS 反向代理转发至官网服务，包含 `/api/website-config` 和 `/api/website-resume`。
- `dist/assets` 保存工业配图。首页轮播使用三张 `hero-*.webp`，「探索聚美」的六个栏目各用一张专属 `explore-*.jpg`。这些图片为生成的编辑配图。
- 正式发布并允许收录时，将 `POLYFINE_ORIGIN` 设为真实域名、`POLYFINE_INDEXABLE` 设为 `1` 后重新构建。联系方式和邮箱授权配置由运行中的官网服务读取。

### GitHub Pages 发布

在独立构建目录把 `POLYFINE_ORIGIN` 设为 GitHub Pages 的完整站点网址，设置 `POLYFINE_STATIC_PAGES=1` 后运行 `pnpm build`，并将 `dist` 的内容及空的 `.nojekyll` 文件发布到 `gh-pages` 分支根目录。该构建公开手机号和 QQ 邮箱，简历页提供邮箱投递入口。云服务器使用默认构建模式并运行 `pnpm start`，从服务器读取联系人和投递设置。

## 评审范围

企业登记信息和公开备案附有资料来源。产品查找器内的选型指南与在产产品分开呈现。访客点击导航或页脚的「联系我们」即可查看手机号和邮箱。

### 官网联系方式

以 `.env.example` 为模板，配置官网服务环境或在项目目录下填写 `.env`。`POLYFINE_CONTACT_PHONE` 为公开电话，`POLYFINE_CONTACT_EMAIL` 同时用于「联系我们」和简历邮件收发。使用 QQ 邮箱的完整地址。更新后重启官网服务并刷新页面，电脑端和手机端将读取相同的配置。

### 简历投递

在正式 QQ 邮箱设置中启用 SMTP，将授权码填入 `POLYFINE_QQ_SMTP_AUTH_CODE`。留空时官网正常显示公开联系方式，在线投递暂未开放。授权码仅由官网服务读取。配置后运行 `pnpm verify:mail` 校验邮箱连接和授权，重启官网服务，再用一份虚拟简历验证投递并在 QQ 收件箱核对邮件正文和附件。

招聘页会自动带入岗位。提交时，官网服务将填写内容和选中的 PDF、DOC 或 DOCX（最多 5 MB）直接发到配置的邮箱。SMTP 确认接收后，页面显示「简历已提交」。官网服务通过内存处理资料和附件，随后交给邮件服务。

本地验证使用同一套网页和官网服务。将邮箱临时设为 `polyfine-recruitment@qq.invalid`，并将 Mailpit 的 SMTP 监听在 `127.0.0.1:1025`。本地收到的邮件可在 `http://127.0.0.1:8025/` 查看。此地址仅在本地监听且关闭搜索收录时可用。正式部署需配置可用的 QQ 邮箱，开通在线投递时再配置授权码。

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
