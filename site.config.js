/**
 * feikntn111 个人主页统一配置文件
 * ---------------------------------------------------------
 * 所有文字、兴趣标签、站点目录、近期动态、友链与联系方式都在这里维护。
 * 修改后运行 Cloudflare Pages 部署或推送到仓库即可更新上线。
 */

export const SITE_CONFIG = {
  // 页面基础信息
  title: 'feikntn111 - 个人主页',
  brandMain: 'feikntn111',
  brandSub: 'Personal Index',

  // 首屏信息
  heroTitle: '你好，我是\nfeikntn111',
  heroLead: '应用统计学在读，用 Python、R 与 LaTeX 整理数据管线，也写顺手的效率小工具。',
  primaryCta: '联系我',
  secondaryCta: '查看我的站点',

  // 首屏右侧蓝色聚焦块（Now）
  heroYear: '2026',
  heroNowTitle: '统计建模、自动化工具与 AI 工作流',
  heroNowDesc: '最近在把实证建模、终端 AI Agent 与 MCP 纳入日常效率体系，同时持续维护考研资料站群。',
  heroLocation: '浙江',
  heroHandle: 'feikntn111',

  // 个人照片槽位（将自己的头像或摄影作品放到 images/ 目录后替换 src 即可）
  profilePhoto: {
    src: './images/spiralbinderucken-2022-9722-1920.jpg',
    alt: '网格笔记本金属螺旋装订的特写照片',
    caption: '可在 site.config.js 中替换 profilePhoto.src 为个人头像或摄影作品。',
  },

  // 个人简介
  bio: {
    line1: '常居浙江，应用统计学在读本科生，日常关注统计建模、计量经济学、时间序列分析与数据挖掘。',
    line2: '习惯用 Python 与 R 搭建清晰的数据管线，用 LaTeX 写论文，用 Obsidian、Raycast 与 Zotero 搭配 Git 管理知识库；在代码与数字之外，喜欢规律健身、徒步、电影美学与 Spotify 歌单。',
  },

  // 成分与兴趣标签
  interests: [
    {
      category: '统计与数据',
      summary: '从实证研究到数据管线，偏爱可复现、结构清晰的分析流程。',
      tags: ['应用统计学', 'Python', 'R 语言', 'LaTeX', '计量经济学', '时间序列', '数据挖掘', 'Jupyter'],
    },
    {
      category: 'AI 与效率流',
      summary: '围绕 macOS 与终端打造低摩擦工作环境，所有资料纳入 Git 版本管理。',
      tags: ['AI Agents', 'MCP', '本地模型部署', '终端工作流', 'macOS', 'Obsidian', 'Raycast', 'Zotero'],
    },
    {
      category: '生活与日常',
      summary: '离开屏幕后的固定节奏：运动、走路、看片与听歌。',
      tags: ['规律健身', '户外徒步', '电影美学', 'Spotify', '自动化脚本', '浙江'],
    },
  ],

  // 我的站点与项目（kind 可选: 'site' | 'project' | 'notes'）
  sites: [
    {
      name: '考研资料总库',
      kind: 'site',
      kindLabel: '在线站点',
      desc: '数学、英语、政治历年真题与红宝书词库聚合站，支持云同步与 macOS 离线桌面版。',
      url: 'https://kaoyan.feikntn111.com',
      linkText: '访问站点',
    },
    {
      name: '考研数学真题速查',
      kind: 'site',
      kindLabel: '在线站点',
      desc: '2010 至 2027 数一二三历年真题、模拟卷与反例大全，提供逐题 LaTeX 详析与错题本。',
      url: 'https://math.feikntn111.com',
      linkText: '访问站点',
    },
    {
      name: '考研站构建管线',
      kind: 'project',
      kindLabel: '开源项目',
      desc: '驱动站群的 Python 自动化脚本：Obsidian 知识库预渲染、英语真题页与政治题库生成。',
      url: 'https://github.com/3456038583-gif/kaoyan-build-tools',
      linkText: '查看源码',
    },
    {
      name: 'MusicSquare',
      kind: 'project',
      kindLabel: '开源项目',
      desc: '轻量多源音乐搜索、在线试听与下载网页工具。',
      url: 'https://github.com/3456038583-gif/musicsquare',
      linkText: '查看源码',
    },
    {
      name: 'Obsidian 知识库',
      kind: 'notes',
      kindLabel: '笔记仓库',
      desc: '长期沉淀的课程笔记、方法论整理与 Git 同步存档。',
      url: 'https://github.com/3456038583-gif/study-obsidian',
      linkText: '打开仓库',
    },
  ],

  // 瑞士红模块：近期动态 / 常用工具 / 关注方向
  nowPanels: [
    {
      tab: '近期聚焦',
      display: 'NOW',
      items: [
        { key: '实证与建模', value: '推进应用统计实证研究、定量建模与 LaTeX 论文写作。' },
        { key: '数据自动化', value: '完善数据采集管线、浏览器自动化脚本与 API 工具链。' },
        { key: 'AI 工作流', value: '探索 AI Agents、MCP 协议与本地模型在终端中的落地。' },
      ],
    },
    {
      tab: '常用工具',
      display: 'GEAR',
      items: [
        { key: '数据与写作', value: 'Python、R、Jupyter 与 LaTeX 负责计算、图表与论文排版。' },
        { key: '知识与检索', value: 'Obsidian、Zotero 与 Raycast 配合 Git 管理日常资料。' },
        { key: '部署与托管', value: '静态站点与工具页面统一托管在 Cloudflare Pages。' },
      ],
    },
    {
      tab: '页面规划',
      display: '2026',
      items: [
        { key: '个人主页', value: '完善个人主页与专属 Logo，接入自有域名统一入口。' },
        { key: '公开工具', value: '继续维护考研站群与日常省时间的轻量自动化脚本。' },
        { key: '交流分享', value: '记录统计学、工具链与生活碎片，欢迎同好交换友链。' },
      ],
    },
  ],

  // 友情链接（建议保持 3 的倍数以维持整齐网格）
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
      desc: '支持个人主页、学术站点、工具站或技术博客。',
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

  // 页脚与联系方式（已同步 GitHub 个人简介中的真实社交账号）
  footerStatement: '欢迎交流统计、数据工具，或交换友链。',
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
  ],
};
