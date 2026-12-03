import { useState, useEffect, useMemo } from 'react'
import { FiltersBar } from '@/widgets/FiltersBar'
import { UserCard } from '@/widgets/UserCard'
import { Button } from '@/shared/ui/Button'
import { ActiveFilters } from './ui/ActiveFilters'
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

interface City {
  id: string
  name: string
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

export default function CatalogPage() {
  const [users, setUsers] = useState<DemoUser[]>([])
  const [categories, setCategories] = useState<SkillCategory[]>([])
  const [allCities, setAllCities] = useState<City[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/db/users.json').then((r) => r.json()),
      fetch('/db/skill-categories.json').then((r) => r.json()),
      fetch('/db/cities.json').then((r) => r.json()),
    ])
      .then(([usersData, categoriesData, citiesData]) => {
        setUsers(usersData)
        setCategories(categoriesData)
        setAllCities(citiesData)
      })
      .catch((error) => {
        console.error('Ошибка загрузки моков:', error)
      })
      .finally(() => setIsLoading(false))
  }, [])

  const userCards = useMemo(() => {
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
        isLiked: false,
        likesCount: user.likedByUserIds.length,
        skills: [...teachSkills, ...learnSkills],
        createdAt: user.createdAt,
      }
    })
  }, [users, categories])

  const popular = useMemo(
    () => [...userCards].sort((a, b) => b.likesCount - a.likesCount).slice(0, 3),
    [userCards],
  )

  const fresh = useMemo(
    () =>
      [...userCards]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 3),
    [userCards],
  )

  const recommended = useMemo(() => {
    const usedIds = new Set([...popular, ...fresh].map((u) => u.id))
    return userCards.filter((u) => !usedIds.has(u.id)).slice(0, 9)
  }, [userCards, popular, fresh])

  if (isLoading) {
    return <div className={styles.page}>Загрузка...</div>
  }

  return (
    <main className={styles.page}>
      <FiltersBar />

      <div className={styles.content}>
        {/* Чипы активных фильтров */}
        <ActiveFilters categories={categories} allCities={allCities} />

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