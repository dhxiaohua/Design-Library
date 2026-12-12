<script setup lang="ts">
import { computed, ref } from 'vue'
import type { DesignFiles } from '@shared/types'
import { useToastStore } from '@/stores/toast'

type CodeTab = keyof DesignFiles

interface Props {
  files: DesignFiles
}

const props = defineProps<Props>()

const toast = useToastStore()
const active = ref<CodeTab>('html')

const tabs: Array<{ key: CodeTab; label: string }> = [
  { key: 'html', label: 'HTML' },
  { key: 'css', label: 'CSS' },
  { key: 'js', label: 'JS' }
]

const code = computed(() => props.files[active.value] ?? '')

/** 行号按换行数生成，空内容也留一行，避免右侧空白无参照 */
const lineCount = computed(() => {
  if (!code.value) {
    return 1
  }
  return code.value.split('\n').length
})

async function copy(): Promise<void> {
  try {
    await navigator.clipboard.writeText(code.value)
    toast.push(`已复制 ${tabs.find((tab) => tab.key === active.value)?.label} 代码`)
  } catch {
    toast.push('复制失败，请手动选中代码复制', 'error')
  }
}
</script>

<template>
  <div class="code-tabs">
    <div class="code-tabs__bar" role="tablist">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        role="tab"
        class="code-tabs__tab"
        :class="{ 'code-tabs__tab--active': active === tab.key }"
        :aria-selected="active === tab.key"
        @click="active = tab.key"
      >
        {{ tab.label }}
      </button>
      <button class="code-tabs__copy" type="button" @click="copy">复制</button>
    </div>

    <div class="code-tabs__scroll" role="tabpanel">
      <div class="code-tabs__gutter" aria-hidden="true">
        <span v-for="n in lineCount" :key="n">{{ n }}</span>
      </div>
      <pre class="code-tabs__pre"><code>{{ code }}</code></pre>
    </div>
  </div>
</template>

<style scoped>
.code-tabs {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 0;
  height: 100%;
}

.code-tabs__bar {
  display: flex;
  align-items: center;
  gap: 4px;
}

.code-tabs__tab {
  height: 28px;
  padding: 0 12px;
  font-size: 12px;
  color: var(--color-text-secondary);
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.code-tabs__tab:hover {
  background: var(--color-surface-hover);
}

.code-tabs__tab--active {
  color: var(--color-primary);
  background: var(--color-primary-soft);
}

.code-tabs__copy {
  height: 28px;
  margin-left: auto;
  padding: 0 12px;
  font-size: 12px;
  color: var(--color-text);
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.code-tabs__copy:hover {
  background: var(--color-surface-hover);
}

.code-tabs__scroll {
  display: flex;
  flex: 1;
  min-height: 0;
  overflow: auto;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
}

.code-tabs__gutter {
  position: sticky;
  left: 0;
  display: flex;
  flex: none;
  flex-direction: column;
  padding: 10px 8px;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 20px;
  text-align: right;
  color: var(--color-text-tertiary);
  background: var(--color-bg);
  border-right: 1px solid var(--color-border);
  user-select: none;
}

.code-tabs__pre {
  flex: 1;
  min-width: 0;
  margin: 0;
  padding: 10px 12px;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 20px;
  white-space: pre;
}
</style>
