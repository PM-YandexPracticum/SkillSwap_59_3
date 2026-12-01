import { useState } from 'react'

import { Checkbox } from '@/shared/ui/Checkbox/Checkbox'

import type { SkillCategory } from '../../../entities/skill/model/mockSkillData'

import styles from './SkillFilters.module.css'

interface SkillFiltersProps {
  categories: SkillCategory[]
  selectedIds?: string[]
  onSelectionChange?: (ids: string[]) => void
}

export function SkillFilters({ categories, selectedIds: controlledIds, onSelectionChange }: SkillFiltersProps) {
  const [expandedId, setExpandedId] = useState('creativity')
  const [localIds, setLocalIds] = useState<string[]>(['music'])
  const selectedIds = controlledIds ?? localIds

  const toggleSelection = (ids: string[]) => {
    const allSelected = ids.every((id) => selectedIds.includes(id))
    const nextIds = allSelected
      ? selectedIds.filter((id) => !ids.includes(id))
      : Array.from(new Set([...selectedIds, ...ids]))

    if (controlledIds === undefined) setLocalIds(nextIds)
    onSelectionChange?.(nextIds)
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
                    onClick={() =>
                      setExpandedId(isExpanded ? '' : category.id)
                    }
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
                        onChange={() => toggleSelection([subcategory.id])}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ul>

      <div className={styles.allCategories}>
        Все категории <span className={styles.chevron} aria-hidden="true" />
      </div>
    </aside>
  )
}
