import { randomUUID } from 'node:crypto'
import type { FastifyInstance } from 'fastify'
import type { Category, CategoryKind } from '../../shared/types'
import { readCategories, readIndex, updateCategories, updateIndex } from '../store/index'
import { readItem, writeItem } from '../store/items'
import { badRequest, notFound } from '../utils/errors'
import { assertId } from '../utils/path'
import { parseCategoryInput, parseCategoryName } from '../utils/validate'

function assertUnique(categories: Category[], category: CategoryKind, name: string, exceptId?: string): void {
  const exists = categories.some(
    (item) => item.id !== exceptId && item.category === category && item.name === name
  )
  if (exists) {
    throw badRequest('DUPLICATE_CATEGORY', '同一大类下已有同名子分类')
  }
}

export async function categoryRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/categories', async () => ({ items: await readCategories() }))

  app.post('/api/categories', async (request, reply) => {
    const input = parseCategoryInput(request.body)
    const categories = await readCategories()
    assertUnique(categories, input.category, input.name)

    const item: Category = {
      id: `c_${Date.now().toString(36)}_${randomUUID().slice(0, 8)}`,
      category: input.category,
      name: input.name,
      createdAt: new Date().toISOString()
    }
    await updateCategories((items) => {
      items.push(item)
    })

    reply.status(201)
    return item
  })

  app.patch<{ Params: { id: string } }>('/api/categories/:id', async (request) => {
    const id = assertId(request.params.id, '分类')
    const name = parseCategoryName(request.body)
    const categories = await readCategories()
    const target = categories.find((item) => item.id === id)
    if (!target) {
      throw notFound('分类不存在')
    }
    assertUnique(categories, target.category, name, id)

    await updateCategories((items) => items.map((item) => (item.id === id ? { ...item, name } : item)))
    return { ...target, name }
  })

  app.delete<{ Params: { id: string } }>('/api/categories/:id', async (request) => {
    const id = assertId(request.params.id, '分类')
    const categories = await readCategories()
    if (!categories.some((item) => item.id === id)) {
      throw notFound('分类不存在')
    }

    await updateCategories((items) => items.filter((item) => item.id !== id))

    // 其下条目置为未分类：index.json 与各自 meta.json 都要改，避免编辑页回填旧值
    const index = await readIndex()
    const affected = index.filter((item) => item.subCategoryId === id)
    for (const meta of affected) {
      const record = await readItem(meta.id)
      if (record) {
        await writeItem({ ...record, subCategoryId: null })
      }
    }
    await updateIndex((items) =>
      items.map((item) => (item.subCategoryId === id ? { ...item, subCategoryId: null } : item))
    )

    return { ok: true, cleared: affected.length }
  })
}
