<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { api } from '@/api/client'
import { useDesignsStore } from '@/stores/designs'
import { useToastStore } from '@/stores/toast'
import { useUiStore } from '@/stores/ui'
import { saveBlob } from '@/utils/download'
import Button from '@/components/base/Button.vue'
import Toast from '@/components/base/Toast.vue'
import CategoryTree from '@/components/CategoryTree.vue'
import SearchBar from '@/components/SearchBar.vue'

/** 1024px 以下自动折叠侧边栏，与设计规范的断点一致 */
const COLLAPSE_QUERY = '(max-width: 1024px)'

const route = useRoute()
const store = useDesignsStore()
const ui = useUiStore()
const toast = useToastStore()

const exporting = ref(false)

async function exportAll(): Promise<void> {
  if (exporting.value) {
    return
  }
  exporting.value = true
  try {
    const blob = await api.exportAll()
    saveBlob(blob, `design-library-${new Date().toISOString().slice(0, 10)}.zip`)
    toast.push('已开始导出全部条目')
  } catch (error) {
    toast.push(error instanceof Error ? error.message : '导出失败', 'error')
  } finally {
    exporting.value = false
  }
}

/** 编辑页占满整宽，主页才显示侧边栏与搜索 */
const libraryMode = computed(() => route.meta.hideSidebar !== true)

const media = window.matchMedia(COLLAPSE_QUERY)

function handleMediaChange(event: MediaQueryListEvent): void {
  ui.setSidebarCollapsed(event.matches)
}

onMounted(() => {
  if (media.matches) {
    ui.setSidebarCollapsed(true)
  }
  media.addEventListener('change', handleMediaChange)
})

onBeforeUnmount(() => {
  media.removeEventListener('change', handleMediaChange)
})
</script>

<template>
  <div class="app-shell">
    <header class="app-header">
      <button
        v-if="libraryMode"
        class="app-header__toggle"
        type="button"
        :aria-label="ui.sidebarCollapsed ? '展开侧边栏' : '收起侧边栏'"
        :aria-expanded="!ui.sidebarCollapsed"
        @click="ui.toggleSidebar()"
      >
        <span aria-hidden="true">☰</span>
      </button>

      <RouterLink to="/" class="app-header__brand">Design Library</RouterLink>
      <span class="app-header__subtitle">设计素材库</span>

      <div v-if="libraryMode" class="app-header__tools">
        <div class="app-header__search">
          <SearchBar v-model="store.keyword" />
        </div>
        <Button variant="secondary" :disabled="exporting" @click="exportAll">
          {{ exporting ? '导出中…' : '导出全部' }}
        </Button>
        <RouterLink to="/editor">
          <Button>新建条目</Button>
        </RouterLink>
      </div>
    </header>

    <div class="app-body">
      <aside v-if="libraryMode" class="app-sidebar" :class="{ 'app-sidebar--collapsed': ui.sidebarCollapsed }">
        <CategoryTree :collapsed="ui.sidebarCollapsed" />
        <RouterLink to="/about" class="app-sidebar__link app-sidebar__link--about">
          <span class="app-sidebar__link-mark" aria-hidden="true">?</span>
          <span class="app-sidebar__link-text">使用说明</span>
        </RouterLink>
        <RouterLink to="/trash" class="app-sidebar__link app-sidebar__trash">
          <span class="app-sidebar__link-mark" aria-hidden="true">回</span>
          <span class="app-sidebar__link-text">回收站</span>
        </RouterLink>
      </aside>

      <main class="app-main">
        <RouterView />
      </main>
    </div>

    <Toast />
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100%;
}

.app-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 10px;
  height: var(--header-height);
  padding: 0 16px 0 12px;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

.app-header__toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  color: var(--color-text-secondary);
  background: transparent;
  border: 0;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.app-header__toggle:hover {
  color: var(--color-text);
  background: var(--color-surface-hover);
}

.app-header__brand {
  font-size: 16px;
  font-weight: 600;
}

.app-header__subtitle {
  font-size: 12px;
  color: var(--color-text-tertiary);
}

.app-header__tools {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
  min-width: 0;
}

.app-header__search {
  flex: 0 1 320px;
  min-width: 120px;
}

.app-body {
  display: flex;
  flex: 1;
  align-items: stretch;
}

.app-sidebar {
  display: flex;
  flex-direction: column;
  flex: none;
  width: var(--sidebar-width);
  background: var(--color-surface);
  border-right: 1px solid var(--color-border);
  position: sticky;
  top: var(--header-height);
  align-self: flex-start;
  max-height: calc(100vh - var(--header-height));
  overflow-y: auto;
  transition: width 150ms ease;
}

.app-sidebar--collapsed {
  width: 64px;
}

/* 底部入口：使用说明与回收站共用一组样式，靠 margin-top 推到侧边栏底部 */
.app-sidebar__link {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 18px;
  font-size: 13px;
  color: var(--color-text-secondary);
}

.app-sidebar__link:hover {
  color: var(--color-primary);
  background: var(--color-surface-hover);
}

.app-sidebar__link-mark {
  flex: none;
  width: 20px;
  font-size: 12px;
  text-align: center;
}

/* 说明入口把整组推到底部，回收站紧随其后 */
.app-sidebar__link--about {
  margin-top: auto;
  border-top: 1px solid var(--color-border);
}

.app-sidebar--collapsed .app-sidebar__link {
  justify-content: center;
  padding: 0;
}

.app-sidebar--collapsed .app-sidebar__link-text {
  display: none;
}

.app-main {
  flex: 1;
  min-width: 0;
  padding: 24px;
}

@media (max-width: 768px) {
  /* 窄屏侧边栏变为横向分类条，折叠按钮无意义，隐藏避免死控件 */
  .app-header__toggle {
    display: none;
  }

  .app-header {
    gap: 8px;
    padding: 0 12px;
  }

  .app-header__subtitle {
    display: none;
  }

  .app-header__search {
    flex: 1;
    min-width: 0;
  }

  .app-body {
    flex-direction: column;
  }

  .app-sidebar {
    flex-direction: row;
    align-items: center;
    align-self: stretch;
    width: 100%;
    position: static;
    max-height: none;
    border-right: 0;
    border-bottom: 1px solid var(--color-border);
  }

  .app-sidebar--collapsed {
    width: 100%;
  }

  .app-sidebar :deep(.category-tree) {
    flex: 1;
    min-width: 0;
  }

  /* 窄屏横排：底部入口变成一排等宽图标按钮 */
  .app-sidebar__link {
    flex: none;
    justify-content: center;
    width: 44px;
    height: 48px;
    margin-top: 0;
    padding: 0;
    border-top: 0;
    border-left: 1px solid var(--color-border);
  }

  .app-sidebar__link--about {
    border-top: 0;
  }

  .app-sidebar__link-text {
    display: none;
  }

  .app-main {
    padding: 16px;
  }
}

@media (max-width: 640px) {
  .app-header {
    flex-wrap: wrap;
    height: auto;
    min-height: var(--header-height);
    padding: 8px 12px;
    row-gap: 8px;
  }

  .app-header__tools {
    flex: 1 0 100%;
    width: 100%;
    margin-left: 0;
  }

  .app-header__search {
    flex: 1 1 auto;
  }

  .app-header__tools :deep(.button) {
    padding-inline: 10px;
    white-space: nowrap;
  }

  .app-main {
    padding: 12px;
  }
}
</style>
