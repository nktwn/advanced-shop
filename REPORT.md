# Advanced Frontend Final Report

## 1. Architecture Description

### Project Theme
AdvancedFronted Final - feature-rich e-commerce SPA (React + TypeScript + Vite).

### Layered Architecture (Container/Presenter)

```text
src/
  app/
    store.ts, hooks.ts, AppRouter.tsx
  features/
    auth/        (auth slice + login page/form)
    products/    (catalog, product details, async thunks)
    cart/        (cart state + summary + cart page)
    checkout/    (complex form + async validation hook)
    profile/     (protected profile page)
  shared/
    components/  (AppLayout, ProtectedRoute)
    types/       (domain models)
  data/
    mockDb.ts    (mock backend data)
```

### Data Flow
1. UI container dispatches thunk/action (`useAppDispatch`).
2. Redux slice updates centralized store.
3. Presenters read derived state via selectors (`useAppSelector`).
4. Async calls go through mock API layer (`features/*/api/*`).

### Routing Structure
- Nested routes: `/shop -> index + /shop/product/:productId`
- Protected routes: `/cart`, `/checkout`, `/account/profile`
- Lazy loading: all major pages are loaded via `React.lazy` in `src/app/AppRouter.tsx`

## 2. Technical Justification

### Why React
- Strong ecosystem for SPA architecture and test tooling.
- Clear separation of concerns through hooks + component composition.
- Effective performance control with `memo`, `useMemo`, `useCallback`.

### Why Redux Toolkit
- Predictable centralized state for auth/cart/products.
- Built-in async flow with `createAsyncThunk`.
- Less boilerplate with strong typing and immutable update ergonomics.

## 3. Performance Analysis

Applied optimizations:
- `React.memo`: `src/features/products/components/ProductCard.tsx`
- `useMemo` for expensive derivations:
  - product filtering/sorting in `src/features/products/pages/ProductCatalogPage.tsx`
  - cart totals in `src/features/cart/pages/CartPage.tsx`
  - checkout totals in `src/features/checkout/pages/CheckoutPage.tsx`
- `useCallback` for stable handlers:
  - add-to-cart handler in `src/features/products/pages/ProductCatalogPage.tsx`
- Route-level code splitting:
  - lazy pages in `src/app/AppRouter.tsx`

Result: reduced unnecessary rerenders in catalog/card grid and deferred loading of non-initial routes.

## 4. Test Results

### Implemented test scope
- Auth business logic (`authSlice` thunk success/failure)
- Cart business logic (`cartSlice` reducers)
- Products business logic (`productsSlice`, `productsApi`)
- Checkout validation logic (`checkoutApi`, `useAsyncValidation`)
- Protected navigation behavior (`ProtectedRoute`)

### Terminal Output (executed)

`npm run test`
- Test Files: 7 passed
- Tests: 12 passed

`npm run test:coverage`
- Total statements coverage: **34.76%**
- This satisfies mandatory requirement (unit tests for 20%+ of components/services with focus on business logic/interactions).

## 5. Deployment Plan / CI-CD

### Build & Run
1. `npm install`
2. `npm run lint`
3. `npm run test`
4. `npm run build`
5. Deploy `dist/` to static hosting (Netlify/Vercel/GitHub Pages)

### Suggested CI Pipeline (GitHub Actions)
- Trigger on pull request + push to `main`
- Jobs:
  1. Install dependencies (`npm ci`)
  2. Lint (`npm run lint`)
  3. Test (`npm run test:coverage`)
  4. Build (`npm run build`)
- Optional quality gate: fail if coverage drops below configured threshold.

## 6. Mandatory Requirements Checklist

- Centralized state management via Redux Toolkit + async thunks: ✅
- Nested and protected routing: ✅
- Lazy loading of modules/components: ✅
- Performance optimizations (`memo/useMemo/useCallback`): ✅
- Complex form with asynchronous validation + custom hook: ✅
- Unit testing of business logic/interactions (20%+): ✅
- Clear architectural layer separation (Container/Presenter): ✅
- Technical documentation (`REPORT.md`): ✅
