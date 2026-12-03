import { useDispatch, useSelector } from 'react-redux'
import { RemovableChip } from '@/shared/ui/RemovableChip'
import type { RootState } from '@/store'
import {
  setSkillType,
  setGender,
  toggleCity,
  toggleCategory,
} from '@/features/catalog-filter/model/filterSlice'
import styles from './ActiveFilters.module.css'

interface SkillCategory {
  id: string
  name: string
  subcategories: { id: string; name: string }[]
}

interface ActiveFiltersProps {
  categories: SkillCategory[]
}

export function ActiveFilters({ categories }: ActiveFiltersProps) {
  const dispatch = useDispatch()
  const filters = useSelector((state: RootState) => state.filters)

  const activeFilters: { id: string; label: string }[] = []

  if (filters.skillType !== 'all') {
    activeFilters.push({
      id: 'skillType',
      label: filters.skillType === 'learn' ? 'Хочу научиться' : 'Могу научить',
    })
  }

  if (filters.gender !== 'all') {
    activeFilters.push({
      id: 'gender',
      label: filters.gender === 'male' ? 'Мужской' : 'Женский',
    })
  }

  filters.cities.forEach((city: string) => {
    activeFilters.push({ id: `city-${city}`, label: city })
  })

  filters.categories.forEach((catId: string) => {
    // Ищем название подкатегории по её ID
    let name = catId
    for (const cat of categories) {
      const sub = cat.subcategories.find((s) => s.id === catId)
      if (sub) {
        name = sub.name
        break
      }
    }
    activeFilters.push({ id: `cat-${catId}`, label: name })
  })

  if (activeFilters.length === 0) return null

  const handleRemove = (id: string) => {
    if (id === 'skillType') dispatch(setSkillType('all'))
    else if (id === 'gender') dispatch(setGender('all'))
    else if (id.startsWith('city-')) dispatch(toggleCity(id.replace('city-', '')))
    else if (id.startsWith('cat-')) dispatch(toggleCategory(id.replace('cat-', '')))
  }

  return (
    <div className={styles.activeFilterList}>
      {activeFilters.map((filter) => (
        <RemovableChip
          key={filter.id}
          label={filter.label}
          onRemove={() => handleRemove(filter.id)}
        />
      ))}
    </div>
  )
}