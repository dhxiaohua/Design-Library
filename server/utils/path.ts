import path from 'node:path'
import { AppError } from './errors'

/** id 只允许字母、数字、下划线与短横线，长度 1–64 */
const ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/

/** 文件名中不允许出现的字符：路径分隔符、Windows 保留字符、控制字符 */
// eslint-disable-next-line no-control-regex -- 这里正是要匹配并过滤控制字符
const ILLEGAL_FILE_CHARS = /[\\/:*?"<>|\u0000-\u001f]/g

/** Windows 保留设备名，不能直接作为文件名 */
const WINDOWS_RESERVED = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i

/** 由用户输入拼出的文件名长度上限 */
const MAX_FILE_NAME_LENGTH = 60

/**
 * 路径安全类错误。statusCode 供 Fastify 错误处理器直接取用，
 * code 为稳定的错误码，前端可据此提示。
 */
export class PathSafetyError extends AppError {
  constructor(code: string, message: string) {
    super(code, message, 400)
    this.name = 'PathSafetyError'
  }
}

/** 校验来自 URL 或请求体的 id，不合法即刻抛错，避免后续拼路径 */
export function assertId(id: string, label = 'id'): string {
  if (typeof id !== 'string' || !ID_PATTERN.test(id)) {
    throw new PathSafetyError('INVALID_ID', `${label} 不合法`)
  }
  return id
}

/**
 * 把若干个片段拼到基准目录下，并保证结果不逃出基准目录。
 * 片段不允许为空、绝对路径、包含 `..` 或空字符。
 */
export function safeJoin(baseDir: string, ...segments: string[]): string {
  const base = path.resolve(baseDir)

  for (const segment of segments) {
    if (typeof segment !== 'string' || segment.length === 0) {
      throw new PathSafetyError('INVALID_PATH', '路径片段不能为空')
    }
    if (segment.includes('\u0000')) {
      throw new PathSafetyError('INVALID_PATH', `路径片段含非法字符：${segment}`)
    }
    if (path.isAbsolute(segment)) {
      throw new PathSafetyError('INVALID_PATH', `路径片段不能是绝对路径：${segment}`)
    }
    if (segment.split(/[\\/]+/).includes('..')) {
      throw new PathSafetyError('INVALID_PATH', `路径片段不能包含上级目录：${segment}`)
    }
  }

  const target = path.resolve(base, ...segments)
  if (target !== base && !target.startsWith(base + path.sep)) {
    throw new PathSafetyError('PATH_OUT_OF_BOUNDS', `路径越界：${target}`)
  }
  return target
}

/**
 * 同一目录下的重名处理：`a` 已存在时依次尝试 `a-2`、`a-3`。
 * 命中后把结果写回 used，后续调用可继续去重。
 */
export function dedupeName(used: Set<string>, name: string): string {
  if (!used.has(name)) {
    used.add(name)
    return name
  }

  let index = 2
  while (used.has(`${name}-${index}`)) {
    index += 1
  }
  const result = `${name}-${index}`
  used.add(result)
  return result
}

/**
 * 清洗用作文件/目录名的用户输入：非法字符替换为 `-`，
 * 去掉首尾点与空格，规避 Windows 保留名，超长截断。
 */
export function sanitizeFileName(name: string, fallback = '未命名'): string {
  let result = name
    .normalize('NFC')
    .replace(ILLEGAL_FILE_CHARS, '-')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/-{2,}/g, '-')
    .replace(/^[.\s]+|[.\s]+$/g, '')

  if (WINDOWS_RESERVED.test(result)) {
    result = `${result}-file`
  }

  if (result.length > MAX_FILE_NAME_LENGTH) {
    result = result.slice(0, MAX_FILE_NAME_LENGTH).replace(/[.\s]+$/, '')
  }

  return result.length > 0 ? result : fallback
}
