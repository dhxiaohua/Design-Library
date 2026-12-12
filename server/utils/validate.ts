import { CATEGORY_KINDS, type CategoryKind, type DesignFiles } from '../../shared/types'
import { MAX_FILE_SIZE } from '../config'
import { badRequest } from './errors'
import { assertId } from './path'

/** 前端提交的条目内容 */
export interface DesignInput {
  name: string
  description: string
  category: CategoryKind
  subCategoryId: string | null
  tags: string[]
  files: DesignFiles
}

const MAX_NAME_LENGTH = 60
const MAX_DESCRIPTION_LENGTH = 200
const MAX_TAG_LENGTH = 20
const MAX_TAGS = 8

function asRecord(body: unknown): Record<string, unknown> {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw badRequest('INVALID_BODY', '请求体格式不正确')
  }
  return body as Record<string, unknown>
}

function readName(value: unknown): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw badRequest('INVALID_NAME', '名称不能为空')
  }
  const name = value.trim()
  if (name.length > MAX_NAME_LENGTH) {
    throw badRequest('INVALID_NAME', `名称不能超过 ${MAX_NAME_LENGTH} 字`)
  }
  return name
}

function readDescription(value: unknown): string {
  if (value === undefined || value === null) {
    return ''
  }
  if (typeof value !== 'string') {
    throw badRequest('INVALID_DESCRIPTION', '描述必须是文本')
  }
  const description = value.trim()
  if (description.length > MAX_DESCRIPTION_LENGTH) {
    throw badRequest('INVALID_DESCRIPTION', `描述不能超过 ${MAX_DESCRIPTION_LENGTH} 字`)
  }
  return description
}

function readCategory(value: unknown): CategoryKind {
  if (typeof value !== 'string' || !(CATEGORY_KINDS as readonly string[]).includes(value)) {
    throw badRequest('INVALID_CATEGORY', '请选择页面设计、卡片设计或按钮设计')
  }
  return value as CategoryKind
}

function readSubCategoryId(value: unknown): string | null {
  if (value === undefined || value === null || value === '') {
    return null
  }
  if (typeof value !== 'string') {
    throw badRequest('INVALID_SUBCATEGORY', '子分类不合法')
  }
  return assertId(value, '子分类')
}

function readTags(value: unknown): string[] {
  if (value === undefined || value === null) {
    return []
  }
  if (!Array.isArray(value)) {
    throw badRequest('INVALID_TAGS', '标签必须是数组')
  }
  const tags: string[] = []
  for (const raw of value) {
    if (typeof raw !== 'string') {
      throw badRequest('INVALID_TAGS', '标签必须是文本')
    }
    const tag = raw.trim()
    if (!tag) {
      continue
    }
    if (tag.length > MAX_TAG_LENGTH) {
      throw badRequest('INVALID_TAGS', `单个标签不能超过 ${MAX_TAG_LENGTH} 字`)
    }
    if (!tags.includes(tag)) {
      tags.push(tag)
    }
  }
  if (tags.length > MAX_TAGS) {
    throw badRequest('INVALID_TAGS', `标签最多 ${MAX_TAGS} 个`)
  }
  return tags
}

function readCode(value: unknown, label: string): string {
  if (value === undefined || value === null) {
    return ''
  }
  if (typeof value !== 'string') {
    throw badRequest('INVALID_FILES', `${label} 必须是文本`)
  }
  if (Buffer.byteLength(value, 'utf8') > MAX_FILE_SIZE) {
    throw badRequest('FILE_TOO_LARGE', `${label} 超过 512KB 上限`)
  }
  return value
}

function readFiles(value: unknown): DesignFiles {
  const record = value === undefined || value === null ? {} : asRecord(value)
  const files: DesignFiles = {
    html: readCode(record.html, 'HTML'),
    css: readCode(record.css, 'CSS'),
    js: readCode(record.js, 'JS')
  }
  if (!files.html.trim() && !files.css.trim() && !files.js.trim()) {
    throw badRequest('EMPTY_FILES', 'HTML / CSS / JS 至少要填一个')
  }
  return files
}

/** 校验并归一化条目提交内容 */
export function parseDesignInput(body: unknown): DesignInput {
  const record = asRecord(body)
  return {
    name: readName(record.name),
    description: readDescription(record.description),
    category: readCategory(record.category),
    subCategoryId: readSubCategoryId(record.subCategoryId),
    tags: readTags(record.tags),
    files: readFiles(record.files)
  }
}

/** 草稿预览只需要三段代码 */
export function parseFiles(body: unknown): DesignFiles {
  return readFiles(asRecord(body).files)
}

/** 三个文件的字节数之和 */
export function filesSize(files: DesignFiles): number {
  return (
    Buffer.byteLength(files.html, 'utf8') +
    Buffer.byteLength(files.css, 'utf8') +
    Buffer.byteLength(files.js, 'utf8')
  )
}

const MAX_CATEGORY_NAME_LENGTH = 20

/** 子分类名称：非空且不超过 20 字 */
function readCategoryName(value: unknown): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw badRequest('INVALID_CATEGORY_NAME', '分类名称不能为空')
  }
  const name = value.trim()
  if (name.length > MAX_CATEGORY_NAME_LENGTH) {
    throw badRequest('INVALID_CATEGORY_NAME', `分类名称不能超过 ${MAX_CATEGORY_NAME_LENGTH} 字`)
  }
  return name
}

/** 新建子分类：大类 + 名称 */
export function parseCategoryInput(body: unknown): { category: CategoryKind; name: string } {
  const record = asRecord(body)
  return {
    category: readCategory(record.category),
    name: readCategoryName(record.name)
  }
}

/** 重命名子分类：只需要名称 */
export function parseCategoryName(body: unknown): string {
  return readCategoryName(asRecord(body).name)
}
