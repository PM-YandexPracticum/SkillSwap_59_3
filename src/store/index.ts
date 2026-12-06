import { configureStore } from '@reduxjs/toolkit'
import { filterReducer } from '@/features/catalog-filter/model/filterSlice'
import usersReducer from '@/entities/user/model/usersSlice'
import authReducer from '@/features/auth/model/authSlice'

export const store = configureStore({
  reducer: {
    filters: filterReducer,
    users: usersReducer,
    auth: authReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
