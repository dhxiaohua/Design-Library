import type { DesignMeta, DesignRecord } from '../../shared/types'

/** 完整记录去掉代码正文与内部字段，得到列表用元信息 */
export function toMeta(record: DesignRecord): DesignMeta {
  return {
    id: record.id,
    name: record.name,
    description: record.description,
    category: record.category,
    subCategoryId: record.subCategoryId,
    tags: record.tags,
    size: record.size,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt
  }
}
