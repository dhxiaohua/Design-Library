import { rm } from 'node:fs/promises'
import type { Category, DesignMeta, DesignRecord } from '../shared/types'
import { ensureDataDir, readCategories, readIndex, updateCategories, updateIndex } from '../server/store/index'
import { itemDir, writeItem } from '../server/store/items'
import { toMeta } from '../server/utils/meta'
import { assertId } from '../server/utils/path'
import { filesSize } from '../server/utils/validate'
import { styleDrafts } from './ui-styles'
import { KIT_ID_PREFIX, SUBCATEGORIES, type DesignDraft } from './ui-styles/types'

const MAX_NAME_LENGTH = 60
const MAX_DESCRIPTION_LENGTH = 200
const MAX_TAG_LENGTH = 20
const MAX_TAGS = 8

/** 写入前自检，避免脏数据落盘后才发现 */
function assertDrafts(drafts: DesignDraft[]): void {
  const ids = new Set<string>()

  for (const draft of drafts) {
    assertId(draft.id, '条目 id')
    if (ids.has(draft.id)) {
      throw new Error(`条目 id 重复：${draft.id}`)
    }
    ids.add(draft.id)

    if (!draft.name.trim() || draft.name.length > MAX_NAME_LENGTH) {
      throw new Error(`名称不合法：${draft.id} → ${draft.name}`)
    }
    if (draft.description.length > MAX_DESCRIPTION_LENGTH) {
      throw new Error(`描述过长：${draft.id}`)
    }
    if (draft.tags.length > MAX_TAGS || draft.tags.some((tag) => tag.length > MAX_TAG_LENGTH)) {
      throw new Error(`标签不合法：${draft.id}`)
    }
    if (!draft.files.html.trim() && !draft.files.css.trim() && !draft.files.js.trim()) {
      throw new Error(`三段代码全空：${draft.id}`)
    }
  }
}

/** 子分类按 id 幂等创建，已存在则跳过 */
async function ensureSubCategories(): Promise<void> {
  const existing = await readCategories()
  const missing = SUBCATEGORIES.filter((seed) => !existing.some((item) => item.id === seed.id))
  if (missing.length === 0) {
    return
  }

  await updateCategories((items: Category[]) => {
    for (const seed of missing) {
      items.push({
        id: seed.id,
        category: seed.category,
        name: seed.name,
        createdAt: new Date().toISOString()
      })
    }
  })
  console.log(`新建子分类 ${missing.length} 个`)
}

/**
 * 批量录入：
 * 1. 先把本套件旧条目从索引里剔除并保留用户自建条目；
 * 2. 新条目全部落盘后再一次性原子替换索引，中途失败不会留下「索引有、磁盘无」的条目；
 * 3. 最后才清理旧目录，此时新索引已生效，清理失败也不影响可用性。
 */
async function main(): Promise<void> {
  await ensureDataDir()

  const drafts = styleDrafts()
  assertDrafts(drafts)
  await ensureSubCategories()

  const existing = await readIndex()
  const previous = new Map(existing.map((item) => [item.id, item]))
  const isKitItem = (id: string): boolean => id.startsWith(KIT_ID_PREFIX)
  const kept = existing.filter((item) => !isKitItem(item.id))
  const stale = existing.filter((item) => isKitItem(item.id))

  const now = new Date().toISOString()
  const metas: DesignMeta[] = []

  for (const draft of drafts) {
    const record: DesignRecord = {
      ...draft,
      size: filesSize(draft.files),
      createdAt: previous.get(draft.id)?.createdAt ?? now,
      updatedAt: previous.get(draft.id)?.updatedAt ?? now
    }
    await writeItem(record)
    metas.push(toMeta(record))
  }

  await updateIndex(() => [...kept, ...metas])

  // 只清理本轮已不存在于新索引中的旧目录，避免删掉刚写入的同名条目
  const currentIds = new Set(metas.map((item) => item.id))
  for (const item of stale) {
    if (currentIds.has(item.id)) {
      continue
    }
    await rm(itemDir(item.id), { recursive: true, force: true })
  }

  console.log(
    `录入完成：新增 ${metas.length} 条，保留用户条目 ${kept.length} 条，清理旧条目 ${stale.length} 条`
  )
}

main().catch((error: unknown) => {
  console.error('录入失败：', error instanceof Error ? error.message : error)
  process.exitCode = 1
})
