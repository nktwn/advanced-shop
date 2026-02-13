import { configureStore } from '@reduxjs/toolkit'
import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { authReducer } from '../../../features/auth/authSlice'
import { cartReducer } from '../../../features/cart/cartSlice'
import { productsReducer } from '../../../features/products/productsSlice'
import { ProtectedRoute } from '../ProtectedRoute'

function createTestStore(isAuthenticated: boolean) {
  return configureStore({
    reducer: {
      auth: authReducer,
      cart: cartReducer,
      products: productsReducer,
    },
    preloadedState: {
      auth: {
        user: isAuthenticated ? { id: '1', name: 'User', email: 'nurkhat@example.com' } : null,
        isAuthenticated,
        status: 'idle' as const,
        error: null,
      },
      cart: { items: [] },
      products: { items: [], selected: null, status: 'idle' as const, error: null },
    },
  })
}

describe('ProtectedRoute', () => {
  it('redirects unauthenticated users to login page', () => {
    const store = createTestStore(false)

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/private']}>
          <Routes>
            <Route element={<ProtectedRoute />}>
              <Route path="/private" element={<div>Private content</div>} />
            </Route>
            <Route path="/account/login" element={<div>Login page</div>} />
          </Routes>
        </MemoryRouter>
      </Provider>,
    )

    expect(screen.getByText('Login page')).toBeInTheDocument()
  })

  it('renders private content for authenticated users', () => {
    const store = createTestStore(true)

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/private']}>
          <Routes>
            <Route element={<ProtectedRoute />}>
              <Route path="/private" element={<div>Private content</div>} />
            </Route>
            <Route path="/account/login" element={<div>Login page</div>} />
          </Routes>
        </MemoryRouter>
      </Provider>,
    )

    expect(screen.getByText('Private content')).toBeInTheDocument()
  })
})
