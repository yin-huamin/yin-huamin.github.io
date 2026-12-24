# Huamin Yin · Personal Site

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

中英双语个人学术网站（Astro 5 静态站点），另有独立的《PacBio 学习手册》站点。

- 主页：<https://yin-huamin.github.io/>（根路径跳 `/en/`，中文 `/zh/`）
- 手册：<https://yin-huamin.github.io/pacbio-book/>
- 部署：GitHub Actions → GitHub Pages（`master` 分支推送即触发）

## 仓库

| 站点 | 仓库 | 分支 | 本地目录 |
| --- | --- | --- | --- |
| 主页 | `yin-huamin/yin-huamin.github.io` | `master` | `D:\project\project-01-website` |
| 手册 | `yin-huamin/pacbio-book` | `main` | `D:\project\project-02-PacBioStudyBook` |

旧站（Hexo，2023-10）以 tag **`legacy-hexo-2023`** 保留在主页仓库。

## 目录结构

```
03_blog/                    所有博客：每篇一个文件夹（03_blog/<slug>/）
  fitness-plan/
    index.md                普通博客（Markdown + front matter）
    images/                 文内配图（md 里用相对路径 ./images/xxx.webp）
  computer-systems/
    index.md
    images/
  yinshi-chunqiu/
    index.html              整页 HTML 博客（原样输出，不经过 Markdown，内容不要改）
    meta.json               列表用元数据：title / date / summary
  PACBIO学习手册/            独立手册的旧稿（未进 git）
src/
  data/
    site.ts            站点信息、导航、中英文案（含手册站地址）
    cv.ts              CV：教育、技能、软件与平台（中英双语字段）
    publications.ts    论文数据（DOI / PMID 已核对）
    posts.ts           博客列表数据源（Markdown 博客 + HTML 博客合并、按日期倒序）
    htmlPosts.ts       扫描 03_blog/*/index.html（整页 HTML 博客）
  layouts/BaseLayout.astro
  pages/
    index.astro                 / → /en/
    [lang]/index.astro          首页（单位、名字、博客卡片、论文代表作）
    [lang]/cv.astro             简历
    [lang]/publications.astro   论文（年份栏 + 首页缩略图）
    [lang]/blog/…               博客列表（一行一条）与 Markdown 文章页
    zh/blog/[htmlpost].astro    整页 HTML 博客的页面（原样输出 03_blog/<slug>/index.html）
    [lang]/contact.astro        联系
    2023/…/index.astro          旧 URL 跳转页
    404.astro
public/
  fonts/                Geist / Geist Mono（自托管）
  images/papers/*.webp  论文第 1 页缩略图
  images/metagenome-bioin.webp  首页右上角徽标
  og-image.png, favicon.svg
```

## 日常更新

| 更新内容 | 做法 |
| --- | --- |
| 新博客文章 | 新建 `03_blog/<slug>/index.md`（一个文件夹一篇），front matter 写 `title`、`date`、`lang: zh`、`summary`；配图放同一文件夹的 `images/`，正文用 `./images/xxx.webp` 引用 |
| 整页 HTML 博客 | 新建 `03_blog/<slug>/index.html`（原样输出）并配一个 `meta.json`（`title` / `date` / `summary`），列表会自动收录 |
| 新论文 | 在 `src/data/publications.ts` 加一条（DOI、PMID、作者列表），缩略图放 `public/images/papers/<id>.webp` |
| CV 变动 | 改 `src/data/cv.ts`（中英字段同时改） |
| 站点信息 | 改 `src/data/site.ts` |
| 手册章节 | 在 `pacbio-book` 仓库里改，或改源文件后重新生成 |

交接规则见 [docs/CONTENT.md](docs/CONTENT.md)；项目现状、设计系统与坑位见 [docs/HANDOFF.md](docs/HANDOFF.md)；新文章模板见 `templates/blog-post.md`。

## 本地预览与构建

```bash
npm install
npm run dev      # http://127.0.0.1:4321/
npm run build    # 生成 dist/
```

本机注意：GitHub 的 HTTPS 不通，`git fetch/push` 走 SSH 并加 `-c protocol.version=0`（协议 v2 会卡在 index-pack）；构建前设 `ASTRO_TELEMETRY_DISABLED=1`。

## 部署

推送到 `master` → `.github/workflows/deploy.yml`：`actions/configure-pages` → `withastro/action@v6` → `actions/deploy-pages@v5`。

仓库 Settings → Pages 的 Source 必须为 **GitHub Actions**（`configure-pages` 的自动启用需要 PAT，默认 `GITHUB_TOKEN` 做不到）。

## 注意

- `00_publish/`、`01_photo/`、`02_cv/`、`materials/`、`03_blog/PACBIO学习手册/` 是原始素材，被 `.gitignore` 排除，不进入公开仓库。
- 所有博客内容（Markdown、整页 HTML、配图）都在 `03_blog/<slug>/` 里，这是网页内容的唯一来源，已纳入 git；`03_blog/PACBIO学习手册/` 是另一个独立的手册项目源码，不参与博客加载。
- 博客配图不再放 `public/`：Markdown 里用相对路径 `./images/...`，构建时由 Astro 自动优化输出；目录外仍是 `/\_astro/…`。
- 不能同时存在 `03_blog/<slug>/index.md` 和 `index.html`（同一个 slug 只能属于一种）。
- 论文 PDF 不公开托管；页面上只放 DOI / PubMed 链接与第 1 页缩略图。
- 手册不提供 PDF 下载。

## License

原创代码与内容采用 **MIT + NO CLAUDE License（MITNC-1.0）**，见 [LICENSE](LICENSE)。SPDX：`LicenseRef-MITNC-1.0`。这是 source-available 许可（非 OSI 开源），对 Anthropic / PBC 及其关联方不授予任何权利。

- 第三方素材不在本许可范围内：`public/images/papers/*.webp` 是各出版社论文的第 1 页（版权归各期刊/出版社）；`03_blog/computer-systems/index.md` 一文注明为阅读《图解计算机系统》后整理的笔记，文字与插图版权归原作者。
- 依赖（Astro、Pagefind、Geist 字体等）保留各自许可证。
