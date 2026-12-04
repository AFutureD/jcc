import { defineConfig } from "cf/config";

// 纯静态站点：Worker 只托管 public/ 里的文件（目录在 wrangler.config.ts 里指定），
// 绑定自定义域名 jcc.huanan.app。部署：本地 `npm run deploy`，或推到 main 由 GitHub Actions 发布。
export default defineConfig({
  worker: {
    name: "jcc",
    compatibilityDate: "2026-12-01",
    domains: ["jcc.huanan.app"],
    observability: {
      enabled: true,
    },
  },
});
