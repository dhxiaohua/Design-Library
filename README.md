# Design Library

单用户、本地运行的设计素材库 Web 应用。上传页面 / 卡片 / 按钮的 HTML、CSS、JS，以卡片墙浏览、分类检索、实时预览，需要时打包下载复用。

## 当前状态

MVP 七个阶段已全部完成：支持 HTML/CSS/JS 条目新建与编辑、活缩略图、关键词/大类/子分类/标签筛选、沙箱预览与源码复制、单条及全量 zip 导出、回收站与 30 天过期清理、子分类维护。生产构建后可由后端在 8787 端口单端口托管。61 项单元测试全部通过，需求第 3 节验收项已逐条实测。

内置素材库已建成：13 个视觉风格（复古未来、单色、极简拟物、软甜梦幻、蒸汽波、信号、像素、有机、杂志、工业、安静、高对比、全息渐变）共 132 条页面 / 卡片 / 按钮素材，另有用户自建 4 条。进度与验收证据记录在 [开发日志](DEVLOG.md)，风格清单见 [技术方案 5.10](docs/architecture.md)。

## 标准文档索引

| 文档 | 内容 | 何时读 |
| --- | --- | --- |
| [需求规格](docs/requirements.md) | 项目定位、MVP 范围、功能细则、验收标准、明确不做的内容 | 开工前、确认功能边界时 |
| [技术方案](docs/architecture.md) | 技术选型、目录结构、数据模型、接口契约、关键实现策略 | 写代码前、改接口或数据结构时 |
| [设计与交互规范](docs/design-spec.md) | 色板、字体、间距、布局尺寸、组件与交互规则、可访问性 | 写任何页面与组件前 |
| [开发规范](docs/coding-standards.md) | 命名、Vue / 服务端约定、依赖政策、安全红线、提交格式、验证要求 | 每次提交前 |
| [执行步骤](docs/roadmap.md) | 阶段划分、每阶段产出与验收清单、推进规则 | 开始与结束每个阶段时 |
| [开发日志](DEVLOG.md) | 已完成、待办、决策记录、已知问题 | 每次改动结束后更新 |

## 工作说明

1. **单阶段推进**：严格按 [执行步骤](docs/roadmap.md) 的顺序，一次只做一个阶段；当前阶段验收全部通过后才进入下一阶段。
2. **开工前**：读 [需求规格](docs/requirements.md) 与当前阶段条目，明确本次范围，不做范围外功能。
3. **写代码时**：接口与数据结构以 [技术方案](docs/architecture.md) 为准，视觉以 [设计与交互规范](docs/design-spec.md) 为准，写法以 [开发规范](docs/coding-standards.md) 为准。三者冲突时优先级为：需求 > 技术方案 > 设计规范 > 开发规范。
4. **完成时**：逐条自测当前阶段的验收清单，跑 `npm run lint`、`npm run typecheck` 与相关单测，把结果与遗留问题写入 [开发日志](DEVLOG.md)，再向用户汇报并等待确认。
5. **改动文档**：范围、接口、数据模型、设计令牌任一项变化，必须同步更新对应文档，不允许只改代码。
6. **数据入库**：条目、索引与回收站存于 `server/data/`，已纳入版本库；本地运行会更新该目录，备份用「导出全部」或直接复制该目录。

## 目录结构

```
Design Library/
├─ docs/                 # 需求、技术、设计、规范、步骤
├─ shared/types.ts       # 前后端共用类型
├─ DEVLOG.md             # 开发日志
├─ server/
│  ├─ index.ts           # Fastify 启动、错误处理、健康检查
│  ├─ config.ts          # 端口、数据目录、体积上限等常量
│  ├─ routes/            # 条目、分类、回收站、预览与导出接口
│  ├─ store/             # 串行写队列、索引与条目目录读写
│  ├─ utils/             # 路径安全、原子写 JSON
│  └─ data/              # 运行期数据（git 忽略）
├─ web/
│  ├─ vite.config.ts     # 代理 /api、/preview 到后端
│  └─ src/               # Vue 3 应用：views、components、stores、styles
└─ eslint.config.js
```

应用内 `/about` 是使用说明页，含功能介绍、用法、素材风格清单、常用命令与目录结构。

## 快速开始

```bash
npm install
npm run dev
```

- 前端：http://127.0.0.1:5173
- 后端：http://127.0.0.1:8787（`GET /api/health` 返回 `{ "ok": true }`）

首次启动会自动在 `server/data/` 下创建 `index.json`、`categories.json`、`items/`、`trash/`。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 并行启动前端与后端（开发模式） |
| `npm run dev:web` | 只启动 Vite 前端 |
| `npm run dev:server` | 只启动后端（tsx watch） |
| `npm run lint` | ESLint 检查全部代码 |
| `npm run test` | Vitest 运行单元测试 |
| `npm run typecheck` | 前端 vue-tsc + 后端 tsc 类型检查 |
| `npm run build` | 构建前端到 `web/dist` |
| `npm start` | 生产模式启动后端；存在构建产物时同时托管前端（8787） |
| `npm run import:ui` | 批量录入 `scripts/ui-styles/` 下的素材条目（幂等，可重复执行） |
| `npm run verify:ui` | 校验索引与磁盘条目一一对应、代码正文与 `meta.json` 逐字一致 |

## 数据与备份

- 所有条目、索引、回收站都在 `server/data/`，该目录已纳入版本库；本地运行会更新其中文件。
- 备份：直接复制 `server/data/`，或使用应用内的「导出全部」。
- 测试使用临时目录（`DESIGN_LIBRARY_DATA_DIR` 环境变量），不会碰真实数据。
