# 项目交接记录

> 最后更新：2026-11-29。给后续修改任务（无论是我还是别的 agent）看的现状说明，不是用户文档。
> 用户文档在 `README.md`；内容更新规则在 `docs/CONTENT.md`。

## 1. 线上地址与仓库

| 站点 | 地址 | 仓库 | 分支 |
| --- | --- | --- | --- |
| 个人主页 | https://yin-huamin.github.io/ （根路径跳 `/en/`） | `yin-huamin/yin-huamin.github.io` | `master` |
| 中文主页 | https://yin-huamin.github.io/zh/ | 同上 | 同上 |
| PacBio 手册 | https://yin-huamin.github.io/pacbio-book/ | `yin-huamin/pacbio-book` | `main` |

- 两个仓库都用 **GitHub Actions** 部署（`actions/configure-pages` → `withastro/action@v6` → `actions/deploy-pages@v5`）。Pages 的 Source 必须在仓库 Settings → Pages 里设为 **GitHub Actions**；`configure-pages` 的 `enablement` 需要 PAT，默认 token 不能自动启用。
- 旧站快照：tag **`legacy-hexo-2023`** = `a6279df`（2023-10 的 Hexo 版本），推送新站时用 `--force-with-lease` 覆盖 `master`，历史靠这个 tag 保留。
- 本地目录：主站 `D:\project\project-01-website`，手册 `D:\project\project-02-PacBioStudyBook`（仓库名仍是 `pacbio-book`，两者不必同名）。

## 2. 技术栈

- **Astro 5** 静态输出，零客户端框架；`@astrojs/sitemap`。
- 手册站额外用 **Pagefind**（构建后生成索引，构建命令是 `astro build && pagefind --site dist`）。
- 字体自托管 **Geist / Geist Mono**（`public/fonts/*.woff2`，可变字重），不连 Google Fonts。中文回落到 PingFang / 微软雅黑。
- 双语路由手写：`src/pages/[lang]/…` + `getStaticPaths`，没有用 Astro 的 i18n 集成。

## 3. 目录与内容模型

```
03_blog/<slug>/index.md   博客文章（Markdown，直接改这里）；配图在 03_blog/<slug>/images/
03_blog/<slug>/index.html 整页 HTML 博客（原样输出）+ meta.json（列表元数据）
03_blog/PACBIO学习手册/    独立手册的旧稿（未进 git）
src/data/posts.ts         博客列表数据源（Markdown + HTML 博客合并、按日期倒序）
src/data/htmlPosts.ts     扫描 03_blog/*/index.html
src/pages/zh/blog/[htmlpost].astro  整页 HTML 博客页面（原样输出 index.html）
src/data/site.ts          站点信息、导航、中英文案（含手册/工具站地址 SITE.book、SITE.gpython、SITE.meta）
src/data/cv.ts            教育、技能、软件与平台（中英双语字段）
src/data/publications.ts  7 篇论文（DOI/PMID 已核对 + formatRest 卷期页格式化）
src/data/publications.ts  另含 yinsPosition 备注
src/layouts/BaseLayout.astro
src/pages/[lang]/…        首页、cv、publications、blog、blog/[slug]、contact
src/pages/2023/…/index.astro  旧 URL 的两张跳转页
src/pages/404.astro
public/images/papers/*.webp   论文第 1 页灰度缩略图（320×426）
public/images/metagenome-bioin.webp  Hero 右上角徽标（透明，562×544）
```

博客文章目前只有中文（`lang: zh`），英文站直接复用同一批文章（卡片链接指向 `/zh/blog/<slug>/`）。

**博客位置（2026-12-24 第二次调整后）**：所有博客都在 `03_blog/<slug>/` 文件夹里，一篇一个文件夹。

- Markdown 博客：`03_blog/<slug>/index.md` + 配图 `03_blog/<slug>/images/`（md 内用相对路径 `./images/xxx.webp`，Astro 构建时优化）；glob loader 为 `base: './03_blog', pattern: '*/index.md'`，id 形如 `<slug>/index`，取 slug 用 `id.split('/')[0]`。
- 整页 HTML 博客：`03_blog/<slug>/index.html`（字节级原样输出，SHA256 与源文件一致）+ `meta.json`（title/date/summary 供列表用）；由 `src/pages/zh/blog/[htmlpost].astro` 用 `set:html` 输出。目前只有 `yinshi-chunqiu`（尹氏春秋溯源，原文来自 `C:\Users\yinhm\Downloads\尹氏春秋.html`，未改内容）。
- 列表：首页与博客页都用 `src/data/posts.ts` 的 `getBlogPosts()`（Markdown 集合 + 带 meta.json 的 HTML 博客，按日期倒序）。`src/data/posts.ts` 用 `import.meta.glob('/03_blog/*/meta.json')` 自动发现 HTML 博客。
- `.gitignore` 只排除 `03_blog/PACBIO学习手册/`；博客 md/images/html/json 均已纳入 git。旧的 `public/images/blog/` 已删除（图片进了各自博客文件夹）。

手册站在**另一个仓库** `D:\project\project-02-PacBioStudyBook`（远程仍叫 `pacbio-book`）：内容源是 `src/content/book/*.md`，直接编辑提交即可；配图在 `public/figures/`。主站目录里的 `03_blog/PACBIO学习手册/` 是迁移前的旧稿（未进 git），仅作存档。

## 4. 设计系统：Discover（refero style）

来自 skill `design-taste-frontend` 的 `refero-styles/Discover`。核心 token（`src/styles/global.css`）：

| token | 值 | 用途 |
| --- | --- | --- |
| `--ink` | `#121212` | 正文、标题 |
| `--canvas` | `#ffffff` | 背景 |
| `--slate` | `#8e8e93` | 次要信息、元数据 |
| `--fog` | `#dbdada` | 分割线、卡片边 |
| `--coral` | `#ee585a` | 唯一彩色：焦点环、徽标、favicon、少量标记 |
| `--coral-text` | `#c9393c` | 正文链接专用（加深后对比度 5.1:1，过 WCAG AA） |

- 版式：画布 1320px，正文 820px；导航高 72px 吸顶；卡片 32px 圆角 + 单阴影 `rgba(72,72,74,.16) 0 2px 32px`；按钮/语言切换/回到顶部为胶囊。
- 字号：正文 17px/1.6；H1 44px；H2 30px；首页名字 `clamp(48px, 7vw, 88px)`。
- 中文标题刻意用无衬线（Windows 上衬线会落到 SimSun，大字号发虚）；英文标题同样无衬线，统一 Geist。
- 首页 Hero：徽标绝对定位在右上、半透明（`opacity: .5`），`right: calc(50% - 50vw + 220px)`（贴视口右侧留 220px），文字 `z-index: 1` 压在上面。
- 移动端：≤720px 时徽标改为静态块、右对齐、62% 宽，位于文字上方。

## 5. 页面清单

- 首页 `/`（跳 `/en/`）、`/en/`、`/zh/`：单位行 → 灰线 → 名字 → 简介 → 「最新博客」五张卡（PacBio 手册、Genomic Python 手册、宏基因组文献索引、两篇旧文；三列布局自然排成 3+2）→ 「论文」三篇代表作 + 全部 7 篇。
- `/zh/cv/`：教育（含导师）、技能、软件与平台、论文入口；顶部一句「简历 PDF 版本可通过邮件索要」。
- `/zh/publications/`：年份栏 + 每篇左侧首页缩略图 + 作者/期刊/卷期页 + DOI/PubMed。
- `/zh/blog/`：一行一条卡片（两本手册 + 两篇旧文），无 tag；文章页保留日期与「原文」链接。
- `/zh/contact/`：邮箱、GitHub、公众号、单位一行。
- 手册站：14 页（导读、第 1–12 章、附录），56px 工具栏 + 360px 树形侧栏 + 860px 正文 + Pagefind 搜索；配图在 `public/figures/`。

## 6. 本地工具脚本（`materials/tools/`，被 `.gitignore` 排除）

| 脚本 | 作用 |
| --- | --- |
| `make_paper_thumbs.py` | 用 PyMuPDF 渲染 7 个 PDF 第 1 页 → `public/images/papers/*.webp`（320px 宽、灰度） |
| `make_og.py` | 生成 `public/og-image.png`（1200×630，PIL + 系统字体） |
| `convert_legacy.py` | 旧站两篇博客 → Markdown + 图片转 WebP（一次性迁移用） |

手册站里还有一个 `tools/build-content.py`（在 `pacbio-book` 仓库中）：**一次性迁移脚本**，2026-11-29 从主站 `03_blog/` 旧稿生成初版章节用；现在手册的内容源是 `project-02-PacBioStudyBook/src/content/book/`，**不要再运行这个脚本**（会整体覆盖手改内容）。

## 7. 本机环境与坑（重要）

- 本机到 `github.com:443` 的 **HTTPS 不通**（`git fetch` 超时）；推送/拉取都走 **SSH**（已把本机公钥加到账号，验证过 `Hi yin-huamin!`）。
- **`git fetch` 必须加 `-c protocol.version=0`**：协议 v2 在接收 pack 时卡在 `index-pack`，加上即正常。推送也用这个参数。
- npm 缓存改到项目内（`.npmrc` 的 `cache=…\.npm-cache`），否则沙箱会拦 `%LOCALAPPDATA%\npm-cache` 的写入。
- 跑 Astro 构建前设 `ASTRO_TELEMETRY_DISABLED=1`，否则 telemetry 会往 `%APPDATA%\astro` 写配置被拦。
- 本会话 Windows 文件权限曾被破坏导致所有 shell 命令失败，已用 DSH 的 ACL 修复脚本修好（恢复记录在 `D:\project\dsh-acl-recovery`）。
- 本地预览：主站 `npm run dev`（4321）、手册 `npm run build && npm run preview`（4323，`/pacbio-book/` 前缀）。

## 8. 决策记录

1. **框架选 Astro**（而非 Hugo Blox / Docusaurus / al-folio）：内容要做 schema 校验、手册要做成"书"、且由 agent 长期喂内容。
2. **手册独立仓库**（`pacbio-book`）：手册体量大（14 页 + 13 图 + 搜索索引），和主页分开部署、分开维护。
3. **不公开 PDF**：论文只放 DOI / PubMed + 第 1 页缩略图；手册不提供 PDF 下载（用户明确要求）。
4. **不展示个人照片**；About 页删除，主页即"关于"（导航「关于」指向 `/zh/`）。
5. **英文站复用中文文章**：不强制翻译正文，只翻译界面文案与标题。
6. **风格定为 Discover**：白底近黑 + 单一珊瑚强调 + 32px 软卡片 + Geist；用户先后否掉了"米色纸+衬线"（第一版）和"纯黑白无彩色"（第二版）。
7. **首页 Hero 徽标**：用户反复调位置后定稿为右上、半透明 50%、贴视口右侧 220px。
8. **手册内容源 = 手册仓库的 `src/content/book/`**：直接编辑、提交推送即可；`03_blog/PACBIO学习手册/src/` 是迁移前的旧稿（未进 git），`tools/build-content.py` 只作一次性迁移记录保留，不再运行。
9. **许可证 = MITNC-1.0（MIT + NO CLAUDE）**：两个仓库都加了 `LICENSE`（版权行 Huamin Yin 2026，取自 the-shop/mitnc）。`package.json` 写 `SEE LICENSE IN LICENSE`；README 标明第三方素材不在许可内。source-available，非 OSI 开源。`public/robots.txt` 同时拒了 ClaudeBot / Claude-Web / Claude-User / Claude-SearchBot / anthropic-ai。

## 9. 后续可做（按优先级）

- **暗色模式**：目前只有浅色（Discover 本身是浅色系），要加需重定 token。
- **手册站与主站的品牌一致性**：目前手册用同一套 token，但侧栏/工具栏是书的结构，没有做移动端以外的响应式细节。
- **打印样式**：CV 和论文页还没有 `@media print`。
- **论文缩略图版权**：第 1 页来自出版社 PDF，个人站点常见但版权归出版社；如被要求可撤掉。
- **首页 Hero 定位**：`right: calc(50% - 50vw + 220px)` 是逐次微调的结果，窗口很窄时可能压到文字，必要时改成两栏非重叠布局。

## 10. 关键提交

主站（`master`）：
- `52ccdee` 初始 Astro 双语站点
- `223b948` 旧站两篇博客迁移 + 图片 WebP 化
- `bfdf0a7` Discover 视觉系统
- `73b85b1` 博客卡片/论文缩略图/Perl/单位行
- `8c4605c` 首屏徽标 + 简历索取邮件
- `6db994b` 英文文案（Grade 2 / Basic medical science / Python familiar）

手册（`main`）：`c831c1a` 初始、`e039c15` 黑白、`124e7c6` Discover、`69b3bef` 启用 Pages 后重跑部署。
