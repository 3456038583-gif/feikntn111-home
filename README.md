# feikntn111 个人主页（Swiss Modular Grid）

轻量、纯静态、零构建依赖的个人自我介绍主页，已同步 GitHub 个人简介与社交账号，并托管至 Cloudflare Pages。

## 设计与架构说明

- **视觉风格**：瑞士国际主义网格（Swiss Modular Grid）版式——暖白海报底色、蓝黑油墨、克莱因蓝信息块与瑞士红点缀，零圆角、零阴影、无边框卡片。
- **单文件配置**：所有个人资料、兴趣标签、站点目录、近期动态、友链与联系方式都集中在 [`site.config.js`](./site.config.js)。
- **Logo 备选方案**：[`logos/`](./logos/) 目录包含 4 套矢量 SVG Logo（`logo-a-grid-f.svg`、`logo-b-stat-bars.svg`、`logo-c-f111-seal.svg`、`logo-d-data-pipe.svg`），访问 `/logos/preview.html` 可在线对比预览。

## 日常更新与部署到 Cloudflare Pages

1. 编辑 [`site.config.js`](./site.config.js)（或替换 `images/` 中的照片）。
2. 提交到 GitHub 备份：
   ```bash
   git add . && git commit -m "chore: update profile" && git push
   ```
3. 使用 Wrangler 直接部署到 Cloudflare Pages：
   ```bash
   npx wrangler pages deploy . --project-name feikntn111-home
   ```
   （如在 Cloudflare Dashboard 绑定了自有域名，如 `feikntn111.com` 或 `home.feikntn111.com`，部署后自动生效。）
