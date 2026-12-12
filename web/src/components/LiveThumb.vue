<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

interface Props {
  /** 条目 id，用于拼接 /preview/:id */
  designId: string
  /** 缩略图的文字说明，供读屏使用 */
  title?: string
}

const props = defineProps<Props>()

/** 画板基准宽度，与真实桌面渲染一致；高度由 16:10 的容器按比例决定 */
const BOARD_WIDTH = 1440

const root = ref<HTMLElement | null>(null)
/** 进入视口附近才挂载 iframe，离开后卸载以停止其中的动画与脚本 */
const mounted = ref(false)
const scale = ref(0)

let observer: IntersectionObserver | undefined
let resizer: ResizeObserver | undefined
let scaleFrame = 0

function updateScale(): void {
  const width = root.value?.clientWidth ?? 0
  if (width > 0) {
    const next = width / BOARD_WIDTH
    // 只在比例实际变化时写入，避免 ResizeObserver 反复触发布局循环
    if (Math.abs(next - scale.value) > 0.001) {
      scale.value = next
    }
  }
}

function scheduleScaleUpdate(): void {
  if (scaleFrame) {
    return
  }
  // 延迟到下一帧写入缩放样式，避免在 ResizeObserver 回调中同步改变布局
  scaleFrame = window.requestAnimationFrame(() => {
    scaleFrame = 0
    updateScale()
  })
}

onMounted(() => {
  updateScale()

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        mounted.value = entry.isIntersecting
      }
    },
    // 提前一屏挂载，滚动时缩略图已就绪
    { rootMargin: '240px 0px' }
  )
  if (root.value) {
    observer.observe(root.value)
  }

  resizer = new ResizeObserver(scheduleScaleUpdate)
  if (root.value) {
    resizer.observe(root.value)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  resizer?.disconnect()
  if (scaleFrame) {
    window.cancelAnimationFrame(scaleFrame)
  }
})
</script>

<template>
  <div ref="root" class="thumb" :aria-label="props.title ? `${props.title} 的缩略图` : '设计缩略图'">
    <iframe
      v-if="mounted"
      class="thumb__frame"
      :src="`/preview/${props.designId}`"
      :style="{ transform: `scale(${scale})` }"
      sandbox="allow-scripts allow-forms allow-popups"
      :title="props.title ? `${props.title} 的缩略图` : '设计缩略图'"
      loading="lazy"
      tabindex="-1"
      aria-hidden="true"
      scrolling="no"
    ></iframe>
    <div v-else class="thumb__placeholder" aria-hidden="true"></div>
  </div>
</template>

<style scoped>
.thumb {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
  /* 缩略图只做展示，不接收点击与滚动 */
  pointer-events: none;
}

.thumb__frame {
  position: absolute;
  top: 0;
  left: 0;
  width: 1440px;
  height: 900px;
  border: 0;
  transform-origin: top left;
  background: var(--color-surface);
}

.thumb__placeholder {
  width: 100%;
  height: 100%;
  background: var(--color-surface-hover);
}
</style>
