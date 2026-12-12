import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { CATEGORY_KINDS, type Category, type CategoryKind } from '@shared/types'
import { api } from '@/api/client'

export const useCategoriesStore = defineStore('categories', () => {
  const items = ref<Category[]>([])
  const loading = ref(false)
  const error = ref('')

  /** 按大类分组，侧边栏与编辑页共用 */
  const grouped = computed<Record<CategoryKind, Category[]>>(() => {
    const result = { page: [], card: [], button: [] } as Record<CategoryKind, Category[]>
    for (const kind of CATEGORY_KINDS) {
      result[kind] = items.value.filter((item) => item.category === kind)
    }
    return result
  })

  async function load(): Promise<void> {
    loading.value = true
    error.value = ''
    try {
      const result = await api.listCategories()
      items.value = result.items
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : '分类加载失败'
    } finally {
      loading.value = false
    }
  }

  async function create(category: CategoryKind, name: string): Promise<Category> {
    const created = await api.createCategory(category, name)
    items.value = [...items.value, created]
    return created
  }

  async function rename(id: string, name: string): Promise<Category> {
    const updated = await api.renameCategory(id, name)
    items.value = items.value.map((item) => (item.id === updated.id ? updated : item))
    return updated
  }

  async function remove(id: string): Promise<number> {
    const result = await api.deleteCategory(id)
    items.value = items.value.filter((item) => item.id !== id)
    return result.cleared
  }

  return { items, loading, error, grouped, load, create, rename, remove }
})
