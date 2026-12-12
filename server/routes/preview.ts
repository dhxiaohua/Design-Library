import type { FastifyInstance } from 'fastify'
import { buildPreviewHtml } from '../store/html'
import { readItem, readItemCode } from '../store/items'
import { notFound } from '../utils/errors'
import { assertId } from '../utils/path'

/** 预览静态资源白名单：只提供条目内固定的两个代码文件，杜绝路径穿越 */
const PREVIEW_FILES = {
  'style.css': { key: 'css', type: 'text/css; charset=utf-8' },
  'script.js': { key: 'js', type: 'text/javascript; charset=utf-8' }
} as const

/**
 * 已保存条目的预览：每次请求实时读取磁盘原文组装 HTML，不落盘缓存。
 * CSS/JS 通过 /preview/:id/:file 外链加载，避免与内联注入重复执行；
 * 草稿预览仍走 POST /api/preview 的 inline 模式。
 */
export async function previewRoutes(app: FastifyInstance): Promise<void> {
  app.get<{ Params: { id: string } }>('/preview/:id', async (request, reply) => {
    const id = assertId(request.params.id)
    const record = await readItem(id)
    if (!record) {
      throw notFound('条目不存在')
    }

    reply.type('text/html; charset=utf-8')
    return buildPreviewHtml(record.files, { baseHref: `/preview/${id}/`, mode: 'external' })
  })

  app.get<{ Params: { id: string; file: string } }>('/preview/:id/:file', async (request, reply) => {
    const id = assertId(request.params.id)
    const asset = PREVIEW_FILES[request.params.file as keyof typeof PREVIEW_FILES]
    if (!asset) {
      throw notFound('预览资源不存在')
    }
    if (!(await readItem(id))) {
      throw notFound('条目不存在')
    }

    reply.type(asset.type)
    return readItemCode(id, asset.key)
  })
}
