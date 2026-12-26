# 个人主页（Swiss Modular Grid）

这是一个轻量、纯静态、零构建依赖的个人自我介绍主页框架，已配置 GitHub Pages 自动部署。

## 设计与架构说明

- **视觉风格**：采用瑞士国际主义网格（Swiss Modular Grid）版式——白纸底色、蓝黑油墨、克莱因蓝信息块与瑞士红点缀，零圆角、零边框卡片、零阴影，与深色唱片风（`xyf.dpdns.org`）和文学单栏 + 3D 线框风（`cicada000.work`）完全区分。
- **配置架构**：参考 GitHub 开源个人主页模板（如 `Ladvace/astro-bento-portfolio`、`tim-hub/techtim-astro-bento-portfolio`）的单文件数据驱动思路，把所有可编辑信息集中在 `site.config.js`。
- **完整模块**：
  - 首屏自我介绍 + 右侧「近期状态（Now）」蓝色海报块
  - 个人简介 + 照片槽位 + 交互式「个人成分 / 兴趣分类」切换器
  - 「我的站点与项目」分类筛选目录
  - 「近期动态 / 常用工具 / 年度目标」瑞士红主题切换带
  - 「友情链接」三列无边框目录
  - 「联系方式」一键复制邮箱与社交入口

## 如何修改为你自己的信息

1. 打开 [`site.config.js`](./site.config.js)，按中文注释修改：
   - 昵称、首屏标题与自我介绍
   - 所在城市与专业/职业
   - 兴趣与成分分类（`interests`）
   - 个人站点与项目列表（`sites`）
   - 近期在做 / 常用工具 / 今年目标（`nowPanels`）
   - 友情链接（`friends`）
   - 邮箱与社交账号（`contacts`）
2. 如需更换头像或工作台照片：把图片放入 `images/` 目录，修改 `site.config.js` 里的 `profilePhoto.src` 即可（页面会自动应用蓝黑双色调版式处理）。
3. 提交推送到 `main` 分支，GitHub Pages 会自动重新部署。

## 本地预览

```bash
python3 -m http.server 8080
```

然后在浏览器访问 `http://localhost:8080`。
