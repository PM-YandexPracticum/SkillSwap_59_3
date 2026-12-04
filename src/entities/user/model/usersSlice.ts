import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { PublicUser, User } from '@/shared/types'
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

function toPublicUser(user: User): PublicUser {
  const { password, ...publicUser } = user
  void password

  return publicUser
}

export const fetchUsers = createAsyncThunk<PublicUser[], void, { rejectValue: string }>(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const users = await loadUsers()
      return users.map(toPublicUser)
    } catch {
      return rejectWithValue('Не удалось загрузить пользователей')
    }
  },
)

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<PublicUser>) => {
      const existingIndex = state.users.findIndex(
        (user) => user.id === action.payload.id,
      )

      if (existingIndex >= 0) {
        state.users[existingIndex] = action.payload
      } else {
        state.users.push(action.payload)
      }
    },
    clearUsers: (state) => {
      state.users = []
    },
  },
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

export const { setUser, clearUsers } = usersSlice.actions

export default usersSlice.reducer
