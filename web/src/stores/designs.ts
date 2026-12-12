import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import type { CategoryKind, DesignMeta } from '@shared/types'
import { api, type DesignInput } from '@/api/client'

/** 卡片墙每页条数，与需求一致 */
const PAGE_SIZE = 24

export const useDesignsStore = defineStore('designs', () => {
  const items = ref<DesignMeta[]>([])
  const loading = ref(false)
  const error = ref('')

  /** 搜索关键词、大类与子分类筛选都在内存中完成，不触发网络请求 */
  const keyword = ref('')
  const category = ref<CategoryKind | 'all'>('all')
  const subCategoryId = ref<string | 'all'>('all')
  /** 当前选中的标签，null 表示不限标签 */
  const tag = ref<string | null>(null)
  const visibleCount = ref(PAGE_SIZE)

  const filtered = computed<DesignMeta[]>(() => {
    const term = keyword.value.trim().toLowerCase()
    return items.value.filter((item) => {
      if (category.value !== 'all' && item.category !== category.value) {
        return false
      }
      if (subCategoryId.value !== 'all' && item.subCategoryId !== subCategoryId.value) {
        return false
      }
      if (tag.value && !item.tags.includes(tag.value)) {
        return false
      }
      if (!term) {
        return true
      }
      const haystack = [item.name, item.description, ...item.tags].join('\n').toLowerCase()
      return haystack.includes(term)
    })
  })

  const visibleItems = computed<DesignMeta[]>(() => filtered.value.slice(0, visibleCount.value))
  const hasMore = computed(() => visibleCount.value < filtered.value.length)

  /** 各分类条目数，侧边栏展示用 */
  const counts = computed<Record<CategoryKind | 'all', number>>(() => {
    const result = { all: items.value.length, page: 0, card: 0, button: 0 }
    for (const item of items.value) {
      result[item.category] += 1
    }
    return result
  })

  /** 各子分类条目数，键为子分类 id */
  const subCounts = computed<Record<string, number>>(() => {
    const result: Record<string, number> = {}
    for (const item of items.value) {
      if (item.subCategoryId) {
        result[item.subCategoryId] = (result[item.subCategoryId] ?? 0) + 1
      }
    }
    return result
  })

  // 筛选条件变化后回到第一页，避免停留在「加载更多」之后的位置
  watch([keyword, category, subCategoryId, tag], () => {
    visibleCount.value = PAGE_SIZE
  })

  async function load(): Promise<void> {
    loading.value = true
    error.value = ''
    try {
      const result = await api.listDesigns()
      items.value = result.items
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : '加载失败'
    } finally {
      loading.value = false
    }
  }

  async function create(input: DesignInput): Promise<DesignMeta> {
    const meta = await api.createDesign(input)
    items.value = [meta, ...items.value]
    return meta
  }

  async function update(id: string, input: DesignInput): Promise<DesignMeta> {
    const meta = await api.updateDesign(id, input)
    items.value = items.value.map((item) => (item.id === meta.id ? meta : item))
    return meta
  }

  /** 删除进回收站，同时从本地列表移除 */
  async function remove(id: string): Promise<void> {
    await api.deleteDesign(id)
    items.value = items.value.filter((item) => item.id !== id)
  }

  function setCategory(value: CategoryKind | 'all'): void {
    category.value = value
    subCategoryId.value = 'all'
  }

  function setSubCategory(value: string | 'all'): void {
    subCategoryId.value = value
  }

  /** 再次点击当前标签可取消筛选 */
  function setTag(value: string | null): void {
    tag.value = tag.value === value ? null : value
  }

  /** 子分类被删除后，其下条目变为未分类 */
  function clearSubCategory(id: string): void {
    items.value = items.value.map((item) =>
      item.subCategoryId === id ? { ...item, subCategoryId: null } : item
    )
    if (subCategoryId.value === id) {
      subCategoryId.value = 'all'
    }
  }

  function loadMore(): void {
    visibleCount.value += PAGE_SIZE
  }

  function clearFilters(): void {
    keyword.value = ''
    category.value = 'all'
    subCategoryId.value = 'all'
    tag.value = null
  }

  return {
    items,
    loading,
    error,
    keyword,
    category,
    subCategoryId,
    tag,
    filtered,
    visibleItems,
    hasMore,
    counts,
    subCounts,
    load,
    create,
    update,
    remove,
    setCategory,
    setSubCategory,
    setTag,
    clearSubCategory,
    loadMore,
    clearFilters
  }
})
