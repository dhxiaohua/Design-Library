<script setup lang="ts">
import { useToastStore } from '@/stores/toast'

const store = useToastStore()
</script>

<template>
  <div class="toast-stack" aria-live="polite">
    <div
      v-for="item in store.messages"
      :key="item.id"
      class="toast"
      :class="`toast--${item.type}`"
      role="status"
    >
      <span class="toast__text">{{ item.text }}</span>
      <button class="toast__close" type="button" aria-label="关闭提示" @click="store.dismiss(item.id)">×</button>
    </div>
  </div>
</template>

<style scoped>
.toast-stack {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 200;
  display: flex;
  flex-direction: column;
  gap: 8px;
  pointer-events: none;
}

.toast {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 200px;
  max-width: 320px;
  padding: 10px 12px;
  color: var(--color-on-primary);
  background: var(--color-success);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-pop);
  pointer-events: auto;
  animation: toast-in 150ms ease;
}

.toast--error {
  color: var(--color-on-danger);
  background: var(--color-danger);
}

.toast__text {
  flex: 1;
}

.toast__close {
  padding: 0 2px;
  font-size: 14px;
  color: inherit;
  background: transparent;
  border: 0;
  cursor: pointer;
  opacity: 0.8;
}

.toast__close:hover {
  opacity: 1;
}

@keyframes toast-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
