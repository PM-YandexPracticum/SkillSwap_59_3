import { useState, useEffect, useMemo } from 'react'
import { FiltersBar } from '@/widgets/FiltersBar'
import { UserCard } from '@/widgets/UserCard'
import { Button } from '@/shared/ui/Button'
import styles from './CatalogPage.module.css'

interface DemoUser {
  id: string
  name: string
  email: string
  avatarUrl: string | null
  city: string
  gender: string
  birthDate: string
  about: string
  likedBy: string[]
  createdAt: string
}

interface DemoSkill {
  id: string
  title: string
  description: string
  type: 'teach' | 'learn'
  category: string
  subcategory: string
  tags: string[]
  imageUrl: string | null
  authorId: string
  createdAt: string
}

const CATEGORY_MAP: Record<string, string> = {
  creative: 'creative',
  languages: 'languages',
  business: 'business',
  education: 'education',
  health: 'health',
  home: 'home',
}

function getAge(birthDate: string): number {
  const birth = new Date(birthDate)
  const today = new Date()
  let age = today.getFullYear() - birth.getFullYear()
  const m = today.getMonth() - birth.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  return age
}

/** SVG-стрелка вправо (chevron-right) */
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
  const [skills, setSkills] = useState<DemoSkill[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/db/users.json').then((r) => r.json()),
      fetch('/db/skills.json').then((r) => r.json()),
    ])
      .then(([usersData, skillsData]) => {
        setUsers(usersData)
        setSkills(skillsData)
      })
      .catch((error) => {
        console.error('Ошибка загрузки моков:', error)
      })
      .finally(() => setIsLoading(false))
  }, [])

  const userCards = useMemo(() => {
    return users.map((user) => {
      const userSkills = skills
        .filter((s) => s.authorId === user.id)
        .map((s) => ({
          name: s.title,
          category: CATEGORY_MAP[s.category] ?? 'more',
          skillType: s.type,
        }))

      return {
        ...user,
        age: getAge(user.birthDate),
        photo: user.avatarUrl ?? `https://i.pravatar.cc/150?u=${user.id}`,
        isLiked: false,
        likesCount: user.likedBy.length,
        skills: userSkills,
      }
    })
  }, [users, skills])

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
      {/* FiltersBar рендерит свой <aside> внутри, обертка не нужна */}
      <FiltersBar />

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