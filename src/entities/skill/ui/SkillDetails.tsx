import type { ReactNode } from 'react'
import { SkillGallery, type Photo } from './SkillGallery'
import styles from './SkillDetails.module.css'

export type SkillDetailsProps = {
  title: string
  category: string
  subcategory: string
  description: string
  photos: Photo[]
  showArrows?: boolean
  className?: string
  actions?: ReactNode
}

export const SkillDetails = ({
  title,
  category,
  subcategory,
  description,
  photos,
  showArrows = false,
  className = '',
  actions,
}: SkillDetailsProps) => {
  return (
    <section className={[styles.details, className].filter(Boolean).join(' ')}>
      <div className={styles.content}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.category}>
          {category} <span aria-hidden="true">/</span> {subcategory}
        </p>
        <p className={styles.description}>{description}</p>
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>

      <SkillGallery photos={photos} showArrows={showArrows} />
    </section>
  )
}
