import { readFile, rename, rm, writeFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import path from 'node:path'

function isNotFound(error: unknown): boolean {
  return (error as NodeJS.ErrnoException).code === 'ENOENT'
}

/** 读取文本，文件不存在返回 null */
export async function readTextOrNull(file: string): Promise<string | null> {
  try {
    return await readFile(file, 'utf8')
  } catch (error) {
    if (isNotFound(error)) {
      return null
    }
    throw error
  }
}

/** 读取 JSON，文件不存在返回 null；内容损坏直接抛错，避免静默丢数据 */
export async function readJsonOrNull<T>(file: string): Promise<T | null> {
  const raw = await readTextOrNull(file)
  if (raw === null) {
    return null
  }
  try {
    return JSON.parse(raw) as T
  } catch {
    throw new Error(`存储文件不是合法 JSON：${path.basename(file)}`)
  }
}

/** 读取 JSON，文件不存在返回 fallback */
export async function readJsonFile<T>(file: string, fallback: T): Promise<T> {
  const parsed = await readJsonOrNull<T>(file)
  return parsed === null ? fallback : parsed
}

/**
 * 原子写 JSON：先写同目录临时文件再 rename 覆盖目标。
 * rename 在同一分区上是原子操作，读者要么看到旧文件要么看到新文件。
 * 写入失败时清理临时文件，不留残留。
 */
export async function writeJsonAtomic(file: string, data: unknown): Promise<void> {
  const tempFile = `${file}.${randomUUID()}.tmp`
  try {
    await writeFile(tempFile, `${JSON.stringify(data, null, 2)}\n`, 'utf8')
    await rename(tempFile, file)
  } catch (error) {
    await rm(tempFile, { force: true })
    throw error
  }
}
