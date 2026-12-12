import { access } from 'node:fs/promises'
import path from 'node:path'
import fastifyStatic from '@fastify/static'
import Fastify from 'fastify'
import type { FastifyError } from 'fastify'
import { HOST, PORT, WEB_DIST_DIR } from './config'
import { categoryRoutes } from './routes/categories'
import { designRoutes } from './routes/designs'
import { previewRoutes } from './routes/preview'
import { trashRoutes } from './routes/trash'
import { ensureDataDir } from './store/index'
import { cleanupExpiredTrash } from './store/trash'

export const app = Fastify({
  logger: { level: 'info' }
})

app.setErrorHandler((error: FastifyError, request, reply) => {
  const statusCode = error.statusCode && error.statusCode >= 400 ? error.statusCode : 500
  if (statusCode >= 500) {
    request.log.error({ err: error }, '请求处理失败')
  }
  reply.status(statusCode).send({
    error: {
      code: statusCode >= 500 ? 'INTERNAL_ERROR' : (error.code ?? 'BAD_REQUEST'),
      message: statusCode >= 500 ? '服务器内部错误' : error.message
    }
  })
})

app.setNotFoundHandler((request, reply) => {
  const pathname = request.url.split('?')[0] ?? ''
  const isApi = pathname.startsWith('/api/') || pathname === '/api'
  const isPreview = pathname.startsWith('/preview/')
  const hasFileExtension = path.posix.basename(pathname).includes('.')

  // history 路由回退：仅接受页面导航，不能把缺失的接口或静态资源伪装成 index.html
  if (request.method === 'GET' && !isApi && !isPreview && !hasFileExtension && reply.sendFile) {
    return reply.sendFile('index.html')
  }

  reply.status(404).send({
    error: {
      code: 'NOT_FOUND',
      message: `接口不存在：${request.method} ${request.url}`
    }
  })
})

app.get('/api/health', async () => ({ ok: true }))

/** 前端构建产物存在时由同一端口托管，刷新 /trash 等前端路由也返回 index.html */
async function registerWebAssets(): Promise<void> {
  const indexFile = path.join(WEB_DIST_DIR, 'index.html')
  try {
    await access(indexFile)
  } catch {
    app.log.info({ webDist: WEB_DIST_DIR }, '未发现前端构建产物，仅提供 API')
    return
  }

  await app.register(fastifyStatic, {
    root: WEB_DIST_DIR,
    prefix: '/',
    index: ['index.html'],
    setHeaders: (response, filePath) => {
      // index.html 不缓存，带内容哈希的 assets 使用静态插件的默认缓存策略
      if (path.basename(filePath) === 'index.html') {
        response.header('Cache-Control', 'no-cache')
      }
    }
  })

  app.log.info({ webDist: WEB_DIST_DIR }, '已托管前端生产构建')
}

async function start(): Promise<void> {
  await ensureDataDir()

  try {
    const expired = await cleanupExpiredTrash()
    app.log.info({ removed: expired.length }, '启动检查回收站过期条目')
  } catch (error) {
    // 清理失败不阻塞启动，仅记录告警
    app.log.warn({ err: error }, '回收站过期清理失败')
  }

  await app.register(designRoutes)
  await app.register(previewRoutes)
  await app.register(trashRoutes)
  await app.register(categoryRoutes)
  await registerWebAssets()
  await app.listen({ host: HOST, port: PORT })
}

start().catch((error: unknown) => {
  app.log.error({ err: error }, '服务启动失败')
  process.exitCode = 1
})
