import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { PublicUser, User } from '@/shared/types'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'
import { loadUsers } from './loadUsers'
import { setFavoriteIds } from '@/features/favorites/model/favoritesSlice'
import type { RootState } from '@/store'

interface UsersState {
  users: PublicUser[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

interface ToggleLikePayload {
  currentUserId: string
  targetUserId: string
  liked: boolean
}

const initialState: UsersState = { users: [], status: 'idle', error: null }

function toPublicUser(user: User): PublicUser {
  const publicUser = { ...user } as PublicUser
  delete (publicUser as Partial<User>).password
  return publicUser
}

export const fetchUsers = createAsyncThunk<PublicUser[], void, { rejectValue: string }>(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      return (await loadUsers()).map(toPublicUser)
    } catch {
      return rejectWithValue('Не удалось загрузить пользователей')
    }
  },
)

function persistLikeChanges(currentUser: PublicUser, targetUser: PublicUser) {
  const key = LOCAL_STORAGE_KEYS.USER_PROFILE_OVERRIDES
  const raw = localStorage.getItem(key)
  const stored: Array<Record<string, unknown> & { id: string }> = raw ? JSON.parse(raw) : []
  const updates = [currentUser, targetUser]

  updates.forEach((user) => {
    const index = stored.findIndex((item) => item.id === user.id)
    const likeFields = {
      id: user.id,
      likedUserIds: user.likedUserIds,
      likedByUserIds: user.likedByUserIds,
    }

    if (index >= 0) stored[index] = { ...stored[index], ...likeFields }
    else stored.push(likeFields)
  })

  localStorage.setItem(key, JSON.stringify(stored))
}

export const toggleUserLike = createAsyncThunk<
  ToggleLikePayload,
  { targetUserId: string },
  { state: RootState; rejectValue: string }
>('users/toggleLike', async ({ targetUserId }, { getState, dispatch, rejectWithValue }) => {
  const { currentUserId } = getState().auth
  const users = getState().users.users
  if (!currentUserId) return rejectWithValue('Необходимо войти в аккаунт')

  const currentUser = users.find((user) => user.id === currentUserId)
  const targetUser = users.find((user) => user.id === targetUserId)
  if (!currentUser || !targetUser || currentUserId === targetUserId) {
    return rejectWithValue('Не удалось обновить избранное')
  }

  const liked = !currentUser.likedUserIds.includes(targetUserId)
  const updatedCurrent: PublicUser = {
    ...currentUser,
    likedUserIds: liked
      ? [...currentUser.likedUserIds, targetUserId]
      : currentUser.likedUserIds.filter((id) => id !== targetUserId),
  }
  const updatedTarget: PublicUser = {
    ...targetUser,
    likedByUserIds: liked
      ? [...targetUser.likedByUserIds, currentUserId]
      : targetUser.likedByUserIds.filter((id) => id !== currentUserId),
  }

  try {
    persistLikeChanges(updatedCurrent, updatedTarget)
  } catch {
    return rejectWithValue('Не удалось сохранить изменения избранного')
  }

  dispatch(setFavoriteIds(updatedCurrent.likedUserIds))
  return { currentUserId, targetUserId, liked }
})

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<PublicUser>) => {
      const index = state.users.findIndex((user) => user.id === action.payload.id)
      if (index >= 0) state.users[index] = action.payload
      else state.users.push(action.payload)
    },
    clearUsers: (state) => { state.users = [] },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { state.status = 'loading'; state.error = null })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.users = action.payload
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? 'Не удалось загрузить пользователей'
      })
      .addCase(toggleUserLike.fulfilled, (state, action) => {
        const { currentUserId, targetUserId, liked } = action.payload
        const currentUser = state.users.find((user) => user.id === currentUserId)
        const targetUser = state.users.find((user) => user.id === targetUserId)
        if (!currentUser || !targetUser) return
        currentUser.likedUserIds = liked
          ? [...currentUser.likedUserIds, targetUserId]
          : currentUser.likedUserIds.filter((id) => id !== targetUserId)
        targetUser.likedByUserIds = liked
          ? [...targetUser.likedByUserIds, currentUserId]
          : targetUser.likedByUserIds.filter((id) => id !== currentUserId)
      })
  },
})

export const { setUser, clearUsers } = usersSlice.actions
export default usersSlice.reducer
