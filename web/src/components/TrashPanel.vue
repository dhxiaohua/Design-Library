<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { CATEGORY_LABELS, type TrashedRecord } from '@shared/types'
import { useDesignsStore } from '@/stores/designs'
import { useToastStore } from '@/stores/toast'
import { useTrashStore } from '@/stores/trash'
import Button from '@/components/base/Button.vue'
import ConfirmDialog from '@/components/base/ConfirmDialog.vue'

const store = useTrashStore()
const designs = useDesignsStore()
const toast = useToastStore()

const purgeTarget = ref<TrashedRecord | null>(null)
const confirmingClear = ref(false)
const busyId = ref('')
const clearing = ref(false)

function remainingDays(deletedAt: string): number {
  const deleted = new Date(deletedAt).getTime()
  if (Number.isNaN(deleted)) {
    return 0
  }
  const days = 30 - Math.floor((Date.now() - deleted) / (24 * 60 * 60 * 1000))
  return Math.max(0, days)
}

function formatTime(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) {
    return iso
  }
  const pad = (value: number): string => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

async function restore(item: TrashedRecord): Promise<void> {
  if (busyId.value) {
    return
  }
  busyId.value = item.id
  try {
    await store.restore(item.id)
    await designs.load()
    toast.push(`已恢复「${item.name}」到原分类`)
  } catch (error) {
    toast.push(error instanceof Error ? error.message : '恢复失败', 'error')
  } finally {
    busyId.value = ''
  }
}

async function purge(): Promise<void> {
  const target = purgeTarget.value
  if (!target || busyId.value) {
    return
  }
  busyId.value = target.id
  try {
    await store.purge(target.id)
    toast.push(`已彻底删除「${target.name}」`)
  } catch (error) {
    toast.push(error instanceof Error ? error.message : '删除失败', 'error')
  } finally {
    busyId.value = ''
    purgeTarget.value = null
  }
}

async function clearAll(): Promise<void> {
  if (clearing.value) {
    return
  }
  clearing.value = true
  try {
    const removed = await store.clear()
    toast.push(`已清空回收站，共 ${removed} 个条目`)
  } catch (error) {
    toast.push(error instanceof Error ? error.message : '清空失败', 'error')
  } finally {
    clearing.value = false
    confirmingClear.value = false
  }
}

onMounted(() => {
  void store.load()
})
</script>

<template>
  <section class="trash">
    <div class="trash__toolbar">
      <span class="trash__count">{{ store.items.length }} 个条目，保留 30 天</span>
      <Button
        variant="secondary"
        size="sm"
        :disabled="clearing || store.items.length === 0"
        @click="confirmingClear = true"
      >
        清空回收站
      </Button>
    </div>

    <p v-if="store.error" class="trash__error" role="alert">{{ store.error }}</p>
    <p v-else-if="store.loading" class="trash__hint">加载中…</p>
    <p v-else-if="store.items.length === 0" class="trash__hint">回收站是空的，删除的条目会先放在这里。</p>

    <ul v-else class="trash__list">
      <li v-for="item in store.items" :key="item.id" class="trash__row">
        <div class="trash__main">
          <span class="trash__name">{{ item.name }}</span>
          <span class="trash__meta">
            {{ CATEGORY_LABELS[item.category] }} · 删除于 {{ formatTime(item.deletedAt) }} · 剩余
            {{ remainingDays(item.deletedAt) }} 天
          </span>
        </div>
        <div class="trash__actions">
          <Button size="sm" variant="secondary" :disabled="busyId === item.id" @click="restore(item)">恢复</Button>
          <Button size="sm" variant="danger" :disabled="busyId === item.id" @click="purgeTarget = item">彻底删除</Button>
        </div>
      </li>
    </ul>

    <ConfirmDialog
      v-if="purgeTarget"
      title="彻底删除"
      :message="`「${purgeTarget.name}」将从磁盘移除，无法恢复。`"
      confirm-text="彻底删除"
      danger
      @confirm="purge"
      @cancel="purgeTarget = null"
    />

    <ConfirmDialog
      v-if="confirmingClear"
      title="清空回收站"
      :message="`回收站中 ${store.items.length} 个条目会被彻底删除，无法恢复。`"
      confirm-text="清空"
      danger
      @confirm="clearAll"
      @cancel="confirmingClear = false"
    />
  </section>
</template>

<style scoped>
.trash {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.trash__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.trash__count {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.trash__hint,
.trash__error {
  margin: 0;
  padding: 16px;
  color: var(--color-text-secondary);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.trash__error {
  color: var(--color-danger);
}

.trash__list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.trash__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
}

.trash__main {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.trash__name {
  font-weight: 600;
}

.trash__meta {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.trash__actions {
  display: flex;
  flex: none;
  gap: 8px;
}
</style>
