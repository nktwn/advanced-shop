import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { authApi } from './api/authApi'
import type { LoginCredentials, RegisterCredentials, User } from '../../shared/types/models'
import { clearAuthSession, getAuthSession, saveAuthSession } from '../../shared/storage/localStorage'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  status: 'idle' | 'loading' | 'failed'
  error: string | null
}

const initialUser = getAuthSession()

const initialState: AuthState = {
  user: initialUser,
  isAuthenticated: Boolean(initialUser),
  status: 'idle',
  error: null,
}

export const loginThunk = createAsyncThunk<User, LoginCredentials, { rejectValue: string }>(
  'auth/login',
  async (credentials, thunkApi) => {
    try {
      return await authApi.login(credentials)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Login failed'
      return thunkApi.rejectWithValue(message)
    }
  },
)

export const registerThunk = createAsyncThunk<User, RegisterCredentials, { rejectValue: string }>(
  'auth/register',
  async (payload, thunkApi) => {
    try {
      return await authApi.register(payload)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Registration failed'
      return thunkApi.rejectWithValue(message)
    }
  },
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null
      state.isAuthenticated = false
      state.status = 'idle'
      state.error = null
      clearAuthSession()
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.status = 'idle'
        state.user = action.payload
        state.isAuthenticated = true
        saveAuthSession(action.payload)
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.status = 'failed'
        state.isAuthenticated = false
        state.error = (action.payload as string) ?? 'Login failed'
      })
      .addCase(registerThunk.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        state.status = 'idle'
        state.user = action.payload
        state.isAuthenticated = true
        saveAuthSession(action.payload)
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.status = 'failed'
        state.isAuthenticated = false
        state.error = (action.payload as string) ?? 'Registration failed'
      })
  },
})

export const { logout } = authSlice.actions
export const authReducer = authSlice.reducer
