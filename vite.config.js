import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/will-you-be-mine/',
  plugins: [react()],
})