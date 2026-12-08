import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { FiltersBar } from '@/widgets/FiltersBar'
import { UserCard } from '@/widgets/UserCard'
import { Button } from '@/shared/ui/Button'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchUsers, toggleUserLike } from '@/entities/user/model/usersSlice'
import { setFavoriteIds } from '@/features/favorites/model/favoritesSlice'
import { ROUTES } from '@/shared/lib/constants'
import styles from './FavoritesPage.module.css'

interface SkillCategory { id: string; subcategories: { id: string; name: string }[] }
const CATEGORY_MAP: Record<string, string> = { creative: 'creative', creativity: 'creative', languages: 'languages', business: 'business', education: 'education', health: 'health', home: 'home' }
function getCategoryColor(id: string, categories: SkillCategory[]) {
  for (const category of categories) if (category.subcategories.some((item) => item.id === id)) return CATEGORY_MAP[category.id] ?? 'more'
  return 'more'
}
function getSubcategoryName(id: string, categories: SkillCategory[]) {
  for (const category of categories) { const item = category.subcategories.find((subcategory) => subcategory.id === id); if (item) return item.name }
  return id
}
function getAge(birthDate: string) {
  const birth = new Date(birthDate)
  if (Number.isNaN(birth.getTime())) return 0
  const today = new Date()
  return today.getFullYear() - birth.getFullYear() - (today.getMonth() < birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate()) ? 1 : 0)
}

export default function FavoritesPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { users, status, error } = useAppSelector((state) => state.users)
  const { userIds } = useAppSelector((state) => state.favorites)
  const currentUserId = useAppSelector((state) => state.auth.currentUserId)
  const currentUser = users.find((user) => user.id === currentUserId)
  const [categories, setCategories] = useState<SkillCategory[]>([])

  useEffect(() => { if (status === 'idle') dispatch(fetchUsers()) }, [dispatch, status])
  useEffect(() => {
    fetch('/db/skill-categories.json').then((response) => response.json()).then(setCategories).catch((loadError) => console.error('Ошибка загрузки категорий:', loadError))
  }, [])
  useEffect(() => { dispatch(setFavoriteIds(currentUser?.likedUserIds ?? [])) }, [dispatch, currentUserId, currentUser?.likedUserIds])

  const favoriteUsers = useMemo(() => userIds.map((id) => users.find((user) => user.id === id)).filter((user): user is NonNullable<typeof user> => Boolean(user)).map((user) => ({
    id: user.id,
    skillId: `${user.id}-teach`,
    name: user.name,
    city: user.city,
    age: user.birthDate ? getAge(user.birthDate) : user.age,
    photo: user.photo ?? '',
    isLiked: true,
    likesCount: user.likedByUserIds?.length ?? 0,
    skills: [
      { name: user.skillToTeach, category: getCategoryColor(user.skillToTeachSubcategoryId, categories), skillType: 'teach' as const },
      ...user.skillsToLearn.map((id) => ({ name: getSubcategoryName(id, categories), category: getCategoryColor(id, categories), skillType: 'learn' as const })),
    ],
  })), [userIds, users, categories])

  const handleLike = (targetUserId: string) => dispatch(toggleUserLike({ targetUserId }))

  return (
    <div className={styles.page}>
      <div className={styles.filters}><FiltersBar /></div>
      <section className={styles.content} aria-label="Избранные пользователи">
        <h1 className={styles.title}>Избранное</h1>
        {status === 'loading' || status === 'idle' ? <p>Загрузка...</p> : status === 'failed' ? <p role="alert">{error ?? 'Не удалось загрузить пользователей'}</p> : favoriteUsers.length === 0 ? (
          <div className={styles.emptyState}>
            <p>Пока нет избранных предложений</p>
            <Button className="filled" onClick={() => navigate(ROUTES.HOME, { state: { from: location } })}>Вернуться в каталог</Button>
          </div>
        ) : (
          <div className={styles.grid}>
            {favoriteUsers.map((user) => <UserCard key={user.id} {...user} onLike={handleLike} />)}
          </div>
        )}
      </section>
    </div>
  )
}
