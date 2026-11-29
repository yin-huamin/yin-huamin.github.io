export type Publication = {
  id: string;
  title: string;
  authors: string[];
  etal?: boolean;
  journal: string;
  year: number;
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  pmid?: string;
  note?: string;
};

// DOI / PMID 与作者列表均经 Crossref + PubMed 核对（2026-11-29）。
export function formatRest(pub: Publication) {
  let rest = '';
  if (pub.volume) rest += `, ${pub.volume}`;
  if (pub.issue) rest += `(${pub.issue})`;
  if (pub.pages) rest += `: ${pub.pages}`;
  return rest;
}

export const publications: Publication[] = [
  {
    id: 'jund-astrocytes',
    title:
      'JUND-driven stress-responsive astrocytes promote neuronal apoptosis via enhanced gap junction signaling in autism spectrum disorder',
    authors: [
      'Wang Q',
      'Yin H',
      'Jiang Q',
      'Qi Y',
      'Bai J',
      'Wang Z',
      'Liu K',
      'Sun R',
      'Wang W',
      'Liu C',
      'Yan W',
      'Luo J',
      'Duan L',
      'Shan Z',
    ],
    journal: 'Molecular Autism',
    year: 2026,
    volume: '17',
    issue: '1',
    pages: '25',
    doi: '10.1186/s13229-026-00717-0',
    pmid: '42157347',
    note: 'Co-first author',
  },
  {
    id: 'fgf8-review',
    title: 'Fibroblast growth factor 8: Multifaceted role in development and developmental disorder',
    authors: ['Yin H', 'Duan L', 'Wang Z', 'Liu L', 'Shen J'],
    journal: 'Genes & Diseases',
    year: 2025,
    volume: '12',
    issue: '5',
    pages: '101524',
    doi: '10.1016/j.gendis.2025.101524',
    pmid: '40575596',
  },
  {
    id: 'covid-ndd',
    title: 'Maternal COVID-19 infection associated with offspring neurodevelopmental disorders',
    authors: ['Duan L', 'Yin H', 'Liu J', 'Wang W', 'Huang P', 'Liu L', 'Shen J', 'Wang Z'],
    journal: 'Molecular Psychiatry',
    year: 2025,
    volume: '30',
    issue: '5',
    pages: '2108–2118',
    doi: '10.1038/s41380-024-02822-z',
    pmid: '39521839',
    note: 'Co-first author',
  },
  {
    id: 'ndd-drug-prediction',
    title: 'Dysregulated Pathways During Pregnancy Predict Drug Candidates in Neurodevelopmental Disorders',
    authors: ['Yin H', 'Wang Z', 'Wang W', 'Liu J', 'Xue Y', 'Liu L', 'Shen J', 'Duan L'],
    journal: 'Neuroscience Bulletin',
    year: 2025,
    volume: '41',
    issue: '6',
    pages: '987–1002',
    doi: '10.1007/s12264-025-01360-0',
    pmid: '39913063',
    note: 'Co-first author',
  },
  {
    id: 'mia-immune-metabolism',
    title:
      'Dysregulation of immune and metabolism pathways in maternal immune activation induces an increased risk of autism spectrum disorders',
    authors: [
      'Yin H',
      'Wang Z',
      'Liu J',
      'Li Y',
      'Liu L',
      'Huang P',
      'Wang W',
      'Shan Z',
      'Sun R',
      'Shen J',
      'Duan L',
    ],
    journal: 'Life Sciences',
    year: 2023,
    volume: '324',
    pages: '121734',
    doi: '10.1016/j.lfs.2023.121734',
    pmid: '37105442',
  },
  {
    id: 'spatiotemporal-mia',
    title:
      'Dynamic changes in spatiotemporal transcriptome reveal maternal immune dysregulation of autism spectrum disorder',
    authors: ['Duan L', 'Liu J', 'Yin H', 'Wang W', 'Liu L', 'Shen J', 'Wang Z'],
    journal: 'Computers in Biology and Medicine',
    year: 2022,
    volume: '151',
    issue: 'Pt B',
    pages: '106334',
    doi: '10.1016/j.compbiomed.2022.106334',
    pmid: '36442276',
  },
  {
    id: 'fetal-landscape',
    title:
      'Fetal neurodevelopmental spatio-temporal dynamic transcriptional landscape of maternal insult-induce autism spectrum disorder risk',
    authors: ['Duan L', 'Yin H', 'Liu J', 'Wang W', 'Li J', 'Shen J', 'Liu L', 'Wang Z'],
    journal: 'Biochemical and Biophysical Research Communications',
    year: 2022,
    volume: '614',
    pages: '183–190',
    doi: '10.1016/j.bbrc.2022.05.040',
    pmid: '35598429',
  },
];
