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
    desc: {
      zh: '从测序原理写到甲基化分析的中文长手册，共 12 章。',
      en: 'A long-form Chinese handbook on PacBio sequencing, from the physics to methylation calling, in 12 chapters.',
    },
  },
  affiliation: {
    en: 'Ph.D. Student (Grade 2) in Basic Medicine, Advanced Institute for Life and Health, School of Medicine, Southeast University; Center of Clinical Laboratory Medicine, Zhongda Hospital, Southeast University',
    zh: '基础医学在读博士研究生（博士二年级）· 东南大学医学院生命健康高等研究院 · 东南大学附属中大医院临床检验医学中心',
  },
  shortAffiliation: {
    en: 'Ph.D. student, Southeast University',
    zh: '东南大学 · 博士研究生',
  },
};

export const NAV: Record<Lang, { label: Record<Lang, string>; href: string }[]> = {
  en: [
    { label: { en: 'About', zh: '关于' }, href: '/en/about/' },
    { label: { en: 'CV', zh: '简历' }, href: '/en/cv/' },
    { label: { en: 'Publications', zh: '论文' }, href: '/en/publications/' },
    { label: { en: 'Blog', zh: '博客' }, href: '/en/blog/' },
    { label: { en: 'Contact', zh: '联系' }, href: '/en/contact/' },
  ],
  zh: [
    { label: { en: 'About', zh: '关于' }, href: '/zh/about/' },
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
