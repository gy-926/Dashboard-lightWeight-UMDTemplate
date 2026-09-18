<template>
  <div :class="{ dark: currentTheme === 'dark' }">
    <div class="min-h-screen bg-slate-50 p-4 dark:bg-slate-950 md:p-6">
      <UmdIntegrationTest
        :theme="currentTheme"
        @toggle-theme="toggleTheme"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 开发环境也走正式 UMD 导出链路，确保包装器行为与交付产物一致
import { UmdIntegrationTest } from '@/build'

const currentTheme = ref<'light' | 'dark'>('light')

const toggleTheme = (): void => {
  currentTheme.value = currentTheme.value === 'light' ? 'dark' : 'light'
}
</script>
