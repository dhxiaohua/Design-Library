# 开发日志

记录已完成事项、待办事项、关键决策与已知问题。**每次改动结束都要更新本文件。**

- 更新规则：完成的事项从「待办」移到「已完成」并写明验证结果；新发现的坑写入「已知问题」；影响架构或范围的选择写入「决策记录」。
- 阶段划分见 [执行步骤](docs/roadmap.md)。

## 当前进度

MVP 七个阶段已全部完成（37/37 任务），阶段 7 收尾验收通过。UI 素材库建设完成：13 个视觉风格共 132 条素材已全部录入并通过校验，素材库当前共 136 条（含用户自建 4 条）。

**版本状态**：已发布 `v1.1.0`（标签指向合并提交），`dev` 与 `main` 均已同步至 GitHub `dhxiaohua/Design-Library`。后续改动继续在 `dev` 分支开发，完成后合并回 `main`。2026-12-14 起 `server/data/` 中的 136 条组件数据也纳入版本库。

## 已完成

| 日期 | 事项 | 验证结果 |
| --- | --- | --- |
| 2026-12-12 | 需求沟通，确认产品为单用户本地设计素材库，功能范围：分类、上传、浏览、预览、搜索、下载、删除 | 用户确认 |
| 2026-12-12 | 确认四项关键决策：活缩略图、回收站、允许 JS 执行、MVP 只做核心功能 | 用户确认 |
| 2026-12-12 | 建立文档基线：需求规格、技术方案、设计规范、开发规范、执行步骤 | 五份文件已写入 `docs/` |
| 2026-12-12 | 建立工作流程：README 文档索引、开发日志、阶段验收推进规则 | 已完成 |
| 2026-12-12 | 将执行步骤细化为任务级清单：7 个阶段共 37 个可独立验证的任务 | 已写入 `docs/roadmap.md` |
| 2026-12-12 | 1.1 初始化根工程：`package.json`、`tsconfig.base.json`、`eslint.config.js`、`.gitignore` 补 `server/data/` 与 `dist/` | `npm install` 成功（303 包）；`npm run lint` 退出码 0；Node v20.18.0 / npm 10.8.2 |
| 2026-12-12 | 1.2 Fastify 最小服务：`server/config.ts`、`server/index.ts`、`server/tsconfig.json`；`/api/health`、统一错误体、404 处理、启动自建 `data/` | `/api/health` 返回 `{"ok":true}`；`/api/nope` 返回 404 `{"error":{"code":"NOT_FOUND",...}}`；`Get-NetTCPConnection` 显示仅监听 `127.0.0.1:8787`；`server/data` 已创建；tsc 与 lint 通过 |
| 2026-12-12 | 1.3 路径与安全工具：`server/utils/path.ts`（`assertId`、`safeJoin`、`sanitizeFileName`、`PathSafetyError`）与 `path.test.ts` | `npm run test` 18 项全部通过；覆盖 `../` 穿越、绝对路径、空串、空字符、超长、中文、Windows 保留名、控制字符；lint 与 tsc 通过 |
| 2026-12-12 | 1.4 存储层：`shared/types.ts`、`server/utils/fs.ts`（原子写 JSON）、`server/store/index.ts`（串行写队列、初始化）、`server/store/items.ts`（条目目录读写与 items/trash 移动）、`store.test.ts` | 28 项测试全通过；50 次并发追加后 `index.json` 合法、条目数 50、无 `.tmp` 残留；真实启动后自动生成 `index.json`/`categories.json`（version 1，空数组）与 `items/`、`trash/`；lint 与 tsc 通过 |
| 2026-12-12 | 1.5 前端最小骨架：`web/index.html`、`vite.config.ts`（代理 `/api`、`/preview`）、`tsconfig.json`、`main.ts`、`App.vue`、`router.ts`、`styles/tokens.css`、`base/Button.vue`、`views/LibraryView.vue` 占位页 | `npm run dev` 同时起前端 5173 与后端 8787；5173 页面经浏览器验证显示「Design Library」与「后端服务正常（/api/health 返回 ok）」；`/api/health` 经 Vite 代理返回 `{"ok":true}`；无控制台错误；vue-tsc 与 lint 通过 |
| 2026-12-12 | 1.6 联调与文档收尾：新增 `typecheck` 脚本、README 补齐当前状态/目录/快速开始/命令表/数据备份 | `npm run lint`、`npm run typecheck`、`npm run test`（28 项）全部通过；`npm run dev` 一条命令起双端，页面 200、代理 health 返回 ok、两端口均只监听 127.0.0.1、`server/data` 四个初始化产物齐全 |
| 2026-12-12 | 阶段 1 验收：6 个自测点全部通过 | 见上方 1.1–1.6 各条验证结果 |
| 2026-12-12 | 2.1–2.2 共享类型与条目落盘 | 1.4 已完成：`shared/types.ts` 提供前后端同源类型；`writeItem` 落盘 `index.html`/`style.css`/`script.js`/`meta.json`，已由 store 测试覆盖 |
| 2026-12-12 | 2.3 条目接口：`server/routes/designs.ts`（GET 列表、GET 详情、POST、PUT）、`utils/errors.ts`（AppError）、`utils/validate.ts`（名称/描述/分类/标签/体积校验） | 实测创建 201、详情含三段代码、更新后 `updatedAt` 变化且 `createdAt` 不变；不存在条目 404；空名称 400 `INVALID_NAME`；600KB 400 `FILE_TOO_LARGE` |
| 2026-12-12 | 2.4 组装函数与草稿预览：`store/html.ts` 的 `buildPreviewHtml`（补全文档结构、注入 base/CSS/JS）与 `POST /api/preview` | `html.test.ts` 8 项通过（片段包裹、完整文档注入、base、缺失闭合标签兜底）；接口返回 `text/html; charset=utf-8` 且含 style/script |
| 2026-12-12 | 2.5 前端数据层：`api/client.ts`、`stores/designs.ts`（Pinia，列表/新建/更新与错误提示） | 经浏览器流程验证：新建后列表出现新条目，错误信息可回显 |
| 2026-12-12 | 2.6 编辑页：`views/EditorView.vue`（表单、三代码标签页、300ms 防抖草稿预览、拖入 .html/.css/.js 文件、512KB 前端校验） | 浏览器实测：输入代码后右侧 srcdoc 预览更新且无报错；拖入文件按扩展名写入对应代码区 |
| 2026-12-12 | 2.7 保存闭环：保存后回列表、编辑回填、`updatedAt` 变化；`LibraryView.vue` 改为条目列表（阶段 3 替换为卡片墙） | 浏览器实测：保存后跳回 `/` 并显示「浏览器测试条目」；重新打开编辑页代码与字段完整回填 |
| 2026-12-12 | 阶段 2 验收：7 项任务自测全过；测试总数 45（新增 html 8、validate 9） | `npm run lint`、`npm run typecheck`、`npm run test` 全部通过 |
| 2026-12-12 | 3.1 预览路由：`server/routes/preview.ts` 提供 `GET /preview/:id`，id 经 `assertId` 校验后读 `meta.json`，复用 `buildPreviewHtml` 注入 `<base href="/preview/<id>/">`，并在 `server/index.ts` 注册 | 实测 200 且返回含 `<base href="/preview/d_xxx/">`、内联 `<style>`/`<script>`；经 Vite 5173 代理同样 200；`/preview/..%2Fsecret` 返回 400、不存在的合法 id 返回 404 |
| 2026-12-12 | 3.2 活缩略图：`components/LiveThumb.vue`（16:10 容器、1440×900 画板、`ResizeObserver` 计算 `scale`、`pointer-events: none`、`IntersectionObserver` 懒挂载/卸载 iframe） | 浏览器实测：视口内卡片挂载 iframe，滚动后新卡片挂载、离开视口的卡片 iframe 被卸载（数量随滚动变化）；控制台无报错 |
| 2026-12-12 | 3.3 卡片墙：`views/LibraryView.vue` 重写为网格卡片墙 + `components/DesignCard.vue`（缩略图、名称、大类、日期、最多 3 个标签），每页 24 条「加载更多」、8 张骨架屏、无数据与无结果两种空状态 | 浏览器实测：初始 24 条、点击「加载更多（剩余 8）」后 32 条全部渲染；空状态与骨架屏按条件渲染；搜索无结果时出现「清除筛选」 |
| 2026-12-12 | 3.4 分类树：`components/CategoryTree.vue`（全部条目 + 固定三大类，带条目数与选中态，点击写入 store 筛选） | 浏览器实测：点「按钮设计」后标题变「按钮设计」、计数 11 条且卡片全部为该类；点「全部条目」恢复 32 条 |
| 2026-12-12 | 3.5 搜索：`components/SearchBar.vue`（顶栏输入、清除按钮）+ `stores/designs.ts` 扩展 `keyword` / `category` / `filtered` / `visibleItems` / `hasMore` / `counts`，名称、描述、标签统一转小写匹配 | 浏览器实测：输入 `hero` 立即从 32 条筛到 10 条且无网络请求，点清除恢复 32 条；筛选变化后自动回到第一页 |
| 2026-12-12 | 3.6 顶栏与布局：`App.vue` 顶栏（搜索框 320px、新建按钮、折叠按钮）、侧边栏 240/64 折叠并持久化到 `localStorage`（`stores/ui.ts`）、1024px 自动折叠、768px 侧边栏转横向分类条且隐藏折叠按钮；编辑页通过路由 `meta.hideSidebar` 占满整宽 | 浏览器实测（当前自动化窗口 694×756）：窄屏下单列卡片、侧边栏为横向分类条（`flex-direction: row`）、折叠按钮隐藏、顶栏搜索框与新建按钮可见；1280/1024 档受窗口宽度限制未实测，代码按断点实现 |
| 2026-12-12 | 阶段 3 验收：6 项任务自测通过；冒烟数据用临时目录（`DESIGN_LIBRARY_DATA_DIR`）生成 32 条，避免污染 `server/data`，验证后已清理 | `npm run lint`、`npm run typecheck`、`npm run test`（45 项）全部通过；浏览器端卡片墙、缩略图懒加载、搜索、分类、加载更多、窄屏布局均通过 |
| 2026-12-12 | 4.1 弹窗骨架：`components/PreviewDialog.vue`（`role="dialog"`、`aria-modal`、遮罩点击关闭、Esc 关闭、打开时锁 body 滚动并聚焦弹窗、关闭后焦点回到触发卡片）；`DesignCard` 增加点击/Enter/空格打开事件，编辑按钮 `@click.stop`；`LibraryView` 记录触发元素并在关闭时回收焦点 | 浏览器实测：点卡片打开弹窗并渲染预览；按 Esc 关闭后 `document.activeElement` 为对应卡片 `ARTICLE`；页面滚动恢复 |
| 2026-12-12 | 4.2 宽度切换：桌面 1440×900 / 平板 834×1112 / 移动 390×844 三档，`ResizeObserver` 计算 `min(容器宽/画板宽, 容器高/画板高, 1)` 等比缩放，画板居中不裁剪；1024px 以下预览与源码上下堆叠 | 浏览器实测：三档切换后预览帧渲染宽度分别为 589.15px / 276.16px / 170.15px，比例随档位变化且无溢出 |
| 2026-12-12 | 4.3 源码面板：`components/CodeTabs.vue`（HTML/CSS/JS 标签页、行号栏、一键复制），`stores/toast.ts` + `components/base/Toast.vue` 提供右下角 3 秒提示 | 浏览器实测：三个标签页可切换且行号跟随；点「复制」出现「已复制 HTML 代码」Toast |
| 2026-12-12 | 4.4 沙箱验证：上传一段尝试 `parent.localStorage.setItem` 与 `parent.document.title` 的代码，在弹窗 iframe 中执行 | 实测：预览帧内显示「BLOCKED SecurityError」；父页 `iframe.contentDocument` 为 `null`，访问时抛「Blocked a frame ... from accessing a cross-origin frame」；父页 `localStorage` 无写入、标题未被篡改，关闭后列表与搜索正常 |
| 2026-12-12 | 阶段 4 验收：4 项任务自测通过；冒烟数据同样走临时数据目录，验证后已清理 | `npm run lint`、`npm run typecheck`、`npm run test`（45 项）全部通过；弹窗、宽度切换、源码复制、Esc/焦点回收、沙箱隔离均在浏览器验证 |
| 2026-12-12 | 5.1 引用补齐：`store/html.ts` 抽出 `normalizeDocument`，新增 `buildDownloadHtml`（缺 `<link href="./style.css">` / `<script src="./script.js">` 时补齐，已引用不重复）；新增 `html.test.ts` 5 项覆盖四种引用组合与空文件 | `npm run test` 通过：共 13 项 HTML 测试，覆盖都有、都无、仅有 link、仅有 script、CSS/JS 为空 |
| 2026-12-12 | 5.2 文件名与去重：`utils/path.ts` 新增 `dedupeName`（同名依次 -2、-3），配合 `sanitizeFileName`；`path.test.ts` 新增 4 项 | 单测通过；全量导出实测 `a/b:c` 落为 `a-b-c`，两个同名 `dup-item` 落为 `dup-item` 与 `dup-item-2` |
| 2026-12-12 | 5.3 单条下载：`GET /api/designs/:id/download` 用 archiver 流式返回 zip（index.html / style.css / script.js），`Content-Disposition` 同时给 ASCII 兜底与 RFC 5987 中文名 | 实测 200 `application/zip`，解压后三个文件齐全，`index.html` 已补 `./style.css` 与 `./script.js` 引用 |
| 2026-12-12 | 5.4 全量导出：`GET /api/export`，按 `大类/子分类/条目名/` 组织（子分类名取自 `categories.json`，无则「未分类」），每条附 `meta.json`，根目录附 `index.json` 快照 | 实测解压目录为 `卡片设计/未分类/zip-plain-card/`、`页面设计/未分类/a-b-c/` 等；`index.json` 含 version、exportedAt 与条目元信息 |
| 2026-12-12 | 5.5 前端入口：卡片右上角「下载」、预览弹窗「下载」、顶栏「导出全部」（均带下载中禁用态，避免重复请求）；新增 `api.downloadDesign` / `api.exportAll` 与 `utils/download.ts` 的 `saveBlob` | 浏览器实测：卡片下载出现「已开始下载」Toast 且不跳转；弹窗下载同样提示；「导出全部」出现「已开始导出全部条目」Toast；网络请求均返回 200 |
| 2026-12-12 | 阶段 5 验收：5 项任务自测通过；新增依赖 archiver 8（zip 流式打包）与 @types/archiver，测试总数 54 | `npm run lint`、`npm run typecheck`、`npm run test`（54 项）全部通过；单条与全量 zip 均解压验证 |
| 2026-12-12 | 6.1 删除与回收：`server/store/trash.ts`（移入、列表、恢复、彻底删除、清空、过期清理）与 `server/routes/trash.ts`；新增 `utils/meta.ts` 复用 `toMeta`；删除时同步移除索引，恢复时写回索引并保留原 `subCategoryId` | 接口实测：删除后索引 1→0、trash 1；恢复后索引恢复且子分类保留；彻底删除后 `trash/<id>/` 消失 |
| 2026-12-12 | 6.2 回收站界面：`views/TrashView.vue`、`components/TrashPanel.vue`、`stores/trash.ts`，展示删除时间与剩余天数，恢复/彻底删除/清空均有反馈，危险操作接入 `base/ConfirmDialog.vue`；侧边栏底部新增回收站入口 | 浏览器实测：删除时间与「剩余 30 天」正确；恢复提示成功且条目回列表；彻底删除与清空（取消/确认）均生效，清空返回并提示实际数量；浏览器恢复 POST 返回 200，无 415 |
| 2026-12-12 | 6.3 分类接口：`server/routes/categories.ts` 提供 GET/POST/PATCH/DELETE；名称 trim 后 1–20 字，同一大类内重名返回 400 `DUPLICATE_CATEGORY`，不同大类允许同名；删除时同步更新索引与各条目 `meta.json` 的 `subCategoryId` | 接口实测：新建 201、重名 400、跨大类同名成功、重命名 200；删除分类返回 `cleared=1`，列表、索引与磁盘 meta 均变为 `null` |
| 2026-12-12 | 6.4 分类交互：`CategoryTree.vue` 支持行内新建/重命名/删除、子分类计数与筛选；`stores/categories.ts` 与 `stores/designs.ts` 增加子分类状态；`EditorView.vue` 新增子分类下拉并在大类变化时清空不匹配值；`DesignCard`、`PreviewDialog`、`LibraryView` 接入删除确认 | 浏览器实测：新建/重命名即时显示，点击筛选出现无结果空态，删除后列表与计数恢复；编辑页可选择并保存 `Landing`，重新加载回填正确；卡片与预览内删除均进入回收站 |
| 2026-12-12 | 6.5 过期清理：`server/index.ts` 在数据目录初始化后调用 `cleanupExpiredTrash`，超过 30 天的目录物理删除，清理失败只记录警告、不阻塞服务启动 | 将一条 trash 记录的 `deletedAt` 改为 40 天前并重启，日志输出 `removed:1`，目录消失且 `/api/trash` 为 0 |
| 2026-12-12 | 修复实测发现的 Esc 层级问题：`ConfirmDialog` 改为 document 捕获阶段监听并 `stopImmediatePropagation`，关闭后把焦点还给触发元素 | 浏览器复测：预览中打开删除确认框按 Esc，仅确认框关闭、预览保持；再按 Esc 才关闭预览；普通卡片删除确认框的 Esc 取消仍正常 |
| 2026-12-12 | 阶段 6 验收：5 项任务自测通过；分类校验单测新增 4 项，测试总数 58；接口与浏览器实测均使用 `DESIGN_LIBRARY_DATA_DIR` 临时库，验证后已停服并删除临时目录，未改动 `server/data` | `npm run lint`、`npm run typecheck`、`npm run test`（4 个文件、58 项）全部通过；分类与回收站全链路无 console/network 错误 |
| 2026-12-12 | 7.1 需求对账补齐：卡片展示子分类、标签可点击筛选并显示可移除筛选条；卡片操作改为「下载 + 更多（编辑/删除）」；编辑页支持多选真实文件；保存成功提示；滚动接近底部自动追加并保留手动按钮；1280px 以下预览源码默认收起、可展开 | 浏览器实测标签筛选/取消、子分类显示、更多菜单、三个本地文件上传并保存、26 条数据先渲染 24 条后滚动到 26 条；保存新建/编辑均有 Toast |
| 2026-12-12 | 7.2 生产托管：新增 `@fastify/static` 11 与 `npm start`，检测到 `web/dist/index.html` 时由 8787 托管；history 路由回退仅用于无扩展名页面，未知 API/preview/静态资源保持 404；index.html 禁止缓存 | `npm run build` 成功；生产模式实测 `/`、`/trash`、`/editor/test-id` 均 200，JS 资源 200，未知 API 与缺失 JS 均 404 JSON；创建、详情、预览、单条 zip、全量 zip 均正常 |
| 2026-12-12 | 7.3 文档对齐：README 更新为 MVP 完成与生产启动方式；architecture 补充生产托管、标签/文件选择、自动分页与响应式行为；roadmap 与本日志同步；移除已过期的「1280/1024 未实测」记录 | 文档中的当前状态、命令、目录、接口响应与实现一致 |
| 2026-12-12 | 7.4 全链路冒烟（生产构建 + 临时库）：新建 → 即时搜索 → iframe/JS 执行 → HTML/CSS/JS 源码与复制 → 三档预览宽度 → 单条/全量下载 → 删除 → 恢复 → 再删除 → 彻底删除 | 浏览器与接口均通过；预览按钮点击后文字由「点我」变为「已点击」，复制提示「已复制 JS 代码」；单条 zip 解压含三文件且引用齐全，全量包含 `index.json`、28 份 meta 与子分类目录；主流程无 console/network 错误 |
| 2026-12-12 | 验收边界补充：语法错误代码可保存，空代码返回 400；空白新建页不再发送无效预览请求；ResizeObserver 缩放更新延至下一帧，消除 `ResizeObserver loop` 警告 | 接口实测非法 JS/CSS/HTML 仍保存成功并已清理；空白新建页无 `/api/preview` 请求；分页、预览切换后 console 为空 |
| 2026-12-12 | 响应式实测与修复：用 Chrome DevTools 设备指标测量 1440/1280/1024/768/390；修复 768px 侧栏未铺满、回收站独占一行，640px 以下顶栏拥挤，以及 390px 预览隐藏源码后仍保留空列的问题 | 最终五档 `innerWidth` 与 `scrollWidth` 相等、无横向溢出；网格依次 4/3/3/1/1 列；768px 侧栏宽 768、390px 弹窗左右边距各 12px 且无内部溢出；390px 源码按钮可见、面板默认隐藏 |
| 2026-12-12 | 阶段 7 验收：4 项任务全部通过，MVP 37/37 任务完成；最终 `npm run lint`、`npm run typecheck`、`npm run test`（58 项）、`npm run build` 全部成功 | 临时生产库、上传文件、zip 解压目录与浏览器测试脚本均已清理；真实 `server/data` 的两条历史自测数据未擅自删除 |
| 2026-12-12 | 审查修复 1/5：文档对齐——`docs/coding-standards.md` 放宽 `.vue` 行数约定，`docs/architecture.md` 删除不存在的 `web/src/types.ts`，`docs/design-spec.md` 补两个文字色令牌 | 文档描述与实现一致；`npm run lint`、`npm run typecheck`、`npm run build` 全部通过 |
| 2026-12-12 | 审查修复 2/5：新增 `--color-on-primary` / `--color-on-danger` 令牌，`Button.vue`、`Toast.vue` 移除硬编码 `#fff` | `npm run lint`、`npm run typecheck`、`npm run build` 全部通过 |
| 2026-12-12 | 审查修复 3/5：`EditorView.vue` 草稿预览加请求序号，只接受最新响应；清空草稿时使在途请求失效 | `npm run lint` 与 `npm run typecheck` 通过；代码审查确认旧响应不再写入预览区 |
| 2026-12-12 | 审查修复 4/5：`server/routes/designs.ts` 的 archiver `error` 事件在记日志后终止流响应，覆盖单条下载与全量导出两处 | `npm run lint` 与 `npm run typecheck` 通过；正常下载路径未做接口回归，错误分支未做注入验证 |
| 2026-12-12 | 审查修复 5/5：整轮验收 | `npm run lint`、`npm run typecheck`、`npm run build` 全部成功；`npm run test` 在规范盘符 cwd 下 4 文件 58 项全部通过 |
| 2026-12-12 | 上传数据整理：`server/data` 中 4 个「页面设计 / 登录页」条目（Flowly、毛玻璃、全息效果、赛博朋克）的内联 `<style>` / `<script>` 拆分到各自 `style.css` / `script.js`，HTML 改为本地引用并保留外部字体链接；同步 `meta.json` 的 `files` 与 `index.json` 的 `size` / `updatedAt` | 4 个条目均校验通过：磁盘文件与 `meta.files` 逐字一致、`size` 与索引一致、无残留内联块、外链保留；`buildPreviewHtml` 仍能注入 CSS/JS，`buildDownloadHtml` 未重复插入引用 |
| 2026-12-12 | 预览静态资源：`server/routes/preview.ts` 新增 `GET /preview/:id/:file`，白名单仅允许 `style.css` / `script.js`，按条目读取原文并返回对应 MIME；`buildPreviewHtml` 新增 external 模式，已保存条目改为外链引用，草稿仍用 inline 模式，避免 JS 重复执行 | `npm run lint`、`npm run typecheck`、`npm run build` 通过；`npm run test` 61 项全过（新增 3 项 external 模式单测）；实测预览页返回 `<base>` 与两个本地引用，`/style.css` 200 `text/css` 7015B、`/script.js` 200 `text/javascript` 329B，非法资源 404、非法 id 400，草稿 `/api/preview` 仍内联 CSS/JS |
| 2026-12-12 | 文档同步与冗余规整：架构文档补齐 `<base>` 无条件注入、240px 预挂载与新增工具文件说明，README/DEVLOG 当前测试数改为 61，design-spec 补 `--color-danger-hover`；`buildDownloadHtml` 复用 `buildPreviewHtml(external)`，`DesignInput` 统一到 `shared/types.ts`，提取 `createId(prefix)`、`requestRaw` 与 `formatDate/formatDateTime`，`ConfirmDialog` 改用 `--color-on-danger` | `npm run lint`、`npm run typecheck`、`npm run test`（4 文件 61 项）、`npm run build` 全部通过；仅消除等价重复逻辑，无功能行为变化 |
| 2026-12-12 | UI 素材库 P1：新增 `scripts/` 批量录入流水线（`import-ui.ts` 写入 + `verify-ui.ts` 校验 + `ui-styles/` 按风格拆分）；按用途建 14 个子分类（落地页/内容页/应用界面/表单页/目录页/展示页/定价页，展示卡/数据卡/操作卡/会员卡，主按钮组/图标按钮/控制器件）；录入复古未来与单色两个风格共 20 条（每风格 4 页面 + 3 卡片 + 3 按钮），统一命名为「风格 · 类型 · 主题」，标签带风格与用途 | `npm run typecheck`、`npm run lint`、`npm run test`（61 项）通过；`npm run import:ui` 连续两次执行后索引稳定在 24 条，`npm run verify:ui` 校验索引与磁盘完全一致；浏览器实测预览含 `<base>` 与本地引用、`style.css`/`script.js` 均 200，卡片墙活缩略图与标签正常，宽屏三栏布局为 `180px 630px 150px`；过程中修复三处自身缺陷：导入幂等判定误用未写入的标签导致重跑产生重复 id、清理旧目录会误删同名新目录、单色阅读器顶栏链接未重置 UA 蓝色样式 |
| 2026-12-12 | UI 素材库 P2：补齐其余 11 个风格（极简拟物、软甜梦幻、蒸汽波、信号、像素、有机、杂志、工业、安静、高对比、全息渐变），共 112 条；杂志风按用户确认扩到 6 页面（12 条），其余风格均为 4 页面 + 3 卡片 + 3 按钮；13 个风格合计 132 条，素材库总计 136 条 | `npm run lint`、`npm run typecheck` 通过；`npm run test` 4 文件 61 项通过（需用大写盘符 `D:\Git项目\Design Library` 作为 cwd）；`npm run build` 成功；`npm run import:ui` 重跑后索引稳定在 136 条，`npm run verify:ui` 校验索引与磁盘完全一致；132 条全量自检通过（无内联样式块、无外链资源、引用齐全、JS 为 IIFE 且语法有效、子分类归属正确）；浏览器逐风格抽检 13 张截图确认视觉方向符合定义，蒸汽波按钮点击实测切换为「正在收听」且控制台无报错；zip 下载抽检 3 条，解压含三文件、引用各 1 次、UTF-8 正确；期间处理两处误报：`url(#fill)` 类 SVG 内部渐变引用与 `http://www.w3.org/2000/svg` 命名空间常量均非网络资源 |
| 2026-12-12 | 归档发布 v1.1.0：切到 `main` 以 `--no-ff` 合并 `dev`（合并提交 `d0b1837`），推送 `dev`、`main` 与 `v1.1.0` 标签至 GitHub `dhxiaohua/Design-Library`；`.workbuddy/` 加入 `.gitignore`；DEVLOG 补版本状态说明 | `git ls-remote` 确认远程 `refs/heads/dev`、`refs/heads/main` 与 `refs/tags/v1.1.0` 三项均已存在且指向预期提交；合并无冲突，工作区干净 |
| 2026-12-12 | 新增应用内说明页 `/about`：新增 `web/src/views/AboutView.vue`（硬编码静态内容，含产品简介、六项功能、四步用法、13 个风格清单、键盘操作、常用命令、目录结构），`router.ts` 注册路由并带 `meta.hideSidebar`，`App.vue` 侧边栏底部新增「使用说明」入口与回收站并列 | `npm run lint`、`npm run typecheck` 通过，`npm run build` 成功（CSS 29.21kB→33.94kB，路由产物 141.28kB→148.93kB）；浏览器实测说明页六个区块全部正常渲染、13 张风格卡片齐全、侧边栏两个入口展开态（240px 侧栏内 224px 宽）与折叠态均正常；以 390px iframe 验证窄屏横排（侧边栏 `flex-direction: row`、两入口各 44×48px、`scrollWidth` 与 `clientWidth` 均为 375 无溢出）；生产环境 `GET /about` 返回 200 并回退到 index.html；`/tmp` 探针文件用后即删，工作区仅余三个预期改动文件 |

| 2026-12-14 | 将运行期数据纳入版本库：`.gitignore` 移除 `server/data/` 忽略，提交 136 条组件条目（含 `index.json`、`categories.json`、`items/`、空的 `trash/`）；新增 `.gitattributes` 对 `server/data/**` 关闭换行转换，避免 CRLF 破坏逐字校验；同步修正 README 与开发规范中「数据不进版本库」的约定 | `npm run lint`、`npm run typecheck`、`npm run test`（61 项）、`npm run verify:ui`（索引与磁盘均 136 条，逐字一致）全部通过；暂存 551 文件无临时文件；随后在 `main` 以 `--no-ff` 合并并推送 GitHub |


### 需求第 3 节逐条验收

| 模块 | 结论 | 证据 |
| --- | --- | --- |
| 分类管理 | 通过 | 子分类新建/重命名/删除/筛选已实测；删除后条目保留且 `subCategoryId` 在索引、详情与磁盘 meta 中均置空 |
| 上传 | 通过 | 粘贴与真实文件选择均已实测；至少一项代码非空可保存，刷新/重新读取仍在；语法错误不阻断保存，全空返回 400 |
| 浏览 | 通过 | 卡片展示活缩略图、名称、大类、子分类、最多 3 个标签与日期；关键词/分类过滤及 24 条滚动追加已实测 |
| 预览 | 通过 | 卡片打开弹窗，三档设备宽度、源码三标签、复制与 JS 执行均验证；沙箱隔离在阶段 4 已验证；窄屏源码可按需展开 |
| 搜索 | 通过 | 名称/描述/标签共用前端内存过滤，连续输入无搜索请求；清空恢复全量；标签点击筛选与清除也已验证 |
| 下载 | 通过 | 单条与全量 zip 均实际下载、解压；HTML 自动补齐 CSS/JS 引用；全量目录含 `index.json` 且按大类/子分类组织 |
| 删除 | 通过 | 二次确认后主列表移除、回收站可见；恢复保留原分类与标签；彻底删除、清空及 30 天清理均验证 |
| 编辑 | 通过 | 名称、描述、大类、子分类、标签与代码可回填并保存；保存有提示，列表与重新读取内容更新，`updatedAt` 由后端刷新 |

## 待办

- [x] 阶段 1：工程骨架与存储层（Fastify 启动、索引串行原子写、路径安全工具、Vite 最小页面、单测）
- [x] 阶段 2：条目接口与上传页（CRUD、服务端校验、编辑器与实时预览）
- [x] 阶段 3：主页、分类与活缩略图（分类树、卡片墙、懒加载、即时搜索）
- [x] 阶段 4：预览弹窗与源码面板（宽度切换、代码标签页、复制、沙箱验证）
- [x] 阶段 5：下载与全量导出（单条 zip、全量 zip、引用补齐、文件名清洗）
- [x] 阶段 6：回收站与分类管理（恢复、彻底删除、子分类维护、过期清理）
- [x] 阶段 7：收尾验收（需求逐条自测、lint、build、README 补充）

## 决策记录

| 日期 | 决策 | 理由 |
| --- | --- | --- |
| 2026-12-12 | 前端 Vue 3 + Vite + TS，后端 Node + Fastify，本地文件系统 + JSON 索引 | 单用户本地应用，免数据库，数据可直接复制备份 |
| 2026-12-12 | 上传形态为 HTML / CSS / JS 三个文本文件，不支持二进制资源 | 降低资源路径解析复杂度，设计内图片走外链 |
| 2026-12-12 | 封面用活缩略图（缩放 iframe），不做服务端截图 | 无额外 Chromium 依赖，封面与代码始终一致；用懒加载控制开销 |
| 2026-12-12 | 删除进回收站，保留 30 天 | 防误删 |
| 2026-12-12 | 预览 iframe 允许 `allow-scripts`，不加 `allow-same-origin` | 既能执行上传 JS，又与主应用完全隔离 |
| 2026-12-12 | 分类为三大类固定 + 自定义子分类 + 自由标签 | 结构清晰且足够灵活 |
| 2026-12-12 | 搜索走前端内存过滤，元信息全量下发 | 千条以内零延迟，无需服务端搜索 |
| 2026-12-12 | `server/data/` 加入 git 忽略 | 数据与代码分离，避免误提交与冲突 |
| 2026-12-12 | 编辑页草稿预览走后端 `POST /api/preview` + 前端 `srcdoc`，保存后走 `GET /preview/:id` | 拼接逻辑只保留一份，草稿与已保存内容渲染一致 |
| 2026-12-12 | 前后端共用类型放 `shared/types.ts` | 避免 `DesignMeta` 等结构两端各写一份而漂移 |
| 2026-12-12 | `shared/types.ts` 提前到 1.4 创建（原计划在 2.1） | 存储层需要 `DesignMeta`、`Category` 等类型，先定义可避免重复 |
| 2026-12-12 | 数据目录支持 `DESIGN_LIBRARY_DATA_DIR` 环境变量覆盖 | 测试可指向临时目录，不污染 `server/data` |
| 2026-12-12 | 前端别名 `@` → `web/src`、`@shared` → `shared/`，`paths` 不依赖 `baseUrl` | TypeScript 6 已弃用 `baseUrl`，直接用相对 paths 即可 |
| 2026-12-12 | `web/src/components/base/*.vue` 关闭 `vue/multi-word-component-names` | 基础组件按设计规范使用单字命名（Button、Input、Modal） |
| 2026-12-12 | 预览弹窗画板尺寸固定为桌面 1440×900、平板 834×1112、移动 390×844，按容器等比缩放 | 与真实设备宽度一致，缩放在容器内完成，不改 iframe 内部视口 |
| 2026-12-12 | Toast 走独立 Pinia store + 基础组件，挂在 `App.vue` 根部 | 复制等操作反馈需要跨组件触发，集中管理避免各自实现 |
| 2026-12-12 | 打包用 archiver 8（ESM 具名导出 `ZipArchive`），流式响应不落临时文件 | 大文件也不占内存，且无需清理中间文件 |
| 2026-12-12 | 全量导出目录用中文大类名 + 子分类名 + 条目名，条目名经清洗与同名去重 | 解压后可直接按分类翻找，重复名称不互相覆盖 |
| 2026-12-12 | 「导出全部」入口暂放顶栏（设置区尚未建立） | MVP 暂无设置页，顶栏是唯一全局操作区；阶段 7 若不建设置区则保留此位置 |
| 2026-12-12 | 删除子分类只解除关联，不删除条目；索引与各条目 `meta.json` 同步置空 `subCategoryId` | 满足「条目变为未分类且不丢失」，同时避免编辑页从磁盘旧 meta 回填已删除的分类 |
| 2026-12-12 | 回收站入口放在主界面侧边栏底部，回收站页使用独立全宽布局 | 主库与回收站是两种不同任务；回收站页只保留返回入口，避免与筛选/编辑操作混排 |
| 2026-12-12 | 确认框在 document 捕获阶段处理 Esc，并阻止同节点后续监听 | 预览弹窗与确认框同时存在时，只关闭最上层确认框，避免一次按键关闭两层 |
| 2026-12-12 | 放宽 `.vue` 文件行数约定：建议 300 行、复杂视图/弹窗允许到 550 行，不拆分现有 6 个超长文件 | 与代码现状对齐，避免大规模拆分带来的回归风险 |
| 2026-12-12 | 新增 `--color-on-primary` / `--color-on-danger` 令牌，统一主色与危险色底上的白色文字 | 消除组件内硬编码 `#fff`，符合开发规范的颜色令牌约定 |
| 2026-12-12 | UI 素材库按 4 批交付：极简拟物/软甜梦幻/蒸汽波 → 信号/像素/有机 → 杂志/工业/安静 → 高对比/全息渐变；每批导入校验后再进下一批 | 批量生成 132 条素材单次出错时回滚范围过大，分批可定位问题风格 |
| 2026-12-12 | 杂志风打破统一的「4 页面 + 3 卡片 + 3 按钮」结构，扩到 6 页面（共 12 条） | 杂志的核心价值在排版变体（封面、跨页双栏），4 个页面不足以体现 |
| 2026-12-12 | 极简拟物的风格标签用 `skeuomorphism` 而非 `minimal-skeuomorphism` | 后端标签长度上限为 20 字，后者 21 字会被校验拒绝；不放宽全局上限以免影响接口契约 |
| 2026-12-12 | 子分类按「用途」划分而非按风格划分，风格维度由首个标签承载 | 同一套分类树可服务全部风格，筛选行为对用户一致；按风格建分类会让 14 个分类膨胀到上百个 |
| 2026-12-12 | 说明页做成应用内 `/about` 路由页，内容硬编码而非运行时渲染 `docs/` 的 Markdown | 硬编码让构建产物自包含，不需引入 Markdown 解析依赖与后端文档读取接口；代价是风格清单需手动同步 |

| 2026-12-14 | `server/data/` 由 git 忽略改为纳入版本库，推翻 2026-12-12 的「数据与代码分离」决策 | 按用户要求把已上传的 136 条组件一并提交到 GitHub；代价是本地运行应用会写入该目录，提交前需确认工作区变更 |

## 已知问题与风险

| 问题 | 影响 | 处理 |
| --- | --- | --- |
| 活缩略图在条目很多时同屏 iframe 过多 | 滚动可能掉帧 | 用 `IntersectionObserver` 挂载/销毁，配合分页 24 条 |
| 设计内图片只能外链 | 离线时图片可能不显示 | 已知取舍，二期评估本地资源目录 |
| 沙箱禁止 `allow-same-origin` 导致父页面无法测量内容高度 | 缩略图只能用固定画板缩放 | 已采用固定 1440×900 画板等比缩放 |
| JSON 索引无事务 | 并发写可能损坏 | 单一串行队列 + 临时文件 rename 原子替换 |
| 本机 Node 为 20.18.0，部分开发依赖声明需 20.19+（chokidar、eslint-visitor-keys 等） | 安装时有 EBADENGINE 告警，暂未影响实际运行 | 当前 lint 已验证可用；建议升级到 Node 20.19+ 或 22 LTS |
| npm 镜像源（npmmirror）不支持 audit 接口 | 无法用 `npm audit` 做漏洞扫描 | 新增依赖时人工确认来源与维护状态，并在开发日志登记 |
| `vue-router@5.7` 对 vite 的 peer 范围声明为 7.3+ | 安装时有 peer 覆盖告警，属可选 peer | 阶段 3 引入路由时验证实际可用性 |
| `server/data` 中有 4 条用户上传的「登录页」设计（Flowly、毛玻璃、全息效果、赛博朋克） | 会显示在条目列表中 | 属于用户数据，未擅自删除；2026-12-12 已将其内联样式/脚本拆分到对应文件 |
| 回收站中 meta 损坏或缺少 `deletedAt` 的目录会被列表与过期清理跳过，也不会被「清空回收站」计数 | 异常目录在界面不可见，清空后可能仍留在磁盘 | 为避免误删无法识别的数据而保留；需人工检查 `server/data/trash/<id>/meta.json`，正常数据不受影响 |
| 自动化工具的 console 只采集主框架消息，不转发 iframe 内日志 | 沙箱验证时无法直接从控制台读到跨源报错文本 | 改用等价证据：`iframe.contentDocument` 为 `null`、访问时抛跨源错误、预览帧内显示「BLOCKED SecurityError」、父页 `localStorage` 未被写入 |
| `npm install` 因 `vue-router@5.7` 的 vite peer 声明（^7.3）与 vite 6 冲突而失败 | 新增依赖必须加 `--legacy-peer-deps`；本次安装还误删了 `vue-eslint-parser`，导致 lint 报错 | 统一用 `npm install <pkg> --legacy-peer-deps`；如 lint 报找不到 `vue-eslint-parser`，执行 `npm install -D vue-eslint-parser --legacy-peer-deps` 恢复 |
| Vitest 4 在 Windows 下若 cwd 盘符为小写（如 `d:\Git项目\Design Library`）会在收集阶段报 `Cannot read properties of undefined (reading 'config')`，4 个测试文件 0 用例执行 | 影响本地跑测，非代码缺陷 | 在 PowerShell 中先 `Set-Location -LiteralPath 'D:\Git项目\Design Library'` 再 `npm run test`；已实测 61 项全部通过，未改测试脚本 |
