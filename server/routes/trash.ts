import type { FastifyInstance } from 'fastify'
import { updateIndex } from '../store/index'
import { readItem } from '../store/items'
import { clearTrash, listTrashed, moveToTrash, purgeTrash, restoreFromTrash } from '../store/trash'
import { notFound } from '../utils/errors'
import { toMeta } from '../utils/meta'

/** 删除进回收站、回收站列表、恢复、彻底删除、清空 */
export async function trashRoutes(app: FastifyInstance): Promise<void> {
  app.delete<{ Params: { id: string } }>('/api/designs/:id', async (request) => {
    const record = await readItem(request.params.id)
    if (!record) {
      throw notFound('条目不存在')
    }

    const trashed = await moveToTrash(record)
    await updateIndex((items) => items.filter((item) => item.id !== record.id))
    return { ok: true, deletedAt: trashed.deletedAt }
  })

  app.get('/api/trash', async () => ({ items: await listTrashed() }))

  app.post<{ Params: { id: string } }>('/api/trash/:id/restore', async (request) => {
    const record = await restoreFromTrash(request.params.id)
    if (!record) {
      throw notFound('回收站中没有该条目')
    }

    await updateIndex((items) => {
      items.push(toMeta(record))
    })
    return { ok: true, item: toMeta(record) }
  })

  app.delete<{ Params: { id: string } }>('/api/trash/:id', async (request) => {
    const trashed = await readItem(request.params.id, 'trash')
    if (!trashed) {
      throw notFound('回收站中没有该条目')
    }

    await purgeTrash(request.params.id)
    return { ok: true }
  })

  app.delete('/api/trash', async () => ({ ok: true, removed: await clearTrash() }))
}
