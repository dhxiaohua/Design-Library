<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { CATEGORY_KINDS, CATEGORY_LABELS, type Category, type CategoryKind } from '@shared/types'
import { useCategoriesStore } from '@/stores/categories'
import { useDesignsStore } from '@/stores/designs'
import { useToastStore } from '@/stores/toast'
import ConfirmDialog from '@/components/base/ConfirmDialog.vue'

interface Props {
  /** 侧边栏折叠为图标态 */
  collapsed?: boolean
}

withDefaults(defineProps<Props>(), {
  collapsed: false
})

const categoriesStore = useCategoriesStore()
const designsStore = useDesignsStore()
const toast = useToastStore()

const creatingFor = ref<CategoryKind | null>(null)
const renamingId = ref<string | null>(null)
const draftName = ref('')
const deleteTarget = ref<Category | null>(null)
const busy = ref(false)

const childInput = ref<HTMLInputElement | null>(null)

/** 函数式 ref：新建与重命名共用一个输入框引用 */
function setChildInput(el: unknown): void {
  childInput.value = el instanceof HTMLInputElement ? el : null
}

function subs(kind: CategoryKind): Category[] {
  return categoriesStore.grouped[kind]
}

function countOf(value: CategoryKind | 'all'): number {
  return designsStore.counts[value]
}

function subCountOf(id: string): number {
  return designsStore.subCounts[id] ?? 0
}

function isCategoryActive(kind: CategoryKind | 'all'): boolean {
  return designsStore.category === kind && designsStore.subCategoryId === 'all'
}

async function focusInput(): Promise<void> {
  await nextTick()
  childInput.value?.focus()
}

function startCreate(kind: CategoryKind): void {
  creatingFor.value = kind
  renamingId.value = null
  draftName.value = ''
  void focusInput()
}

function startRename(item: Category): void {
  renamingId.value = item.id
  creatingFor.value = null
  draftName.value = item.name
  void focusInput()
}

function cancelEdit(): void {
  creatingFor.value = null
  renamingId.value = null
  draftName.value = ''
}

async function submitCreate(): Promise<void> {
  if (!creatingFor.value || busy.value) {
    return
  }
  const name = draftName.value.trim()
  if (!name) {
    toast.push('子分类名称不能为空', 'error')
    return
  }
  busy.value = true
  try {
    const created = await categoriesStore.create(creatingFor.value, name)
    toast.push(`已新建子分类「${created.name}」`)
    cancelEdit()
  } catch (error) {
    toast.push(error instanceof Error ? error.message : '新建失败', 'error')
  } finally {
    busy.value = false
  }
}

async function submitRename(): Promise<void> {
  if (!renamingId.value || busy.value) {
    return
  }
  const name = draftName.value.trim()
  if (!name) {
    toast.push('子分类名称不能为空', 'error')
    return
  }
  busy.value = true
  try {
    const updated = await categoriesStore.rename(renamingId.value, name)
    toast.push(`已重命名为「${updated.name}」`)
    cancelEdit()
  } catch (error) {
    toast.push(error instanceof Error ? error.message : '重命名失败', 'error')
  } finally {
    busy.value = false
  }
}

async function confirmDelete(): Promise<void> {
  const target = deleteTarget.value
  if (!target || busy.value) {
    return
  }
  busy.value = true
  try {
    const cleared = await categoriesStore.remove(target.id)
    designsStore.clearSubCategory(target.id)
    toast.push(cleared > 0 ? `已删除分类，${cleared} 个条目变为未分类` : '已删除分类')
  } catch (error) {
    toast.push(error instanceof Error ? error.message : '删除失败', 'error')
  } finally {
    busy.value = false
    deleteTarget.value = null
  }
}

const deleteMessage = computed(() =>
  deleteTarget.value
    ? `删除「${deleteTarget.value.name}」后，其下条目会变回未分类，条目本身不会被删除。`
    : ''
)

onMounted(() => {
  void categoriesStore.load()
})
</script>

<template>
  <nav class="category-tree" :class="{ 'category-tree--collapsed': collapsed }" aria-label="按分类筛选">
    <p class="category-tree__label">分类</p>

    <button
      type="button"
      class="category-item"
      :class="{ 'category-item--active': isCategoryActive('all') }"
      :aria-pressed="isCategoryActive('all')"
      :title="collapsed ? '全部条目' : undefined"
      @click="designsStore.setCategory('all')"
    >
      <span class="category-item__mark" aria-hidden="true">全</span>
      <span class="category-item__name">全部条目</span>
      <span class="category-item__count">{{ countOf('all') }}</span>
    </button>

    <div v-for="kind in CATEGORY_KINDS" :key="kind" class="category-group">
      <div class="category-row">
        <button
          type="button"
          class="category-item"
          :class="{ 'category-item--active': isCategoryActive(kind) }"
          :aria-pressed="isCategoryActive(kind)"
          :title="collapsed ? CATEGORY_LABELS[kind] : undefined"
          @click="designsStore.setCategory(kind)"
        >
          <span class="category-item__mark" aria-hidden="true">{{ CATEGORY_LABELS[kind].slice(0, 1) }}</span>
          <span class="category-item__name">{{ CATEGORY_LABELS[kind] }}</span>
          <span class="category-item__count">{{ countOf(kind) }}</span>
        </button>
        <button
          v-if="!collapsed"
          class="category-add"
          type="button"
          :aria-label="`在${CATEGORY_LABELS[kind]}下新建子分类`"
          :title="`新建子分类`"
          @click="startCreate(kind)"
        >
          +
        </button>
      </div>

      <ul v-if="!collapsed" class="category-children">
        <li v-for="sub in subs(kind)" :key="sub.id" class="category-child-row">
          <template v-if="renamingId === sub.id">
            <input
              :ref="setChildInput"
              v-model="draftName"
              class="category-input"
              maxlength="20"
              @keydown.enter.prevent="submitRename"
              @keydown.esc="cancelEdit"
            />
            <button class="category-mini" type="button" :disabled="busy" @click="submitRename">确定</button>
            <button class="category-mini" type="button" @click="cancelEdit">取消</button>
          </template>
          <template v-else>
            <button
              type="button"
              class="category-child"
              :class="{ 'category-child--active': designsStore.subCategoryId === sub.id }"
              :aria-pressed="designsStore.subCategoryId === sub.id"
              @click="designsStore.setCategory(kind); designsStore.setSubCategory(sub.id)"
            >
              <span class="category-child__name">{{ sub.name }}</span>
              <span class="category-child__count">{{ subCountOf(sub.id) }}</span>
            </button>
            <button
              class="category-mini"
              type="button"
              :aria-label="`重命名 ${sub.name}`"
              @click="startRename(sub)"
            >
              改
            </button>
            <button
              class="category-mini category-mini--danger"
              type="button"
              :aria-label="`删除 ${sub.name}`"
              @click="deleteTarget = sub"
            >
              删
            </button>
          </template>
        </li>

        <li v-if="creatingFor === kind" class="category-child-row">
          <input
            :ref="setChildInput"
            v-model="draftName"
            class="category-input"
            placeholder="子分类名称"
            maxlength="20"
            @keydown.enter.prevent="submitCreate"
            @keydown.esc="cancelEdit"
          />
          <button class="category-mini" type="button" :disabled="busy" @click="submitCreate">确定</button>
          <button class="category-mini" type="button" @click="cancelEdit">取消</button>
        </li>
      </ul>
    </div>

    <ConfirmDialog
      v-if="deleteTarget"
      title="删除子分类"
      :message="deleteMessage"
      confirm-text="删除"
      danger
      @confirm="confirmDelete"
      @cancel="deleteTarget = null"
    />
  </nav>
</template>

<style scoped>
.category-tree {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 8px;
}

.category-tree__label {
  margin: 0 0 4px;
  padding: 0 8px;
  font-size: 12px;
  color: var(--color-text-tertiary);
}

.category-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.category-row {
  display: flex;
  align-items: center;
  gap: 2px;
}

.category-item {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 10px;
  min-width: 0;
  height: 36px;
  padding: 0 10px;
  color: var(--color-text-secondary);
  text-align: left;
  background: transparent;
  border: 0;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition:
    background-color 150ms ease,
    color 150ms ease;
}

.category-item:hover {
  color: var(--color-text);
  background: var(--color-surface-hover);
}

.category-item--active {
  color: var(--color-primary);
  background: var(--color-primary-soft);
  font-weight: 600;
}

.category-item__mark {
  flex: none;
  width: 20px;
  font-size: 12px;
  text-align: center;
}

.category-item__name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.category-item__count {
  flex: none;
  font-size: 12px;
  font-weight: 400;
  color: var(--color-text-tertiary);
}

.category-add {
  flex: none;
  width: 24px;
  height: 24px;
  color: var(--color-text-tertiary);
  background: transparent;
  border: 0;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.category-add:hover {
  color: var(--color-primary);
  background: var(--color-surface-hover);
}

.category-children {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0 0 4px;
  padding: 0;
  list-style: none;
}

.category-child-row {
  display: flex;
  align-items: center;
  gap: 2px;
  padding-left: 20px;
}

.category-child {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 30px;
  padding: 0 8px;
  font-size: 13px;
  color: var(--color-text-secondary);
  text-align: left;
  background: transparent;
  border: 0;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.category-child:hover {
  color: var(--color-text);
  background: var(--color-surface-hover);
}

.category-child--active {
  color: var(--color-primary);
  background: var(--color-primary-soft);
}

.category-child__name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.category-child__count {
  flex: none;
  font-size: 12px;
  color: var(--color-text-tertiary);
}

.category-mini {
  flex: none;
  height: 24px;
  padding: 0 6px;
  font-size: 12px;
  color: var(--color-text-secondary);
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.category-mini:hover:not(:disabled) {
  color: var(--color-text);
  background: var(--color-surface-hover);
  border-color: var(--color-border);
}

.category-mini--danger:hover:not(:disabled) {
  color: var(--color-danger);
  background: var(--color-danger-soft);
  border-color: var(--color-danger);
}

.category-mini:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.category-input {
  flex: 1;
  min-width: 0;
  height: 28px;
  padding: 0 8px;
  font-size: 13px;
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
}

/* 折叠态：只留单字标记，居中显示 */
.category-tree--collapsed .category-tree__label,
.category-tree--collapsed .category-item__name,
.category-tree--collapsed .category-item__count,
.category-tree--collapsed .category-children {
  display: none;
}

.category-tree--collapsed .category-row {
  justify-content: center;
}

.category-tree--collapsed .category-item {
  flex: none;
  justify-content: center;
  padding: 0;
}

/* 窄屏：侧边栏变为横向可滚动条，恢复文字 */
@media (max-width: 768px) {
  .category-tree {
    flex-direction: row;
    gap: 6px;
    padding: 8px;
    overflow-x: auto;
  }

  .category-tree__label,
  .category-children,
  .category-add {
    display: none;
  }

  .category-group {
    flex-direction: row;
  }

  .category-tree--collapsed .category-item__name,
  .category-tree--collapsed .category-item__count {
    display: inline;
  }

  .category-tree--collapsed .category-item {
    justify-content: flex-start;
    padding: 0 10px;
  }

  .category-item {
    flex: none;
    width: auto;
  }

  .category-item__mark {
    display: none;
  }
}
</style>
