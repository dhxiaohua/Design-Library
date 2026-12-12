import path from 'node:path'
import { fileURLToPath } from 'node:url'

const serverDir = path.dirname(fileURLToPath(import.meta.url))

/** 服务只监听本机回环地址，不对外暴露 */
export const HOST = '127.0.0.1'
export const PORT = 8787

/** 运行期数据根目录，已在 .gitignore 中忽略；测试可用环境变量指向临时目录 */
export const DATA_DIR = process.env.DESIGN_LIBRARY_DATA_DIR
  ? path.resolve(process.env.DESIGN_LIBRARY_DATA_DIR)
  : path.join(serverDir, 'data')
export const ITEMS_DIR = path.join(DATA_DIR, 'items')
export const TRASH_DIR = path.join(DATA_DIR, 'trash')
export const INDEX_FILE = path.join(DATA_DIR, 'index.json')
export const CATEGORIES_FILE = path.join(DATA_DIR, 'categories.json')

/** 前端生产构建目录；存在 index.html 时由后端托管 */
export const WEB_DIST_DIR = path.resolve(serverDir, '..', 'web', 'dist')

/** 单个代码文件体积上限 */
export const MAX_FILE_SIZE = 512 * 1024

/** 回收站保留天数 */
export const TRASH_RETENTION_DAYS = 30
