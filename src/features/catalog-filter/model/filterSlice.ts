import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type SkillType = 'all' | 'learn' | 'teach'
export type GenderType = 'all' | 'male' | 'female'

export interface FilterState {
  skillType: SkillType
  gender: GenderType
  cities: string[]
  categories: string[]
}

const initialState: FilterState = {
  skillType: 'all',
  gender: 'all',
  cities: [],
  categories: [],
}

const filterSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSkillType(state, action: PayloadAction<SkillType>) {
      state.skillType = action.payload
    },
    setGender(state, action: PayloadAction<GenderType>) {
      state.gender = action.payload
    },
    toggleCity(state, action: PayloadAction<string>) {
      const city = action.payload
      state.cities = state.cities.includes(city)
        ? state.cities.filter((c) => c !== city)
        : [...state.cities, city]
    },
    toggleCategory(state, action: PayloadAction<string>) {
      const id = action.payload
      state.categories = state.categories.includes(id)
        ? state.categories.filter((c) => c !== id)
        : [...state.categories, id]
    },
    resetFilters() {
      return initialState
    },
  },
})

export const { setSkillType, setGender, toggleCity, toggleCategory, resetFilters } =
  filterSlice.actions
export const filterReducer = filterSlice.reducer
