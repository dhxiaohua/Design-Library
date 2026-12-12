import { createRouter, createWebHistory } from 'vue-router'
import LibraryView from '@/views/LibraryView.vue'
import EditorView from '@/views/EditorView.vue'
import TrashView from '@/views/TrashView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'library',
      component: LibraryView
    },
    {
      path: '/editor',
      name: 'editor-new',
      component: EditorView,
      meta: { hideSidebar: true }
    },
    {
      path: '/editor/:id',
      name: 'editor-edit',
      component: EditorView,
      meta: { hideSidebar: true }
    },
    {
      path: '/trash',
      name: 'trash',
      component: TrashView,
      meta: { hideSidebar: true }
    }
  ]
})

export default router
