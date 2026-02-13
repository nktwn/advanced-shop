import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { productsApi } from './api/productsApi'
import type { Product } from '../../shared/types/models'

interface ProductsState {
  items: Product[]
  selected: Product | null
  status: 'idle' | 'loading' | 'failed'
  error: string | null
}

const initialState: ProductsState = {
  items: [],
  selected: null,
  status: 'idle',
  error: null,
}

export const fetchProductsThunk = createAsyncThunk<Product[]>('products/fetchAll', async () =>
  productsApi.fetchProducts(),
)

export const fetchProductByIdThunk = createAsyncThunk<Product, string>(
  'products/fetchById',
  async (id, thunkApi) => {
    try {
      return await productsApi.fetchProductById(id)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch product'
      return thunkApi.rejectWithValue(message)
    }
  },
)

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsThunk.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchProductsThunk.fulfilled, (state, action) => {
        state.status = 'idle'
        state.items = action.payload
      })
      .addCase(fetchProductsThunk.rejected, (state, action) => {
        state.status = 'failed'
        state.error = (action.payload as string) ?? 'Failed to load products'
      })
      .addCase(fetchProductByIdThunk.fulfilled, (state, action) => {
        state.selected = action.payload
      })
  },
})

export const productsReducer = productsSlice.reducer
