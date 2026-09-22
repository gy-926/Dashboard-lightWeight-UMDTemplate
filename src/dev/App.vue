<template>
  <component
    :is="component"
    v-if="component"
    :theme="theme"
    @toggle-theme="toggleTheme"
  />
  <div
    v-else
    class="p-6 text-sm text-slate-600"
  >
    {{ errorMessage || '正在加载本地 UMD 构建产物…' }}
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, shallowRef, type Component } from 'vue'

interface UmdLibrary {
  UmdIntegrationTest?: Component
}

declare global {
  interface Window {
    vueComponent3?: UmdLibrary
  }
}

const component = shallowRef<Component>()
const errorMessage = shallowRef('')
const theme = ref<'light' | 'dark'>('light')

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}

const loadUmd = () =>
  new Promise<UmdLibrary>((resolve, reject) => {
    if (window.vueComponent3) {
      resolve(window.vueComponent3)
      return
    }

    const existingStyles = new Set(document.head.querySelectorAll('style'))
    const script = document.createElement('script')
    script.src = `/dist/vue-component-test.umd.js?preview=${Date.now()}`
    script.onload = () => {
      // 与宿主加载器保持一致：让 UMD CSS 位于宿主预览样式之前。
      const previewStyle = Array.from(existingStyles).find(style => style.parentNode === document.head)
      if (previewStyle) {
        for (const style of document.head.querySelectorAll('style')) {
          if (!existingStyles.has(style)) {
            document.head.insertBefore(style, previewStyle)
          }
        }
      }
      if (window.vueComponent3) {
        resolve(window.vueComponent3)
        return
      }
      reject(new Error('UMD 已加载，但未找到 window.vueComponent3'))
    }
    script.onerror = () => reject(new Error('本地 UMD 构建产物加载失败，请先执行 pnpm build'))
    document.head.appendChild(script)
  })

onMounted(async () => {
  try {
    const library = await loadUmd()
    if (!library.UmdIntegrationTest) {
      throw new Error('UMD 未导出 UmdIntegrationTest 组件')
    }
    component.value = library.UmdIntegrationTest
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : '本地 UMD 加载失败'
  }
})
</script>
