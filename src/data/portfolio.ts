export type ModuleId =
  | 'about'
  | 'projects'
  | 'experience'
  | 'capabilities'
  | 'lab'
  | 'contact';

export interface OrbitModule {
  id: ModuleId;
  /** Primary UI label (Chinese) */
  label: string;
  /** English brand auxiliary */
  labelEn: string;
  subtitle: string;
  hook: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tags: string[];
  capabilities: string[];
  description: string;
  metric?: string;
  metricLabel?: string;
}

export interface JobItem {
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface CapabilityCategory {
  name: string;
  items: string[];
}

export interface LabItem {
  title: string;
  status: 'live' | 'coming';
  description: string;
  tags: string[];
}

export const identity = {
  brand: '李进浩',
  name: '李进浩',
  nameEn: 'Li Jinhao',
  title: '全链路产品负责人 × AI 实践者',
  titleEn: 'Full-Stack Product Leader × AI Practitioner',
  tagline: '把想法做成可验证的产品，用业务与 AI 打通全链路。',
  taglineEn: 'Build Products. Bridge Business. Explore What\'s Next.',
  philosophy:
    '把复杂业务抽象成可配置系统，用 AI 与全栈能力把想法推到可验证的产品。',
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  /** Suggested filename when browser downloads the PDF */
  resumeDownloadName: '李进浩简历_产品经理_上海.pdf',
  email: 'qd_lijinhao@126.com',
  phone: '13680314022',
  location: '上海',
  about:
    '6年产品经验，现任健康保障行业核心业务系统产品负责人，主导覆盖"获客→转化→履约→财务"全链路的行业级业务系统（自研 CRM + 履约流程引擎 + 财务结算）及两个 C 端平台，形成 B2B2C 服务闭环。带领 3 人产品团队完成系统 AI Agent 化转型，具备大模型辅助审核、知识库问答 Agent、工作流自动化 Agent 完整落地经验；深度实践 Vibe Coding，独立完成全栈交付，擅长将复杂业务抽象为可配置化、低代码化的产品架构。',
  aboutTags: ['全链路系统', 'AI Agent', 'Vibe Coding', 'CRM', '规则引擎', '低代码'],
};

export const metrics: Metric[] = [
  { value: '6', label: '年产品经验' },
  { value: '110+', label: '集团客户' },
  { value: '8万+', label: 'C 端用户' },
];

/** Reading order, shared with the menu and keyboard navigation. */
export const modules: OrbitModule[] = [
  {
    id: 'projects',
    label: '项目',
    labelEn: 'Projects',
    subtitle: '真实业务结果与价值',
    hook: '续签率 70%+ · 效率 +50%',
  },
  {
    id: 'experience',
    label: '经历',
    labelEn: 'Experience',
    subtitle: '成长轨迹与带队实践',
    hook: '全链路系统 · 带队 AI 转型',
  },
  {
    id: 'lab',
    label: '实验室',
    labelEn: 'Lab',
    subtitle: 'AI 实验与创新探索',
    hook: 'Agent · Vibe Coding · Demo',
  },
  {
    id: 'about',
    label: '关于',
    labelEn: 'About',
    subtitle: '我是谁 · 我相信什么',
    hook: '6 年 · 110+ 客户 · 8 万+ 用户',
  },
  {
    id: 'capabilities',
    label: '能力',
    labelEn: 'Capabilities',
    subtitle: '产品 · 技术 · AI',
    hook: '产品 × 业务 × 技术 × AI',
  },
  {
    id: 'contact',
    label: '联系',
    labelEn: 'Contact',
    subtitle: '一起聊聊下一步',
    hook: '邮件一键复制 · 上海',
  },
];

export const modulesById = Object.fromEntries(
  modules.map((m) => [m.id, m]),
) as Record<ModuleId, OrbitModule>;

export const projects: ProjectItem[] = [
  {
    id: 'crm',
    title: '自研 CRM 建设与迭代',
    tags: ['CRM', 'CC 外呼', '报价', '续签'],
    capabilities: ['复杂业务架构设计', '数据驱动经营'],
    description:
      '覆盖销售管理、CC 外呼、报价、续签全模块，支撑 10 人销售团队运营超 110 家集团客户，年度续签率超 70%、新签 30 余家。配套 C 端小程序《智慧福管家+》（4000+ 企业员工）与自营 H5「原力星球」（8 万+ 用户），打通企业客户到员工的服务闭环。',
    metric: '110+',
    metricLabel: '集团客户',
  },
  {
    id: 'claims',
    title: '小额快赔 0→1',
    tags: ['Nacos', 'GLM 大模型', '规则引擎'],
    capabilities: ['多角色业务流程设计', 'AI 产品实践'],
    description:
      '设计 Nacos 动态规则体系，理赔阈值、案件分级、审核条件热更新免发版。引入智谱 GLM 大模型生成 AI 预审摘要，将小额案件压缩至 24 小时内结案结款。',
    metric: '86%→92%',
    metricLabel: '理赔满意度',
  },
  {
    id: 'agent',
    title: 'AI Agent 平台',
    tags: ['OpenClaw', 'Workflow', 'Agent'],
    capabilities: ['AI 产品实践', '复杂业务架构设计'],
    description:
      '主导企业级 Agent 平台设计与多场景落地：ForceHelper 智能知识库问答 Agent（基于 OpenClaw）、MemberImport 自动化数据处理 Agent（基于 Workflow 流程编排），人工流程效率提升 50%。',
    metric: '+50%',
    metricLabel: '效率提升',
  },
  {
    id: 'welfare',
    title: '弹性福利平台 2.0',
    tags: ['双轨架构', '低代码', '规则引擎'],
    capabilities: ['复杂业务架构设计', '数据驱动经营'],
    description:
      '设计「标准配置化 + 定制低代码化」双轨架构：标准业务人工参与压缩至 1 小时内，定制业务 100% 场景灵活配置、核心权益系统自动对接。',
    metric: '100万',
    metricLabel: '新增业务收入',
  },
  {
    id: 'checkup',
    title: '体检全生命周期重构',
    tags: ['供应商接入', 'SOP', '三端贯通'],
    capabilities: ['多角色业务流程设计', '复杂业务架构设计'],
    description:
      '重建供应商接入体系，以统一接入层 + 标准化流程引擎将多供应商复杂运营流程抽象为可配置 SOP。同步重构管理端映射配置与员工端预约购买体验，实现三端流程贯通。',
    metric: '-40%',
    metricLabel: '接入周期缩短',
  },
  {
    id: 'billing',
    title: '财务账单全栈交付',
    tags: ['全栈开发', 'AI Coding', '零 Bug'],
    capabilities: ['AI 产品实践', '全栈交付'],
    description:
      '独立完成需求调研、产品设计、代码开发到测试上线全流程。借助 AI 编程工具完成后端接口与前端页面开发联调，自写测试用例完成回归验证，按期上线、稳定运行零 Bug，跑通从"提需求"到"端到端交付"的全栈闭环。',
    metric: '0',
    metricLabel: '上线 Bug 数',
  },
];

export const jobs: JobItem[] = [
  {
    company: '上海原力枫林信息技术有限公司',
    role: '高级产品管理岗',
    period: '2024.01 - 至今',
    description:
      '负责公司核心业务系统的产品规划与持续迭代，系统覆盖"获客→转化→履约→财务"全业务链路，形成 B2B2C 服务闭环。带领 3 人产品团队完成系统 AI Agent 化转型。',
    highlights: [
      '自研 CRM（销售/CC/报价/续签），支撑 10 人销售团队运营超 110 家集团客户',
      '主导 AI Agent 平台落地：ForceHelper 知识库 Agent + MemberImport 自动化 Agent',
      '弹性福利 2.0 双轨架构，上线后新增业务收入 100 万元',
      '独立完成财务账单模块全栈交付，零 Bug 上线',
    ],
  },
  {
    company: '上海铭垚信息科技有限公司',
    role: '产品经理',
    period: '2022.08 - 2023.08',
    description:
      '负责公司两个 ToB 产品线（内控系统和内审系统）的产品设计、项目实施、系统培训及产品售后。',
    highlights: [
      '主导数智内控管理系统-真慧控：70 余模块功能设计并持续优化',
      '完成数智审计系统-真慧审 2.0 版本重构，交付 10 余家客户',
      '独立对接上海期货交易所、上海外服集团、上港集团等 10 余家客户需求',
      '配合商务提供售前和解决方案支持',
    ],
  },
  {
    company: '广州盛成妈妈网络科技股份有限公司',
    role: '产品专员',
    period: '2020.08 - 2022.07',
    description:
      '参与妈妈网孕育 APP（千万级 MAU）电商模块产品的功能完善，推动多部门间的订单流转和处理。',
    highlights: [
      '创新设计"社区内容+商品"模式，实现帖子与商城商品链接功能',
      '独立负责查奶粉工具产品从需求调研到上线全流程',
      '配合双十一、618 等热点活动进行商城首页优化迭代',
    ],
  },
];

export const capabilityCategories: CapabilityCategory[] = [
  {
    name: '产品',
    items: ['需求分析', 'PRD 撰写', '交互原型', '产品规划', '版本管理', '用户研究'],
  },
  {
    name: 'AI',
    items: ['Agent 设计', '大模型应用', 'RAG', 'Prompt Engineering', 'Vibe Coding', 'AI 工具链'],
  },
  {
    name: '技术',
    items: ['全栈交付', 'Nacos', '规则引擎', '低代码', 'Workflow', 'API 设计'],
  },
  {
    name: '管理',
    items: ['团队管理', '跨部门协同', '项目交付', '流程优化', '风险管控', '资源统筹'],
  },
];

export const capabilityNetwork = [
  { scene: '企业福利系统', capability: '复杂业务架构设计' },
  { scene: '保险及理赔', capability: '多角色业务流程设计' },
  { scene: '续签率分析', capability: '数据驱动经营' },
  { scene: 'AI 工作流', capability: 'AI 产品实践' },
];

export const labItems: LabItem[] = [
  {
    title: 'ForceHelper 知识库 Agent',
    status: 'live',
    description:
      '基于 OpenClaw 的企业知识库问答 Agent，沉淀业务 SOP 与产品文档，支撑内部咨询效率提升。',
    tags: ['Agent', 'RAG', 'OpenClaw'],
  },
  {
    title: 'MemberImport 自动化 Agent',
    status: 'live',
    description:
      'Workflow 编排的数据处理 Agent，将人工导入与校验流程自动化，效率提升约 50%。',
    tags: ['Workflow', 'Automation'],
  },
  {
    title: '工作手机 Agent 集群',
    status: 'live',
    description:
      '一套基于 Harness 架构、面向一线沟通的 Agent 编排底座。将工作手机上的微信、通话、短信，经会话切分与上下文工程后：由 Leader Agent 做意图识别与场景路由，再分派给客服、销售、预约等专业 Worker，通过工具调用把结果写回咨诉、工单、客户池与待办。',
    tags: ['Harness', 'Leader-Worker', '工作手机', 'Agent 编排'],
  },
];

export const MODULE_HASH_PREFIX = '#/';

export function moduleFromHash(hash: string): ModuleId | null {
  const raw = hash.replace(MODULE_HASH_PREFIX, '').replace(/^#/, '').trim();
  if (!raw) return null;
  const id = raw.split('/')[0] as ModuleId;
  return modules.some((m) => m.id === id) ? id : null;
}

export function hashForModule(id: ModuleId | null): string {
  return id ? `${MODULE_HASH_PREFIX}${id}` : '#/';
}

/** Ordered tour sequence (same as modules array) */
export function moduleIndex(id: ModuleId): number {
  return modules.findIndex((m) => m.id === id);
}

export function nextModuleId(id: ModuleId): ModuleId | null {
  const i = moduleIndex(id);
  if (i < 0 || i >= modules.length - 1) return null;
  return modules[i + 1].id;
}

export function prevModuleId(id: ModuleId): ModuleId | null {
  const i = moduleIndex(id);
  if (i <= 0) return null;
  return modules[i - 1].id;
}
