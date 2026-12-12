import type { DesignFiles } from '../../shared/types'

const EMPTY_DOCUMENT =
  '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"></head><body></body></html>'

export interface PreviewOptions {
  /** 预览时的相对路径基准，如 `/preview/<id>/` 或 `/` */
  baseHref?: string
  /**
   * inline：把 CSS/JS 内联注入文档（草稿预览用）；
   * external：引用同目录的 style.css / script.js（已保存条目用，由预览路由提供文件）。
   */
  mode?: 'inline' | 'external'
}

/** 把片段补全为含 html/head/body 的完整文档，后续插入标签才有稳定锚点 */
function normalizeDocument(source: string): string {
  let html = source.trim() ? source : EMPTY_DOCUMENT

  if (!/<html[\s>]/i.test(html)) {
    html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body>${html}</body></html>`
  }

  if (!/<head[\s>]/i.test(html)) {
    html = html.replace(/<html([^>]*)>/i, '<html$1><head><meta charset="utf-8"></head>')
  }

  return html
}

function insertIntoHead(html: string, tag: string): string {
  return /<\/head>/i.test(html) ? html.replace(/<\/head>/i, `${tag}\n</head>`) : `${tag}\n${html}`
}

function insertIntoBody(html: string, tag: string): string {
  return /<\/body>/i.test(html) ? html.replace(/<\/body>/i, `${tag}\n</body>`) : `${html}\n${tag}`
}

/**
 * 组装可直接渲染的 HTML：
 * 1. 只贴片段时补全 html/head/body 结构；
 * 2. 按需插入 `<base>`，让相对路径可解析；
 * 3. inline 模式把 CSS/JS 内联；external 模式引用同目录的 style.css / script.js，
 *    原文已有引用则不重复插入，避免与内联代码重复执行。
 * 不写盘，每次实时生成，保证与存储内容一致。
 */
export function buildPreviewHtml(files: DesignFiles, options: PreviewOptions = {}): string {
  let html = normalizeDocument(files.html)

  if (options.baseHref) {
    html = html.replace(/<head([^>]*)>/i, `<head$1><base href="${options.baseHref}">`)
  }

  const css = files.css.trim()
  const js = files.js.trim()

  if (options.mode === 'external') {
    if (css && !STYLE_REF.test(html)) {
      html = insertIntoHead(html, '<link rel="stylesheet" href="./style.css">')
    }
    if (js && !SCRIPT_REF.test(html)) {
      html = insertIntoBody(html, '<script src="./script.js"></script>')
    }
    return html
  }

  if (css) {
    html = insertIntoHead(html, `<style>\n${css}\n</style>`)
  }

  if (js) {
    html = insertIntoBody(html, `<script>\n${js}\n</script>`)
  }

  return html
}

const STYLE_REF = /<link[^>]*href\s*=\s*["']?[^"'\s>]*style\.css/i
const SCRIPT_REF = /<script[^>]*src\s*=\s*["']?[^"'\s>]*script\.js/i

/**
 * 组装可离线打开的 HTML：改为引用同目录的 `./style.css` 与 `./script.js`，
 * 原文已引用则不重复插入，解压后双击 index.html 即可看到效果。
 */
export function buildDownloadHtml(files: DesignFiles): string {
  let html = normalizeDocument(files.html)

  if (files.css.trim() && !STYLE_REF.test(html)) {
    html = insertIntoHead(html, '<link rel="stylesheet" href="./style.css">')
  }

  if (files.js.trim() && !SCRIPT_REF.test(html)) {
    html = insertIntoBody(html, '<script src="./script.js"></script>')
  }

  return html
}
