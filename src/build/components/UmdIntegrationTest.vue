<template>
  <div :class="{ dark: isDark }">
    <main class="m-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 md:p-6">
      <div class="mx-auto max-w-4xl space-y-6">
        <header class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div class="min-w-0">
            <p class="inline-flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span class="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              UMD 集成示例 · 组件已就绪
            </p>
            <h1 class="mt-2 text-2xl font-semibold">组件加载与主题切换</h1>
            <p class="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              从加载到交互，直观检查一个业务组件接入宿主后的关键环节。切换主题和状态，观察页面如何响应。
            </p>
          </div>
          <button
            type="button"
            class="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] px-4 text-sm font-medium text-white transition-colors duration-200 hover:bg-[var(--color-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
            @click="emit('toggle-theme')"
          >
            <i class="fas" :class="isDark ? 'fa-sun' : 'fa-moon'" aria-hidden="true" />
            切换为{{ isDark ? '亮色' : '暗色' }}模式
          </button>
        </header>

        <section class="grid grid-cols-1 gap-4 md:grid-cols-3" aria-label="集成能力">
          <article class="min-w-0 rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950">
            <div class="flex items-start justify-between gap-3">
              <span class="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300" aria-hidden="true">
                <i class="fas fa-check-circle" />
              </span>
              <span class="rounded-md bg-white px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-slate-900 dark:text-emerald-300">已连接</span>
            </div>
            <h2 class="mt-4 text-base font-semibold">UMD 加载</h2>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">正式导出已注册，组件内容由独立 wrapper 承载。</p>
            <p class="mt-4 border-t border-emerald-200 pt-3 text-xs text-emerald-800 dark:border-emerald-900 dark:text-emerald-300">检查点：注册 · 样式隔离</p>
          </article>

          <article class="min-w-0 rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950">
            <div class="flex items-start justify-between gap-3">
              <span class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" aria-hidden="true">
                <i class="fas fa-arrows-left-right" />
              </span>
              <span class="rounded-md bg-white px-2 py-1 text-xs font-medium text-blue-700 dark:bg-slate-900 dark:text-blue-300">双向协作</span>
            </div>
            <h2 class="mt-4 text-base font-semibold">Props 与 Events</h2>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">宿主传入主题；按钮触发事件，由宿主决定新的主题。</p>
            <p class="mt-4 border-t border-blue-200 pt-3 text-xs text-blue-800 dark:border-blue-900 dark:text-blue-300">检查点：参数传入 · 事件透传</p>
          </article>

          <article class="min-w-0 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
            <div class="flex items-start justify-between gap-3">
              <span class="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary-bg)] text-[var(--color-primary)]" aria-hidden="true">
                <i class="fas" :class="isDark ? 'fa-moon' : 'fa-sun'" />
              </span>
              <span class="rounded-md border border-slate-200 px-2 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300">实时状态</span>
            </div>
            <h2 class="mt-4 text-base font-semibold">当前主题</h2>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">当前使用{{ isDark ? '暗色' : '亮色' }}模式，切换后卡片和状态区域会同步更新。</p>
            <p class="mt-4 border-t border-slate-200 pt-3 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300">检查点：主题同步 · 变量继承</p>
          </article>
        </section>

        <section class="grid grid-cols-1 gap-4 md:grid-cols-2" aria-label="接入说明">
          <div class="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900 md:p-6">
            <h2 class="text-lg font-semibold">接入流程</h2>
            <ol class="mt-4 space-y-4 text-sm">
              <li class="flex gap-3"><span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--color-primary-bg)] font-semibold text-[var(--color-primary)]">1</span><span class="min-w-0 text-slate-600 dark:text-slate-300">宿主提供 Vue、ECharts 与 Bridge，并加载 UMD 文件。</span></li>
              <li class="flex gap-3"><span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--color-primary-bg)] font-semibold text-[var(--color-primary)]">2</span><span class="min-w-0 text-slate-600 dark:text-slate-300">通过组件库的安装方法注册正式导出的组件。</span></li>
              <li class="flex gap-3"><span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--color-primary-bg)] font-semibold text-[var(--color-primary)]">3</span><span class="min-w-0 text-slate-600 dark:text-slate-300">传入主题参数，并监听组件发出的切换事件。</span></li>
            </ol>
          </div>
          <div class="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900 md:p-6">
            <h2 class="text-lg font-semibold">当前交互</h2>
            <dl class="mt-4 space-y-3 text-sm">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-700"><dt class="text-slate-600 dark:text-slate-300">主题参数</dt><dd class="font-medium">{{ theme }}</dd></div>
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-700"><dt class="text-slate-600 dark:text-slate-300">主题事件</dt><dd class="font-medium">toggle-theme</dd></div>
              <div class="flex flex-wrap items-center justify-between gap-2"><dt class="text-slate-600 dark:text-slate-300">预览状态</dt><dd class="font-medium">{{ currentPreviewLabel }}</dd></div>
            </dl>
          </div>
        </section>

        <section class="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900 md:p-6">
          <h2 class="text-lg font-semibold">状态预览</h2>
          <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">选择状态，检查加载、空数据和错误提示。</p>
          <div class="mt-4 flex flex-wrap gap-2" role="group" aria-label="选择预览状态">
            <button
              v-for="option in previewOptions"
              :key="option.value"
              type="button"
              :aria-pressed="previewState === option.value"
              class="h-9 rounded-md border px-3 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-50"
              :class="previewState === option.value
                ? 'border-[var(--color-primary)] bg-[var(--color-primary-bg)] text-slate-900 dark:text-slate-100'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'"
              @click="previewState = option.value"
            >
              {{ option.label }}
            </button>
          </div>

          <div
            class="mt-4 rounded-lg border p-4 text-sm"
            :class="{
              'border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950': previewState === 'ready',
              'border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950': previewState === 'loading',
              'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-950': previewState === 'empty',
              'border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950': previewState === 'error',
            }"
            role="status"
            aria-live="polite"
          >
            <p v-if="previewState === 'loading'" class="text-blue-800 dark:text-blue-300"><i class="fas fa-spinner mr-2" aria-hidden="true" />正在加载示例数据…</p>
            <p v-else-if="previewState === 'empty'" class="text-slate-600 dark:text-slate-300"><i class="fas fa-inbox mr-2" aria-hidden="true" />暂无可展示的数据。</p>
            <p v-else-if="previewState === 'error'" class="text-red-700 dark:text-red-300"><i class="fas fa-circle-exclamation mr-2" aria-hidden="true" />示例数据加载失败，请重试。</p>
            <p v-else class="text-emerald-700 dark:text-emerald-300"><i class="fas fa-circle-check mr-2" aria-hidden="true" />组件已就绪，主题事件可以正常发送给宿主。</p>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Manifest } from '@/build/types'

export interface Props {
  theme?: 'light' | 'dark'
}

type PreviewState = 'ready' | 'loading' | 'empty' | 'error'

const props = withDefaults(defineProps<Props>(), {
  theme: 'light',
})
const emit = defineEmits<{ 'toggle-theme': [] }>()

const isDark = computed(() => props.theme === 'dark')
const previewState = ref<PreviewState>('ready')
const previewOptions: { value: PreviewState; label: string }[] = [
  { value: 'ready', label: '已就绪' },
  { value: 'loading', label: '加载中' },
  { value: 'empty', label: '空数据' },
  { value: 'error', label: '错误' },
]
const currentPreviewLabel = computed(() => previewOptions.find(option => option.value === previewState.value)?.label ?? '')

const manifest: Manifest = {
  name: 'UmdIntegrationTest',
  type: 'component',
  description: '验证 UMD 加载、事件透传、主题切换与状态展示的示例组件。',
  version: '0.1.0',
  author: 'Kivii UMD Team',
}

defineExpose({ manifest })
</script>
