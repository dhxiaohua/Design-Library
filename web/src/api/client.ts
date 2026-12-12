import type {
  ApiErrorBody,
  Category,
  CategoryKind,
  DesignFiles,
  DesignInput,
  DesignMeta,
  DesignRecord,
  TrashedRecord
} from '@shared/types'

const JSON_HEADERS = { 'Content-Type': 'application/json' }

async function parseError(response: Response): Promise<Error> {
  try {
    const body = (await response.json()) as ApiErrorBody
    if (body?.error?.message) {
      return new Error(body.error.message)
    }
  } catch {
    // 错误体不是 JSON 时走下面的兜底文案
  }
  return new Error(`请求失败（HTTP ${response.status}）`)
}

/** 统一处理非 2xx 响应，供 JSON 与二进制响应复用 */
async function requestRaw(url: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(url, init)
  if (!response.ok) {
    throw await parseError(response)
  }
  return response
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  return (await requestRaw(url, init)).json() as Promise<T>
}

export const api = {
  listDesigns(): Promise<{ items: DesignMeta[] }> {
    return requestJson<{ items: DesignMeta[] }>('/api/designs')
  },

  getDesign(id: string): Promise<DesignRecord> {
    return requestJson<DesignRecord>(`/api/designs/${encodeURIComponent(id)}`)
  },

  createDesign(input: DesignInput): Promise<DesignMeta> {
    return requestJson<DesignMeta>('/api/designs', {
      method: 'POST',
      headers: JSON_HEADERS,
      body: JSON.stringify(input)
    })
  },

  updateDesign(id: string, input: DesignInput): Promise<DesignMeta> {
    return requestJson<DesignMeta>(`/api/designs/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: JSON_HEADERS,
      body: JSON.stringify(input)
    })
  },

  /** 草稿预览：返回后端组装好的完整 HTML，供 iframe 的 srcdoc 使用 */
  async previewDraft(files: DesignFiles): Promise<string> {
    const response = await requestRaw('/api/preview', {
      method: 'POST',
      headers: JSON_HEADERS,
      body: JSON.stringify({ files })
    })
    return response.text()
  },

  /** 单条下载：后端流式返回 zip */
  async downloadDesign(id: string): Promise<Blob> {
    return (await requestRaw(`/api/designs/${encodeURIComponent(id)}/download`)).blob()
  },

  /** 全量导出：按分类目录组织的 zip */
  async exportAll(): Promise<Blob> {
    return (await requestRaw('/api/export')).blob()
  },

  /** 删除条目：移入回收站 */
  deleteDesign(id: string): Promise<{ ok: boolean; deletedAt: string }> {
    return requestJson<{ ok: boolean; deletedAt: string }>(`/api/designs/${encodeURIComponent(id)}`, {
      method: 'DELETE'
    })
  },

  listCategories(): Promise<{ items: Category[] }> {
    return requestJson<{ items: Category[] }>('/api/categories')
  },

  createCategory(category: CategoryKind, name: string): Promise<Category> {
    return requestJson<Category>('/api/categories', {
      method: 'POST',
      headers: JSON_HEADERS,
      body: JSON.stringify({ category, name })
    })
  },

  renameCategory(id: string, name: string): Promise<Category> {
    return requestJson<Category>(`/api/categories/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: JSON_HEADERS,
      body: JSON.stringify({ name })
    })
  },

  deleteCategory(id: string): Promise<{ ok: boolean; cleared: number }> {
    return requestJson<{ ok: boolean; cleared: number }>(`/api/categories/${encodeURIComponent(id)}`, {
      method: 'DELETE'
    })
  },

  listTrash(): Promise<{ items: TrashedRecord[] }> {
    return requestJson<{ items: TrashedRecord[] }>('/api/trash')
  },

  restoreTrash(id: string): Promise<{ ok: boolean }> {
    return requestJson<{ ok: boolean }>(`/api/trash/${encodeURIComponent(id)}/restore`, {
      method: 'POST'
    })
  },

  purgeTrash(id: string): Promise<{ ok: boolean }> {
    return requestJson<{ ok: boolean }>(`/api/trash/${encodeURIComponent(id)}`, {
      method: 'DELETE'
    })
  },

  clearTrash(): Promise<{ ok: boolean; removed: number }> {
    return requestJson<{ ok: boolean; removed: number }>('/api/trash', {
      method: 'DELETE'
    })
  }
}
