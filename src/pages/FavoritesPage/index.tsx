import { useEffect, useState } from 'react'
import { FiltersBar } from '@/widgets/FiltersBar'
import { UserCard, type UserCardSkill } from '@/widgets/UserCard'
import styles from './FavoritesPage.module.css'

const INITIAL_VISIBLE = 9
const PAGE_SIZE = 6
const SCROLL_THRESHOLD = 200

export interface FavoritesPageUser {
  id: string
  name: string
  city: string
  age: number
  photo?: string
  skills: UserCardSkill[]
}

/** Общие навыки для всех тестовых пользователей (по ТЗ — до появления API) */
const SHARED_SKILLS: UserCardSkill[] = [
  { name: 'Игра на барабанах', category: 'creative', skillType: 'teach' },
  { name: 'Тайм менеджмент', category: 'education', skillType: 'learn' },
  { name: 'Медитация', category: 'health', skillType: 'learn' },
  { name: 'Английский язык', category: 'languages', skillType: 'learn' },
  { name: 'Рисование', category: 'creative', skillType: 'learn' },
]

const withSkills = (id: string, name: string, city: string, age: number): FavoritesPageUser => ({
  id,
  name,
  city,
  age,
  skills: SHARED_SKILLS,
})

/** ВРЕМЕННО (до подключения API): тестовые пользователи, 9 уникальных × 2 повтора.
    При подключении API блок удаляется, данные будут приходить из запроса */
const MOCK_USERS: FavoritesPageUser[] = [
  withSkills('user-1', 'Виктория', 'Кемерово', 30),
  withSkills('user-2', 'Елизавета', 'Владивосток', 25),
  withSkills('user-3', 'Виктория', 'Сочи', 31),
  withSkills('user-4', 'Елена', 'Красноярск', 28),
  withSkills('user-5', 'Константин', 'Иркутск', 36),
  withSkills('user-6', 'София', 'Абакан', 24),
  withSkills('user-7', 'Екатерина', 'Пермь', 33),
  withSkills('user-8', 'Дарья', 'Ярославль', 26),
  withSkills('user-9', 'Алла', 'Архангельск', 22),
  withSkills('user-10', 'Виктория', 'Кемеровo', 30),
  withSkills('user-11', 'Елизавета', 'Владивосток', 25),
  withSkills('user-12', 'Виктория', 'Сочи', 31),
  withSkills('user-13', 'Елена', 'Красноярск', 28),
  withSkills('user-14', 'Константин', 'Иркутск', 36),
  withSkills('user-15', 'София', 'Абакан', 24),
  withSkills('user-16', 'Екатерина', 'Пермь', 33),
  withSkills('user-17', 'Дарья', 'Ярославль', 26),
  withSkills('user-18', 'Алла', 'Архангельск', 22),
]

interface FavoritesPageProps {
  /** Список пользователей ленты. По умолчанию — тестовые моки до подключения API */
  users?: FavoritesPageUser[]
}

export default function FavoritesPage({ users = MOCK_USERS }: FavoritesPageProps) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE)

  const visibleUsers = users.slice(0, visibleCount)

  useEffect(() => {
    function isNearBottom() {
      const { scrollHeight, scrollTop } = document.documentElement
      return window.innerHeight + scrollTop >= scrollHeight - SCROLL_THRESHOLD
    }

    let timer: ReturnType<typeof setTimeout>

    function handleScroll() {
      if (isNearBottom()) {
        clearTimeout(timer)
        timer = setTimeout(() => {
          setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, users.length))
        }, 1000)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(timer)
    }
  }, [users.length])

  return (
    <div className={styles.page}>
      <div className={styles.filters}>
        <FiltersBar />
      </div>

      <section className={styles.content} aria-label="Избранные пользователи">
        <h1 className={styles.title}>Избранное</h1>

        <div className={styles.grid}>
          {visibleUsers.map((user, index) => (
            <UserCard
              key={user.id}
              name={user.name}
              city={user.city}
              age={user.age}
              photo={user.photo ?? ''}
              isLiked
              likesCount={(index + 1) * 3}
              skills={user.skills}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
