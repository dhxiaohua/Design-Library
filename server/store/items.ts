import { mkdir, rename, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { ITEMS_DIR, TRASH_DIR } from '../config'
import type { DesignRecord } from '../../shared/types'
import { readJsonOrNull, readTextOrNull } from '../utils/fs'
import { assertId, safeJoin } from '../utils/path'

/** 条目所在位置：主目录或回收站 */
export type ItemLocation = 'items' | 'trash'

const CODE_FILES = {
  html: 'index.html',
  css: 'style.css',
  js: 'script.js'
} as const

const META_FILE = 'meta.json'

/** 计算条目目录，id 非法时抛 PathSafetyError */
export function itemDir(id: string, location: ItemLocation = 'items'): string {
  const root = location === 'trash' ? TRASH_DIR : ITEMS_DIR
  return safeJoin(root, assertId(id))
}

/**
 * 写入条目：先落三个代码文件，最后写 meta.json。
 * meta.json 存在即代表条目完整，中途失败不会产生「看似完整」的条目。
 */
export async function writeItem(record: DesignRecord): Promise<void> {
  const dir = itemDir(record.id)
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, CODE_FILES.html), record.files.html, 'utf8')
  await writeFile(path.join(dir, CODE_FILES.css), record.files.css, 'utf8')
  await writeFile(path.join(dir, CODE_FILES.js), record.files.js, 'utf8')
  await writeFile(path.join(dir, META_FILE), `${JSON.stringify(record, null, 2)}\n`, 'utf8')
}

/** 读取完整条目，不存在返回 null */
export async function readItem(id: string, location: ItemLocation = 'items'): Promise<DesignRecord | null> {
  return readJsonOrNull<DesignRecord>(path.join(itemDir(id, location), META_FILE))
}

/**
 * 读取条目中的某个代码文件，不存在返回空串。
 * 用于预览与下载时按需取单个文件。
 */
export async function readItemCode(
  id: string,
  file: keyof typeof CODE_FILES,
  location: ItemLocation = 'items'
): Promise<string> {
  const content = await readTextOrNull(path.join(itemDir(id, location), CODE_FILES[file]))
  return content ?? ''
}

/** 在 items 与 trash 之间移动条目目录（同一分区，rename 原子完成） */
export async function moveItem(id: string, from: ItemLocation, to: ItemLocation): Promise<void> {
  if (from === to) {
    return
  }
  const source = itemDir(id, from)
  const target = itemDir(id, to)
  await mkdir(path.dirname(target), { recursive: true })
  await rename(source, target)
}

/** 物理删除条目目录，不存在时不报错 */
export async function removeItem(id: string, location: ItemLocation = 'items'): Promise<void> {
  await rm(itemDir(id, location), { recursive: true, force: true })
}
