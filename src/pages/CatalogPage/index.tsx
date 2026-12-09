import { useState, useEffect, useMemo, useRef } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchUsers, toggleUserLike } from '@/entities/user/model/usersSlice'
import { setFavoriteIds } from '@/features/favorites/model/favoritesSlice'
import { ROUTES } from '@/shared/lib/constants'
import { loadSkillCategories, type SkillCategory } from '@/entities/skillCategory'
import { FiltersBar } from '@/widgets/FiltersBar'
import { UserCard } from '@/widgets/UserCard'
import { Button } from '@/shared/ui/Button'
import { ActiveFilters } from './ui/ActiveFilters'
import styles from './CatalogPage.module.css'

const INITIAL_RECOMMENDED_COUNT = 9
const RECOMMENDED_BATCH_SIZE = 6

interface City {
  id: string
  name: string
}

const PREVIEW_LIMIT = 3

const CATEGORY_MAP: Record<string, string> = {
  creativity: 'creative',
  languages: 'languages',
  business: 'business',
  education: 'education',
  health: 'health',
  home: 'home',
}

function getAge(birthDate: string): number {
  const today = new Date()
  const birth = new Date(`${birthDate}T00:00:00`)
  let age = today.getFullYear() - birth.getFullYear()
  const monthDifference = today.getMonth() - birth.getMonth()

  if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birth.getDate())) {
    age -= 1
  }

  return Math.max(0, age)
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
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const users = useAppSelector((state) => state.users.users)
  const usersStatus = useAppSelector((state) => state.users.status)
  const usersError = useAppSelector((state) => state.users.error)
  const currentUserId = useAppSelector((state) => state.auth.currentUserId)

  const currentUser = users.find((user) => user.id === currentUserId)

  const filters = useAppSelector((state) => state.filters)

  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('search')?.trim().toLowerCase() || ''

  const [categories, setCategories] = useState<SkillCategory[]>([])
  const [allCities, setAllCities] = useState<City[]>([])
  const [isReferenceDataLoading, setIsReferenceDataLoading] = useState(true)

  const [recommendedVisibleCount, setRecommendedVisibleCount] = useState(INITIAL_RECOMMENDED_COUNT)
  const recommendedGridRef = useRef<HTMLDivElement | null>(null)
  const [isPopularExpanded, setIsPopularExpanded] = useState(false)
  const [isFreshExpanded, setIsFreshExpanded] = useState(false)

  useEffect(() => {
    void dispatch(fetchUsers())
  }, [dispatch])

  useEffect(() => {
    let isMounted = true

    Promise.all([
      loadSkillCategories(),
      fetch('/db/cities.json').then((response) => {
        if (!response.ok) throw new Error('Не удалось загрузить города')
        return response.json() as Promise<City[]>
      }),
    ])
      .then(([categoriesData, citiesData]) => {
        if (!isMounted) return
        setCategories(categoriesData)
        setAllCities(citiesData)
      })
      .catch((error: unknown) => {
        console.error('Ошибка загрузки справочников:', error)
      })
      .finally(() => {
        if (isMounted) setIsReferenceDataLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    dispatch(setFavoriteIds(currentUser?.likedUserIds ?? []))
  }, [dispatch, currentUserId, currentUser?.likedUserIds])

  const handleLike = (targetUserId: string) => {
    if (!currentUserId) {
      navigate(ROUTES.LOGIN, { state: { from: location } })
      return
    }
    void dispatch(toggleUserLike({ targetUserId }))
  }

  const userCards = useMemo(() => {
    return users.map((user) => {
      const teachSkills = [
        {
          name: user.skillToTeach,
          category: getCategoryColor(user.skillToTeachSubcategoryId, categories),
          skillType: 'teach' as const,
        },
      ]

      const learnSkills = user.skillsToLearn.map((subcategoryId) => ({
        name: getSubcategoryName(subcategoryId, categories),
        category: getCategoryColor(subcategoryId, categories),
        skillType: 'learn' as const,
      }))

      return {
        id: user.id,
        name: user.name,
        city: user.city,
        age: getAge(user.birthDate),
        photo: user.photo,
        isLiked: Boolean(currentUser?.likedUserIds.includes(user.id)),
        likesCount: user.likedByUserIds.length,
        skills: [...teachSkills, ...learnSkills],
        skillId: `${user.id}-teach`,
        createdAt: user.createdAt,
        originalUser: user,
      }
    })
  }, [users, categories, currentUser])

  const isFiltersActive =
    filters.skillType !== 'all' ||
    filters.gender !== 'all' ||
    filters.cities.length > 0 ||
    filters.categories.length > 0

  const filteredCards = useMemo(() => {
    return userCards.filter((card) => {
      const user = card.originalUser
      let hasSkillMatch = true

      if (filters.skillType !== 'all') {
        const userSkills =
          filters.skillType === 'teach' ? [user.skillToTeachSubcategoryId] : user.skillsToLearn

        const activeCategoryIds = filters.categories

        hasSkillMatch = userSkills.some((skillId) => {
          if (activeCategoryIds.length === 0) return true

          return activeCategoryIds.some((catId) => {
            if (catId === skillId) return true
            const cat = categories.find((c) => c.id === catId)
            return cat?.subcategories.some((sub) => sub.id === skillId)
          })
        })
      } else if (filters.categories.length > 0) {
        const userSkills = [user.skillToTeachSubcategoryId, ...user.skillsToLearn]

        hasSkillMatch = userSkills.some((skillId) => {
          return filters.categories.some((catId) => {
            if (catId === skillId) return true
            const cat = categories.find((c) => c.id === catId)
            return cat?.subcategories.some((sub) => sub.id === skillId)
          })
        })
      }

      const hasGenderMatch = filters.gender === 'all' || user.gender === filters.gender

      const hasCityMatch =
        filters.cities.length === 0 ||
        filters.cities.some((cityId) => {
          const cityObj = allCities.find((c) => c.id === cityId)
          return cityObj?.name === user.city
        })

      return hasSkillMatch && hasGenderMatch && hasCityMatch
    })
  }, [userCards, filters, categories, allCities])

  const finalResults = useMemo(() => {
    if (searchQuery) {
      return filteredCards.filter((user) => {
        const teachSkill = user.skills.find((skill) => skill.skillType === 'teach')
        return teachSkill ? teachSkill.name.toLowerCase().includes(searchQuery) : false
      })
    }
    return filteredCards
  }, [filteredCards, searchQuery])

  const isFiltersActive =
    filters.skillType !== 'all' ||
    filters.gender !== 'all' ||
    filters.cities.length > 0 ||
    filters.categories.length > 0

  const filteredCards = useMemo(() => {
    return userCards.filter((card) => {
      const user = card.originalUser
      let hasSkillMatch = true

      if (filters.skillType !== 'all') {
        const userSkills =
          filters.skillType === 'teach' ? [user.skillToTeachSubcategoryId] : user.skillsToLearn

        const activeCategoryIds = filters.categories

        hasSkillMatch = userSkills.some((skillId) => {
          if (activeCategoryIds.length === 0) return true

          return activeCategoryIds.some((catId) => {
            if (catId === skillId) return true
            const cat = categories.find((c) => c.id === catId)
            return cat?.subcategories.some((sub) => sub.id === skillId)
          })
        })
      } else if (filters.categories.length > 0) {
        const userSkills = [user.skillToTeachSubcategoryId, ...user.skillsToLearn]

        hasSkillMatch = userSkills.some((skillId) => {
          return filters.categories.some((catId) => {
            if (catId === skillId) return true
            const cat = categories.find((c) => c.id === catId)
            return cat?.subcategories.some((sub) => sub.id === skillId)
          })
        })
      }

      const hasGenderMatch = filters.gender === 'all' || user.gender === filters.gender

      const hasCityMatch =
        filters.cities.length === 0 ||
        filters.cities.some((cityId) => {
          const cityObj = allCities.find((c) => c.id === cityId)
          return cityObj?.name === user.city
        })

      return hasSkillMatch && hasGenderMatch && hasCityMatch
    })
  }, [userCards, filters, categories, allCities])

  const finalResults = useMemo(() => {
    if (searchQuery) {
      return filteredCards.filter((user) => {
        const teachSkill = user.skills.find((skill) => skill.skillType === 'teach')
        return teachSkill ? teachSkill.name.toLowerCase().includes(searchQuery) : false
      })
    }
    return filteredCards
  }, [filteredCards, searchQuery])

  const popularSorted = useMemo(
    () => [...finalResults].sort((a, b) => b.likesCount - a.likesCount),
    [finalResults],
  )

  const freshSorted = useMemo(
    () =>
      [...finalResults].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [finalResults],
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
    return finalResults.filter((u) => !usedIds.has(u.id))
  }, [finalResults, popularSorted, freshSorted])

  useEffect(() => {
    if (
      usersStatus === 'loading' ||
      isReferenceDataLoading ||
      recommendedVisibleCount >= recommended.length ||
      searchQuery ||
      isFiltersActive
    ) {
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
  }, [
    usersStatus,
    isReferenceDataLoading,
    recommended.length,
    recommendedVisibleCount,
    searchQuery,
    isFiltersActive,
  ])

  if (usersStatus === 'loading' || usersStatus === 'idle' || isReferenceDataLoading) {
    return <div className={styles.page}>Загрузка...</div>
  }

  if (usersStatus === 'failed') {
    return <div className={styles.page}>{usersError ?? 'Не удалось загрузить пользователей'}</div>
  }

  const showFilteredFeed = searchQuery || isFiltersActive

  return (
    <main className={styles.page}>
      <FiltersBar />

      <div className={styles.content}>
        <ActiveFilters categories={categories} allCities={allCities} />

        {showFilteredFeed ? (
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Подходящие предложения: {finalResults.length}</h2>
            </div>
            <div className={styles.grid}>
              {finalResults.map((user) => (
                <UserCard key={user.id} {...user} onLike={handleLike} />
              ))}
            </div>
          </section>
        ) : (
          <>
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
                  <UserCard key={user.id} {...user} onLike={handleLike} />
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
                  <UserCard key={user.id} {...user} onLike={handleLike} />
                ))}
              </div>
            </section>

            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Рекомендуем</h2>
              </div>
              <div className={styles.grid} ref={recommendedGridRef}>
                {recommended.slice(0, recommendedVisibleCount).map((user) => (
                  <UserCard key={user.id} {...user} onLike={handleLike} />
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  )
}
