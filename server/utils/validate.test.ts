import { describe, expect, it } from 'vitest'
import { AppError } from './errors'
import { filesSize, parseCategoryInput, parseCategoryName, parseDesignInput, parseFiles } from './validate'

function baseInput(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    name: '登录页 01',
    description: '深色背景的登录页',
    category: 'page',
    subCategoryId: null,
    tags: ['login', 'dark'],
    files: { html: '<div>hi</div>', css: '.a{}', js: '' },
    ...overrides
  }
}

function expectAppError(fn: () => unknown, code: string): void {
  try {
    fn()
    expect.unreachable('应当抛错')
  } catch (error) {
    expect(error).toBeInstanceOf(AppError)
    expect((error as AppError).code).toBe(code)
    expect((error as AppError).statusCode).toBe(400)
  }
}

describe('parseDesignInput', () => {
  it('归一化输入：去空格、标签去重、描述默认空串', () => {
    const input = parseDesignInput(baseInput({ name: '  登录页 01  ', tags: ['login', ' login ', 'dark'] }))
    expect(input.name).toBe('登录页 01')
    expect(input.tags).toEqual(['login', 'dark'])
    expect(input.subCategoryId).toBeNull()
    expect(parseDesignInput(baseInput({ description: undefined })).description).toBe('')
  })

  it('名称必填且不超过 60 字', () => {
    expectAppError(() => parseDesignInput(baseInput({ name: '   ' })), 'INVALID_NAME')
    expectAppError(() => parseDesignInput(baseInput({ name: 'x'.repeat(61) })), 'INVALID_NAME')
  })

  it('大类必须是三个枚举值之一', () => {
    expectAppError(() => parseDesignInput(baseInput({ category: 'form' })), 'INVALID_CATEGORY')
  })

  it('标签必须为文本、单个不超过 20 字、最多 8 个', () => {
    expectAppError(() => parseDesignInput(baseInput({ tags: [1] })), 'INVALID_TAGS')
    expectAppError(() => parseDesignInput(baseInput({ tags: ['x'.repeat(21)] })), 'INVALID_TAGS')
    expectAppError(() => parseDesignInput(baseInput({ tags: Array.from({ length: 9 }, (_, i) => `t${i}`) })), 'INVALID_TAGS')
  })

  it('三段代码全空时拒绝', () => {
    expectAppError(() => parseDesignInput(baseInput({ files: { html: '', css: '  ', js: '' } })), 'EMPTY_FILES')
  })

  it('单文件超过 512KB 时拒绝', () => {
    expectAppError(
      () => parseDesignInput(baseInput({ files: { html: 'a'.repeat(512 * 1024 + 1), css: '', js: '' } })),
      'FILE_TOO_LARGE'
    )
  })

  it('子分类 id 非法时拒绝', () => {
    expectAppError(() => parseDesignInput(baseInput({ subCategoryId: '../x' })), 'INVALID_ID')
  })
})

describe('parseFiles', () => {
  it('草稿预览同样校验体积与空内容', () => {
    expect(parseFiles({ files: { html: '<div></div>' } }).css).toBe('')
    expectAppError(() => parseFiles({ files: {} }), 'EMPTY_FILES')
  })
})

describe('filesSize', () => {
  it('按字节数累加三个文件', () => {
    expect(filesSize({ html: 'abc', css: '中', js: '' })).toBe(3 + 3)
  })
})

describe('parseCategoryInput', () => {
  it('归一化名称并校验大类', () => {
    expect(parseCategoryInput({ category: 'page', name: '  登录页  ' })).toEqual({
      category: 'page',
      name: '登录页'
    })
  })

  it('空名称与超长名称被拒', () => {
    expectAppError(() => parseCategoryInput({ category: 'page', name: '   ' }), 'INVALID_CATEGORY_NAME')
    expectAppError(
      () => parseCategoryInput({ category: 'page', name: '名'.repeat(21) }),
      'INVALID_CATEGORY_NAME'
    )
  })

  it('大类非法时被拒', () => {
    expectAppError(() => parseCategoryInput({ category: 'banner', name: 'x' }), 'INVALID_CATEGORY')
  })
})

describe('parseCategoryName', () => {
  it('只读取名称字段', () => {
    expect(parseCategoryName({ name: ' 卡片 ' })).toBe('卡片')
    expectAppError(() => parseCategoryName({ name: '' }), 'INVALID_CATEGORY_NAME')
  })
})
