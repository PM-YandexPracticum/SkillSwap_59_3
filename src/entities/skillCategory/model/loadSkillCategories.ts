import type { SkillCategory } from './types'

let categoriesPromise: Promise<SkillCategory[]> | undefined

export function loadSkillCategories(): Promise<SkillCategory[]> {
  if (!categoriesPromise) {
    categoriesPromise = fetch(`${import.meta.env.BASE_URL}db/skill-categories.json`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Не удалось загрузить категории: ${response.status}`)
        }

        return response.json() as Promise<SkillCategory[]>
      })
      .catch((error: unknown) => {
        categoriesPromise = undefined
        throw error
      })
  }

  return categoriesPromise
}
