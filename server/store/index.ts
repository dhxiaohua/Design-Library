import { mkdir } from 'node:fs/promises'
import { CATEGORIES_FILE, INDEX_FILE, ITEMS_DIR, TRASH_DIR } from '../config'
import type { Category, DesignMeta } from '../../shared/types'
import { readJsonFile, readTextOrNull, writeJsonAtomic } from '../utils/fs'

/** 索引文件版本，数据结构变更时递增并做兼容读取 */
const CURRENT_VERSION = 1

interface IndexFile {
  version: number
  items: DesignMeta[]
}

interface CategoriesFile {
  version: number
  items: Category[]
}

const EMPTY_INDEX: IndexFile = { version: CURRENT_VERSION, items: [] }
const EMPTY_CATEGORIES: CategoriesFile = { version: CURRENT_VERSION, items: [] }

/**
 * 所有写入走同一条 Promise 链，保证读-改-写不交叉。
 * 队列上的错误不影响后续任务，避免一次失败卡死所有写入。
 */
let queue: Promise<unknown> = Promise.resolve()

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const result = queue.then(task)
  queue = result.then(
    () => undefined,
    () => undefined
  )
  return result
}

/** 首次启动时创建目录与空索引文件；已存在则不改动 */
export async function ensureDataDir(): Promise<void> {
  await mkdir(ITEMS_DIR, { recursive: true })
  await mkdir(TRASH_DIR, { recursive: true })
  await ensureFile(INDEX_FILE, EMPTY_INDEX)
  await ensureFile(CATEGORIES_FILE, EMPTY_CATEGORIES)
}

async function ensureFile(file: string, initial: unknown): Promise<void> {
  const existing = await readTextOrNull(file)
  if (existing === null) {
    await writeJsonAtomic(file, initial)
  }
}

export async function readIndex(): Promise<DesignMeta[]> {
  const file = await readJsonFile<IndexFile>(INDEX_FILE, EMPTY_INDEX)
  return Array.isArray(file.items) ? file.items : []
}

export async function readCategories(): Promise<Category[]> {
  const file = await readJsonFile<CategoriesFile>(CATEGORIES_FILE, EMPTY_CATEGORIES)
  return Array.isArray(file.items) ? file.items : []
}

/** 整体覆盖索引 */
export function writeIndex(items: DesignMeta[]): Promise<void> {
  return enqueue(() => writeJsonAtomic(INDEX_FILE, { version: CURRENT_VERSION, items }))
}

/**
 * 在写队列内读-改-写索引。
 * mutator 可直接修改传入数组（返回 void），也可返回新数组。
 */
export function updateIndex(mutator: (items: DesignMeta[]) => DesignMeta[] | void): Promise<DesignMeta[]> {
  return enqueue(async () => {
    const items = await readIndex()
    const next = mutator(items) ?? items
    await writeJsonAtomic(INDEX_FILE, { version: CURRENT_VERSION, items: next })
    return next
  })
}

export function writeCategories(items: Category[]): Promise<void> {
  return enqueue(() => writeJsonAtomic(CATEGORIES_FILE, { version: CURRENT_VERSION, items }))
}

export function updateCategories(mutator: (items: Category[]) => Category[] | void): Promise<Category[]> {
  return enqueue(async () => {
    const items = await readCategories()
    const next = mutator(items) ?? items
    await writeJsonAtomic(CATEGORIES_FILE, { version: CURRENT_VERSION, items: next })
    return next
  })
}
