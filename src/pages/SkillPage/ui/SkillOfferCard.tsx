import { SkillDetails } from '@/entities/skill/ui'
import { Button } from '@/shared/ui/Button'
import { LikeButton } from '@/entities/user'
import type { Photo } from '@/entities/skill/ui/SkillGallery'
import styles from './SkillOfferCard.module.css'

export interface SkillOfferCardProps {
  title: string
  category: string
  subcategory: string
  description: string
  photos: Photo[]
  detailsClassName?: string
  isLiked?: boolean
  onLike?: () => void
  isExchangeProposed?: boolean
  onProposeExchange?: () => void
}

function ClockIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15.5 14" />
    </svg>
  )
}

export const SkillOfferCard = ({
  title,
  category,
  subcategory,
  description,
  photos,
  detailsClassName,
  isLiked = false,
  onLike,
  isExchangeProposed = false,
  onProposeExchange,
}: SkillOfferCardProps) => {
  return (
    <div className={styles.card}>
      <div className={styles.actions}>
        <LikeButton isLiked={isLiked} showCount={false} onClick={onLike} />
        <button className={styles.iconButton} aria-label="Поделиться">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="18" cy="5" r="3"></circle>
            <circle cx="6" cy="12" r="3"></circle>
            <circle cx="18" cy="19" r="3"></circle>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
          </svg>
        </button>
        <button className={styles.iconButton} aria-label="Ещё">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="1"></circle>
            <circle cx="19" cy="12" r="1"></circle>
            <circle cx="5" cy="12" r="1"></circle>
          </svg>
        </button>
      </div>

      <SkillDetails
        title={title}
        category={category}
        subcategory={subcategory}
        description={description}
        photos={photos}
        showArrows={true}
        className={detailsClassName}
        actions={
          isExchangeProposed ? (
            <Button className="outline" disabled>
              <ClockIcon />
              Обмен предложен
            </Button>
          ) : (
            <Button className="filled" onClick={onProposeExchange}>
              Предложить обмен
            </Button>
          )
        }
      />
    </div>
  )
<<<<<<< HEAD
}
=======
}
>>>>>>> 8f33b8dee2cba48a77a95e8a54ed483dc11f74ef
