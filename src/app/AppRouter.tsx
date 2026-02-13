import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '../shared/components/AppLayout'
import { ProtectedRoute } from '../shared/components/ProtectedRoute'

const ShopLayout = lazy(() => import('../features/products/pages/ShopLayout'))
const ProductCatalogPage = lazy(() => import('../features/products/pages/ProductCatalogPage'))
const ProductDetailsPage = lazy(() => import('../features/products/pages/ProductDetailsPage'))
const LoginPage = lazy(() => import('../features/auth/pages/LoginPage'))
const RegisterPage = lazy(() => import('../features/auth/pages/RegisterPage'))
const ProfilePage = lazy(() => import('../features/profile/pages/ProfilePage'))
const OrderHistoryPage = lazy(() => import('../features/orders/pages/OrderHistoryPage'))
const CartPage = lazy(() => import('../features/cart/pages/CartPage'))
const CheckoutPage = lazy(() => import('../features/checkout/pages/CheckoutPage'))
const NotFoundPage = lazy(() => import('../features/common/pages/NotFoundPage'))

export function AppRouter() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Navigate to="/shop" replace />} />

          <Route path="shop" element={<ShopLayout />}>
            <Route index element={<ProductCatalogPage />} />
            <Route path="product/:productId" element={<ProductDetailsPage />} />
          </Route>

          <Route path="account">
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="profile" element={<ProfilePage />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="cart" element={<CartPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="orders" element={<OrderHistoryPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
