/**
 * feikntn111 个人主页统一配置文件
 * ---------------------------------------------------------
 * 所有文案、打字机标语、AI 与效率流标签、站点卡片、近期动态、友链与联系方式都在这里维护。
 */

export const SITE_CONFIG = {
  title: 'feikntn111 · 个人主页与效率工坊',
  brandMain: 'feikntn111',
  brandSub: 'PERSONAL HUB',

  // 首屏信息
  heroBadge: 'ZHEJIANG · AI WORKFLOW · DATA & SQL',
  heroGreeting: '你好，我是',
  heroName: 'feikntn111',
  heroTypingLines: [
    '用 AI Agents 与终端重构日常效率流',
    '用 Python、SQL 与 R 把杂乱数据理成清晰管线',
    '把灵感做成随时可以打开的小工具与站点',
  ],
  heroLead:
    '应用统计学在读，常居浙江。专注于 AI 工作流、SQL 与 Python/R 数据管线、LaTeX 排版以及 macOS 自动化工具。',
  primaryCta: '探索在线站点',
  secondaryCta: 'GitHub 主页',
  nowHeadline: '持续迭代终端 AI Agents、MCP 工作流，并维护考研资料站群与 SQL 数据管线。',

  // 首屏统计（全部为真实计数）
  heroStats: [
    { value: '2', label: '在线站点' },
    { value: '5', label: '公开项目' },
    { value: '7', label: '社交入口' },
  ],

  // 首屏右侧「MY DIGITAL DESK」3D 悬浮桌面
  deskCenter: {
    badge: '在线站点',
    title: '考研资料总库',
    subtitle: 'kaoyan.feikntn111.com',
    image: './images/preview-kaoyan.png',
    url: 'https://kaoyan.feikntn111.com',
  },
  deskCards: [
    {
      tag: 'AI Workflow',
      title: 'AI Agents & MCP',
      tone: 'violet',
      href: '#profile',
    },
    {
      tag: '在线工具',
      title: '考研数学速查',
      tone: 'blue',
      href: 'https://math.feikntn111.com',
      external: true,
    },
    {
      tag: 'Data Stack',
      title: 'SQL · Python · R',
      tone: 'emerald',
      href: '#profile',
    },
    {
      tag: 'Knowledge',
      title: 'Obsidian 知识库',
      tone: 'amber',
      href: 'https://github.com/3456038583-gif/study-obsidian',
      external: true,
    },
  ],

  // 个人配图与简介
  profilePhoto: {
    src: './images/studio-desk.jpg',
    alt: '明亮的 macOS 极简桌面与开发工作空间',
    tag: 'WORKBENCH · MACOS',
    caption: 'macOS · Obsidian · Raycast · Terminal',
  },
  bio: {
    line1:
      '常居浙江，应用统计学在读本科生。核心围绕 AI Agents、MCP 与终端效率流折腾工作环境，同时用 Python、SQL、R 与 LaTeX 构建清晰可复现的数据管线与文档系统。',
    line2:
      '所有笔记与配置通过 Obsidian、Raycast、Zotero 搭配 Git 长期沉淀；离开屏幕后，保持规律健身、徒步、看电影与听 Spotify 歌单的节奏。',
  },

  // 个人成分与技术栈（默认优先展示「AI 与效率流」）
  interests: [
    {
      id: 'ai-flow',
      category: 'AI 与效率流',
      summary: '围绕 macOS 与终端打造低摩擦 AI 工作流，所有工具与知识库纳入 Git 版本管理。',
      tags: ['AI Agents', 'MCP', '本地模型部署', '终端工作流', 'macOS', 'Obsidian', 'Raycast', 'Zotero'],
    },
    {
      id: 'data-sql',
      category: '数据与 SQL',
      summary: '从 SQL 数据查询清洗到 Python / R 统计建模，偏爱结构清晰、自动化可复现的分析管线。',
      tags: ['SQL', 'Python', 'R 语言', '应用统计学', '数据管线', '时间序列', '数据挖掘', 'LaTeX', 'Jupyter'],
    },
    {
      id: 'life',
      category: '生活与日常',
      summary: '代码与数据之外的固定节律：运动、走路、影像审美与背景音乐。',
      tags: ['规律健身', '户外徒步', '电影美学', 'Spotify', '自动化脚本', '浙江'],
    },
  ],

  // 在线站点与精选项目卡片
  featuredSites: [
    {
      name: '考研资料总库',
      kind: 'site',
      kindLabel: '在线站点',
      status: '运行中',
      desc: '数学、英语、政治历年真题与红宝书词库聚合站，支持云同步与 macOS 离线桌面版。',
      image: './images/preview-kaoyan.png',
      stack: ['Web', 'Cloud Sync', 'macOS'],
      url: 'https://kaoyan.feikntn111.com',
      repoUrl: 'https://github.com/3456038583-gif/kaoyan-hub',
      linkText: '打开站点',
    },
    {
      name: '考研数学真题速查',
      kind: 'site',
      kindLabel: '在线站点',
      status: '运行中',
      desc: '2010 至 2027 数一二三历年真题、模拟卷与反例大全，提供逐题 LaTeX 详析与错题本。',
      image: './images/preview-math.png',
      stack: ['JavaScript', 'LaTeX', '错题本'],
      url: 'https://math.feikntn111.com',
      repoUrl: 'https://github.com/3456038583-gif/kaoyan-math-site',
      linkText: '打开站点',
    },
    {
      name: '考研站构建管线',
      kind: 'project',
      kindLabel: '开源项目',
      status: '自动化',
      desc: '驱动站群的 Python 数据与页面构建管线：Obsidian 知识库预渲染、真题解析与题库自动化生成。',
      image: './images/cover-pipeline.jpg',
      stack: ['Python', 'SQL', 'Pipeline'],
      url: 'https://github.com/3456038583-gif/kaoyan-build-tools',
      linkText: '查看源码',
    },
    {
      name: 'MusicSquare',
      kind: 'project',
      kindLabel: '开源项目',
      status: '工具站',
      desc: '轻量多源音乐搜索、在线试听与下载网页工具，界面干净即开即用。',
      image: './images/cover-music.jpg',
      stack: ['HTML', 'Audio', 'Web App'],
      url: 'https://github.com/3456038583-gif/musicsquare',
      linkText: '查看源码',
    },
  ],

  // 更多公开仓库列表
  moreRepos: [
    {
      name: 'Obsidian 知识库',
      kind: 'notes',
      kindLabel: '知识库',
      desc: '长期沉淀的统计学、SQL、AI 工作流与课程笔记，Git 持续同步存档。',
      url: 'https://github.com/3456038583-gif/study-obsidian',
    },
    {
      name: 'feikntn111-home',
      kind: 'project',
      kindLabel: '本站源码',
      desc: '当前个人主页源码：Liquid Glass 动态界面、明暗主题切换与 Cloudflare 边缘部署。',
      url: 'https://github.com/3456038583-gif/feikntn111-home',
    },
    {
      name: 'GitHub Profile',
      kind: 'notes',
      kindLabel: '开源主页',
      desc: '公开仓库总览、贡献记录与技术栈 README。',
      url: 'https://github.com/3456038583-gif',
    },
  ],

  // 近期动态与工具箱
  nowPanels: [
    {
      tab: '近期聚焦',
      code: 'NOW',
      subtitle: '当下投入最多精力的三件事',
      items: [
        { key: 'AI Agents 与 MCP', value: '探索终端 AI 工作流、MCP 工具集成与本地模型协同提效。' },
        { key: 'SQL 与数据管线', value: '用 SQL、Python 与 R 搭建更干净的数据查询、清洗与分析流程。' },
        { key: '站群持续维护', value: '打磨个人主页与考研资料站群，把顺手的脚本做成公开网页工具。' },
      ],
    },
    {
      tab: '常用工具',
      code: 'GEAR',
      subtitle: '每天都在用的软件与工作环境',
      items: [
        { key: '数据与分析', value: 'SQL、Python、R、Jupyter 与 LaTeX 负责查询、建模与排版。' },
        { key: 'macOS 效率流', value: 'Obsidian、Raycast、Zotero 配合 Git 管理全部知识资产。' },
        { key: '托管与部署', value: '静态站点统一托管在 Cloudflare 边缘网络，推送即全球生效。' },
      ],
    },
    {
      tab: '2026 规划',
      code: '2026',
      subtitle: '今年想慢慢落地的几件小事',
      items: [
        { key: '更多实用工具', value: '把高频使用的自动化脚本封装成无需配置的在线小页面。' },
        { key: '内容沉淀', value: '系统整理 SQL 实战、AI 工作流配置与统计学笔记并公开归档。' },
        { key: '认识同好', value: '和更多喜欢折腾效率工具与独立建站的朋友交换友链。' },
      ],
    },
  ],

  // 友情链接（不包含 chaestblog.pages.dev）
  friends: [
    {
      name: 'Kison',
      desc: '应用统计在读，记录摄影、跑步与数码折腾的个人主页。',
      url: 'https://xyf.dpdns.org/',
      linkText: '访问主页',
    },
    {
      name: 'Cicada000',
      desc: '浙江在读，极简文学风个人站点与自研 Hugo 主题。',
      url: 'https://www.cicada000.work/',
      linkText: '访问主页',
    },
    {
      name: 'GitHub Profile',
      desc: 'feikntn111 的公开代码仓库、项目说明与提交记录。',
      url: 'https://github.com/3456038583-gif',
      linkText: '打开页面',
    },
    {
      name: '虚位以待',
      desc: '预留友链位，欢迎独立博客或个人主页发邮件交换链接。',
      url: '#contact',
      linkText: '申请交换',
    },
    {
      name: '虚位以待',
      desc: '支持个人主页、工具站、效率流分享或技术博客。',
      url: '#contact',
      linkText: '申请交换',
    },
    {
      name: '虚位以待',
      desc: '在 site.config.js 中按名称、简介和网址三项维护即可。',
      url: '#contact',
      linkText: '申请交换',
    },
  ],

  // 联系方式（全部 6 个真实平台 + 矢量 SVG 图标）
  footerStatement: '欢迎交流 AI 工作流、SQL 与数据工具，或交换友链。',
  contacts: [
    {
      icon: 'gmail',
      label: 'Gmail',
      text: 'feikntn111@gmail.com',
      href: 'mailto:feikntn111@gmail.com',
      copyValue: 'feikntn111@gmail.com',
    },
    {
      icon: 'github',
      label: 'GitHub',
      text: 'github.com/3456038583-gif',
      href: 'https://github.com/3456038583-gif',
      external: true,
    },
    {
      icon: 'x',
      label: 'X (Twitter)',
      text: '@feikntn111',
      href: 'https://x.com/feikntn111',
      external: true,
    },
    {
      icon: 'telegram',
      label: 'Telegram',
      text: '@feikntn222',
      href: 'https://t.me/feikntn222',
      external: true,
    },
    {
      icon: 'instagram',
      label: 'Instagram',
      text: '@feikntn111',
      href: 'https://www.instagram.com/feikntn111',
      external: true,
    },
    {
      icon: 'bilibili',
      label: 'Bilibili',
      text: 'feikntn111',
      href: 'https://space.bilibili.com/3493279823825234',
      external: true,
    },
    {
      icon: 'youtube',
      label: 'YouTube',
      text: '@111feikntn',
      href: 'https://www.youtube.com/@111feikntn',
      external: true,
    },
  ],
};
