<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

interface Props {
  title: string
  message: string
  confirmText?: string
  danger?: boolean
}

withDefaults(defineProps<Props>(), {
  confirmText: '确认',
  danger: false
})

const emit = defineEmits<{ confirm: []; cancel: [] }>()

const confirmButton = ref<HTMLButtonElement | null>(null)
/** 打开确认框前的焦点元素，关闭后尽量归还，避免焦点掉到 body */
let previousFocus: HTMLElement | null = null

function handleKeydown(event: KeyboardEvent): void {
  if (event.key !== 'Escape') {
    return
  }
  // 捕获阶段拦截并阻止同节点上的其他监听（如预览弹窗），避免一次 Esc 关掉两层
  event.preventDefault()
  event.stopImmediatePropagation()
  emit('cancel')
}

onMounted(() => {
  previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
  document.addEventListener('keydown', handleKeydown, true)
  confirmButton.value?.focus()
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleKeydown, true)
  if (previousFocus?.isConnected) {
    previousFocus.focus()
  }
})
</script>

<template>
  <div class="confirm" @click.self="emit('cancel')">
    <div class="confirm__panel" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title">
      <h2 id="confirm-title" class="confirm__title">{{ title }}</h2>
      <p class="confirm__message">{{ message }}</p>
      <div class="confirm__actions">
        <button class="confirm__button" type="button" @click="emit('cancel')">取消</button>
        <button
          ref="confirmButton"
          class="confirm__button"
          :class="{ 'confirm__button--danger': danger }"
          type="button"
          @click="emit('confirm')"
        >
          {{ confirmText }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.confirm {
  position: fixed;
  inset: 0;
  z-index: 300;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: var(--color-overlay);
}

.confirm__panel {
  width: min(400px, 100%);
  padding: 20px;
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-pop);
}

.confirm__title {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 600;
}

.confirm__message {
  margin: 0 0 20px;
  color: var(--color-text-secondary);
}

.confirm__actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.confirm__button {
  height: 36px;
  padding: 0 16px;
  color: var(--color-text);
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-md);
  cursor: pointer;
}

.confirm__button:hover {
  background: var(--color-surface-hover);
}

.confirm__button--danger {
  color: var(--color-on-danger);
  background: var(--color-danger);
  border-color: var(--color-danger);
}

.confirm__button--danger:hover {
  background: var(--color-danger-hover);
}
</style>
