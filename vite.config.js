import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (id.includes('@lottiefiles')) return 'vendor-lottie'
          if (id.includes('framer-motion')) return 'vendor-motion'
          if (id.includes('@mui') || id.includes('@emotion')) return 'vendor-mui'
          if (id.includes('sweetalert2') || id.includes('axios')) return 'vendor-contact'
          if (id.includes('react-router') || id.includes('react-dom') || id.includes('react/')) {
            return 'vendor-react'
          }
        },
      },
    },
  },
})
