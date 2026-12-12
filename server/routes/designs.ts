import { randomUUID } from 'node:crypto'
import { ZipArchive } from 'archiver'
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify'
import { CATEGORY_LABELS, type CategoryKind, type DesignMeta, type DesignRecord } from '../../shared/types'
import { buildDownloadHtml, buildPreviewHtml } from '../store/html'
import { readCategories, readIndex, updateIndex } from '../store/index'
import { readItem, removeItem, writeItem } from '../store/items'
import { badRequest, notFound } from '../utils/errors'
import { toMeta } from '../utils/meta'
import { dedupeName, sanitizeFileName } from '../utils/path'
import { filesSize, parseDesignInput, parseFiles } from '../utils/validate'

function createId(): string {
  return `d_${Date.now().toString(36)}_${randomUUID().slice(0, 8)}`
}

async function assertSubCategory(subCategoryId: string | null, category: CategoryKind): Promise<void> {
  if (!subCategoryId) {
    return
  }
  const categories = await readCategories()
  const found = categories.find((item) => item.id === subCategoryId)
  if (!found || found.category !== category) {
    throw badRequest('INVALID_SUBCATEGORY', '子分类不存在或不属于所选大类')
  }
}

function createArchive(request: FastifyRequest, reply: FastifyReply): ZipArchive {
  const archive = new ZipArchive({ zlib: { level: 9 } })
  archive.on('warning', (error: Error) => request.log.warn({ err: error }, '打包告警'))
  archive.on('error', (error: Error) => {
    request.log.error({ err: error }, '打包失败')
    // 流响应已发出时无法再改写错误体，直接终止响应，避免客户端一直等待
    reply.raw.destroy(error)
  })
  return archive
}

/** 中文文件名走 RFC 5987，ASCII 兜底名提供给不支持的客户端 */
function attachmentHeader(filename: string, fallback: string): string {
  return `attachment; filename="${fallback}"; filename*=UTF-8''${encodeURIComponent(filename)}`
}

export async function designRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/designs', async () => {
    const items = await readIndex()
    return { items: [...items].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)) }
  })

  app.get<{ Params: { id: string } }>('/api/designs/:id', async (request) => {
    const record = await readItem(request.params.id)
    if (!record) {
      throw notFound('条目不存在')
    }
    return record
  })

  app.post('/api/designs', async (request, reply) => {
    const input = parseDesignInput(request.body)
    await assertSubCategory(input.subCategoryId, input.category)

    const now = new Date().toISOString()
    const record: DesignRecord = {
      id: createId(),
      ...input,
      size: filesSize(input.files),
      createdAt: now,
      updatedAt: now
    }

    await writeItem(record)
    try {
      await updateIndex((items) => {
        items.push(toMeta(record))
      })
    } catch (error) {
      // 索引写失败时清理已落盘的目录，避免留下孤儿条目
      await removeItem(record.id)
      throw error
    }

    reply.status(201)
    return toMeta(record)
  })

  app.put<{ Params: { id: string } }>('/api/designs/:id', async (request) => {
    const existing = await readItem(request.params.id)
    if (!existing) {
      throw notFound('条目不存在')
    }

    const input = parseDesignInput(request.body)
    await assertSubCategory(input.subCategoryId, input.category)

    const record: DesignRecord = {
      ...existing,
      ...input,
      size: filesSize(input.files),
      updatedAt: new Date().toISOString()
    }

    await writeItem(record)
    await updateIndex((items) => items.map((item) => (item.id === record.id ? toMeta(record) : item)))
    return toMeta(record)
  })

  app.get<{ Params: { id: string } }>('/api/designs/:id/download', async (request, reply) => {
    const record = await readItem(request.params.id)
    if (!record) {
      throw notFound('条目不存在')
    }

    const archive = createArchive(request, reply)
    const filename = `${sanitizeFileName(record.name)}.zip`
    reply
      .header('Content-Disposition', attachmentHeader(filename, `design-${record.id}.zip`))
      .type('application/zip')

    archive.append(buildDownloadHtml(record.files), { name: 'index.html' })
    archive.append(record.files.css, { name: 'style.css' })
    archive.append(record.files.js, { name: 'script.js' })

    void archive.finalize()
    return reply.send(archive)
  })

  app.get('/api/export', async (request, reply) => {
    const [items, categories] = await Promise.all([readIndex(), readCategories()])
    const categoryNames = new Map(categories.map((category) => [category.id, category.name]))
    const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, '')

    const archive = createArchive(request, reply)
    reply
      .header('Content-Disposition', attachmentHeader(`design-library-${stamp}.zip`, `design-library-${stamp}.zip`))
      .type('application/zip')

    /** 同一父目录下的条目重名时追加 -2、-3 */
    const usedByParent = new Map<string, Set<string>>()
    const snapshot: DesignMeta[] = []

    for (const meta of items) {
      const record = await readItem(meta.id)
      if (!record) {
        continue
      }

      const subName = record.subCategoryId ? categoryNames.get(record.subCategoryId) : undefined
      const parent = `${sanitizeFileName(CATEGORY_LABELS[record.category])}/${sanitizeFileName(subName ?? '未分类')}`
      let used = usedByParent.get(parent)
      if (!used) {
        used = new Set<string>()
        usedByParent.set(parent, used)
      }
      const base = `${parent}/${dedupeName(used, sanitizeFileName(record.name))}`

      archive.append(buildDownloadHtml(record.files), { name: `${base}/index.html` })
      archive.append(record.files.css, { name: `${base}/style.css` })
      archive.append(record.files.js, { name: `${base}/script.js` })
      archive.append(`${JSON.stringify(toMeta(record), null, 2)}\n`, { name: `${base}/meta.json` })
      snapshot.push(toMeta(record))
    }

    archive.append(
      `${JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), items: snapshot }, null, 2)}\n`,
      { name: 'index.json' }
    )

    void archive.finalize()
    return reply.send(archive)
  })

  app.post('/api/preview', async (request, reply) => {
    const files = parseFiles(request.body)
    reply.type('text/html; charset=utf-8')
    return buildPreviewHtml(files, { baseHref: '/' })
  })
}
