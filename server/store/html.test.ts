import { describe, expect, it } from 'vitest'
import { buildDownloadHtml, buildPreviewHtml } from './html'

function files(html = '', css = '', js = '') {
  return { html, css, js }
}

describe('buildPreviewHtml', () => {
  it('三段代码全空时返回基础文档', () => {
    const html = buildPreviewHtml(files())
    expect(html).toContain('<!doctype html>')
    expect(html).toContain('<body></body>')
  })

  it('只有片段时自动包裹进 body', () => {
    const html = buildPreviewHtml(files('<div class="card">卡片</div>'))
    expect(html).toContain('<body><div class="card">卡片</div></body>')
    expect(html).toContain('<meta charset="utf-8">')
  })

  it('完整文档保留原结构，CSS 与 JS 注入到闭合标签前', () => {
    const html = buildPreviewHtml(
      files('<html><head><title>t</title></head><body><p>x</p></body></html>', '.a{color:red}', 'console.log(1)')
    )
    expect(html).toContain('<title>t</title>')
    expect(html.indexOf('<style>')).toBeLessThan(html.indexOf('</head>'))
    expect(html.indexOf('<script>')).toBeLessThan(html.indexOf('</body>'))
  })

  it('传入 baseHref 时插入 base 标签', () => {
    const html = buildPreviewHtml(files('<html><head></head><body></body></html>'), {
      baseHref: '/preview/abc/'
    })
    expect(html).toContain('<base href="/preview/abc/">')
  })

  it('缺少 html 结构但有 head 时也能注入 head 内内容', () => {
    const html = buildPreviewHtml(files('<head><meta name="a"></head><body></body>', '.a{}'), {
      baseHref: '/'
    })
    expect(html).toContain('<base href="/">')
    expect(html).toContain('.a{}')
  })

  it('只有 CSS 时不出现 script 标签', () => {
    const html = buildPreviewHtml(files('<div></div>', '.a{}', ''))
    expect(html).not.toContain('<script>')
  })

  it('只有 JS 时不出现 style 标签', () => {
    const html = buildPreviewHtml(files('<div></div>', '', 'console.log(1)'))
    expect(html).not.toContain('<style>')
  })

  it('没有 </body> 时脚本追加到末尾', () => {
    const html = buildPreviewHtml(files('<html><head></head>', '', 'console.log(1)'))
    expect(html.trimEnd().endsWith('</script>')).toBe(true)
  })
})

describe('buildPreviewHtml 的 external 模式', () => {
  it('引用同目录文件，不内联 CSS/JS', () => {
    const html = buildPreviewHtml(
      files('<html><head></head><body></body></html>', '.a{color:red}', 'console.log(1)'),
      { baseHref: '/preview/abc/', mode: 'external' }
    )
    expect(html).toContain('<base href="/preview/abc/">')
    expect(html).toContain('<link rel="stylesheet" href="./style.css">')
    expect(html).toContain('<script src="./script.js"></script>')
    expect(html).not.toContain('<style>')
    expect(html).not.toContain('console.log(1)')
  })

  it('原文已有引用时不重复插入', () => {
    const html = buildPreviewHtml(
      files(
        '<html><head><link rel="stylesheet" href="./style.css"></head><body><script src="./script.js"></script></body></html>',
        '.a{}',
        'x()'
      ),
      { mode: 'external' }
    )
    expect(html.match(/style\.css/g) ?? []).toHaveLength(1)
    expect(html.match(/script\.js/g) ?? []).toHaveLength(1)
  })

  it('CSS 或 JS 为空时不插入对应引用', () => {
    const html = buildPreviewHtml(files('<div></div>', '', ''), { mode: 'external' })
    expect(html).not.toContain('style.css')
    expect(html).not.toContain('script.js')
  })
})

describe('buildDownloadHtml', () => {
  function countOf(html: string, pattern: RegExp): number {
    return html.match(pattern)?.length ?? 0
  }

  it('原文已引用 style.css 与 script.js 时不重复插入', () => {
    const html = buildDownloadHtml(
      files(
        '<html><head><link rel="stylesheet" href="style.css"></head><body><script src="script.js"></script></body></html>',
        '.a{}',
        'console.log(1)'
      )
    )
    expect(countOf(html, /style\.css/gi)).toBe(1)
    expect(countOf(html, /script\.js/gi)).toBe(1)
  })

  it('原文都没有引用时各补一条，且插在对应闭合标签前', () => {
    const html = buildDownloadHtml(
      files('<html><head><title>t</title></head><body><p>x</p></body></html>', '.a{}', 'console.log(1)')
    )
    expect(html).toContain('<link rel="stylesheet" href="./style.css">')
    expect(html).toContain('<script src="./script.js"></script>')
    expect(html.indexOf('./style.css')).toBeLessThan(html.indexOf('</head>'))
    expect(html.indexOf('./script.js')).toBeLessThan(html.indexOf('</body>'))
  })

  it('只有 link 引用时只补 script', () => {
    const html = buildDownloadHtml(
      files('<html><head><link href="style.css" rel="stylesheet"></head><body></body></html>', '.a{}', 'x()')
    )
    expect(countOf(html, /style\.css/gi)).toBe(1)
    expect(countOf(html, /script\.js/gi)).toBe(1)
  })

  it('只有 script 引用时只补 link', () => {
    const html = buildDownloadHtml(
      files('<html><head></head><body><script src="./script.js"></script></body></html>', '.a{}', 'x()')
    )
    expect(countOf(html, /style\.css/gi)).toBe(1)
    expect(countOf(html, /script\.js/gi)).toBe(1)
  })

  it('CSS 或 JS 为空时不插入对应引用', () => {
    const html = buildDownloadHtml(files('<div></div>', '', ''))
    expect(html).not.toContain('style.css')
    expect(html).not.toContain('script.js')
  })
})
