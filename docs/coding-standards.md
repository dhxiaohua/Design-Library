# 开发规范

代码与协作约定。视觉相关的实现遵循 [设计与交互规范](design-spec.md)，接口遵循 [技术方案](architecture.md)。

## 1. 语言与工具

- 全项目 TypeScript，`strict: true`；禁止 `any`（确需时用 `unknown` + 收窄，并在代码处写一句原因）。
- Node 20+，包管理统一用 npm，提交 `package-lock.json`。
- 格式化与静态检查：ESLint（`vue` + `typescript` 插件）。提交前手动跑 `npm run lint`，阶段验收时必跑。
- 注释、提交信息、界面文案一律使用简体中文。

## 2. 命名

| 对象 | 规则 | 示例 |
| --- | --- | --- |
| Vue 组件文件 | PascalCase | `DesignCard.vue` |
| 组合式函数 | `use` 前缀 | `useFilter.ts` |
| 普通模块 | camelCase | `html.ts`、`client.ts` |
| 目录 | kebab-case | `components/base`、`routes` |
| 类型 / 接口 | PascalCase | `DesignMeta` |
| 常量 | UPPER_SNAKE | `MAX_FILE_SIZE` |
| CSS 类 | kebab-case，组件内加前缀 | `.design-card__title` |

## 3. Vue 约定

- 一律 `<script setup lang="ts">`，不写 Options API。
- props / emits 显式声明类型：

```ts
const props = defineProps<{ item: DesignMeta }>()
const emit = defineEmits<{ (e: 'open', id: string): void }>()
```

- 组件只负责展示与交互，数据请求放 `stores/` 或 `api/client.ts`，不在模板里发请求。
- 单个 `.vue` 文件建议不超过 300 行；模板与样式集中的复杂视图、弹窗组件允许到 550 行，超出需拆分或在 DEVLOG 说明理由。
- 计算属性优先于 `watch`；不得用 `watch` 做本可用 `computed` 表达的派生。
- 列表渲染必须带稳定 `:key`（用 `id`），禁止用索引。
- 所有样式 `scoped`；跨组件共享的设计令牌放 `styles/tokens.css`。

## 4. 服务端约定

- 路由只做参数校验与响应组装，文件读写集中在 `store/`。
- 所有磁盘路径必须经 `utils/path.ts` 的安全拼接函数，禁止字符串直接拼 `../`。
- 异步 IO 全部 `await`，禁止裸 Promise 忽略错误；未捕获异常由 Fastify 统一错误处理器转成标准错误体。
- 索引写入必须走串行队列 + 临时文件 rename 原子替换。
- 每个路由处理函数必须声明入参类型，并对 `id`、体积、枚举做校验后再落地。
- 不打印用户代码内容到日志；日志只记录操作、id、耗时。

## 5. CSS 约定

- 颜色、间距、圆角、阴影只能通过 `var(--...)` 引用令牌。
- 禁止 `!important`；避免深层嵌套，最多两层。
- 单位：布局用 `px`，字号用 `px`，不用 `rem` 混排（本项目以桌面为主）。
- 过渡统一 `150ms ease`。
- 不使用 UI 组件库整包，基础件在 `components/base/` 自建。

## 6. 依赖政策

新增依赖必须同时满足：无法用标准库或现有依赖简单实现、体积合理、有维护、无已知高危漏洞。引入时在 [技术方案](architecture.md) 技术选型表登记用途，并在 [开发日志](../DEVLOG.md) 决策记录中写明理由。

## 7. 安全红线

- 预览 iframe 固定 `sandbox="allow-scripts allow-forms allow-popups"`，**禁止**追加 `allow-same-origin`。
- 任何用户输入参与路径拼接前，必须校验 `^[A-Za-z0-9_-]{1,64}$`。
- 下载文件名清洗非法字符，禁止直接使用用户填写的名称作为磁盘路径。
- 服务只监听 `127.0.0.1`，不开放局域网监听，不提供 CORS 通配。
- 不把条目内容、代码正文上报到任何第三方服务。
- 上传体积在服务端二次校验，不只信前端。

## 8. 提交流程

- 提交信息格式：`type(scope): 摘要`，type 取 `feat` / `fix` / `docs` / `refactor` / `chore` / `test`。
- 示例：`feat(store): 增加索引串行写入`、`docs(log): 记录阶段 1 完成`。
- 一次提交只做一件事；文档与代码可分开提交。
- 不提交 `node_modules/`、`dist/`、日志文件；`server/data/` 中的条目与索引按 2026-12-14 用户决定纳入版本库。
- 不执行强推、不改写已推送历史。

## 9. 验证要求

每个改动完成后的最低自检：

1. `npm run lint` 通过。
2. 开发模式启动无报错，控制台无红色错误。
3. 本次改动对应的需求验收项逐条手工验证。
4. 涉及工具函数（路径清洗、HTML 组装、文件名规范化）时补 `Vitest` 单测并通过。
5. 结论与遗留问题写入 [开发日志](../DEVLOG.md)。

## 10. 数据与备份

- 数据目录固定 `server/data/`，已纳入版本库；本地运行会写入该目录，提交前留意工作区变更。
- 备份方式：设置页「导出全部」，或直接复制 `server/data/`。
- 修改数据结构时必须做兼容读取（旧索引缺少字段时给默认值），并在开发日志记录变更。
