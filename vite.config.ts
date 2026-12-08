import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// base './' lets the built site work on GitLab Pages sub-paths
export default defineConfig({ base: './', plugins: [vue(), tailwindcss()] })
