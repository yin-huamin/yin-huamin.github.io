# 内容更新流程

这个站点的原则：**你只管给内容，转换、校验、提交、部署由我完成。** 下面写清楚每种内容怎么交接、我会改哪里、出问题在哪一步暴露。

## 1. 你给我什么

| 你给的东西 | 形式 | 例子 |
| --- | --- | --- |
| 新博客文章 | `.md`（首选）或 `.docx` | `新的文章.md`、`实验笔记.docx` |
| CV 变动 | 一段中文/英文说明，或更新后的简历 | 「加了 2026 年的 XXX 奖学金」 |
| 新论文 | 标题或 DOI，或直接给引用串 | 「接受在 XX 期刊，DOI 10.xxxx/yyy」 |
| 手册章节修订 | `.md`（章节文件） | `project-02-PacBioStudyBook/src/content/book/ch11.md` |
| 图片 | `.png` / `.jpg`（原图即可，我来压） | 实验图、截图 |

**文件名不重要，标题我会从正文或你的一句话里取。** 但请在文件里保留标题、日期（如果重要）、以及希望出现的标签。

## 2. 我会做什么

1. **转格式**：`.docx` → Markdown（保留标题层级、列表、表格、代码块；图片抽出）。
2. **落内容**：
   - 博客 → `03_blog/<slug>/index.md`（每篇一个文件夹）；整页 HTML 博客 → `03_blog/<slug>/index.html` + `meta.json`（原样输出，不改内容）
   - 论文 → `src/data/publications.ts` 追加一条，DOI / PMID 走 Crossref 与 PubMed 核对
   - CV → `src/data/cv.ts`（中英字段同时改）
   - 手册 → 手册仓库 `project-02-PacBioStudyBook/src/content/book/*.md`（直接在仓库里改，不再走生成脚本）
3. **图片本地化**：图片放到 `03_blog/<slug>/images/`，统一转 WebP、宽度上限 1400 px、带懒加载，Markdown 里用 `./images/001.webp` 相对路径（Astro 构建时自动优化）。**不引用外链**（语雀/微信/知网的外链会失效或防盗链）。
4. **校验**：front matter 字段由 `src/content.config.ts` 的 schema 强制检查，字段错了 `npm run build` 直接失败，不会静默发布半成品。
5. **本地预览**：`npm run dev` → 你看 `http://127.0.0.1:4321/zh/...` 确认。
6. **提交 + 推送**：commit 信息说明改了什么；主站推 `master`、手册推 `main`，GitHub Actions 自动构建部署。
7. **线上核对**：部署完成后检查线上页面的状态码、图片、跳转。

## 3. 博客 front matter 字段

```yaml
---
title: "文章标题"          # 必填
date: 2026-01-15           # 必填，YYYY-MM-DD
lang: zh                   # 必填，zh 或 en
summary: "一句话摘要"       # 选填，列表页显示
tags: ["计算机", "笔记"]    # 选填
draft: false               # 选填，true 则不发布
legacyUrl: "https://..."   # 选填，旧站原文链接
---
```

## 4. 图片规范

- 目录：`03_blog/<slug>/images/001.webp`（跟着文章走）
- 文中引用：`![](./images/001.webp)`（相对 Markdown 文件的路径，构建时 Astro 输出到 `/_astro/…`）
- 宽度 ≤ 1400 px、体积尽量 < 300 KB；截图优先 WebP。
- 手册配图：`project-02-PacBioStudyBook/public/figures/`，文中用 `/pacbio-book/figures/figNN.svg`。

## 5. 发布与回滚

- 发布：主站 `master`、手册 `main` 推送即触发各自仓库的 `.github/workflows/deploy.yml`。
- 回滚：`git revert <commit>` 再推，或把 `main` 重置到上一个提交后强推。
- 旧站快照：git tag `legacy-hexo-2023`（2023 年的 Hexo 版本）。

## 6. 目录约定

| 目录 | 作用 | 是否进仓库 |
| --- | --- | --- |
| `03_blog/<slug>/` | 博客：`index.md` + `images/`，或 `index.html` + `meta.json` | 是（`03_blog/PACBIO学习手册/` 除外） |
| `src/data/` | 结构化数据（CV、论文、站点信息、博客列表 posts.ts） | 是 |
| `public/images/` | 站点公共图片（论文缩略图、徽标等；博客配图已移到 03_blog） | 是 |
| `02_cv/`、`00_publish/`、`01_photo/`、`materials/` | 原始素材与草稿 | 否（`.gitignore`） |

原始素材不进仓库的原因：仓库是公开的（GitHub Pages 免费版要求公开仓库），论文 PDF、生活照原图、草稿都不该被公开索引。
