import { readdir } from 'node:fs/promises'
import path from 'node:path'
import { TRASH_DIR, TRASH_RETENTION_DAYS } from '../config'
import type { DesignRecord, TrashedRecord } from '../../shared/types'
import { readJsonOrNull } from '../utils/fs'
import { moveItem, readItem, removeItem, writeItem } from './items'

const META_FILE = 'meta.json'
const DAY_MS = 24 * 60 * 60 * 1000

/** 回收站列表，按删除时间倒序；损坏或缺少 meta 的目录跳过 */
export async function listTrashed(): Promise<TrashedRecord[]> {
  let entries
  try {
    entries = await readdir(TRASH_DIR, { withFileTypes: true })
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return []
    }
    throw error
  }

  const records: TrashedRecord[] = []
  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue
    }
    try {
      const record = await readJsonOrNull<TrashedRecord>(path.join(TRASH_DIR, entry.name, META_FILE))
      if (record && record.deletedAt) {
        records.push(record)
      }
    } catch {
      // 单个条目的 meta 损坏不应影响回收站列表与启动清理
      continue
    }
  }

  return records.sort((a, b) => b.deletedAt.localeCompare(a.deletedAt))
}

/** 写入删除时间后把条目目录移入回收站 */
export async function moveToTrash(record: DesignRecord): Promise<TrashedRecord> {
  const trashed: TrashedRecord = { ...record, deletedAt: new Date().toISOString() }
  await writeItem(trashed)
  await moveItem(record.id, 'items', 'trash')
  return trashed
}

/** 从回收站恢复到主目录，并去掉 deletedAt */
export async function restoreFromTrash(id: string): Promise<DesignRecord | null> {
  const trashed = (await readItem(id, 'trash')) as TrashedRecord | null
  if (!trashed) {
    return null
  }

  const record = { ...trashed }
  delete (record as Partial<TrashedRecord>).deletedAt
  await moveItem(id, 'trash', 'items')
  await writeItem(record)
  return record
}

/** 彻底删除单个条目 */
export async function purgeTrash(id: string): Promise<void> {
  await removeItem(id, 'trash')
}

/** 清空回收站，返回删除数量 */
export async function clearTrash(): Promise<number> {
  const records = await listTrashed()
  for (const record of records) {
    await removeItem(record.id, 'trash')
  }
  return records.length
}

/** 启动时清理超过保留天数的条目，返回被清理的 id 列表 */
export async function cleanupExpiredTrash(now = Date.now()): Promise<string[]> {
  const records = await listTrashed()
  const expired: string[] = []

  for (const record of records) {
    const deletedAt = new Date(record.deletedAt).getTime()
    if (Number.isNaN(deletedAt)) {
      continue
    }
    if (now - deletedAt > TRASH_RETENTION_DAYS * DAY_MS) {
      await removeItem(record.id, 'trash')
      expired.push(record.id)
    }
  }

  return expired
}
