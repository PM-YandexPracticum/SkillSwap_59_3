import { useState, useEffect } from 'react'
import { Radio } from '@/shared/ui/Radio'
import { Checkbox } from '@/shared/ui/Checkbox'
import { SkillFilters } from './ui/SkillFilters'
import styles from './FiltersBar.module.css'

const VISIBLE_CITIES_COUNT = 5

interface SkillCategory {
  id: string
  name: string
  subcategories: { id: string; name: string }[]
}

interface City {
  id: string
  name: string
}

interface Filters {
  skillType: string
  gender: string
  cities: string[]
  categories: string[]
}

interface FiltersBarProps {
  selectedFilters?: Filters
  onFilterChange?: (filters: Filters) => void
}

export function FiltersBar({ selectedFilters, onFilterChange }: FiltersBarProps) {
  const [cities, setCities] = useState<string[]>([])
  const [categories, setCategories] = useState<SkillCategory[]>([])
  const [showAllCities, setShowAllCities] = useState(false)

  const [internalFilters, setInternalFilters] = useState<Filters>({
    skillType: 'all',
    gender: 'all',
    cities: [],
    categories: [],
  })

  const filters = selectedFilters ?? internalFilters

  // Динамический счётчик фильтров
  const filtersCount =
    (filters.skillType !== 'all' ? 1 : 0) +
    (filters.gender !== 'all' ? 1 : 0) +
    filters.cities.length +
    filters.categories.length

  useEffect(() => {
    Promise.all([
      fetch('/db/cities.json').then((r) => r.json()),
      fetch('/db/skill-categories.json').then((r) => r.json()),
    ])
      .then(([citiesData, categoriesData]: [City[], SkillCategory[]]) => {
        setCities(citiesData.map((c) => c.name))
        setCategories(categoriesData)
      })
      .catch((error) => {
        console.error('Ошибка загрузки фильтров:', error)
      })
  }, [])

  const updateFilters = (newFilters: Filters) => {
    if (onFilterChange) {
      onFilterChange(newFilters)
    } else {
      setInternalFilters(newFilters)
    }
  }

  const handleSkillTypeChange = (value: string) => {
    updateFilters({ ...filters, skillType: value })
  }

  const handleGenderChange = (value: string) => {
    updateFilters({ ...filters, gender: value })
  }

  const handleCityToggle = (city: string) => {
    const newCities = filters.cities.includes(city)
      ? filters.cities.filter((c) => c !== city)
      : [...filters.cities, city]
    updateFilters({ ...filters, cities: newCities })
  }

  const handleReset = () => {
    updateFilters({ skillType: 'all', gender: 'all', cities: [], categories: [] })
  }

  const visibleCities = showAllCities ? cities : cities.slice(0, VISIBLE_CITIES_COUNT)
  const hasMoreCities = cities.length > VISIBLE_CITIES_COUNT

  return (
    <aside className={styles.root} aria-label="Фильтры каталога">
      <div className={styles.header}>
        <h2 className={styles.title}>Фильтры ({filtersCount})</h2>
        <button type="button" className={styles.action} onClick={handleReset}>
          Сбросить
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className={styles.options} role="group" aria-label="Тип навыка">
        <Radio
          name="skill-type"
          value="all"
          label="Всё"
          checked={filters.skillType === 'all'}
          onChange={() => handleSkillTypeChange('all')}
        />
        <Radio
          name="skill-type"
          value="learn"
          label="Хочу научиться"
          checked={filters.skillType === 'learn'}
          onChange={() => handleSkillTypeChange('learn')}
        />
        <Radio
          name="skill-type"
          value="teach"
          label="Могу научить"
          checked={filters.skillType === 'teach'}
          onChange={() => handleSkillTypeChange('teach')}
        />
      </div>

      <section className={styles.group}>
        <h3 className={styles.groupTitle}>Навыки</h3>
        <SkillFilters
          categories={categories}
          selectedIds={filters.categories}
          onSelectionChange={(ids) => updateFilters({ ...filters, categories: ids })}
        />
      </section>

      <section className={styles.group}>
        <h3 className={styles.groupTitle}>Пол автора</h3>
        <div className={styles.options} role="group" aria-label="Пол автора">
          <Radio
            name="author-gender"
            value="all"
            label="Не имеет значения"
            checked={filters.gender === 'all'}
            onChange={() => handleGenderChange('all')}
          />
          <Radio
            name="author-gender"
            value="male"
            label="Мужской"
            checked={filters.gender === 'male'}
            onChange={() => handleGenderChange('male')}
          />
          <Radio
            name="author-gender"
            value="female"
            label="Женский"
            checked={filters.gender === 'female'}
            onChange={() => handleGenderChange('female')}
          />
        </div>
      </section>

      <section className={styles.group}>
        <h3 className={styles.groupTitle}>Город</h3>
        <div className={styles.cities}>
          {visibleCities.map((city) => (
            <Checkbox
              key={city}
              name="city"
              label={city}
              checked={filters.cities.includes(city)}
              onChange={() => handleCityToggle(city)}
            />
          ))}
          {hasMoreCities && (
            <button
              type="button"
              className={styles.action}
              onClick={() => setShowAllCities((prev) => !prev)}
            >
              {showAllCities ? 'Свернуть' : 'Все города'}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 9L12 16L19 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>
      </section>
    </aside>
  )
}