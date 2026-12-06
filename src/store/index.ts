import { configureStore } from '@reduxjs/toolkit'
import { filterReducer } from '@/features/catalog-filter/model/filterSlice'
import usersReducer from '@/entities/user/model/usersSlice'
import authReducer from '@/features/auth/model/authSlice'
import favoritesReducer from '@/features/favorites/model/favoritesSlice'

export const store = configureStore({
  reducer: {
    filters: filterReducer,
    users: usersReducer,
    auth: authReducer,
    favorites: favoritesReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
