import type { FastifyInstance } from 'fastify'
import { buildPreviewHtml } from '../store/html'
import { readItem } from '../store/items'
import { notFound } from '../utils/errors'
import { assertId } from '../utils/path'

/**
 * 已保存条目的预览：每次请求实时读取磁盘原文组装 HTML，不落盘缓存。
 * 与 POST /api/preview 共用 buildPreviewHtml，保证预览与草稿一致。
 */
export async function previewRoutes(app: FastifyInstance): Promise<void> {
  app.get<{ Params: { id: string } }>('/preview/:id', async (request, reply) => {
    const id = assertId(request.params.id)
    const record = await readItem(id)
    if (!record) {
      throw notFound('条目不存在')
    }

    reply.type('text/html; charset=utf-8')
    return buildPreviewHtml(record.files, { baseHref: `/preview/${id}/` })
  })
}
