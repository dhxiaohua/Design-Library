<script setup lang="ts">
import { RouterLink } from 'vue-router'
import TrashPanel from '@/components/TrashPanel.vue'
</script>

<template>
  <section class="trash-view">
    <header class="trash-view__header">
      <div class="trash-view__heading">
        <h1 class="trash-view__title">回收站</h1>
        <RouterLink to="/" class="trash-view__back">返回全部条目</RouterLink>
      </div>
    </header>

    <TrashPanel />
  </section>
</template>

<style scoped>
.trash-view {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.trash-view__heading {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.trash-view__title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}

.trash-view__back {
  font-size: 12px;
  color: var(--color-primary);
}

.trash-view__back:hover {
  text-decoration: underline;
}
</style>
