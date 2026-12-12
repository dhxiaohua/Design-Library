import { mkdtemp, readFile, readdir, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import type { DesignMeta, DesignRecord } from '../../shared/types'

// 让存储层指向临时目录，避免污染 server/data
const tempDataDir = await mkdtemp(path.join(os.tmpdir(), 'design-library-store-'))
process.env.DESIGN_LIBRARY_DATA_DIR = tempDataDir

const store = await import('./index')
const items = await import('./items')

function makeMeta(id: string): DesignMeta {
  const now = '2026-12-12T00:00:00.000Z'
  return {
    id,
    name: `条目 ${id}`,
    description: '',
    category: 'card',
    subCategoryId: null,
    tags: [],
    size: 10,
    createdAt: now,
    updatedAt: now
  }
}

function makeRecord(id: string): DesignRecord {
  return {
    ...makeMeta(id),
    files: {
      html: '<div class="x">hi</div>',
      css: '.x{color:red}',
      js: 'console.log(1)'
    }
  }
}

async function readRaw(name: string): Promise<string> {
  return readFile(path.join(tempDataDir, name), 'utf8')
}

describe('存储初始化', () => {
  it('首次初始化创建目录与空索引', async () => {
    await store.ensureDataDir()

    const index = JSON.parse(await readRaw('index.json')) as { version: number; items: unknown[] }
    const categories = JSON.parse(await readRaw('categories.json')) as { version: number; items: unknown[] }

    expect(index.version).toBe(1)
    expect(index.items).toEqual([])
    expect(categories.version).toBe(1)
    expect(categories.items).toEqual([])

    const entries = await readdir(tempDataDir)
    expect(entries).toContain('items')
    expect(entries).toContain('trash')
  })

  it('重复初始化不会清空已有内容', async () => {
    await store.writeIndex([makeMeta('keep-1')])
    await store.ensureDataDir()
    expect(await store.readIndex()).toHaveLength(1)
  })
})

describe('索引并发写入', () => {
  it('50 次并发追加后 JSON 合法、条目数正确、无临时文件残留', async () => {
    await store.writeIndex([])

    const metas = Array.from({ length: 50 }, (_, i) => makeMeta(`item-${i}`))
    await Promise.all(
      metas.map((meta) =>
        store.updateIndex((list) => {
          list.push(meta)
        })
      )
    )

    const list = await store.readIndex()
    expect(list).toHaveLength(50)
    expect(new Set(list.map((item) => item.id)).size).toBe(50)

    const raw = await readRaw('index.json')
    expect(() => JSON.parse(raw) as unknown).not.toThrow()

    const files = await readdir(tempDataDir)
    expect(files.filter((name) => name.endsWith('.tmp'))).toHaveLength(0)
  })

  it('mutator 返回新数组时整体替换', async () => {
    await store.writeIndex([makeMeta('a'), makeMeta('b')])
    const result = await store.updateIndex((list) => list.filter((item) => item.id !== 'a'))
    expect(result.map((item) => item.id)).toEqual(['b'])
    expect((await store.readIndex()).map((item) => item.id)).toEqual(['b'])
  })

  it('索引内容损坏时抛错而不是静默返回空', async () => {
    await writeFile(path.join(tempDataDir, 'index.json'), '{ not json', 'utf8')
    await expect(store.readIndex()).rejects.toThrow('不是合法 JSON')
    await store.writeIndex([])
  })
})

describe('分类存储', () => {
  it('写入与读取分类', async () => {
    await store.writeCategories([])
    const saved = await store.updateCategories((list) => {
      list.push({ id: 'c_1', category: 'page', name: '登录页', createdAt: '2026-12-12T00:00:00.000Z' })
    })
    expect(saved).toHaveLength(1)
    expect((await store.readCategories())[0]?.name).toBe('登录页')
  })
})

describe('条目目录读写', () => {
  it('写入条目生成四个文件并可完整读回', async () => {
    const record = makeRecord('item-a')
    await items.writeItem(record)

    const dir = items.itemDir('item-a')
    const files = await readdir(dir)
    expect(files.sort()).toEqual(['index.html', 'meta.json', 'script.js', 'style.css'])

    expect(await items.readItem('item-a')).toEqual(record)
    expect(await items.readItemCode('item-a', 'css')).toBe('.x{color:red}')
  })

  it('读取不存在的条目返回 null', async () => {
    expect(await items.readItem('not-exist')).toBeNull()
  })

  it('移动到回收站后可读回，并能移回主目录', async () => {
    await items.writeItem(makeRecord('item-b'))

    await items.moveItem('item-b', 'items', 'trash')
    expect(await items.readItem('item-b')).toBeNull()
    expect((await items.readItem('item-b', 'trash'))?.id).toBe('item-b')

    await items.moveItem('item-b', 'trash', 'items')
    expect((await items.readItem('item-b'))?.id).toBe('item-b')
  })

  it('非法 id 计算目录时被拒绝', () => {
    expect(() => items.itemDir('../escape')).toThrow()
    expect(() => items.itemDir('')).toThrow()
  })
})
