import * as Vue from 'vue'
import { createApp } from 'vue'
import App from '@/dev/App.vue'
import '@/dev/host-preview.css'

// 本地预览与宿主一样由 UMD 通过 window.Vue 使用外部 Vue。
;(window as typeof window & { Vue?: typeof Vue }).Vue = Vue

// 创建 Vue 应用
const app = createApp(App)

// 挂载应用
app.mount('#app')
