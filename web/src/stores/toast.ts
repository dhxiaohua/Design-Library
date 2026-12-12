import { defineStore } from 'pinia'
import { ref } from 'vue'

export type ToastType = 'success' | 'error'

export interface ToastMessage {
  id: number
  text: string
  type: ToastType
}

let nextId = 1

/** 顶部提示统一走这里，3 秒自动消失 */
export const useToastStore = defineStore('toast', () => {
  const messages = ref<ToastMessage[]>([])

  function push(text: string, type: ToastType = 'success', duration = 3000): void {
    const id = nextId++
    messages.value.push({ id, text, type })
    window.setTimeout(() => {
      dismiss(id)
    }, duration)
  }

  function dismiss(id: number): void {
    messages.value = messages.value.filter((item) => item.id !== id)
  }

  return { messages, push, dismiss }
})
