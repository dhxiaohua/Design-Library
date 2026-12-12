import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { TrashedRecord } from '@shared/types'
import { api } from '@/api/client'

export const useTrashStore = defineStore('trash', () => {
  const items = ref<TrashedRecord[]>([])
  const loading = ref(false)
  const error = ref('')

  async function load(): Promise<void> {
    loading.value = true
    error.value = ''
    try {
      const result = await api.listTrash()
      items.value = result.items
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : '回收站加载失败'
    } finally {
      loading.value = false
    }
  }

  async function restore(id: string): Promise<void> {
    await api.restoreTrash(id)
    items.value = items.value.filter((item) => item.id !== id)
  }

  async function purge(id: string): Promise<void> {
    await api.purgeTrash(id)
    items.value = items.value.filter((item) => item.id !== id)
  }

  async function clear(): Promise<number> {
    const result = await api.clearTrash()
    items.value = []
    return result.removed
  }

  return { items, loading, error, load, restore, purge, clear }
})
