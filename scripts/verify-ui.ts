import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { CATEGORY_KINDS, type DesignRecord } from '../shared/types'
import { ITEMS_DIR, TRASH_DIR } from '../server/config'
import { readCategories, readIndex } from '../server/store/index'
import { assertId } from '../server/utils/path'

interface Problem {
  scope: string
  message: string
}

const problems: Problem[] = []
const CODE_FILES = { html: 'index.html', css: 'style.css', js: 'script.js' } as const

function fail(scope: string, message: string): void {
  problems.push({ scope, message })
}

async function readText(file: string): Promise<string | null> {
  try {
    return await readFile(file, 'utf8')
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return null
    }
    throw error
  }
}

/** 校验索引与磁盘一一对应、内容逐字一致、字段合规 */
async function main(): Promise<void> {
  const index = await readIndex()
  const categories = await readCategories()
  const indexIds = new Set(index.map((item) => item.id))

  if (indexIds.size !== index.length) {
    fail('index.json', '索引中存在重复 id')
  }

  for (const meta of index) {
    try {
      assertId(meta.id, '条目 id')
    } catch (error) {
      fail(meta.id, error instanceof Error ? error.message : 'id 不合法')
      continue
    }

    const dir = path.join(ITEMS_DIR, meta.id)
    const raw = await readText(path.join(dir, 'meta.json'))
    if (raw === null) {
      fail(meta.id, '索引有该条目但磁盘目录缺失')
      continue
    }

    let record: DesignRecord
    try {
      record = JSON.parse(raw) as DesignRecord
    } catch {
      fail(meta.id, 'meta.json 不是合法 JSON')
      continue
    }

    // 代码正文与磁盘文件逐字一致
    for (const key of Object.keys(CODE_FILES) as Array<keyof typeof CODE_FILES>) {
      const fileName = CODE_FILES[key]
      const onDisk = await readText(path.join(dir, fileName))
      if (onDisk === null) {
        fail(meta.id, `缺少 ${fileName}`)
      } else if (onDisk !== record.files[key]) {
        fail(meta.id, `${fileName} 与 meta.json 中的 files.${key} 不一致`)
      }
    }

    const actualSize = (Object.keys(CODE_FILES) as Array<keyof typeof CODE_FILES>).reduce(
      (sum, key) => sum + Buffer.byteLength(record.files[key], 'utf8'),
      0
    )
    if (actualSize !== record.size) {
      fail(meta.id, `size 记录 ${record.size} 与实际 ${actualSize} 不一致`)
    }
    if (meta.size !== record.size) {
      fail(meta.id, `索引 size ${meta.size} 与条目 size ${record.size} 不一致`)
    }

    if (!CATEGORY_KINDS.includes(record.category)) {
      fail(meta.id, `大类非法：${record.category}`)
    }
    if (record.subCategoryId) {
      const sub = categories.find((item) => item.id === record.subCategoryId)
      if (!sub) {
        fail(meta.id, `子分类不存在：${record.subCategoryId}`)
      } else if (sub.category !== record.category) {
        fail(meta.id, `子分类 ${sub.name} 不属于大类 ${record.category}`)
      }
    }
    if (!record.name.trim() || record.name.length > 60) {
      fail(meta.id, '名称为空或超过 60 字')
    }
    if (record.description.length > 200) {
      fail(meta.id, '描述超过 200 字')
    }
    if (record.tags.length > 8 || record.tags.some((tag) => tag.length > 20)) {
      fail(meta.id, '标签数量或长度超限')
    }
  }

  // 磁盘上多出来的目录（索引缺失）
  let entries: string[] = []
  try {
    entries = await readdir(ITEMS_DIR)
  } catch {
    entries = []
  }
  for (const name of entries) {
    if (!indexIds.has(name)) {
      fail(name, '磁盘目录存在但索引中没有对应条目')
    }
  }

  const trashEntries = await readdir(TRASH_DIR).catch(() => [] as string[])

  console.log(`索引条目 ${index.length} 条，磁盘目录 ${entries.length} 个，回收站 ${trashEntries.length} 个`)
  if (problems.length === 0) {
    console.log('校验通过：索引与磁盘完全一致')
    return
  }

  console.log(`发现 ${problems.length} 处问题：`)
  for (const problem of problems) {
    console.log(`  [${problem.scope}] ${problem.message}`)
  }
  process.exitCode = 1
}

main().catch((error: unknown) => {
  console.error('校验失败：', error instanceof Error ? error.message : error)
  process.exitCode = 1
})
