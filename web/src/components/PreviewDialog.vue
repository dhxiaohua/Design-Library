<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { CATEGORY_LABELS, type DesignRecord } from '@shared/types'
import { api } from '@/api/client'
import { useToastStore } from '@/stores/toast'
import { saveBlob } from '@/utils/download'
import CodeTabs from '@/components/CodeTabs.vue'

type DeviceKey = 'desktop' | 'tablet' | 'mobile'

interface Device {
  key: DeviceKey
  label: string
  width: number
  height: number
}

interface Props {
  designId: string
}

const props = defineProps<Props>()
const emit = defineEmits<{ close: []; delete: [] }>()

/** 需求规定的三档预览宽度 */
const devices: Device[] = [
  { key: 'desktop', label: '桌面', width: 1440, height: 900 },
  { key: 'tablet', label: '平板', width: 834, height: 1112 },
  { key: 'mobile', label: '移动', width: 390, height: 844 }
]

const record = ref<DesignRecord | null>(null)
const loading = ref(true)
const error = ref('')

const toast = useToastStore()
const downloading = ref(false)

async function download(): Promise<void> {
  if (!record.value || downloading.value) {
    return
  }
  downloading.value = true
  try {
    const blob = await api.downloadDesign(props.designId)
    saveBlob(blob, `${record.value.name}.zip`)
    toast.push('已开始下载')
  } catch (cause) {
    toast.push(cause instanceof Error ? cause.message : '下载失败', 'error')
  } finally {
    downloading.value = false
  }
}

const device = ref<DeviceKey>('desktop')
/** 1280px 以下源码栏默认收起，由头部按钮展开；宽屏始终并排显示 */
const sourceOpen = ref(false)
const current = computed<Device>(() => devices.find((item) => item.key === device.value) ?? devices[0])

const dialogEl = ref<HTMLElement | null>(null)
const stageEl = ref<HTMLElement | null>(null)
/** 画板缩放比，取容器宽高与画板尺寸的较小比例，保证不裁剪 */
const scale = ref(1)

let resizer: ResizeObserver | undefined
let scaleFrame = 0
/** 打开前的 body 滚动状态，关闭时还原 */
let previousOverflow = ''

function updateScale(): void {
  const stage = stageEl.value
  if (!stage) {
    return
  }
  const rect = stage.getBoundingClientRect()
  if (rect.width <= 0 || rect.height <= 0) {
    return
  }
  const next = Math.min(rect.width / current.value.width, rect.height / current.value.height, 1)
  // 只在比例实际变化时写入，避免 ResizeObserver 反复触发布局循环
  if (Math.abs(next - scale.value) > 0.001) {
    scale.value = next
  }
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    event.stopPropagation()
    emit('close')
  }
}

function formatTime(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) {
    return iso
  }
  const pad = (value: number): string => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function scheduleScaleUpdate(): void {
  if (scaleFrame) {
    return
  }
  scaleFrame = window.requestAnimationFrame(() => {
    scaleFrame = 0
    updateScale()
  })
}

watch([device, sourceOpen], async () => {
  await nextTick()
  updateScale()
})

onMounted(async () => {
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  document.addEventListener('keydown', handleKeydown)

  await nextTick()
  dialogEl.value?.focus()
  updateScale()

  resizer = new ResizeObserver(scheduleScaleUpdate)
  if (stageEl.value) {
    resizer.observe(stageEl.value)
  }

  try {
    record.value = await api.getDesign(props.designId)
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : '加载失败'
  } finally {
    loading.value = false
  }
})

onBeforeUnmount(() => {
  document.body.style.overflow = previousOverflow
  document.removeEventListener('keydown', handleKeydown)
  resizer?.disconnect()
  if (scaleFrame) {
    window.cancelAnimationFrame(scaleFrame)
  }
})
</script>

<template>
  <div class="overlay" @click.self="emit('close')">
    <div
      ref="dialogEl"
      class="dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-dialog-title"
      tabindex="-1"
    >
      <header class="dialog__header">
        <div class="dialog__heading">
          <h2 id="preview-dialog-title" class="dialog__title">{{ record?.name ?? '加载中…' }}</h2>
          <span v-if="record" class="dialog__meta">
            {{ CATEGORY_LABELS[record.category] }} · 更新于 {{ formatTime(record.updatedAt) }}
          </span>
        </div>

        <div class="dialog__devices" role="group" aria-label="预览宽度">
          <button
            v-for="item in devices"
            :key="item.key"
            type="button"
            class="device"
            :class="{ 'device--active': device === item.key }"
            :aria-pressed="device === item.key"
            @click="device = item.key"
          >
            {{ item.label }}
          </button>
        </div>

        <button
          class="dialog__source-toggle"
          type="button"
          aria-controls="preview-source"
          :aria-expanded="sourceOpen"
          @click="sourceOpen = !sourceOpen"
        >
          {{ sourceOpen ? '收起源码' : '源码' }}
        </button>

        <button class="dialog__download" type="button" :disabled="!record || downloading" @click="download">
          {{ downloading ? '下载中…' : '下载' }}
        </button>

        <button class="dialog__delete" type="button" :disabled="!record" @click="emit('delete')">删除</button>

        <button class="dialog__close" type="button" aria-label="关闭预览" @click="emit('close')">×</button>
      </header>

      <div class="dialog__body" :class="{ 'dialog__body--source-open': sourceOpen }">
        <section class="dialog__preview" aria-label="预览">
          <p v-if="error" class="dialog__error" role="alert">{{ error }}</p>
          <div ref="stageEl" class="stage">
            <div
              class="stage__box"
              :style="{ width: `${current.width * scale}px`, height: `${current.height * scale}px` }"
            >
              <iframe
                v-if="record"
                class="stage__frame"
                :src="`/preview/${props.designId}`"
                :style="{ width: `${current.width}px`, height: `${current.height}px`, transform: `scale(${scale})` }"
                sandbox="allow-scripts allow-forms allow-popups"
                :title="`${record.name} 的预览`"
              ></iframe>
              <p v-else class="stage__hint">{{ loading ? '加载中…' : '无法加载预览' }}</p>
            </div>
          </div>
        </section>

        <aside id="preview-source" class="dialog__source" aria-label="源码">
          <CodeTabs v-if="record" :files="record.files" />
          <p v-else class="dialog__hint">{{ loading ? '加载中…' : '无法加载源码' }}</p>
        </aside>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: var(--color-overlay);
  animation: overlay-in 200ms ease;
}

.dialog {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  width: min(1200px, 100%);
  max-height: 88vh;
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-pop);
  animation: dialog-in 200ms ease;
}

.dialog:focus {
  outline: none;
}

.dialog__header {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 56px;
  padding: 0 12px 0 16px;
  border-bottom: 1px solid var(--color-border);
}

.dialog__heading {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  margin-right: auto;
}

.dialog__title {
  margin: 0;
  overflow: hidden;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dialog__meta {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.dialog__devices {
  display: flex;
  flex: none;
  gap: 2px;
  padding: 2px;
  background: var(--color-surface-hover);
  border-radius: var(--radius-sm);
}

.device {
  height: 28px;
  padding: 0 10px;
  font-size: 12px;
  color: var(--color-text-secondary);
  background: transparent;
  border: 0;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.device:hover {
  color: var(--color-text);
}

.device--active {
  color: var(--color-primary);
  background: var(--color-surface);
  font-weight: 600;
  box-shadow: var(--shadow-card);
}

.dialog__close {
  flex: none;
  width: 32px;
  height: 32px;
  font-size: 18px;
  line-height: 1;
  color: var(--color-text-secondary);
  background: transparent;
  border: 0;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.dialog__close:hover {
  color: var(--color-text);
  background: var(--color-surface-hover);
}

.dialog__download,
.dialog__source-toggle {
  flex: none;
  height: 32px;
  padding: 0 12px;
  font-size: 12px;
  color: var(--color-text);
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.dialog__download:hover:not(:disabled),
.dialog__source-toggle:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.dialog__source-toggle {
  display: none;
}

.dialog__download:disabled {
  cursor: progress;
  opacity: 0.6;
}

.dialog__delete {
  flex: none;
  height: 32px;
  padding: 0 12px;
  font-size: 12px;
  color: var(--color-danger);
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.dialog__delete:hover:not(:disabled) {
  background: var(--color-danger-soft);
  border-color: var(--color-danger);
}

.dialog__delete:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.dialog__body {
  display: grid;
  flex: 1;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  min-height: 0;
}

.dialog__preview {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}

.dialog__error {
  margin: 12px 16px 0;
  color: var(--color-danger);
}

.stage {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  min-height: 0;
  padding: 16px;
  overflow: hidden;
  background: var(--color-bg);
}

.stage__box {
  position: relative;
  flex: none;
  overflow: hidden;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-card);
}

.stage__frame {
  position: absolute;
  top: 0;
  left: 0;
  border: 0;
  background: var(--color-surface);
  transform-origin: top left;
}

.stage__hint,
.dialog__hint {
  margin: 0;
  padding: 16px;
  color: var(--color-text-secondary);
}

.dialog__source {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  padding: 12px;
  border-left: 1px solid var(--color-border);
}

/* 1280px 以来源码栏收起；展开后预览在上、源码在下 */
@media (max-width: 1280px) {
  .overlay {
    padding: 12px;
  }

  .dialog__source-toggle {
    display: inline-flex;
    align-items: center;
  }

  .dialog__body {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr);
  }

  .dialog__body--source-open {
    grid-template-rows: minmax(0, 3fr) minmax(0, 2fr);
  }

  .dialog__body--source-open .dialog__source {
    display: flex;
    border-top: 1px solid var(--color-border);
    border-left: 0;
  }

  .dialog__source {
    display: none;
  }
}

@media (max-width: 768px) {
  .dialog__meta {
    display: none;
  }

  .dialog__header {
    flex-wrap: wrap;
    height: auto;
    min-height: 56px;
    padding: 8px 12px;
  }

  .dialog__heading {
    flex-basis: calc(100% - 40px);
  }

  .dialog__devices {
    order: 5;
  }
}

@keyframes overlay-in {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes dialog-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
