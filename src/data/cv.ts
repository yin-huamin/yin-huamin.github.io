export type L = { zh: string; en: string };

export type EducationEntry = {
  period: L;
  degree: L;
  org: L;
  advisors?: L;
};

export const education: EducationEntry[] = [
  {
    period: { zh: '2025.09 – 至今', en: '2025.09 – present' },
    degree: { zh: '基础医学 · 博士研究生', en: 'Ph.D. in Basic Medicine' },
    org: {
      zh: '东南大学医学院 生命健康高等研究院',
      en: 'Advanced Institute for Life and Health, School of Medicine, Southeast University',
    },
    advisors: { zh: '导师：孔艺萌 教授', en: 'Supervisor: Prof. Yimeng Kong' },
  },
  {
    period: { zh: '2022.09 – 2025.06', en: '2022.09 – 2025.06' },
    degree: { zh: '生物学 · 硕士', en: 'M.Sc. in Biology' },
    org: { zh: '温州大学', en: 'Wenzhou University' },
    advisors: {
      zh: '导师：李校堃 院士、申景岭 教授、段炼 副教授',
      en: 'Supervisors: Prof. Xiaokun Li, Prof. Jingling Shen, Assoc. Prof. Lian Duan',
    },
  },
  {
    period: { zh: '2017.09 – 2022.06', en: '2017.09 – 2022.06' },
    degree: { zh: '生物技术 · 学士', en: 'B.Sc. in Biotechnology' },
    org: { zh: '哈尔滨医科大学', en: 'Harbin Medical University' },
  },
];

export const interests: L[] = [
  {
    zh: '长读长（三代）测序',
    en: 'Long-read (third-generation) sequencing',
  },
  {
    zh: '宏基因组',
    en: 'Metagenomics',
  },
  {
    zh: '宏表观组',
    en: 'Metagenomic epigenomics',
  },
  {
    zh: '多组学整合分析',
    en: 'Multi-omics integration',
  },
];

export const skills: L[] = [
  {
    zh: '生物信息学：单细胞/转录组、宏基因组、表观组（ATAC-Seq、ChIP-Seq、CUT&Tag）分析',
    en: 'Bioinformatics: single-cell and bulk transcriptomics, metagenomics, epigenomics (ATAC-seq, ChIP-seq, CUT&Tag)',
  },
  {
    zh: '编程与工具：R（擅长）、Python（熟悉）、Perl、Shell/Bash、Git、AI Agent',
    en: 'Programming and tools: R (advanced), Python (working knowledge), Perl, Shell/Bash, Git, AI agents',
  },
  {
    zh: '语言：汉语（native），朝鲜语/韩语（native），英语（CET-6）',
    en: 'Languages: Chinese (native), Korean (native), English (CET-6)',
  },
  {
    zh: '其他：Shiny 交互式应用开发，Vibe Coding',
    en: 'Other: interactive apps with Shiny, vibe coding',
  },
];

export const software = [
  {
    name: 'metagenome paper tracker',
    url: 'https://meta.seubiomed.com/',
    desc: { zh: '宏基因组论文追踪网站', en: 'Metagenomics paper tracking website' },
  },
  {
    name: 'epi3 paper tracker',
    url: 'https://epi3.seubiomed.com/',
    desc: { zh: '三代微生物宏表观组论文追踪网站', en: 'Long-read microbial epigenomics paper tracker' },
  },
  {
    name: 'NDDP',
    url: 'https://ndd-lab.shinyapps.io/NDDP/',
    desc: {
      zh: '基于妊娠期失调通路预测神经发育障碍的候选药物平台',
      en: 'Candidate drug prediction for neurodevelopmental disorders from dysregulated pregnancy pathways',
    },
  },
  {
    name: 'PREG2NDD',
    url: 'https://nddlab.shinyapps.io/PREG2NDD/',
    desc: {
      zh: '妊娠期暴露与子代风险预测平台',
      en: 'Pregnancy exposure and offspring risk prediction platform',
    },
  },
];
