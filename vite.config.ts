import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: [
        'src/features/auth/authSlice.ts',
        'src/features/auth/api/authApi.ts',
        'src/features/cart/cartSlice.ts',
        'src/features/checkout/api.ts',
        'src/features/checkout/hooks/useAsyncValidation.ts',
        'src/features/products/productsSlice.ts',
        'src/features/products/api/productsApi.ts',
        'src/shared/storage/localStorage.ts',
        'src/shared/components/ProtectedRoute.tsx',
      ],
      thresholds: {
        lines: 75,
        statements: 75,
        branches: 70,
        functions: 75,
      },
    },
  },
})
