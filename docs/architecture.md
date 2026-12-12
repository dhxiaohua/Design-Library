# 技术方案

记录技术选型、目录结构、数据模型、接口契约与关键实现策略。需求依据见 [需求规格](requirements.md)。

## 1. 技术选型

| 层 | 选型 | 理由 |
| --- | --- | --- |
| 前端框架 | Vue 3（`<script setup>`）+ TypeScript | 组件化，适合卡片墙与弹窗预览这类交互 |
| 构建 | Vite | 启动快，自带代理 |
| 状态管理 | Pinia | 全量元信息集中管理，前端即时搜索 |
| 前端路由 | Vue Router | 主页、编辑页、回收站与说明页四个路由 |
| 后端 | Node 20+ + Fastify + TypeScript | 轻量、原生支持异步与流式响应 |
| 开发运行 | `tsx watch` | 免编译直接跑 TS |
| 打包下载 | archiver | 流式 zip，不占内存 |
| 存储 | 本地文件系统 + JSON 索引 | 无需数据库，可直接备份与人工查看 |
| 测试 | Vitest（针对工具函数与存储层） | 覆盖路径拼接、HTML 组装等易错逻辑 |

新增依赖必须在本文件与 [开发日志](../DEVLOG.md) 中说明用途；禁止引入 UI 组件库整包（样式按 [设计规范](design-spec.md) 自建）。

## 2. 目录结构

```
Design Library/
├─ package.json              # 根脚本，统一安装与启动
├─ tsconfig.base.json
├─ .gitignore
├─ README.md
├─ DEVLOG.md
├─ docs/                     # 需求、技术、设计、规范、步骤
├─ shared/
│  └─ types.ts               # 前后端共用类型与错误码
├─ server/
│  ├─ index.ts               # Fastify 实例、路由注册、静态预览挂载
│  ├─ config.ts              # 端口、数据目录、体积上限等常量
│  ├─ routes/
│  │  ├─ designs.ts          # 条目 CRUD 与单条下载
│  │  ├─ categories.ts       # 分类树
│  │  ├─ trash.ts            # 回收站
│  │  └─ preview.ts          # 预览 HTML 组装
│  ├─ store/
│  │  ├─ index.ts            # index.json / categories.json 读写与串行化
│  │  ├─ items.ts            # data/items/<id>/ 的读写与移动
│  │  ├─ trash.ts            # 回收站列表、恢复、清除与过期清理
│  │  └─ html.ts             # HTML 注入组装、zip 导出
│  └─ utils/                 # 路径安全、文件名清洗、id 生成
└─ web/
   ├─ index.html
   ├─ vite.config.ts         # /api、/preview 代理到 8787
   └─ src/
      ├─ main.ts
      ├─ App.vue
      ├─ router.ts
      ├─ views/
      │  ├─ LibraryView.vue
      │  ├─ EditorView.vue
      │  ├─ TrashView.vue
      │  └─ AboutView.vue
      ├─ components/
      │  ├─ DesignCard.vue
      │  ├─ LiveThumb.vue
      │  ├─ PreviewDialog.vue
      │  ├─ CodeTabs.vue
      │  ├─ CategoryTree.vue
      │  ├─ SearchBar.vue
      │  ├─ TrashPanel.vue
      │  └─ base/            # Button、ConfirmDialog、Toast 等基础件
      ├─ stores/            # designs、categories、trash、ui、toast
      ├─ api/client.ts
      ├─ utils/              # download.ts（Blob 保存）、format.ts（日期时间）
      └─ styles/tokens.css
└─ scripts/                 # 批量录入与校验脚本，不参与运行时
   ├─ import-ui.ts          # 批量写入素材条目并同步索引
   ├─ verify-ui.ts          # 校验索引与磁盘一一对应
   └─ ui-styles/            # 按风格拆分的条目定义与子分类种子
```

## 3. 数据模型

### 3.1 条目元信息（`index.json` 中的元素）

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 时间戳 + 随机串，创建后不变 |
| `name` | string | ≤ 60 字 |
| `description` | string | ≤ 200 字，可为空 |
| `category` | `'page' \| 'card' \| 'button'` | 大类 |
| `subCategoryId` | string \| null | 子分类 id |
| `tags` | string[] | ≤ 8 个 |
| `files` | `{ html: string; css: string; js: string }` | 代码原文，存于 `meta.json` |
| `createdAt` | ISO string | 创建时间 |
| `updatedAt` | ISO string | 修改时间 |
| `size` | number | 三个文件字节数之和，用于列表展示与排序 |

### 3.2 分类（`categories.json`）

```json
{
  "version": 1,
  "items": [
    { "id": "c_xxx", "category": "page", "name": "登录页", "createdAt": "..." }
  ]
}
```

### 3.3 磁盘布局

```
server/data/
├─ index.json                # 元信息索引（不含代码正文）
├─ categories.json
├─ items/<id>/
│  ├─ index.html             # 用户原文，不修改
│  ├─ style.css
│  ├─ script.js
│  └─ meta.json              # 本条完整元信息 + 代码正文
└─ trash/<id>/               # 同结构 + meta.json 内 deletedAt
```

索引只存元信息，代码正文留在各自 `meta.json`，避免索引膨胀；列表接口只读索引。

## 4. 接口契约

统一错误响应：`{ "error": { "code": "STRING_CODE", "message": "可读说明" } }`，HTTP 状态码语义化。

| 方法 | 路径 | 请求 | 响应 |
| --- | --- | --- | --- |
| GET | `/api/designs` | 无 | `{ items: DesignMeta[] }`，不含 `files` |
| POST | `/api/designs` | `{ name, description, category, subCategoryId, tags, files }` | 新建的 `DesignMeta` |
| GET | `/api/designs/:id` | 无 | `DesignMeta & { files }` |
| PUT | `/api/designs/:id` | 同 POST | 更新后的 meta |
| DELETE | `/api/designs/:id` | 无 | `{ ok: true, deletedAt }`，移入回收站并移出索引 |
| GET | `/api/designs/:id/download` | 无 | `application/zip` 流 |
| GET | `/api/export` | 无 | 全量 `application/zip` 流 |
| GET | `/api/categories` | 无 | `{ items: Category[] }` |
| POST | `/api/categories` | `{ category, name }` | 新建的 `Category` |
| PATCH | `/api/categories/:id` | `{ name }` | 更新后的 `Category` |
| DELETE | `/api/categories/:id` | 无 | `{ ok: true, cleared }`，其下条目置为未分类 |
| GET | `/api/trash` | 无 | `{ items: TrashedRecord[] }`（完整记录，含代码与 `deletedAt`，按删除时间倒序） |
| POST | `/api/trash/:id/restore` | 无 | `{ ok: true, item }`，恢复并写回索引 |
| DELETE | `/api/trash/:id` | 无 | `{ ok: true }`，物理删除 |
| DELETE | `/api/trash` | 无 | `{ ok: true, removed }`，清空回收站 |
| GET | `/preview/:id` | 无 | 组装后的 HTML 文本，供 iframe 使用 |
| GET | `/preview/:id/:file` | 无，`file` 仅允许 `style.css` / `script.js` | 对应代码文件原文；CSS 为 `text/css`，JS 为 `text/javascript` |
| POST | `/api/preview` | `{ files }` | 草稿组装后的 HTML 文本，不落盘，供编辑页 `srcdoc` 使用 |

校验规则：`name` 非空且 ≤ 60；`files` 三项均为字符串且各自 ≤ 512KB；`category` 必须为三个枚举值之一；`tags` 去重、数量与长度受限。子分类名称 trim 后为 1–20 字，同一大类内不可重名（`DUPLICATE_CATEGORY`），不同大类允许同名。

## 5. 关键实现策略

### 5.1 预览渲染与沙箱

后端读取用户原文，组装为可直接渲染的 HTML：

1. 在 `<head>` 首位插入 `<base href="/preview/<id>/">`，即使原文已有 `<base>` 也插入：浏览器只取第一个 `<base>`，首位注入可保证相对路径始终按预览路由解析。
2. 已保存条目使用 external 模式：若原文未引用，补 `<link rel="stylesheet" href="./style.css">` 与 `<script src="./script.js"></script>`，由 `GET /preview/:id/:file` 提供文件；原文已引用则不重复插入，避免 JS 重复执行。
3. 草稿预览使用 inline 模式：CSS 以 `<style>` 内联插入 `</head>` 前，JS 以 `<script>` 内联插入 `</body>` 前。
4. 该 HTML **不写入磁盘**，每次请求实时生成，保证与存储内容一致。

iframe 固定使用 `sandbox="allow-scripts allow-forms allow-popups"`，**不加** `allow-same-origin`：上传的 JS 可执行，但处于不透明源，无法访问主应用存储与 DOM。若以后需要放宽，必须在安全规范评审后修改本文档。

### 5.2 活缩略图

`LiveThumb.vue`：外层容器 `aspect-ratio: 16 / 10`、`overflow: hidden`、`pointer-events: none`；内层 iframe 固定 `1440 × 900`，按容器宽度计算 `scale` 并 `transform-origin: top left`。用 `IntersectionObserver` 控制挂载与销毁，`rootMargin` 上下各预留 240px：接近视口时提前挂载，离开后延迟卸载 `src`。

### 5.3 导出组装

- 单条：`index.html` 原文 + `style.css` + `script.js`；若原文缺少引用，自动在 `</head>` 前补 `<link rel="stylesheet" href="./style.css">`、在 `</body>` 前补 `<script src="./script.js"></script>`。
- 全量：按 `大类/子分类/条目名/` 建目录，同名追加 `-2`、`-3`；根目录附 `index.json` 快照。

### 5.4 并发与一致性

索引读写全部经过 `store/index.ts` 内的单一串行队列（Promise 链），避免并发写坏 JSON。写入采用「临时文件 + rename」原子替换。

### 5.5 安全约束

- 所有来自 URL 的 `id`、`subCategoryId` 必须匹配 `^[A-Za-z0-9_-]{1,64}$`，再拼路径，杜绝目录穿越。
- 下载文件名经清洗，仅保留安全字符。
- 预览与下载不执行任何服务端脚本，不解析用户上传的 HTML 结构做逻辑判断（仅字符串定位插入点）。
- 服务默认只监听 `127.0.0.1`，不对外暴露。

### 5.6 编辑页草稿预览

编辑页在**保存前**没有 id，无法走 `/preview/:id`。此时由前端防抖调用 `POST /api/preview`，把当前三段代码交给后端组装成完整 HTML 文本，前端写入 iframe 的 `srcdoc`。拼接逻辑仍只有一份（`buildPreviewHtml`）：草稿用 inline 模式、已保存条目用 external 模式，同一函数按 `mode` 分支，视觉结果一致。

`srcdoc` 渲染的 iframe 同样不加 `allow-same-origin`，`<base>` 此时使用相对根路径 `/`，草稿中的相对资源不可用（已知限制，草稿主要看结构与样式）。

### 5.7 启动方式（阶段 1 落地）

```bash
npm install
npm run dev      # 开发：并行启动 web:5173 与 server:8787
npm run build    # 产出 web/dist
npm start        # 生产：server:8787 托管 web/dist，同时提供 API / preview / zip
```

生产模式下只有 `web/dist/index.html` 不缓存，带内容哈希的 assets 使用静态资源缓存策略；`/trash`、`/editor/:id`、`/about` 等无扩展名的页面路径回退到 `index.html`，未知 `/api/*`、`/preview/*` 和缺失的带扩展名资源仍返回 404。未发现 `web/dist/index.html` 时仅提供 API。

### 5.8 回收站与分类删除

- 删除条目时先在 `meta.json` 写入 `deletedAt`，再把整个条目目录从 `items/` 移到 `trash/`，最后从 `index.json` 移除；恢复时移回 `items/`、移除 `deletedAt` 并写回索引，因此原分类、子分类与标签均保留。
- 回收站列表按 `deletedAt` 倒序，剩余天数由前端按 30 天计算；服务启动时清理超过保留期的目录。损坏或缺少 `deletedAt` 的 meta 会被跳过，避免误删无法识别的数据。
- 删除子分类只删除分类本身，不删除条目。接口找出索引中引用该分类的条目，逐条把磁盘 `meta.json` 与索引中的 `subCategoryId` 置为 `null`，保证列表筛选与编辑页回填一致。
- 所有危险操作共用 `ConfirmDialog`；多层弹窗同时存在时，确认框在捕获阶段处理 Esc，只关闭最上层。

### 5.9 批量录入素材

`scripts/` 下的脚本用于批量写入成套的 UI 设计素材，不经过 HTTP 层，直接复用 `server/store`：

- `import-ui.ts`：读取 `scripts/ui-styles/` 下各风格定义 → 校验字段合法性 → 按 id 幂等创建子分类 → `writeItem` 落盘 → `updateIndex` 一次性原子替换索引 → 清理不再使用的旧目录。索引替换发生在全部落盘之后，中途失败不会留下「索引有、磁盘无」的条目。
- 条目 id 固定为 `ui_<风格slug>_<类型>_<序号>`，预览可直接访问 `/preview/<id>`，脚本重跑不会产生重复条目。
- 套件条目通过 id 前缀 `ui_` 识别，重跑时只替换这部分，用户自建条目不受影响；标签只承载风格与用途，不放内部标记。
- `verify-ui.ts`：校验索引条目与磁盘目录一一对应、`meta.json` 中的代码正文与磁盘文件逐字一致、`size` 与实际字节数相符、字段长度与枚举合法、子分类归属正确。

素材约定：HTML 为完整文档并引用 `./style.css`、脚本引用 `./script.js`，与手工上传的条目一致，导出后双击即可打开；字体只用系统字体栈，保证离线与沙箱环境下可用。

### 5.10 素材风格清单

`scripts/ui-styles/` 下每个文件导出一个 `xxxDrafts()` 函数，由 `index.ts` 汇总。当前 13 个风格共 132 条：

| 风格 | slug | 条数 | 结构 | 视觉要点 |
| --- | --- | --- | --- | --- |
| 复古未来 | `retro-futurism` | 10 | 4 页面 + 3 卡片 + 3 按钮 | 霓虹描边、切角、CRT 读数 |
| 单色 | `mono` | 10 | 同上 | 单一色相的明度阶，靠字重与留白分层 |
| 极简拟物 | `minimal-skeuomorphism` | 10 | 同上 | 哑光材质、顶边高光、旋钮与滑块等实体控件 |
| 软甜梦幻 | `soft-dream` | 10 | 同上 | 粉紫渐变、大圆角、模糊柔光斑 |
| 蒸汽波 | `vaporwave` | 10 | 同上 | 洋红青蓝对撞、透视网格、扫描线与 glitch |
| 信号 | `signal` | 10 | 同上 | 石墨底 + 单一荧光色、等宽读数、状态灯 |
| 像素 | `pixel` | 10 | 同上 | 零圆角、硬阴影、方块拼图图标 |
| 有机 | `organic` | 10 | 同上 | blob 形状、苔绿陶土配色、颗粒质感 |
| 杂志 | `magazine` | 12 | 6 页面 + 3 卡片 + 3 按钮 | 纸面米白 + 专色、衬线排版、发丝线分栏 |
| 工业 | `industrial` | 10 | 同上 | 混凝土灰 + 安全黄、黄黑斜纹、图纸标注 |
| 安静 | `quiet` | 10 | 同上 | 无边框、留白主导、极低饱和点缀色 |
| 高对比 | `high-contrast` | 10 | 同上 | 纯黑白 7:1 以上、粗线条、可见焦点环 |
| 全息渐变 | `holographic` | 10 | 同上 | 彩虹流动渐变、玻璃拟态、彩色光晕 |

- 杂志风是唯一打破「4 页面 + 3 卡片 + 3 按钮」结构的风格，多出的两个页面用于封面与跨页双栏等排版变体。
- 子分类按**用途**划分而非按风格划分（14 个子分类：页面 7 个、卡片 4 个、按钮 3 个），风格维度由首个标签承载。
- 标签首项为风格 slug（`high-contrast` 等均 ≤ 20 字，受后端标签长度上限约束）、次项为 `page`/`card`/`button`，其余为用途与氛围标签。

### 5.11 说明页

`/about` 是应用内的静态说明页，内容硬编码在 `web/src/views/AboutView.vue`，不读取 `docs/` 的 Markdown，也不调用接口：

- 入口在侧边栏底部，与回收站并列（`?` 使用说明 / `回` 回收站），窄屏 768px 以下转为 44×48 的横排图标按钮。
- 页面复用现有设计令牌与卡片样式，正文区限宽 860px；卡片网格统一用 `repeat(auto-fill, minmax(…))`，窄屏降为单列。
- 涵盖产品简介、六项功能说明、四步用法、13 个风格清单（名称、slug、条数、视觉要点）、键盘操作、常用命令与目录结构。
- 该路由带 `meta.hideSidebar`，与编辑页、回收站一致，独占全宽。

选择硬编码而非运行时渲染 Markdown，是为了让说明页在构建产物里自包含：不需要额外的解析依赖，也不需要后端暴露文档读取接口。代价是风格清单需与 `scripts/ui-styles/` 手动同步，新增风格时需同步修改本文件与说明页。



## 6. 已知取舍

- 元信息全量下发、前端过滤：千条以内最简单且无延迟；超过规模再改为服务端搜索。
- 不支持二进制资源：避免资源目录与相对路径解析复杂度，设计内图片走外链。
- 无数据库：JSON 索引 + 目录，便于直接备份与人工排查；代价是并发写需自行串行化。
