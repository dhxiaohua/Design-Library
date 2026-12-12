import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { PathSafetyError, assertId, dedupeName, safeJoin, sanitizeFileName } from './path'

const BASE = path.resolve('server/data')

describe('assertId', () => {
  it('接受字母、数字、下划线与短横线', () => {
    expect(assertId('abc-123_X')).toBe('abc-123_X')
    expect(assertId('A')).toBe('A')
    expect(assertId('1'.repeat(64))).toHaveLength(64)
  })

  it('拒绝空串与超长 id', () => {
    expect(() => assertId('')).toThrow(PathSafetyError)
    expect(() => assertId('1'.repeat(65))).toThrow(PathSafetyError)
  })

  it('拒绝路径穿越与分隔符', () => {
    expect(() => assertId('..')).toThrow(PathSafetyError)
    expect(() => assertId('../etc')).toThrow(PathSafetyError)
    expect(() => assertId('a/b')).toThrow(PathSafetyError)
    expect(() => assertId('a\\b')).toThrow(PathSafetyError)
  })

  it('拒绝空格、中文与其他符号', () => {
    expect(() => assertId('a b')).toThrow(PathSafetyError)
    expect(() => assertId('中文')).toThrow(PathSafetyError)
    expect(() => assertId('a.b')).toThrow(PathSafetyError)
  })

  it('错误带稳定 code 与 400 状态码', () => {
    try {
      assertId('..')
      expect.unreachable('应当抛错')
    } catch (error) {
      expect(error).toBeInstanceOf(PathSafetyError)
      const safetyError = error as PathSafetyError
      expect(safetyError.code).toBe('INVALID_ID')
      expect(safetyError.statusCode).toBe(400)
    }
  })

  it('支持自定义字段名用于提示', () => {
    expect(() => assertId('', 'subCategoryId')).toThrow('subCategoryId 不合法')
  })
})

describe('safeJoin', () => {
  it('正常拼接并返回绝对路径', () => {
    expect(safeJoin(BASE, 'items', 'abc-1')).toBe(path.join(BASE, 'items', 'abc-1'))
    expect(safeJoin(BASE, 'index.json')).toBe(path.join(BASE, 'index.json'))
  })

  it('拒绝包含上级目录的片段', () => {
    expect(() => safeJoin(BASE, '..')).toThrow(PathSafetyError)
    expect(() => safeJoin(BASE, '../outside')).toThrow(PathSafetyError)
    expect(() => safeJoin(BASE, 'items/../../outside')).toThrow(PathSafetyError)
  })

  it('拒绝绝对路径片段', () => {
    expect(() => safeJoin(BASE, '/etc/passwd')).toThrow(PathSafetyError)
    expect(() => safeJoin(BASE, 'C:\\Windows')).toThrow(PathSafetyError)
  })

  it('拒绝空片段与空字符', () => {
    expect(() => safeJoin(BASE, '')).toThrow(PathSafetyError)
    expect(() => safeJoin(BASE, 'a\u0000b')).toThrow(PathSafetyError)
  })

  it('允许名字中带点的普通片段', () => {
    expect(safeJoin(BASE, 'a..b')).toBe(path.join(BASE, 'a..b'))
  })

  it('拒绝越界结果', () => {
    expect(() => safeJoin(BASE, 'items', '..', '..')).toThrow(PathSafetyError)
  })
})

describe('sanitizeFileName', () => {
  it('把非法字符替换为短横线', () => {
    expect(sanitizeFileName('a/b:c')).toBe('a-b-c')
    expect(sanitizeFileName('x*y?z')).toBe('x-y-z')
    expect(sanitizeFileName('a\\b')).toBe('a-b')
  })

  it('合并连续短横线并去掉首尾点与空格', () => {
    expect(sanitizeFileName('a//b')).toBe('a-b')
    expect(sanitizeFileName('  name.  ')).toBe('name')
    expect(sanitizeFileName('a---b')).toBe('a-b')
  })

  it('空串、纯点、纯空格回退到默认名', () => {
    expect(sanitizeFileName('')).toBe('未命名')
    expect(sanitizeFileName('..')).toBe('未命名')
    expect(sanitizeFileName('   ')).toBe('未命名')
    expect(sanitizeFileName('.', '条目')).toBe('条目')
  })

  it('规避 Windows 保留设备名', () => {
    expect(sanitizeFileName('CON')).toBe('CON-file')
    expect(sanitizeFileName('com1')).toBe('com1-file')
    expect(sanitizeFileName('console')).toBe('console')
  })

  it('去除控制字符', () => {
    expect(sanitizeFileName('a\u0000b')).toBe('a-b')
  })

  it('超长名称截断到 60 字符', () => {
    const result = sanitizeFileName('x'.repeat(70))
    expect(result).toHaveLength(60)
  })
})

describe('dedupeName', () => {
  it('首次出现原样返回', () => {
    const used = new Set<string>()
    expect(dedupeName(used, 'a')).toBe('a')
  })

  it('同名依次追加 -2、-3', () => {
    const used = new Set<string>()
    expect(dedupeName(used, 'a')).toBe('a')
    expect(dedupeName(used, 'a')).toBe('a-2')
    expect(dedupeName(used, 'a')).toBe('a-3')
  })

  it('已占用 a-2 时跳到 a-3', () => {
    const used = new Set<string>(['a', 'a-2'])
    expect(dedupeName(used, 'a')).toBe('a-3')
  })

  it('与清洗后的文件名配合不会产生非法目录名', () => {
    const used = new Set<string>()
    const first = dedupeName(used, sanitizeFileName('a/b:c'))
    const second = dedupeName(used, sanitizeFileName('a/b:c'))
    expect(first).toBe('a-b-c')
    expect(second).toBe('a-b-c-2')
  })
})
