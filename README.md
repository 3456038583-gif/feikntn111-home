# feikntn111 个人主页（Liquid Glass · Blueprint Grid）

轻量、纯静态、零构建依赖的动态个人主页，绑定至 [www.feikntn111.com](https://www.feikntn111.com/)，托管于 Cloudflare 边缘网络。

## 界面与交互亮点

- **视觉风格**：Apple Liquid Glass 毛玻璃卡片 + 工程蓝图方格底纹与侧边实时滚动标尺（`Y` 坐标读数），内置**晴空玻璃（Light） / 墨夜深色（Dark）**一键主题切换。
- **动态交互**：
  - 首屏打字机标语轮播 + 3D 鼠标视差悬浮数字工作台（`MY DIGITAL DESK`）
  - 鼠标追光 Spotlight 卡片高光与滚动入场交错动画（完整适配 `prefers-reduced-motion`）
  - **`⌘K` 快捷命令搜索面板**（快速跳转板块、打开站点或一键复制邮箱）
  - 优先展示 **AI 与效率流** / **数据与 SQL** / **生活与日常** 平滑分段标签切换
  - 在线站点实拍预览卡片与分类筛选
- **站点 Logo**：Grid F 方案（[`favicon.svg`](./favicon.svg) 与 [`apple-touch-icon.png`](./apple-touch-icon.png)）。
- **单文件配置**：所有文案、标签、站点、友链与联系方式都集中在 [`site.config.js`](./site.config.js)。

## 日常更新与部署到 Cloudflare（www.feikntn111.com）

1. 编辑 [`site.config.js`](./site.config.js)（或替换 `images/` 中的图片）。
2. 提交到 GitHub 备份：
   ```bash
   git add . && git commit -m "chore: update profile" && git push
   ```
3. 使用 Wrangler 直接部署到 `https://www.feikntn111.com/`：
   ```bash
   npx wrangler deploy
   ```
