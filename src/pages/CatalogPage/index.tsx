import { useState, useEffect, useMemo } from 'react'
import { FiltersBar } from '@/widgets/FiltersBar'
import { UserCard } from '@/widgets/UserCard'
import { Button } from '@/shared/ui/Button'
import styles from './CatalogPage.module.css'

interface DemoUser {
  id: string
  name: string
  email: string
  photo: string
  city: string
  age: number
  birthDate: string
  gender: string
  about: string
  createdAt: string
  skillToTeach: string
  skillToTeachSubcategoryId: string
  skillsToLearn: string[]
  likedByUserIds: string[]
  likedUserIds: string[]
}

interface SkillCategory {
  id: string
  name: string
  subcategories: { id: string; name: string }[]
}

const CATEGORY_MAP: Record<string, string> = {
  creative: 'creative',
  languages: 'languages',
  business: 'business',
  education: 'education',
  health: 'health',
  home: 'home',
}

function getCategoryColor(subcategoryId: string, categories: SkillCategory[]): string {
  for (const cat of categories) {
    if (cat.subcategories.some((sub) => sub.id === subcategoryId)) {
      return CATEGORY_MAP[cat.id] ?? 'more'
    }
  }
  return 'more'
}

function getSubcategoryName(subcategoryId: string, categories: SkillCategory[]): string {
  for (const cat of categories) {
    const sub = cat.subcategories.find((s) => s.id === subcategoryId)
    if (sub) return sub.name
  }
  return subcategoryId
}

function ChevronRight() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 6L15 12L9 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

interface Filters {
  skillType: string
  gender: string
  cities: string[]
  categories: string[]
}

export default function CatalogPage() {
  const [users, setUsers] = useState<DemoUser[]>([])
  const [categories, setCategories] = useState<SkillCategory[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Фильтры (поднимаются из FiltersBar)
  const [filters, setFilters] = useState<Filters>({
    skillType: 'all',
    gender: 'all',
    cities: [],
    categories: [],
  })

  useEffect(() => {
    Promise.all([
      fetch('/db/users.json').then((r) => r.json()),
      fetch('/db/skill-categories.json').then((r) => r.json()),
    ])
      .then(([usersData, categoriesData]) => {
        setUsers(usersData)
        setCategories(categoriesData)
      })
      .catch((error) => {
        console.error('Ошибка загрузки моков:', error)
      })
      .finally(() => setIsLoading(false))
  }, [])

  // Базовые карточки (без фильтров)
  const allUserCards = useMemo(() => {
    return users.map((user) => {
      const teachSkills = [
        {
          name: user.skillToTeach,
          category: getCategoryColor(user.skillToTeachSubcategoryId, categories),
          skillType: 'teach' as const,
        },
      ]

      const learnSkills = user.skillsToLearn.map((subId) => ({
        name: getSubcategoryName(subId, categories),
        category: getCategoryColor(subId, categories),
        skillType: 'learn' as const,
      }))

      return {
        id: user.id,
        name: user.name,
        city: user.city,
        age: user.age,
        photo: user.photo,
        gender: user.gender,
        isLiked: false,
        likesCount: user.likedByUserIds.length,
        skills: [...teachSkills, ...learnSkills],
        createdAt: user.createdAt,
      }
    })
  }, [users, categories])

  // Применяем фильтры
  const filteredUserCards = useMemo(() => {
    return allUserCards.filter((user) => {
      // Фильтр по типу навыка (radio)
      if (filters.skillType === 'teach') {
        const hasTeach = user.skills.some((s) => s.skillType === 'teach')
        if (!hasTeach) return false
      }
      if (filters.skillType === 'learn') {
        const hasLearn = user.skills.some((s) => s.skillType === 'learn')
        if (!hasLearn) return false
      }

      // Фильтр по полу
      if (filters.gender !== 'all' && user.gender !== filters.gender) {
        return false
      }

      // Фильтр по городам
      if (filters.cities.length > 0 && !filters.cities.includes(user.city)) {
        return false
      }

      // Фильтр по категориям (если выбраны)
      if (filters.categories.length > 0) {
        const userCategories = user.skills.map((s) => s.category)
        const hasCategory = filters.categories.some((cat) => userCategories.includes(cat))
        if (!hasCategory) return false
      }

      return true
    })
  }, [allUserCards, filters])

  // Сортировки (уже по отфильтрованным)
  const popular = useMemo(
    () => [...filteredUserCards].sort((a, b) => b.likesCount - a.likesCount).slice(0, 3),
    [filteredUserCards],
  )

  const fresh = useMemo(
    () =>
      [...filteredUserCards]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 3),
    [filteredUserCards],
  )

  const recommended = useMemo(() => {
    const usedIds = new Set([...popular, ...fresh].map((u) => u.id))
    return filteredUserCards.filter((u) => !usedIds.has(u.id)).slice(0, 9)
  }, [filteredUserCards, popular, fresh])

  if (isLoading) {
    return <div className={styles.page}>Загрузка...</div>
  }

  return (
    <main className={styles.page}>
      <FiltersBar selectedFilters={filters} onFilterChange={setFilters} />

      <div className={styles.content}>
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Популярное</h2>
            <Button className="white">
              Смотреть все
              <ChevronRight />
            </Button>
          </div>
          <div className={styles.grid}>
            {popular.map((user) => (
              <UserCard key={user.id} {...user} />
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Новое</h2>
            <Button className="white">
              Смотреть все
              <ChevronRight />
            </Button>
          </div>
          <div className={styles.grid}>
            {fresh.map((user) => (
              <UserCard key={user.id} {...user} />
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Рекомендуем</h2>
          </div>
          <div className={styles.grid}>
            {recommended.map((user) => (
              <UserCard key={user.id} {...user} />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}