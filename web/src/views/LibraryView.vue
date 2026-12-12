<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { CATEGORY_LABELS, type DesignMeta } from '@shared/types'
import { useDesignsStore } from '@/stores/designs'
import { useToastStore } from '@/stores/toast'
import Button from '@/components/base/Button.vue'
import ConfirmDialog from '@/components/base/ConfirmDialog.vue'
import DesignCard from '@/components/DesignCard.vue'
import PreviewDialog from '@/components/PreviewDialog.vue'

const store = useDesignsStore()
const toast = useToastStore()

const loadMoreSentinel = ref<HTMLElement | null>(null)
let scrollFrame = 0

/** 接近底部时自动追加一页；按钮仍保留，方便键盘与屏幕阅读器用户手动加载 */
function maybeLoadMore(): void {
  if (!store.hasMore) {
    return
  }
  const sentinel = loadMoreSentinel.value
  if (!sentinel) {
    return
  }
  const rect = sentinel.getBoundingClientRect()
  if (rect.top < window.innerHeight + 320) {
    store.loadMore()
  }
}

function scheduleLoadMore(): void {
  if (scrollFrame) {
    return
  }
  scrollFrame = window.requestAnimationFrame(() => {
    scrollFrame = 0
    maybeLoadMore()
  })
}

watch(
  () => [store.visibleItems.length, store.filtered.length],
  async () => {
    await nextTick()
    maybeLoadMore()
  }
)

const title = computed(() => (store.category === 'all' ? '全部条目' : CATEGORY_LABELS[store.category]))

/** 当前打开的预览条目，关闭后把焦点还给触发它的卡片 */
const activeItem = ref<DesignMeta | null>(null)
let triggerEl: HTMLElement | null = null

function openPreview(item: DesignMeta, trigger: HTMLElement | null): void {
  activeItem.value = item
  triggerEl = trigger
}

function closePreview(): void {
  activeItem.value = null
  triggerEl?.focus()
  triggerEl = null
}

const deleteTarget = ref<DesignMeta | null>(null)
const deleting = ref(false)

function requestDelete(item: DesignMeta): void {
  deleteTarget.value = item
}

async function confirmDelete(): Promise<void> {
  const target = deleteTarget.value
  if (!target || deleting.value) {
    return
  }
  deleting.value = true
  try {
    await store.remove(target.id)
    if (activeItem.value?.id === target.id) {
      closePreview()
    }
    toast.push(`已将「${target.name}」移入回收站`)
  } catch (error) {
    toast.push(error instanceof Error ? error.message : '删除失败', 'error')
  } finally {
    deleting.value = false
    deleteTarget.value = null
  }
}

onMounted(async () => {
  window.addEventListener('scroll', scheduleLoadMore, { passive: true })
  window.addEventListener('resize', scheduleLoadMore)
  await store.load()
  await nextTick()
  maybeLoadMore()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scheduleLoadMore)
  window.removeEventListener('resize', scheduleLoadMore)
  if (scrollFrame) {
    window.cancelAnimationFrame(scrollFrame)
  }
})
</script>

<template>
  <section class="library">
    <header class="library__header">
      <h1 class="library__title">{{ title }}</h1>
      <span v-if="!store.loading && !store.error" class="library__count">{{ store.filtered.length }} 个条目</span>
      <button
        v-if="store.tag"
        type="button"
        class="library__filter"
        :aria-label="`移除标签筛选 ${store.tag}`"
        @click="store.setTag(store.tag)"
      >
        标签：{{ store.tag }} ×
      </button>
    </header>

    <p v-if="store.error" class="library__error" role="alert">{{ store.error }}</p>

    <div v-else-if="store.loading" class="grid" aria-busy="true" aria-label="加载中">
      <div v-for="n in 8" :key="n" class="skeleton">
        <div class="skeleton__thumb"></div>
        <div class="skeleton__line"></div>
        <div class="skeleton__line skeleton__line--short"></div>
      </div>
    </div>

    <div v-else-if="store.items.length === 0" class="empty">
      <p class="empty__title">还没有条目</p>
      <p class="empty__text">把你的第一份设计存进来，之后随时能找到。</p>
      <RouterLink to="/editor">
        <Button>新建条目</Button>
      </RouterLink>
    </div>

    <div v-else-if="store.filtered.length === 0" class="empty">
      <p class="empty__title">没有匹配的条目</p>
      <p class="empty__text">换个关键词，或清除筛选看全部。</p>
      <Button variant="secondary" @click="store.clearFilters()">清除筛选</Button>
    </div>

    <template v-else>
      <div class="grid">
        <DesignCard
          v-for="item in store.visibleItems"
          :key="item.id"
          :item="item"
          @open="openPreview"
          @delete="requestDelete"
        />
      </div>

      <div v-if="store.hasMore" ref="loadMoreSentinel" class="library__more">
        <Button variant="secondary" @click="store.loadMore()">
          加载更多（剩余 {{ store.filtered.length - store.visibleItems.length }}）
        </Button>
      </div>
    </template>

    <PreviewDialog
      v-if="activeItem"
      :design-id="activeItem.id"
      @close="closePreview"
      @delete="requestDelete(activeItem)"
    />

    <ConfirmDialog
      v-if="deleteTarget"
      title="删除条目"
      :message="`「${deleteTarget.name}」会被移入回收站，30 天内可以恢复。`"
      confirm-text="删除"
      danger
      @confirm="confirmDelete"
      @cancel="deleteTarget = null"
    />
  </section>
</template>

<style scoped>
.library {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.library__header {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.library__title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}

.library__count {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.library__filter {
  height: 24px;
  padding: 0 8px;
  font-size: 12px;
  color: var(--color-primary);
  background: var(--color-primary-soft);
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.library__filter:hover {
  border-color: var(--color-primary);
}

.library__error {
  margin: 0;
  padding: 10px 12px;
  color: var(--color-danger);
  background: var(--color-danger-soft);
  border: 1px solid var(--color-danger);
  border-radius: var(--radius-sm);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.skeleton {
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow: hidden;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
}

.skeleton__thumb {
  aspect-ratio: 16 / 10;
  background: var(--color-surface-hover);
  animation: shimmer 1.2s ease-in-out infinite;
}

.skeleton__line {
  height: 12px;
  margin: 0 14px;
  background: var(--color-surface-hover);
  border-radius: var(--radius-sm);
  animation: shimmer 1.2s ease-in-out infinite;
}

.skeleton__line--short {
  width: 40%;
  margin-bottom: 14px;
}

@keyframes shimmer {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.55;
  }
}

.library__more {
  display: flex;
  justify-content: center;
  padding-top: 4px;
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 56px 24px;
  text-align: center;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.empty__title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.empty__text {
  margin: 0 0 8px;
  color: var(--color-text-secondary);
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
