import { configureStore } from '@reduxjs/toolkit'
import { filterReducer } from '@/features/catalog-filter/model/filterSlice'

export const store = configureStore({
  reducer: {
    filters: filterReducer,
    // skills: skillsReducer,
    // auth: authReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch