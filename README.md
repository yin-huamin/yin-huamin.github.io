# Huamin Yin · Personal Site

中英双语个人学术网站：About / CV / Publications / Blog / Contact，外加中文《PacBio 学习手册》。

- 框架：Astro 5（静态输出，零客户端 JS）
- 部署：GitHub Actions → GitHub Pages，仓库 `yin-huamin.github.io`
- 线上地址：https://yin-huamin.github.io/ （根路径跳到 `/en/`）

## 目录结构

```
src/
  data/
    site.ts            站点信息、导航、中英文案
    cv.ts              CV：教育、方向、技能、软件与平台（中英双语字段）
    publications.ts    论文数据（DOI / PMID 已核对）
  content/
    blog/zh/*.md       中文博客（front matter: title/date/lang/summary/tags）
    blog/en/*.md       英文博客
    handbook/*.md      手册章节（由 03_blog 源文件生成）
  layouts/BaseLayout.astro
  pages/
    index.astro                 / → /en/
    [lang]/index.astro          首页
    [lang]/about.astro          关于（含照片与联系）
    [lang]/cv.astro             简历
    [lang]/publications.astro   论文
    [lang]/blog/…               博客列表与文章页
    [lang]/contact.astro        联系
    zh/handbook/…               手册目录与章节页
public/
  portrait.jpg
  handbook/figures/*            手册配图
  handbook/pacbio-handbook.pdf  整书 PDF
  handbook/pacbio-handbook.html 单页打印版
```

## 日常更新

| 更新内容 | 做法 |
| --- | --- |
| 新博客文章 | 在 `src/content/blog/zh/` 放一个 `.md`，front matter 写 `title`、`date`、`lang: zh`、`summary`、`tags` |
| 新论文 | 在 `src/data/publications.ts` 加一条（DOI、PMID、作者列表） |
| CV 变动 | 改 `src/data/cv.ts`（中英字段同时改） |
| 手册章节 | 改 `src/content/handbook/*.md`（源文件在 `03_blog/PACBIO学习手册/src/`，拷贝覆盖即可） |
| 站点信息 | 改 `src/data/site.ts` |

详细交接规则（支持什么格式、图片怎么放、校验在哪一步失败）见 [docs/CONTENT.md](docs/CONTENT.md)，新文章模板见 `templates/blog-post.md`。

## 本地预览

```bash
npm install
npm run dev      # http://127.0.0.1:4321/
npm run build    # 生成 dist/
```

## 部署

推送到 `main` 即触发 `.github/workflows/deploy.yml`：Astro 构建 → 发布到 GitHub Pages。

**一次性设置**：仓库 Settings → Pages → Source 必须选 **GitHub Actions**（旧的 Hexo 站是「Deploy from a branch」，不切换的话部署会失败；`configure-pages` 的自动启用需要 PAT，用默认 GITHUB_TOKEN 做不到）。

## 注意

- `00_publish/`、`01_photo/`、`02_cv/`、`03_blog/`、`materials/` 是原始素材，被 `.gitignore` 排除，不进入公开仓库。
- 论文 PDF 不公开托管；页面上只放 DOI 与 PubMed 链接。
