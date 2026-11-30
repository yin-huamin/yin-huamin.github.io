export type Lang = 'en' | 'zh';

export const SITE = {
  url: 'https://yin-huamin.github.io',
  name: { en: 'Huamin Yin', zh: '尹华敏' },
  brand: { en: 'Huamin Yin · Personal site', zh: '尹华敏·个人主页' },
  title: {
    en: 'Huamin Yin · Bioinformatics & Neurodevelopment',
    zh: '尹华敏 · 生物信息学与神经发育',
  },
  description: {
    en: 'Personal site of Huamin Yin — Ph.D. student at Southeast University. Statistical and computational methods for complex diseases; long-read sequencing and meta-omics.',
    zh: '尹华敏的个人网站。东南大学基础医学在读博士研究生，研究方向为长读长测序与宏多组学。',
  },
  email: 'yinhm@seu.edu.cn',
  github: 'https://github.com/yin-huamin',
  githubHandle: 'yin-huamin',
  wechat: 'MetagenomeBioin',
  // 手册独立站点；仓库建好后把这里换成最终地址。
  book: {
    url: 'https://yin-huamin.github.io/pacbio-book/',
    title: { zh: 'PacBio 学习手册', en: 'PacBio Handbook' },
    date: '2026-11-29',
    desc: {
      zh: '从测序原理写到甲基化分析的中文长手册，共 12 章。',
      en: 'A long-form Chinese handbook on PacBio sequencing, from the physics to methylation calling, in 12 chapters.',
    },
  },
  gpython: {
    url: 'https://yin-huamin.github.io/gpython-book/',
    title: { zh: '基因组拼装 Python 入门', en: 'Genomic Python Handbook' },
    date: '2026-11-29',
    desc: {
      zh: '写给有 R 基础、零 Python 的生物学研究生的入门书：从变量与字符串讲到 k-mer、de Bruijn graph 与基因组组装，共 25 章、5 篇。',
      en: 'A Python primer for biologists coming from R — variables and strings through k-mer, de Bruijn graphs and genome assembly. 25 chapters.',
    },
  },
  meta: {
    url: 'https://meta.seubiomed.com/',
    title: { zh: '宏基因组文献索引', en: 'Metagenome Literature Index' },
    desc: {
      zh: '每日汇总宏基因组、耐药与基因组拼装论文，AI 中文摘要 + 期刊指标。',
      en: 'Daily index of metagenomics, antimicrobial resistance and genome assembly papers, with Chinese summaries and journal metrics.',
    },
  },
  affiliation: {
    en: 'Ph.D. student (Grade 2) in Basic medical science · Advanced Institute for Life and Health, School of Medicine, Southeast University',
    zh: '基础医学 在读博士研究生（博士二年级）· 东南大学医学院生命健康高等研究院',
  },
  shortAffiliation: {
    en: 'Ph.D. student, Southeast University',
    zh: '东南大学 · 博士研究生',
  },
};

export const NAV: Record<Lang, { label: Record<Lang, string>; href: string }[]> = {
  en: [
    { label: { en: 'About', zh: '关于' }, href: '/en/' },
    { label: { en: 'CV', zh: '简历' }, href: '/en/cv/' },
    { label: { en: 'Publications', zh: '论文' }, href: '/en/publications/' },
    { label: { en: 'Blog', zh: '博客' }, href: '/en/blog/' },
    { label: { en: 'Contact', zh: '联系' }, href: '/en/contact/' },
  ],
  zh: [
    { label: { en: 'About', zh: '关于' }, href: '/zh/' },
    { label: { en: 'CV', zh: '简历' }, href: '/zh/cv/' },
    { label: { en: 'Publications', zh: '论文' }, href: '/zh/publications/' },
    { label: { en: 'Blog', zh: '博客' }, href: '/zh/blog/' },
    { label: { en: 'Contact', zh: '联系' }, href: '/zh/contact/' },
  ],
};

export const UI = {
  en: {
    readMore: 'Read more',
    recentWriting: 'Recent writing',
    selectedPublications: 'Selected publications',
    allPublications: 'All publications',
    researchInterests: 'Research interests',
    noPostsYet: 'No posts in English yet. Chinese posts are available in the 中文 version.',
    email: 'Email',
    github: 'GitHub',
    wechat: 'WeChat Official Account',
    allCount: (n: number) => `All ${n} publications →`,
  },
  zh: {
    readMore: '阅读全文',
    recentWriting: '最近写作',
    selectedPublications: '代表性论文',
    allPublications: '全部论文',
    researchInterests: '研究方向',
    noPostsYet: '还没有中文文章。',
    email: '邮箱',
    github: 'GitHub',
    wechat: '微信公众号',
    allCount: (n: number) => `全部 ${n} 篇 →`,
  },
} as const;
