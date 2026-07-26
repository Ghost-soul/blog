export const site = {
  name: 'Euler ZYX',
  legalName: '朱仡轩',
  title: 'Euler ZYX — 模型、市场与思考',
  description: '朱仡轩的个人网站，记录量化研究、人工智能、数据科学与持续思考。',
  url: 'https://eulerzyx.cc.cd',
  email: '2391299238zyx@gmail.com',
  github: 'https://github.com/Ghost-soul',
  location: '上海',
};

export const profile = {
  role: '人工智能与金融统计 · 量化研究',
  bio: '关注量化投资、人工智能与数据科学，用模型理解市场，也用文字记录思考。',
  status: '上海财经大学硕士在读',
  focus: ['量化研究', 'AI Agent', '数据科学', '金融文本分析'],
  education: [
    { school: '上海财经大学', degree: '人工智能与金融统计 · 硕士', period: '2025 — 至今' },
    { school: '上海财经大学', degree: '商务分析 · 本科', period: '2021 — 2025' },
  ],
  experience: [
    { company: '上海红墙泰和基金管理有限公司', role: '量化研究实习生', year: '2026' },
    { company: '上海尚郡投资管理有限公司', role: 'AI 量化研究员', year: '2025' },
    { company: '上海本翼资产管理有限公司', role: '量化策略研究员', year: '2024' },
  ],
  highlights: [
    '全国高中数学联赛一等奖（省级赛区）',
    '上海财经大学优秀毕业论文、优秀毕业生',
    '中国绿色金融学术年会优秀论文',
    'Kaggle 标准问分类任务第三名',
  ],
};

export const skills = [
  { group: '研究', items: ['因子研究', '策略回测', '金融文本', '市场微观结构'] },
  { group: 'AI / Data', items: ['Python', 'PyTorch', 'RAG', 'LLM Agent', 'SQL'] },
  { group: '工程', items: ['Astro', 'TypeScript', 'Docker', 'Git', 'Cloudflare'] },
];

export const projects = [
  {
    slug: 'quant-rag-workbench',
    index: '01',
    title: 'Quant RAG Workbench',
    description: '面向策略报告、回测记录与会议纪要的本地研究知识库，让每个结论都能回到证据。',
    tags: ['RAG', 'Agent', 'Python'],
    status: '持续迭代',
  },
  {
    slug: 'orderbook-factor-lab',
    index: '02',
    title: 'Order Book Factor Lab',
    description: '从逐笔订单与盘口行为出发，构建、筛选并验证可解释的微观结构因子。',
    tags: ['Quant', 'Order Book', 'Research'],
    status: '研究项目',
  },
  {
    slug: 'fomc-finbert',
    index: '03',
    title: 'FOMC × FinBERT',
    description: '对 FOMC 会议纪要进行采集、清洗和情绪量化，研究文本状态与市场表现的联系。',
    tags: ['NLP', 'FinBERT', 'Finance'],
    status: '论文研究',
  },
  {
    slug: 'research-agent-pipeline',
    index: '04',
    title: 'Research Agent Pipeline',
    description: '把检索、质疑、分析与复盘拆解为可协作的智能体，探索更可靠的研究自动化。',
    tags: ['Multi-Agent', 'Workflow', 'LLM'],
    status: '原型',
  },
];

export const notes = [
  { title: 'Linux 与开发环境', description: '常用命令、环境配置和问题排查。', count: 0 },
  { title: '论文阅读', description: '量化、机器学习与智能体方向的阅读卡片。', count: 0 },
  { title: '工程备忘', description: '把重复踩过的坑整理成可复用答案。', count: 0 },
];

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

