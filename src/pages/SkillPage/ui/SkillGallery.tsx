import { useState } from 'react'
import styles from './SkillGallery.module.css'

export type Photo = {
  id: string
  src: string
  alt: string
}

type SkillGalleryProps = {
  photos: Photo[]
}

export const SkillGallery = ({ photos }: SkillGalleryProps) => {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)

  if (photos.length === 0) {
    return null
  }

  const currentIndex = Math.min(activePhotoIndex, photos.length - 1)

  const handlePrev = () => {
    setActivePhotoIndex((prev) => (prev - 1 + photos.length) % photos.length)
  }

  const handleNext = () => {
    setActivePhotoIndex((prev) => (prev + 1) % photos.length)
  }

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImage}>
        <img
          src={photos[currentIndex].src}
          alt={photos[currentIndex].alt}
          className={styles.mainImageImg}
        />

        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowPrev}`}
          onClick={handlePrev}
          aria-label="Предыдущее фото"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M15 18L9 12L15 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowNext}`}
          onClick={handleNext}
          aria-label="Следующее фото"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9 6L15 12L9 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className={styles.thumbnails}>
        {photos.slice(0, 3).map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            className={styles.thumbnail}
            onClick={() => setActivePhotoIndex(index)}
            aria-label={`Показать фото: ${photo.alt}`}
            aria-pressed={currentIndex === index}
          >
            <img src={photo.src} alt="" className={styles.thumbnailImg} />

            {index === 2 && photos.length > 3 && (
              <div className={styles.overlay} aria-hidden="true">
                +{photos.length - 3}
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
