import { SkillGallery, type Photo } from './SkillGallery'
import styles from './SkillDetails.module.css'

export type SkillDetailsProps = {
  title: string
  category: string
  subcategory: string
  description: string
  photos: Photo[]
  showArrows?: boolean
}

export const SkillDetails = ({
  title,
  category,
  subcategory,
  description,
  photos,
  showArrows = false,
}: SkillDetailsProps) => {
  return (
    <section className={styles.details}>
      <div className={styles.content}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.category}>
          {category} <span aria-hidden="true">/</span> {subcategory}
        </p>
        <p className={styles.description}>{description}</p>
      </div>

      <SkillGallery photos={photos} showArrows={showArrows} />
    </section>
  )
}
