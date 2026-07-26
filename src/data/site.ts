export const site = {
  name: 'Euler ZYX',
  legalName: '朱仡轩',
  title: '朱仡轩 — 量化研究与 AI 个人主页',
  description: '朱仡轩的求职个人主页，展示量化研究、人工智能、数据科学方向的经历、项目与研究成果。',
  url: 'https://eulerzyx.cc.cd',
  email: '2391299238zyx@gmail.com',
  github: 'https://github.com/Ghost-soul',
  location: '上海',
  availability: '开放秋招、实习与研究合作机会',
  jobTargets: ['量化研究', 'AI 研究', '数据科学'],
};

export const profile = {
  role: '人工智能与金融统计 · 量化研究',
  bio: '聚焦市场微观结构、量化策略与金融 AI，把高频数据、文本语料和研究假设转化为可验证的模型。',
  status: '上海财经大学硕士在读',
  focus: ['量化研究', '市场微观结构', 'AI Agent', '金融文本分析'],
  metrics: [
    { value: '04', label: '段行业实践', detail: '数据分析 · 量化 · AI' },
    { value: '06', label: '个代表项目', detail: '从采集到建模验证' },
    { value: '08+', label: '项荣誉与奖项', detail: '学术 · 竞赛 · 实践' },
    { value: '02', label: '年军旅经历', detail: '执行力 · 纪律 · 协作' },
  ],
  education: [
    {
      school: '上海财经大学',
      degree: '人工智能与金融统计 · 硕士',
      college: '统计与数据科学学院',
      period: '2025.09 — 至今',
    },
    {
      school: '上海财经大学',
      degree: '商务分析 · 本科',
      college: '商学院',
      period: '2021.09 — 2025.06',
    },
  ],
  experience: [
    {
      company: '上海红墙泰和基金管理有限公司',
      role: '量化研究实习生',
      period: '2026.01 — 2026.06',
      summary: '围绕毫秒级高频数据和短线事件驱动场景，开展市场微观结构字段构建、因子挖掘与策略验证。',
      bullets: [
        '从订单簿与交易者行为中提取数百个微观结构字段，搭建因子素材库。',
        '结合算子库与遗传优化完成半自动化因子组合，并对事件驱动信号进行历史回测。',
      ],
      tags: ['High Frequency', 'Order Book', 'Factor Mining'],
    },
    {
      company: '上海尚郡投资管理有限公司',
      role: 'AI 量化研究员',
      period: '2025.02 — 2025.06',
      summary: '将本地大模型、多智能体协作和 RAG 引入量化研究流程，同时完成多类跨市场与衍生品策略研究。',
      bullets: [
        '本地部署 DeepSeek，基于 LangChain 构建多智能体协同与策略知识库。',
        '完成趋势、股指期货基差和铜期货跨市场策略的建模、回测与风险评估。',
      ],
      tags: ['DeepSeek', 'LangChain', 'RAG', 'Strategy'],
    },
    {
      company: '上海本翼资产管理有限公司',
      role: '量化策略研究员 · AI 技术部',
      period: '2024.07 — 2024.10',
      summary: '研究多因子模型与统计套利策略，并参与金融研报生成系统的模型和语料更新机制设计。',
      bullets: [
        '围绕价差、买卖力量与市场情绪设计因子，使用 IC / IR 等指标评估有效性。',
        '参与基于 GPT-4 的研报生成系统，覆盖宏观经济与行业趋势等研究维度。',
      ],
      tags: ['Multi-factor', 'IC / IR', 'GPT-4'],
    },
    {
      company: '上海益普索信息技术有限公司',
      role: '数据分析员 · 社媒聆听',
      period: '2021.07 — 2021.08',
      summary: '通过社媒数据采集、清洗和文本挖掘，分析消费者偏好、产品痛点与行业趋势。',
      bullets: [
        '参与奢侈品与保健品行业消费者研究，建立客户行为分析框架。',
        '从评论文本中提炼需求和趋势，支持策略报告与品牌营销方案。',
      ],
      tags: ['Social Listening', 'Text Mining', 'Consumer Insight'],
    },
  ],
  highlights: [
    { title: '中国绿色金融学术年会优秀论文', year: '2025' },
    { title: '上海财经大学优秀毕业论文', year: '2025' },
    { title: '上海财经大学优秀毕业生', year: '2025' },
    { title: '感动商学院年度人物', year: '2025' },
    { title: '部队服役期间获“四有优秀个人”', year: '2022' },
    { title: '大连商品交易所人才培养项目二等奖学金', year: '2020' },
    { title: '上海财经大学育衡杯论文大赛一等奖', year: '2020' },
    { title: '全国高中数学联赛一等奖（省级赛区）', year: '2018' },
  ],
};

export const skills = [
  {
    group: '量化研究',
    items: ['因子研究与 IC / IR', '策略回测与风险评估', '市场微观结构', '统计套利与事件驱动', '金融市场研究'],
  },
  {
    group: 'AI / Data',
    items: ['Python · SQL', 'LangChain · RAG', 'Multi-Agent', 'DeepSeek · GPT', 'FinBERT · NLP'],
  },
  {
    group: '数据工程',
    items: ['Scrapy · Selenium', 'Hadoop', 'Git · Docker', 'Astro · TypeScript', 'Cloudflare Pages'],
  },
];

export const projects = [
  {
    slug: 'orderbook-factor-lab',
    index: '01',
    title: 'Order Book Factor Lab',
    description: '从毫秒级高频数据还原订单簿与交易行为，构建微观结构字段并自动搜索可解释因子。',
    details: [
      '构建数百个盘口、成交与订单行为字段。',
      '使用算子库和遗传优化进行因子组合。',
      '建立从信号挖掘到历史回测的半自动流程。',
    ],
    outcome: '高频因子研究工作流',
    tags: ['Quant', 'Order Book', 'Genetic Algorithm'],
    status: '行业实践',
  },
  {
    slug: 'quant-rag-workbench',
    index: '02',
    title: 'Quant RAG Workbench',
    description: '面向历史策略、回测记录和研究文档的本地知识库，让检索、复盘与反思进入同一研究闭环。',
    details: [
      '本地部署 DeepSeek 系列模型。',
      '基于 LangChain 设计多智能体协同架构。',
      '通过 RAG 为研究结论补充可追溯上下文。',
    ],
    outcome: '策略研究第二大脑',
    tags: ['DeepSeek', 'LangChain', 'RAG'],
    status: '行业实践',
  },
  {
    slug: 'multi-factor-alpha',
    index: '03',
    title: 'Multi-factor Alpha Research',
    description: '围绕价差、买卖力量和市场情绪构建多因子模型，并系统评估信号有效性与风险边界。',
    details: [
      '设计多类价格、力量与情绪因子。',
      '使用 IC / IR 完成横截面有效性评估。',
      '研究动态因子权重与统计套利组合。',
    ],
    outcome: '多因子研究框架',
    tags: ['Factor', 'IC / IR', 'Backtest'],
    status: '行业实践',
  },
  {
    slug: 'fomc-finbert',
    index: '04',
    title: 'FOMC × FinBERT',
    description: '采集 FOMC 会议纪要，使用金融语言模型量化文本情绪，研究其与标普 500 表现的联系。',
    details: [
      '使用 Scrapy 构建分布式采集流程。',
      '结合 NLTK 清洗和标准化金融文本。',
      '使用 FinBERT 提取情绪并进行季度相关性分析。',
    ],
    outcome: '金融文本研究',
    tags: ['Scrapy', 'FinBERT', 'S&P 500'],
    status: '学术项目',
  },
  {
    slug: 'steam-data-mining',
    index: '05',
    title: 'Steam Data Mining',
    description: '构建游戏平台数据采集和分析流程，从玩家行为与产品数据中识别偏好和市场趋势。',
    details: [
      '结合 Selenium 处理网页动态加载。',
      '使用 Hadoop 提升分布式采集效率。',
      '分析玩家偏好、游戏特征与市场变化。',
    ],
    outcome: '端到端数据分析',
    tags: ['Python', 'Selenium', 'Hadoop'],
    status: '数据项目',
  },
  {
    slug: 'kaggle-question-classification',
    index: '06',
    title: 'Standard Question Classifier',
    description: '结合自然语言处理与文本相似度算法，将用户问题匹配到标准问并返回对应答案。',
    details: [
      '完成语料清洗、文本表示与相似度匹配。',
      '构建标准问预测和答案返回流程。',
      '在任务中取得约 90% 准确率。',
    ],
    outcome: 'Kaggle 任务第三名',
    tags: ['NLP', 'Similarity', 'Kaggle'],
    status: '竞赛项目',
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
