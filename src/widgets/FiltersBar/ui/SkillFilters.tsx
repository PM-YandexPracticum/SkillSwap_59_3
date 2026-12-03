import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Checkbox } from '@/shared/ui/Checkbox'
import type { RootState } from '@/store'
import { toggleCategory } from '@/features/catalog-filter/model/filterSlice'
import styles from './SkillFilters.module.css'

interface SkillCategory {
  id: string
  name: string
  subcategories: { id: string; name: string }[]
}

export function SkillFilters() {
  const dispatch = useDispatch()
  const selectedIds = useSelector((state: RootState) => state.filters.categories)

  const [categories, setCategories] = useState<SkillCategory[]>([])
  const [expandedId, setExpandedId] = useState('creativity')

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}db/skill-categories.json`)
      .then((r) => r.json())
      .then((data: SkillCategory[]) => setCategories(data))
      .catch((err) => console.error(err))
  }, [])

  const toggleSelection = (ids: string[]) => {
    const allSelected = ids.every((id) => selectedIds.includes(id))
    if (allSelected) {
      ids.forEach((id) => dispatch(toggleCategory(id)))
    } else {
      ids.forEach((id) => {
        if (!selectedIds.includes(id)) dispatch(toggleCategory(id))
      })
    }
  }

  return (
    <aside aria-label="Фильтры навыков" className={styles.root}>
      <ul className={styles.list}>
        {categories.map((category) => {
          const ids =
            category.subcategories.length > 0
              ? category.subcategories.map((item) => item.id)
              : [category.id]

          const selectedChildren = category.subcategories.filter((item) =>
            selectedIds.includes(item.id),
          ).length

          const isChecked = ids.every((id) => selectedIds.includes(id))
          const isIndeterminate = selectedChildren > 0 && !isChecked
          const isExpanded = expandedId === category.id

          return (
            <li className={styles.category} key={category.id}>
              <div className={styles.categoryRow}>
                <Checkbox
                  checked={isChecked}
                  indeterminate={isIndeterminate}
                  label={category.name}
                  onChange={() => toggleSelection(ids)}
                />

                {category.subcategories.length > 0 && (
                  <button
                    aria-expanded={isExpanded}
                    aria-label={`Раскрыть категорию «${category.name}»`}
                    className={styles.expandButton}
                    onClick={() => setExpandedId(isExpanded ? '' : category.id)}
                    type="button"
                  >
                    <span className={styles.chevron} aria-hidden="true" />
                  </button>
                )}
              </div>

              {isExpanded && category.subcategories.length > 0 && (
                <ul className={styles.subcategoryList}>
                  {category.subcategories.map((subcategory) => (
                    <li className={styles.subcategory} key={subcategory.id}>
                      <Checkbox
                        checked={selectedIds.includes(subcategory.id)}
                        label={subcategory.name}
                        onChange={() => dispatch(toggleCategory(subcategory.id))}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
    </aside>
  )
}