# jcc

金铲铲工具箱，线上地址 https://jcc.huanan.app

## 目前有什么

- 棱彩阵容透视（`public/index.html`）：S19 阵容构筑、羁绊矩阵、推荐阵容、最大羁绊补全。棋子和羁绊数据按金铲铲之战的叫法，对照云顶大数据 S19 资料库核对过。

## 目录

- `public/`：网站文件，原样发布。`av/` 是棋子头像，`ic/` 是属性小图标。
- `cloudflare.config.ts`：Worker 名称和自定义域名。
- `wrangler.config.ts`：静态文件目录。
- `.github/workflows/deploy.yml`：推到 main 自动发布；PR 只构建。

## 本地开发和发布

需要 Node.js 22 或更新版本。

```bash
npm install
npm run dev      # 本地预览
npm run deploy   # 用本机的 cf 登录发布到 Cloudflare
```

## GitHub 自动发布要的两个 secret

- `CLOUDFLARE_API_TOKEN`：Cloudflare API Token，用「Edit Cloudflare Workers」模板，账号和 huanan.app 区域都要包含。
- `CLOUDFLARE_ACCOUNT_ID`：Cloudflare 账号 ID。
