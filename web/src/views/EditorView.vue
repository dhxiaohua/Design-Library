<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CATEGORY_KINDS, CATEGORY_LABELS, type CategoryKind, type DesignFiles } from '@shared/types'
import { api, type DesignInput } from '@/api/client'
import { useCategoriesStore } from '@/stores/categories'
import { useDesignsStore } from '@/stores/designs'
import { useToastStore } from '@/stores/toast'
import Button from '@/components/base/Button.vue'

type CodeTab = keyof DesignFiles

const route = useRoute()
const router = useRouter()
const store = useDesignsStore()
const categoriesStore = useCategoriesStore()
const toast = useToastStore()

const editingId = computed(() => {
  const id = route.params.id
  return typeof id === 'string' && id ? id : null
})

const form = reactive({
  name: '',
  description: '',
  category: 'page' as CategoryKind,
  subCategoryId: null as string | null,
  tagsText: ''
})

/** 子分类只展示与当前大类匹配的项 */
const subCategoryOptions = computed(() => categoriesStore.items.filter((item) => item.category === form.category))

watch(
  () => form.category,
  () => {
    if (form.subCategoryId && !subCategoryOptions.value.some((item) => item.id === form.subCategoryId)) {
      form.subCategoryId = null
    }
  }
)

const files = reactive<DesignFiles>({ html: '', css: '', js: '' })
const activeTab = ref<CodeTab>('html')
const previewHtml = ref('')
const previewError = ref('')
const errorMessage = ref('')
const loading = ref(false)
const saving = ref(false)

const codeTabs: Array<{ key: CodeTab; label: string; placeholder: string }> = [
  { key: 'html', label: 'HTML', placeholder: '<div class="card">示例卡片</div>' },
  { key: 'css', label: 'CSS', placeholder: '.card {\n  padding: 16px;\n  border-radius: 10px;\n}' },
  {
    key: 'js',
    label: 'JS',
    placeholder: "document.querySelector('.card')?.addEventListener('click', () => {})"
  }
]

/** 文件选择器一次可选中三段代码，类型限制与拖入保持一致 */
const CODE_FILE_ACCEPT = '.html,.htm,.css,.js,.mjs,text/html,text/css,text/javascript'

const categoryOptions = CATEGORY_KINDS.map((kind) => ({ value: kind, label: CATEGORY_LABELS[kind] }))

const activeCode = computed<string>({
  get: () => files[activeTab.value],
  set: (value: string) => {
    files[activeTab.value] = value
  }
})

let previewTimer: number | undefined
/** 请求序号：只接受最新一次输入的预览结果，避免旧响应回退覆盖新内容 */
let previewRequestId = 0

async function refreshPreview(): Promise<void> {
  const requestId = ++previewRequestId
  // 空白草稿没有预览内容，也避免触发后端「至少填写一项」的 400
  if (!files.html.trim() && !files.css.trim() && !files.js.trim()) {
    previewHtml.value = ''
    previewError.value = ''
    return
  }
  try {
    const html = await api.previewDraft({ ...files })
    if (requestId !== previewRequestId) {
      return
    }
    previewHtml.value = html
    previewError.value = ''
  } catch (error) {
    if (requestId !== previewRequestId) {
      return
    }
    previewError.value = error instanceof Error ? error.message : '预览失败'
  }
}

watch(
  files,
  () => {
    window.clearTimeout(previewTimer)
    previewTimer = window.setTimeout(() => {
      void refreshPreview()
    }, 300)
  },
  { deep: true }
)

function splitTags(text: string): string[] {
  return text
    .split(/[,，、]/)
    .map((tag) => tag.trim())
    .filter(Boolean)
}

const fileInput = ref<HTMLInputElement | null>(null)

function chooseFile(): void {
  fileInput.value?.click()
}

/** 把选中或拖入的 .html/.css/.js 文件读入对应代码区 */
async function readCodeFile(file: File): Promise<void> {
  const ext = file.name.split('.').pop()?.toLowerCase()
  const key = ext === 'htm' ? 'html' : ext
  if (key !== 'html' && key !== 'css' && key !== 'js') {
    errorMessage.value = '只能选择或拖入 .html / .css / .js 文件'
    return
  }
  if (file.size > 512 * 1024) {
    errorMessage.value = `${file.name} 超过 512KB 上限`
    return
  }
  files[key] = await file.text()
  activeTab.value = key
  errorMessage.value = ''
}

async function handleFileChange(event: Event): Promise<void> {
  const input = event.target as HTMLInputElement
  const selected = Array.from(input.files ?? [])
  for (const file of selected) {
    await readCodeFile(file)
  }
  // 清空 value，使同一个文件可以再次选择并触发 change
  input.value = ''
}

async function handleDrop(event: DragEvent): Promise<void> {
  const dropped = Array.from(event.dataTransfer?.files ?? [])
  for (const file of dropped) {
    await readCodeFile(file)
  }
}

async function save(): Promise<void> {
  errorMessage.value = ''
  const name = form.name.trim()
  if (!name) {
    errorMessage.value = '名称不能为空'
    return
  }
  if (!files.html.trim() && !files.css.trim() && !files.js.trim()) {
    errorMessage.value = 'HTML / CSS / JS 至少要填一个'
    return
  }

  const input: DesignInput = {
    name,
    description: form.description.trim(),
    category: form.category,
    subCategoryId: form.subCategoryId,
    tags: splitTags(form.tagsText),
    files: { ...files }
  }

  saving.value = true
  try {
    if (editingId.value) {
      await store.update(editingId.value, input)
      toast.push(`已保存「${name}」`)
    } else {
      await store.create(input)
      toast.push(`已新建「${name}」`)
    }
    await router.push('/')
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : '保存失败'
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  void categoriesStore.load()

  if (editingId.value) {
    loading.value = true
    try {
      const record = await api.getDesign(editingId.value)
      form.name = record.name
      form.description = record.description
      form.category = record.category
      form.subCategoryId = record.subCategoryId
      form.tagsText = record.tags.join(', ')
      files.html = record.files.html
      files.css = record.files.css
      files.js = record.files.js
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : '加载失败'
    } finally {
      loading.value = false
    }
  }
  await refreshPreview()
})

onBeforeUnmount(() => {
  window.clearTimeout(previewTimer)
})
</script>

<template>
  <section class="editor">
    <header class="editor__header">
      <h1 class="editor__title">{{ editingId ? '编辑条目' : '新建条目' }}</h1>
      <div class="editor__actions">
        <Button variant="ghost" @click="router.push('/')">取消</Button>
        <Button :disabled="saving || loading" @click="save">{{ saving ? '保存中…' : '保存' }}</Button>
      </div>
    </header>

    <p v-if="errorMessage" class="editor__error" role="alert">{{ errorMessage }}</p>

    <div class="editor__body">
      <form class="panel" @submit.prevent="save">
        <label class="field">
          <span class="field__label">名称</span>
          <input v-model="form.name" class="field__input" type="text" maxlength="60" placeholder="例如：登录页 01" />
        </label>

        <label class="field">
          <span class="field__label">描述</span>
          <textarea
            v-model="form.description"
            class="field__input field__input--area"
            rows="2"
            maxlength="200"
            placeholder="一句话说明这个设计"
          ></textarea>
        </label>

        <div class="field-row">
          <label class="field">
            <span class="field__label">大类</span>
            <select v-model="form.category" class="field__input">
              <option v-for="option in categoryOptions" :key="option.value" :value="option.value">
                {{ option.label }}
              </option>
            </select>
          </label>

          <label class="field">
            <span class="field__label">子分类</span>
            <select v-model="form.subCategoryId" class="field__input">
              <option :value="null">未分类</option>
              <option v-for="option in subCategoryOptions" :key="option.id" :value="option.id">
                {{ option.name }}
              </option>
            </select>
          </label>

          <label class="field">
            <span class="field__label">标签</span>
            <input v-model="form.tagsText" class="field__input" type="text" placeholder="用逗号分隔，最多 8 个" />
          </label>
        </div>

        <div class="code">
          <div class="code__tabs" role="tablist">
            <button
              v-for="tab in codeTabs"
              :key="tab.key"
              type="button"
              role="tab"
              class="code__tab"
              :class="{ 'code__tab--active': activeTab === tab.key }"
              :aria-selected="activeTab === tab.key"
              @click="activeTab = tab.key"
            >
              {{ tab.label }}
            </button>
            <Button variant="ghost" size="sm" @click="chooseFile">选择文件</Button>
            <span class="code__hint">也可拖入 .html / .css / .js 文件</span>
          </div>
          <textarea
            v-model="activeCode"
            class="code__area"
            :placeholder="codeTabs.find((tab) => tab.key === activeTab)?.placeholder"
            spellcheck="false"
            @dragover.prevent
            @drop.prevent="handleDrop"
          ></textarea>
          <input
            ref="fileInput"
            class="code__file"
            type="file"
            multiple
            :accept="CODE_FILE_ACCEPT"
            aria-label="选择 HTML、CSS 或 JS 文件"
            @change="handleFileChange"
          />
        </div>
      </form>

      <div class="panel preview">
        <div class="preview__header">
          <span class="preview__title">实时预览</span>
          <span v-if="previewError" class="preview__error">{{ previewError }}</span>
        </div>
        <iframe
          class="preview__frame"
          :srcdoc="previewHtml"
          sandbox="allow-scripts allow-forms allow-popups"
          title="设计预览"
        ></iframe>
      </div>
    </div>
  </section>
</template>

<style scoped>
.editor {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.editor__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.editor__title {
  margin: 0;
  font-size: 20px;
  line-height: 28px;
}

.editor__actions {
  display: flex;
  gap: 8px;
}

.editor__error {
  margin: 0;
  padding: 10px 12px;
  color: var(--color-danger);
  background: var(--color-danger-soft);
  border: 1px solid var(--color-danger);
  border-radius: var(--radius-sm);
}

.editor__body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 16px;
  align-items: start;
}

.panel {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

@media (max-width: 768px) {
  .field-row {
    grid-template-columns: minmax(0, 1fr);
  }
}

.field__label {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.field__input {
  height: 36px;
  padding: 0 10px;
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
}

.field__input--area {
  height: auto;
  padding: 8px 10px;
  resize: vertical;
}

.field__input:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 1px;
}

.code {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.code__tabs {
  display: flex;
  align-items: center;
  gap: 4px;
}

.code__hint {
  margin-left: auto;
  font-size: 12px;
  color: var(--color-text-tertiary);
}

.code__file {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.code__tab {
  height: 28px;
  padding: 0 12px;
  font-size: 12px;
  color: var(--color-text-secondary);
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.code__tab:hover {
  background: var(--color-surface-hover);
}

.code__tab--active {
  color: var(--color-primary);
  background: var(--color-primary-soft);
}

.code__area {
  min-height: 260px;
  padding: 10px;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 20px;
  background: var(--color-bg);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  resize: vertical;
}

.preview {
  position: sticky;
  top: 16px;
  gap: 8px;
}

.preview__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.preview__title {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.preview__error {
  font-size: 12px;
  color: var(--color-danger);
}

.preview__frame {
  width: 100%;
  height: 520px;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
}

@media (max-width: 1024px) {
  .editor__body {
    grid-template-columns: minmax(0, 1fr);
  }

  .preview {
    position: static;
  }
}
</style>
