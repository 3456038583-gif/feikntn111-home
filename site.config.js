/**
 * 个人主页统一配置文件
 * ---------------------------------------------------------
 * 你只需要修改这里的内容，提交到 GitHub 后页面会自动更新。
 * 如需更换头像/书桌照片，把图片放到 images/ 目录后修改 profilePhoto.src 即可。
 */

export const SITE_CONFIG = {
  // 页面基础信息
  title: '个人主页 - 3456038583-gif',
  brandMain: '个人主页',
  brandSub: 'Index',

  // 首屏信息
  heroTitle: '你好，这里是我的个人主页',
  heroLead: '把个人简介、常用站点、兴趣索引与联系方式整理在同一张页面里。',
  primaryCta: '联系我',
  secondaryCta: '查看站点目录',

  // 首屏右侧蓝色聚焦块（Now）
  heroYear: '2026',
  heroNowTitle: '正在搭建自己的个人网站',
  heroNowDesc: '所有资料、兴趣标签、站点链接和友链都集中在配置文件中维护，随时替换即可上线。',
  heroLocation: '中国',
  heroHandle: '3456038583-gif',

  // 个人照片槽位（填 null 则使用默认网格笔记本照片；填 "./images/avatar.jpg" 即可替换）
  profilePhoto: {
    src: './images/spiralbinderucken-2022-9722-1920.jpg',
    alt: '网格笔记本金属螺旋装订的特写照片',
    caption: '在 site.config.js 中替换照片路径，即可切换为你的头像或摄影作品。',
  },

  // 个人简介（建议保留 2 段简短自然的文字）
  bio: {
    city: '填写所在城市',
    identity: '填写专业或职业',
    line2: '页面按模块拆成了简介、站点目录、近期动态与友链四块。点击下方分类，可以切换查看不同维度的兴趣标签。',
  },

  // 成分与兴趣标签（点击顶部大标题可切换）
  interests: [
    {
      category: '技术折腾',
      summary: '习惯用轻量静态站点与开源工具把想法快速落地。',
      tags: ['Web 前端', 'GitHub Pages', 'Obsidian 笔记', '自动化脚本', '开源工具'],
    },
    {
      category: '阅读影像',
      summary: '记录读过的书、拍过的日常照片与喜欢的视觉作品。',
      tags: ['街拍与纪实', '版式设计', '非虚构阅读', '长文收藏', '独立博客'],
    },
    {
      category: '音乐日常',
      summary: '写代码和通勤时的背景声，以及一些生活习惯。',
      tags: ['纯音乐', '华语流行', '夜猫子', '手冲咖啡', '慢跑'],
    },
  ],

  // 我的站点与项目（kind 可选: 'site' | 'project' | 'notes'）
  sites: [
    {
      name: 'GitHub 主页',
      kind: 'site',
      kindLabel: '个人站点',
      desc: '公开代码仓库、提交记录与开源实验项目的集合入口。',
      url: 'https://github.com/3456038583-gif',
      linkText: '打开仓库',
    },
    {
      name: '考研数学站',
      kind: 'notes',
      kindLabel: '学习与工具',
      desc: '整理数学笔记与复习资料的静态知识站点仓库。',
      url: 'https://github.com/3456038583-gif/kaoyan-math-site',
      linkText: '查看项目',
    },
    {
      name: 'MusicSquare',
      kind: 'project',
      kindLabel: '开源项目',
      desc: '围绕音乐播放与歌单整理搭建的个人项目仓库。',
      url: 'https://github.com/3456038583-gif/musicsquare',
      linkText: '查看项目',
    },
    {
      name: 'Obsidian 笔记库',
      kind: 'notes',
      kindLabel: '学习与工具',
      desc: '长期沉淀的个人学习笔记与知识卡片同步仓库。',
      url: 'https://github.com/3456038583-gif/study-obsidian',
      linkText: '查看项目',
    },
    {
      name: '个人博客位',
      kind: 'site',
      kindLabel: '个人站点',
      desc: '预留给长文章与周记的独立博客入口，可在配置文件中填入域名。',
      url: '#contact',
      linkText: '待配置链接',
    },
  ],

  // 瑞士红模块：近期动态 / 常用工具 / 年度目标
  nowPanels: [
    {
      tab: '现在在做',
      display: 'NOW',
      items: [
        { key: '个人主页', value: '完善自我介绍页面框架，并补充真实内容与照片。' },
        { key: '知识整理', value: '持续维护 Obsidian 笔记库与专题复习站。' },
        { key: '部署方式', value: '通过 GitHub Pages 自动发布，提交即更新。' },
      ],
    },
    {
      tab: '常用工具',
      display: 'GEAR',
      items: [
        { key: '笔记系统', value: 'Obsidian 配合 Git 进行多端同步与版本备份。' },
        { key: '开发环境', value: 'macOS 终端、Git、Node 与轻量静态构建流程。' },
        { key: '站点托管', value: 'GitHub Pages 静态托管，支持后续绑定自定义域名。' },
      ],
    },
    {
      tab: '今年目标',
      display: '2026',
      items: [
        { key: '写字输出', value: '把零散笔记整理成可读的长文并公开归档。' },
        { key: '小工具', value: '把日常顺手的脚本做成网页端可直接访问的小应用。' },
        { key: '结识朋友', value: '和更多独立站长交换友链，持续维护这份目录。' },
      ],
    },
  ],

  // 友情链接（建议保持 3 的倍数，如 3 个或 6 个，排版最整齐）
  friends: [
    {
      name: 'Kison',
      desc: '应用统计在读，记录摄影、跑步与数码折腾的个人主页。',
      url: 'https://xyf.dpdns.org/',
      linkText: '访问主页',
    },
    {
      name: 'Cicada000',
      desc: '极简文学风个人站点，包含博客与自研主题项目。',
      url: 'https://www.cicada000.work/',
      linkText: '访问主页',
    },
    {
      name: 'GitHub',
      desc: '我的公开仓库与主页源码所在地。',
      url: 'https://github.com/3456038583-gif',
      linkText: '打开页面',
    },
    {
      name: '虚位以待',
      desc: '预留友链位，在 site.config.js 里填入朋友的名称与网址。',
      url: '#contact',
      linkText: '申请交换',
    },
    {
      name: '虚位以待',
      desc: '支持任意独立博客、作品集或个人导航页。',
      url: '#contact',
      linkText: '申请交换',
    },
    {
      name: '虚位以待',
      desc: '按名称、一句话简介和网址三项维护即可。',
      url: '#contact',
      linkText: '申请交换',
    },
  ],

  // 页脚与联系方式
  footerStatement: '写信交流、交换友链，或聊聊新想法。',
  contacts: [
    {
      label: '电子邮箱',
      text: '3456038583@qq.com',
      href: 'mailto:3456038583@qq.com',
      copyValue: '3456038583@qq.com',
    },
    {
      label: 'GitHub',
      text: 'github.com/3456038583-gif',
      href: 'https://github.com/3456038583-gif',
      external: true,
    },
    {
      label: '社交主页',
      text: '在配置文件中添加 Bilibili、X 或 Telegram',
      href: '#profile',
    },
  ],
};
