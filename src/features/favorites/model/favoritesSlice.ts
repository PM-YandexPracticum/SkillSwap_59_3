import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface FavoritesState {
  userIds: string[]
}

const initialState: FavoritesState = { userIds: [] }

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    setFavoriteIds: (state, action: PayloadAction<string[]>) => {
      state.userIds = [...new Set(action.payload)]
    },
    clearFavorites: (state) => {
      state.userIds = []
    },
  },
})

export const { setFavoriteIds, clearFavorites } = favoritesSlice.actions
export default favoritesSlice.reducer
