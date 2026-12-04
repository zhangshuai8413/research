# Admin & Monitor 解耦边界规范

`admin` 与 `monitor` 目前与 `research`（明账内容站）共存于同一仓库，但定位为**多站点通用后台与监控**（服务 `research`、`logoDesign`、`home` 等），未来可能随时拆分为独立仓库与独立 Cloudflare Worker。所有开发与修改必须严格遵守以下解耦边界：

## 1. 模块归属

| 域 | 目录与文件 |
| --- | --- |
| **后台域（Admin / Monitor）** | `app/monitor/**`、`app/admin/**`（如有）、`app/api/auth/**`、`app/api/analytics/**`、`app/api/track/**`、`lib/admin-auth.ts`、`lib/analytics/**`、`migrations/**` |
| **内容站域（Research）** | `app/[locale]/**`、`content/**`、`lib/books/**`、`lib/content.ts`、`lib/chapter.ts`、`lib/glossary.ts`、`lib/themes.ts`、`lib/ui.ts`、`components/**`（埋点上报组件除外） |

## 2. 硬性约束

1. **后台域零反向依赖内容站业务代码**
   - `app/monitor/**`、`app/admin/**`、`lib/admin-auth.ts`、`lib/analytics/**`、`app/api/auth/**`、`app/api/analytics/**`、`app/api/track/**` **严禁** import `lib/content.ts`、`lib/books/**`、`lib/chapter.ts`、`lib/glossary.ts`、`lib/themes.ts`、`lib/types.ts`、`lib/ui.ts` 或内容站 UI 组件（`components/**`）。
   - 展示标题/标签映射统一维护在 `lib/analytics/labels.ts`（或通过事件上报自带 `title`），反馈后台管理走 `/api/analytics/feedback`，内容站读者提交走 `/api/questions`（只含 `POST`）。
2. **内容站与后台域只通过 HTTP 边界通信**
   - 内容站页面与组件**严禁** import `lib/admin-auth.ts` 或直接操作后台 D1 表；埋点与提问统一通过 HTTP API（`/api/track`、`/api/questions`）交互，且客户端上报地址支持通过环境变量切换到独立域名。
3. **保持多站点（`appId`）中立**
   - `admin` / `monitor` 新增的表、API、统计口径与权限逻辑必须按 `appId` 隔离或保持多站通用，不将 `research` 特有的书/章数据结构写死到通用底层逻辑中。
4. **独立样式与布局**
   - `app/monitor/**`、`app/admin/**` 使用自身独立的 `layout.tsx` 与组件，不复用内容站导航、主题切换或阅读器组件。
5. **配置与中间件隔离**
   - `middleware.ts` 中 `MONITOR_HOST`（及未来 `ADMIN_HOST`）的路由分流保持独立代码块，不与内容站 locale 重定向逻辑纠缠。
   - 后台专属 Secrets 与环境变量（`RESEND_API_KEY`、`SESSION_SECRET`、`ADMIN_PASSWORD`、`ADMIN_INITIAL_PASSWORD`、`ANALYTICS_APP_IDS`、`ANALYTICS_CORS_ORIGINS`、`AUTH_DB` / `ANALYTICS_DB`）仅允许在后台域读取，内容站不依赖任何后台密钥。
6. **数据库自包含**
   - `migrations/` 下的表结构与鉴权/统计迁移保持独立演进，确保未来拆仓时只需在新 Worker 绑定同一 D1 `database_id` 即可零迁移切换。

## 3. 改动自检

每次修改涉及 `admin`、`monitor` 或 `auth` 时，提交前确认：
- 是否引入了新的后台域 → 内容站域的 `import`？
- 如果未来把后台域目录整体迁出到独立仓库，是否无需重写核心业务逻辑？
