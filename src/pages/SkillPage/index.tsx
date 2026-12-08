import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchUsers } from '@/entities/user/model/usersSlice'
import { loadSkillCategories, type SkillCategory } from '@/entities/skillCategory'
import type { PublicUser, Skill } from '@/shared/types'
<<<<<<< HEAD
import type { UserCardProps } from '@/widgets/UserCard'
import type { SkillCategory } from '@/entities/skillCategory/model/types'
import { useAppSelector } from '@/store/hooks'
import { SuccessModal } from '@/shared/ui/SuccessModal'
import notificationIcon from '@/shared/ui/SuccessModal/notification.svg'
import { addExchangeNotification } from '@/shared/lib/notifications'
=======
>>>>>>> origin/develop
import { SkillAuthor } from './ui/SkillAuthor'
import { SimilarOffers } from './ui/SimilarOffers'
import { SkillOfferCard } from './ui/SkillOfferCard'
import NotFoundPage from '@/pages/NotFoundPage'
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

function toUserCard(user: PublicUser, categories: SkillCategory[]) {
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
    isLiked: false,
    likesCount: user.likedByUserIds.length,
    skills: [teachSkill, ...learnSkills],
  }
}

export default function SkillPage() {
<<<<<<< HEAD
  const currentUserId = useAppSelector((state) => state.auth.currentUserId)
  const [data, setData] = useState<SkillPageData>({ users: [], categories: [] })
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false)
  const [isExchangeProposed, setIsExchangeProposed] = useState(false)
=======
  const { id: skillId } = useParams<{ id: string }>()
  const dispatch = useAppDispatch()
  const users = useAppSelector((state) => state.users.users)
  const usersStatus = useAppSelector((state) => state.users.status)

  const [categories, setCategories] = useState<SkillCategory[]>([])
  const [isLoadingCategories, setIsLoadingCategories] = useState(true)
>>>>>>> origin/develop

  useEffect(() => {
    if (usersStatus === 'idle') {
      dispatch(fetchUsers())
    }
  }, [usersStatus, dispatch])

  useEffect(() => {
    loadSkillCategories()
      .then(setCategories)
      .catch((error) => console.error('Ошибка загрузки категорий:', error))
      .finally(() => setIsLoadingCategories(false))
  }, [])

  const author = useMemo(() => {
    if (!skillId) return null
  
    return users.find((user) => `${user.id}-teach` === skillId) ?? null
  }, [users, skillId])

  const similarUsers = useMemo(() => {
    if (!author) return []
<<<<<<< HEAD

    const matches = data.users.filter(
=======
    const matches = users.filter(
>>>>>>> origin/develop
      (user) =>
        user.id !== author.id &&
        user.skillToTeachSubcategoryId === author.skillToTeachSubcategoryId,
    )
    const candidates = matches.length > 0 ? matches : users.filter((user) => user.id !== author.id)
    return candidates.map((user) => toUserCard(user, categories))
  }, [author, categories, users])

  const isLoading = usersStatus === 'loading' || usersStatus === 'idle' || isLoadingCategories

  function handleOpenExchangeModal() {
    setIsSuccessModalOpen(true)
  }

  function handleCloseExchangeModal() {
    setIsSuccessModalOpen(false)
  }

  function handleConfirmExchange() {
    if (!author) return

    if (currentUserId) {
      addExchangeNotification(currentUserId, author.name)
    }

    setIsExchangeProposed(true)
    setIsSuccessModalOpen(false)
  }

  if (isLoading) {
    return <main className={styles.page}>Загрузка...</main>
  }

  if (!author) {
    return <NotFoundPage />
  }

  const skillMatch = findSubcategory(author.skillToTeachSubcategoryId, categories)
  const authorSkillsToTeach = [
    toSkill(
      `${author.id}-teach`,
      author.skillToTeach,
      'teach',
      author.skillToTeachSubcategoryId,
<<<<<<< HEAD
      data.categories,
=======
      categories,
>>>>>>> origin/develop
    ),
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
<<<<<<< HEAD
    <>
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
            isExchangeProposed={isExchangeProposed}
            onProposeExchange={handleOpenExchangeModal}
          />
        </div>
        <SimilarOffers users={similarUsers} className={styles.similarOffers} />
      </main>

      <SuccessModal
        isOpen={isSuccessModalOpen}
        image={notificationIcon}
        imageAlt="Уведомление"
        title="Вы предложили обмен"
        description="Теперь дождитесь подтверждения. Вам придёт уведомление"
        onDone={handleConfirmExchange}
        onClose={handleCloseExchangeModal}
      />
    </>
=======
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
          description={author.skillToTeachDescription ?? ''}
          photos={(author.galleryImages ?? []).map((path, index) => ({
            id: path,
            src: path,
            alt: `Фото из галереи ${index + 1}`,
          }))}
          detailsClassName={styles.offerDetails}
        />
      </div>
      <SimilarOffers users={similarUsers} className={styles.similarOffers} />
    </main>
>>>>>>> origin/develop
  )
}