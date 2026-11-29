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
    zh: '母源免疫激活与子代神经发育障碍',
    en: 'Maternal immune activation and offspring neurodevelopmental disorders',
  },
  {
    zh: '自闭症谱系障碍的发育编程与风险预测',
    en: 'Developmental programming and risk prediction of autism spectrum disorder',
  },
  {
    zh: '时空转录组与多组学整合分析',
    en: 'Spatiotemporal transcriptomics and multi-omics integration',
  },
  {
    zh: '长读长测序与 DNA 甲基化',
    en: 'Long-read sequencing and DNA methylation',
  },
  {
    zh: '基于通路的候选药物预测',
    en: 'Pathway-based candidate drug prediction',
  },
];

export const skills: L[] = [
  {
    zh: '生物信息学：转录组/空间转录组数据处理、差异分析与通路富集、网络分析',
    en: 'Bioinformatics: bulk and spatial transcriptomics, differential analysis, pathway enrichment, network analysis',
  },
  {
    zh: '编程与工具：R、Python、Linux/Shell、Git',
    en: 'Programming: R, Python, Linux/Shell, Git',
  },
  {
    zh: '测序数据分析：PacBio HiFi/CLR、DNA 甲基化 calling',
    en: 'Sequencing analysis: PacBio HiFi/CLR, DNA methylation calling',
  },
  {
    zh: '可视化与平台：Shiny 交互式应用开发',
    en: 'Visualization: interactive applications with Shiny',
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
