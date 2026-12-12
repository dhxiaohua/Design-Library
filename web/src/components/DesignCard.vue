<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { CATEGORY_LABELS, type DesignMeta } from '@shared/types'
import { api } from '@/api/client'
import { useCategoriesStore } from '@/stores/categories'
import { useDesignsStore } from '@/stores/designs'
import { useToastStore } from '@/stores/toast'
import { saveBlob } from '@/utils/download'
import LiveThumb from '@/components/LiveThumb.vue'

interface Props {
  item: DesignMeta
}

const props = defineProps<Props>()
const emit = defineEmits<{ open: [item: DesignMeta, trigger: HTMLElement | null]; delete: [item: DesignMeta] }>()

const categoriesStore = useCategoriesStore()
const designsStore = useDesignsStore()
const toast = useToastStore()
const downloading = ref(false)
const menuOpen = ref(false)
const menuEl = ref<HTMLElement | null>(null)
const menuButton = ref<HTMLButtonElement | null>(null)

async function toggleMenu(): Promise<void> {
  menuOpen.value = !menuOpen.value
  if (menuOpen.value) {
    await nextTick()
    menuEl.value?.querySelector<HTMLElement>('[role="menuitem"]')?.focus()
  }
}

function handleOutsidePointer(event: PointerEvent): void {
  if (menuOpen.value && menuEl.value && !menuEl.value.contains(event.target as Node)) {
    menuOpen.value = false
  }
}

onMounted(() => document.addEventListener('pointerdown', handleOutsidePointer))
onBeforeUnmount(() => document.removeEventListener('pointerdown', handleOutsidePointer))

const subCategoryName = computed(() =>
  props.item.subCategoryId
    ? categoriesStore.items.find((item) => item.id === props.item.subCategoryId)?.name
    : undefined
)

/** 标签按钮在卡片内部，必须阻止冒泡以免打开预览 */
function filterByTag(tagName: string): void {
  designsStore.setTag(tagName)
}

/** 卡片任意位置可点开预览，触发元素用于关闭后回收焦点 */
function handleOpen(event: MouseEvent | KeyboardEvent): void {
  // 子控件上的 Enter / 空格不应冒泡成“打开卡片”；鼠标点击仍允许点空白处打开
  if (event.type === 'keydown') {
    if (event.target !== event.currentTarget) {
      return
    }
    event.preventDefault()
  }
  const target = event.currentTarget
  emit('open', props.item, target instanceof HTMLElement ? target : null)
}

function closeMenu(restoreFocus = true): void {
  menuOpen.value = false
  if (restoreFocus) {
    menuButton.value?.focus()
  }
}

async function download(): Promise<void> {
  if (downloading.value) {
    return
  }
  downloading.value = true
  try {
    const blob = await api.downloadDesign(props.item.id)
    saveBlob(blob, `${props.item.name}.zip`)
    toast.push('已开始下载')
  } catch (error) {
    toast.push(error instanceof Error ? error.message : '下载失败', 'error')
  } finally {
    downloading.value = false
  }
}

/** 卡片上最多展示 3 个标签，其余留到预览弹窗 */
const tags = computed(() => props.item.tags.slice(0, 3))

function formatDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) {
    return iso
  }
  const pad = (value: number): string => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}
</script>

<template>
  <article
    class="card"
    role="button"
    tabindex="0"
    :aria-label="`打开 ${item.name} 的预览`"
    @click="handleOpen"
    @keydown.enter="handleOpen"
    @keydown.space="handleOpen"
  >
    <LiveThumb :design-id="item.id" :title="item.name" />

    <div ref="menuEl" class="card__top-actions" @click.stop @keydown.esc.stop="closeMenu()">
      <button
        class="card__download"
        type="button"
        :disabled="downloading"
        :aria-label="`下载 ${item.name}`"
        @click="download"
      >
        {{ downloading ? '…' : '下载' }}
      </button>
      <button
        ref="menuButton"
        class="card__more"
        type="button"
        :aria-label="`更多操作 ${item.name}`"
        aria-haspopup="menu"
        :aria-expanded="menuOpen"
        @click="toggleMenu"
      >
        ⋯
      </button>

      <div v-if="menuOpen" class="card__menu" role="menu" :aria-label="`${item.name} 的操作`">
        <RouterLink :to="`/editor/${item.id}`" role="menuitem" class="card__menu-item" @click="closeMenu(false)">
          编辑
        </RouterLink>
        <button
          type="button"
          role="menuitem"
          class="card__menu-item card__menu-item--danger"
          @click="closeMenu(false); emit('delete', item)"
        >
          删除
        </button>
      </div>
    </div>

    <div class="card__body">
      <h3 class="card__name" :title="item.name">{{ item.name }}</h3>
      <p class="card__meta">
        {{ CATEGORY_LABELS[item.category] }}
        <template v-if="subCategoryName"> · {{ subCategoryName }}</template>
        · 更新于 {{ formatDate(item.updatedAt) }}
      </p>
      <ul v-if="tags.length > 0" class="card__tags" aria-label="条目标签">
        <li v-for="tag in tags" :key="tag">
          <button
            type="button"
            class="card__tag"
            :class="{ 'card__tag--active': designsStore.tag === tag }"
            :aria-pressed="designsStore.tag === tag"
            :title="`按标签「${tag}」筛选`"
            @click.stop="filterByTag(tag)"
          >
            {{ tag }}
          </button>
        </li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  cursor: pointer;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
  transition:
    border-color 150ms ease,
    transform 150ms ease,
    box-shadow 150ms ease;
}

.card:hover {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-pop);
  transform: translateY(-2px);
}

.card__top-actions {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 2;
  display: flex;
  gap: 4px;
}

.card__download,
.card__more {
  height: 26px;
  padding: 0 10px;
  font-size: 12px;
  color: var(--color-text);
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-card);
  cursor: pointer;
}

.card__more {
  width: 28px;
  padding: 0;
  font-size: 16px;
  line-height: 1;
}

.card__download:hover:not(:disabled) {
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.card__download:disabled {
  cursor: progress;
  opacity: 0.6;
}

.card__more:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.card__menu {
  position: absolute;
  top: 32px;
  right: 0;
  display: flex;
  flex-direction: column;
  width: 112px;
  padding: 4px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-pop);
}

.card__menu-item {
  display: block;
  width: 100%;
  height: 32px;
  padding: 0 10px;
  font-size: 13px;
  line-height: 32px;
  text-align: left;
  background: transparent;
  border: 0;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.card__menu-item:hover,
.card__menu-item:focus {
  background: var(--color-surface-hover);
}

.card__menu-item--danger {
  color: var(--color-danger);
}

.card__menu-item--danger:hover,
.card__menu-item--danger:focus {
  background: var(--color-danger-soft);
}

.card__body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 14px 0;
}

.card__name {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 22px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card__meta {
  margin: 0;
  font-size: 12px;
  color: var(--color-text-secondary);
}

.card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 4px 0 0;
  padding: 0;
  list-style: none;
}

.card__tag {
  height: 22px;
  padding: 0 6px;
  font-size: 12px;
  line-height: 20px;
  color: var(--color-primary);
  background: var(--color-primary-soft);
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.card__tag:hover {
  border-color: var(--color-primary);
}

.card__tag--active {
  color: var(--color-surface);
  background: var(--color-primary);
}

</style>
