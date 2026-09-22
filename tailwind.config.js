/** @type {import('tailwindcss').Config} */
import projectConfig from './project.config.js'

const isProductionBuild = process.env.NODE_ENV === 'production'

export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  important: `.${projectConfig.wrapperClass}`,
  corePlugins: {
    // 本地预览使用完整 Preflight 对齐宿主；生产 UMD 保持隔离，不输出全局 Reset。
    preflight: !isProductionBuild,
  },
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [],
}
