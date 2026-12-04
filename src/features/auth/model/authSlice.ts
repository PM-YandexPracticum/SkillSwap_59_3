import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { loadUsers } from '@/entities/user/model/loadUsers'
import { setUser, clearUsers } from '@/entities/user/model/usersSlice'
import type { User } from '@/shared/types'
import { saveAuthSession, clearAuthSession, getAuthSession } from './authUtils'

interface LoginCredentials {
  email: string
  password: string
}

interface AuthState {
  currentUserId: string | null
  status: 'idle' | 'loading' | 'authenticated' | 'unauthenticated' | 'failed'
  error: string | null
}

const initialState: AuthState = {
  currentUserId: null,
  status: 'idle',
  error: null,
}

const INVALID_CREDENTIALS =
  'Email или пароль введён неверно. Пожалуйста, проверьте правильность введённых данных'

function toPublicUser(user: User) {
  const { password, ...publicUser } = user
  void password

  return publicUser
}

export const login = createAsyncThunk<
  string,
  LoginCredentials,
  { rejectValue: string }
>(
  'auth/login',
  async ({ email, password }, { rejectWithValue, dispatch }) => {
    try {
      const users = await loadUsers()

      const user = users.find(
        (item) =>
          item.email.toLowerCase() === email.trim().toLowerCase() &&
          item.password === password,
      )

      if (!user) {
        return rejectWithValue(INVALID_CREDENTIALS)
      }

      saveAuthSession(user.id)
      dispatch(setUser(toPublicUser(user)))

      return user.id
    } catch {
      return rejectWithValue('Не удалось загрузить пользователей')
    }
  },
)

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { dispatch }) => {
    clearAuthSession()
    dispatch(clearUsers())
  },
)

export const initializeAuth = createAsyncThunk<
  string | null,
  void,
  { rejectValue: string }
>(
  'auth/initialize',
  async (_, { rejectWithValue, dispatch }) => {
    try {
      const session = getAuthSession()

      if (!session) {
        return null
      }

      const users = await loadUsers()
      const user = users.find((item) => item.id === session.id)

      if (!user) {
        clearAuthSession()
        return null
      }

      dispatch(setUser(toPublicUser(user)))

      return user.id
    } catch {
      return rejectWithValue('Не удалось загрузить пользователей')
    }
  },
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCurrentUserId: (state, action: PayloadAction<string | null>) => {
      state.currentUserId = action.payload
      state.status = action.payload ? 'authenticated' : 'unauthenticated'
      state.error = null
    },
    setAuthLoading: (state) => {
      state.status = 'loading'
      state.error = null
    },
    setAuthError: (state, action: PayloadAction<string>) => {
      state.status = 'failed'
      state.error = action.payload
    },
    clearAuthError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.currentUserId = action.payload
        state.status = 'authenticated'
        state.error = null
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? INVALID_CREDENTIALS
      })
      .addCase(initializeAuth.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(initializeAuth.fulfilled, (state, action) => {
        state.currentUserId = action.payload
        state.status = action.payload ? 'authenticated' : 'unauthenticated'
        state.error = null
      })
      .addCase(initializeAuth.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? 'Не удалось загрузить пользователей'
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.currentUserId = null
        state.status = 'unauthenticated'
        state.error = null
      })
  },
})

export const { setCurrentUserId, setAuthLoading, setAuthError, clearAuthError } = authSlice.actions

export default authSlice.reducer