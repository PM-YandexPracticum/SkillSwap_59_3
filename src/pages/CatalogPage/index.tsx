import { useState, useEffect, useMemo, useRef } from 'react'
import { FiltersBar } from '@/widgets/FiltersBar'
import { UserCard } from '@/widgets/UserCard'
import { Button } from '@/shared/ui/Button'
import { ActiveFilters } from './ui/ActiveFilters'
import styles from './CatalogPage.module.css'

const INITIAL_RECOMMENDED_COUNT = 9
const RECOMMENDED_BATCH_SIZE = 6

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

const PREVIEW_LIMIT = 3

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

  const [recommendedVisibleCount, setRecommendedVisibleCount] = useState(
    INITIAL_RECOMMENDED_COUNT,
  )
  const recommendedGridRef = useRef<HTMLDivElement | null>(null)
  const [isPopularExpanded, setIsPopularExpanded] = useState(false)
  const [isFreshExpanded, setIsFreshExpanded] = useState(false)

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

  const popularSorted = useMemo(
    () => [...userCards].sort((a, b) => b.likesCount - a.likesCount),
    [userCards],
  )

  const freshSorted = useMemo(
    () =>
      [...userCards].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [userCards],
  )

  const popularVisible = useMemo(
    () => (isPopularExpanded ? popularSorted : popularSorted.slice(0, PREVIEW_LIMIT)),
    [popularSorted, isPopularExpanded],
  )

  const freshVisible = useMemo(
    () => (isFreshExpanded ? freshSorted : freshSorted.slice(0, PREVIEW_LIMIT)),
    [freshSorted, isFreshExpanded],
  )

  const recommended = useMemo(() => {
    const usedIds = new Set([
      ...popularSorted.slice(0, PREVIEW_LIMIT).map((u) => u.id),
      ...freshSorted.slice(0, PREVIEW_LIMIT).map((u) => u.id),
    ])
    return userCards.filter((u) => !usedIds.has(u.id))
  }, [userCards, popularSorted, freshSorted])

  useEffect(() => {
    if (isLoading || recommendedVisibleCount >= recommended.length) {
      return
    }

    let timeoutId: number | undefined

    const handleScroll = () => {
      window.clearTimeout(timeoutId)

      const grid = recommendedGridRef.current
      if (!grid || grid.getBoundingClientRect().bottom > window.innerHeight) {
        return
      }

      timeoutId = window.setTimeout(() => {
        const currentGrid = recommendedGridRef.current

        if (currentGrid && currentGrid.getBoundingClientRect().bottom <= window.innerHeight) {
          setRecommendedVisibleCount((count) =>
            Math.min(count + RECOMMENDED_BATCH_SIZE, recommended.length),
          )
        }
      }, 1000)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.clearTimeout(timeoutId)
    }
  }, [isLoading, recommended.length, recommendedVisibleCount])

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
            {popularSorted.length > PREVIEW_LIMIT && (
              <Button
                type="button"
                className="white"
                onClick={() => setIsPopularExpanded((prev) => !prev)}
              >
                {isPopularExpanded ? 'Свернуть' : 'Смотреть все'}
                {!isPopularExpanded && <ChevronRight />}
              </Button>
            )}
          </div>
          <div className={styles.grid}>
            {popularVisible.map((user) => (
              <UserCard key={user.id} {...user} />
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Новое</h2>
            {freshSorted.length > PREVIEW_LIMIT && (
              <Button
                type="button"
                className="white"
                onClick={() => setIsFreshExpanded((prev) => !prev)}
              >
                {isFreshExpanded ? 'Свернуть' : 'Смотреть все'}
                {!isFreshExpanded && <ChevronRight />}
              </Button>
            )}
          </div>
          <div className={styles.grid}>
            {freshVisible.map((user) => (
              <UserCard key={user.id} {...user} />
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Рекомендуем</h2>
          </div>
          <div className={styles.grid} ref={recommendedGridRef}>
            {recommended.slice(0, recommendedVisibleCount).map((user) => (
              <UserCard key={user.id} {...user} />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
