import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PublicUser } from '@/shared/types'
import { loadUsers } from './loadUsers'

interface UsersState {
  users: PublicUser[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: UsersState = {
  users: [],
  status: 'idle',
  error: null,
}

/**
 * Загружает пользователей и удаляет пароли
 * перед сохранением данных в Redux.
 */
export const fetchUsers = createAsyncThunk<PublicUser[], void, { rejectValue: string }>(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const users = await loadUsers()

      return users.map((user) => {
        const { password, ...publicUser } = user
        void password

        return publicUser
      })
    } catch {
      return rejectWithValue('Не удалось загрузить пользователей')
    }
  },
)

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.users = action.payload
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? 'Не удалось загрузить пользователей'
      })
  },
})

export default usersSlice.reducer
