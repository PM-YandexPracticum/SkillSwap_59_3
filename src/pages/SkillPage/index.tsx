import { useEffect, useMemo, useState } from 'react'
import type { PublicUser, Skill } from '@/shared/types'
import type { UserCardProps } from '@/widgets/UserCard'
import type { SkillCategory } from '@/entities/skillCategory/model/types'
import { useAppSelector } from '@/store/hooks'
import { SuccessModal } from '@/shared/ui/SuccessModal'
import notificationIcon from '@/shared/ui/SuccessModal/notification.svg'
import { addExchangeNotification } from '@/shared/lib/notifications'
import { SkillAuthor } from './ui/SkillAuthor'
import { SimilarOffers } from './ui/SimilarOffers'
import { SkillOfferCard } from './ui/SkillOfferCard'
import styles from './SkillPage.module.css'

interface SkillPageData {
  users: PublicUser[]
  categories: SkillCategory[]
}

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

function toUserCard(user: PublicUser, categories: SkillCategory[]): UserCardProps {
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
  const currentUserId = useAppSelector((state) => state.auth.currentUserId)
  const [data, setData] = useState<SkillPageData>({ users: [], categories: [] })
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false)
  const [isExchangeProposed, setIsExchangeProposed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    Promise.all([
      fetch('/db/users.json', { signal: controller.signal }).then((response) => {
        if (!response.ok) throw new Error('Не удалось загрузить пользователей')
        return response.json() as Promise<PublicUser[]>
      }),
      fetch('/db/skill-categories.json', { signal: controller.signal }).then((response) => {
        if (!response.ok) throw new Error('Не удалось загрузить категории')
        return response.json() as Promise<SkillCategory[]>
      }),
    ])
      .then(([users, categories]) => setData({ users, categories }))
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

  const author = data.users[0]

  const similarUsers = useMemo(() => {
    if (!author) return []

    const matches = data.users.filter(
      (user) =>
        user.id !== author.id &&
        user.skillToTeachSubcategoryId === author.skillToTeachSubcategoryId,
    )
    const candidates = matches.length > 0
      ? matches
      : data.users.filter((user) => user.id !== author.id)

    return candidates.map((user) => toUserCard(user, data.categories))
  }, [author, data.categories, data.users])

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

  if (hasError || !author) {
    return (
      <main className={styles.page}>
        <p className={styles.message}>Не удалось загрузить предложение навыка.</p>
      </main>
    )
  }

  const skillMatch = findSubcategory(author.skillToTeachSubcategoryId, data.categories)
  const authorSkillsToTeach = [
    toSkill(
      `${author.id}-teach`,
      author.skillToTeach,
      'teach',
      author.skillToTeachSubcategoryId,
      data.categories,
    ),
  ]
  const authorSkillsToLearn = author.skillsToLearn.map((subcategoryId) => {
    const match = findSubcategory(subcategoryId, data.categories)

    return toSkill(
      `${author.id}-${subcategoryId}`,
      match?.subcategory.name ?? subcategoryId,
      'learn',
      subcategoryId,
      data.categories,
    )
  })

  return (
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
  )
}