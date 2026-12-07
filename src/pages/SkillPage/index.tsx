import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { fetchUsers, toggleUserLike } from '@/entities/user/model/usersSlice'
import { ROUTES } from '@/shared/lib/constants'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import type { PublicUser, Skill } from '@/shared/types'
import type { UserCardProps } from '@/widgets/UserCard'
import type { SkillCategory } from '@/entities/skillCategory/model/types'
import { SkillAuthor } from './ui/SkillAuthor'
import { SimilarOffers } from './ui/SimilarOffers'
import { SkillOfferCard } from './ui/SkillOfferCard'
import styles from './SkillPage.module.css'

const SKILL_TAG_CATEGORY_MAP: Record<string, string> = {
  creativity: 'creative',
}

function getSkillTagCategory(categoryId?: string) {
  if (!categoryId) return 'more'
  return SKILL_TAG_CATEGORY_MAP[categoryId] ?? categoryId
}

function findSubcategory(subcategoryId: string, categories: SkillCategory[]) {
  for (const category of categories) {
    const subcategory = category.subcategories.find(({ id }) => id === subcategoryId)

    if (subcategory) {
      return { category, subcategory }
    }
  }

  return null
}

function toSkill(
  id: string,
  title: string,
  type: Skill['type'],
  subcategoryId: string,
  categories: SkillCategory[],
): Skill {
  const match = findSubcategory(subcategoryId, categories)

  return {
    id,
    title,
    description: '',
    type,
    category: getSkillTagCategory(match?.category.id),
    tags: [],
    imageUrl: null,
    authorId: id.split('-')[0],
    createdAt: '',
  }
}

function toUserCard(
  user: PublicUser,
  categories: SkillCategory[],
  isLiked: boolean,
): UserCardProps {
  const teachMatch = findSubcategory(user.skillToTeachSubcategoryId, categories)
  const teachSkill = {
    name: user.skillToTeach,
    category: getSkillTagCategory(teachMatch?.category.id),
    skillType: 'teach' as const,
  }
  const learnSkills = user.skillsToLearn.map((subcategoryId) => {
    const match = findSubcategory(subcategoryId, categories)

    return {
      name: match?.subcategory.name ?? subcategoryId,
      category: getSkillTagCategory(match?.category.id),
      skillType: 'learn' as const,
    }
  })

  return {
    id: user.id,
    name: user.name,
    city: user.city,
    age: user.age,
    photo: user.photo,
    isLiked,
    likesCount: user.likedByUserIds.length,
    skills: [teachSkill, ...learnSkills],
  }
}

export default function SkillPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { users, status: usersStatus } = useAppSelector((state) => state.users)
  const currentUserId = useAppSelector((state) => state.auth.currentUserId)
  const currentUser = users.find((user) => user.id === currentUserId)
  const [categories, setCategories] = useState<SkillCategory[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    if (usersStatus === 'idle') void dispatch(fetchUsers())
  }, [dispatch, usersStatus])

  useEffect(() => {
    const controller = new AbortController()

    fetch('/db/skill-categories.json', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Не удалось загрузить категории')
        return response.json() as Promise<SkillCategory[]>
      })
      .then(setCategories)
      .catch((error: unknown) => {
        if (error instanceof Error && error.name !== 'AbortError') {
          setHasError(true)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })

    return () => controller.abort()
  }, [])

  const author = users[0]

  function handleLike(targetUserId: string) {
    if (!currentUserId) {
      navigate(ROUTES.LOGIN, { state: { from: location } })
      return
    }
    void dispatch(toggleUserLike({ targetUserId }))
  }

  const similarUsers = useMemo(() => {
    if (!author) return []

    const matches = users.filter(
      (user) => user.id !== author.id &&
        user.skillToTeachSubcategoryId === author.skillToTeachSubcategoryId,
    )
    const candidates = matches.length > 0
      ? matches
      : users.filter((user) => user.id !== author.id)

    return candidates.map((user) =>
      toUserCard(user, categories, currentUser?.likedUserIds.includes(user.id) ?? false),
    )
  }, [author, categories, currentUser, users])

  if (isLoading || usersStatus === 'idle' || usersStatus === 'loading') {
    return <main className={styles.page}>Загрузка...</main>
  }

  if (hasError || usersStatus === 'failed' || !author) {
    return (
      <main className={styles.page}>
        <p className={styles.message}>Не удалось загрузить предложение навыка.</p>
      </main>
    )
  }

  const skillMatch = findSubcategory(author.skillToTeachSubcategoryId, categories)
  const authorSkillsToTeach = [
    toSkill(`${author.id}-teach`, author.skillToTeach, 'teach', author.skillToTeachSubcategoryId, categories),
  ]
  const authorSkillsToLearn = author.skillsToLearn.map((subcategoryId) => {
    const match = findSubcategory(subcategoryId, categories)

    return toSkill(
      `${author.id}-${subcategoryId}`,
      match?.subcategory.name ?? subcategoryId,
      'learn',
      subcategoryId,
      categories,
    )
  })

  return (
    <main className={styles.page}>
      <div className={styles.topRow}>
        <SkillAuthor
          name={author.name}
          city={author.city}
          age={author.age}
          photo={author.photo}
          about={author.about ?? ''}
          skillsToTeach={authorSkillsToTeach}
          skillsToLearn={authorSkillsToLearn}
        />
        <SkillOfferCard
          title={author.skillToTeach}
          category={skillMatch?.category.name ?? 'Навыки'}
          subcategory={skillMatch?.subcategory.name ?? author.skillToTeachSubcategoryId}
          description={author.skillToTeachDescription}
          photos={(author.galleryImages ?? []).map((path, index) => ({
            id: path,
            src: path,
            alt: `Фото из галереи ${index + 1}`,
          }))}
          detailsClassName={styles.offerDetails}
        />
      </div>
      <SimilarOffers users={similarUsers} onLike={handleLike} className={styles.similarOffers} />
    </main>
  )
}
