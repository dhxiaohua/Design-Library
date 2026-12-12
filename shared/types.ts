/** 三大类，固定不可增删 */
export const CATEGORY_KINDS = ['page', 'card', 'button'] as const
export type CategoryKind = (typeof CATEGORY_KINDS)[number]

/** 大类的展示名称 */
export const CATEGORY_LABELS: Record<CategoryKind, string> = {
  page: '页面设计',
  card: '卡片设计',
  button: '按钮设计'
}

/** 条目包含的三段代码 */
export interface DesignFiles {
  html: string
  css: string
  js: string
}

/** 新建 / 更新条目时提交的内容，前后端共用 */
export interface DesignInput {
  name: string
  description: string
  category: CategoryKind
  subCategoryId: string | null
  tags: string[]
  files: DesignFiles
}

/** 条目的元信息，存于 index.json，列表接口使用 */
export interface DesignMeta {
  id: string
  name: string
  description: string
  category: CategoryKind
  subCategoryId: string | null
  tags: string[]
  /** 三个文件字节数之和 */
  size: number
  createdAt: string
  updatedAt: string
}

/** 条目完整记录，存于 meta.json，含代码正文 */
export interface DesignRecord extends DesignMeta {
  files: DesignFiles
}

/** 回收站中的条目会带上删除时间 */
export interface TrashedRecord extends DesignRecord {
  deletedAt: string
}

/** 子分类，归属于某个大类 */
export interface Category {
  id: string
  category: CategoryKind
  name: string
  createdAt: string
}

/** 统一错误响应体 */
export interface ApiErrorBody {
  error: {
    code: string
    message: string
  }
}
