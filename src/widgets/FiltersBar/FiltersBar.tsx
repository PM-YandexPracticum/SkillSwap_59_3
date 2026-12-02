import { useEffect, useState } from 'react'
import type { City } from '@/entities/city'

import { Radio } from '@/shared/ui/Radio'
import { Checkbox } from '@/shared/ui/Checkbox'
import { mockSkillData } from '../../entities/skill/model/mockSkillData'
import { SkillFilters } from './ui/SkillFilters'
import styles from './FiltersBar.module.css'

const FILTERS_COUNT = 2

const preferredCityNames = [
  'Москва',
  'Санкт-Петербург',
  'Новосибирск',
  'Екатеринбург',
  'Казань',
]

export function FiltersBar() {
  const [allCities, setAllCities] = useState<City[]>([])
  const [areCitiesExpanded, setAreCitiesExpanded] = useState(false)
  const [citiesError, setCitiesError] = useState(false)
  const [selectedCityIds, setSelectedCityIds] = useState<string[]>([])

  useEffect(() => {
    const controller = new AbortController()

    fetch(`${import.meta.env.BASE_URL}db/cities.json`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Не удалось загрузить список городов')
        }

        return response.json() as Promise<City[]>
      })
      .then((data) => setAllCities(data))
      .catch(() => {
        if (!controller.signal.aborted) {
          setCitiesError(true)
        }
      })

    return () => controller.abort()
  }, [])

  const preferredCities = preferredCityNames.flatMap((name) =>
    allCities.filter((city) => city.name === name),
  )

  const remainingCities = allCities.filter(
    (city) => !preferredCityNames.includes(city.name),
  )

  const visibleCities = areCitiesExpanded
    ? [...preferredCities, ...remainingCities]
    : preferredCities

  return (
    <aside className={styles.root} aria-label="Фильтры каталога">
      <div className={styles.header}>
        <h2 className={styles.title}>Фильтры ({FILTERS_COUNT})</h2>
        <button type="button" className={styles.action}>
          Сбросить
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className={styles.options} role="group" aria-label="Тип навыка">
        <Radio name="skill-type" value="all" label="Всё" defaultChecked />
        <Radio name="skill-type" value="learn" label="Хочу научиться" />
        <Radio name="skill-type" value="teach" label="Могу научить" />
      </div>

      <section className={styles.group}>
        <h3 className={styles.groupTitle}>Навыки</h3>
        <SkillFilters categories={mockSkillData.categories} />
      </section>

      <section className={styles.group}>
        <h3 className={styles.groupTitle}>Пол автора</h3>
        <div className={styles.options} role="group" aria-label="Пол автора">
          <Radio name="author-gender" value="all" label="Не имеет значения" defaultChecked />
          <Radio name="author-gender" value="male" label="Мужской" />
          <Radio name="author-gender" value="female" label="Женский" />
        </div>
      </section>

      <section className={styles.group}>
        <h3 className={styles.groupTitle}>Город</h3>
        <div className={styles.cities}>
          {citiesError && <p role="alert">Не удалось загрузить список городов</p>}

          {visibleCities.map((city) => (
            <Checkbox
              key={city.id}
              id={`city-filter-${city.id}`}
              name="city"
              label={city.name}
              checked={selectedCityIds.includes(city.id)}
              onChange={() => {
                setSelectedCityIds((current) =>
                  current.includes(city.id)
                    ? current.filter((id) => id !== city.id)
                    : [...current, city.id],
                )
              }}
            />
          ))}

          {!citiesError && allCities.length > 0 && (
            <button
              type="button"
              className={styles.action}
              aria-expanded={areCitiesExpanded}
              onClick={() => setAreCitiesExpanded((current) => !current)}
            >
              {areCitiesExpanded ? 'Свернуть' : 'Все города'}
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d={areCitiesExpanded ? 'M5 15L12 8L19 15' : 'M5 9L12 16L19 9'}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
        </div>
      </section>
    </aside>
  )
}
