import { useState } from 'react'
import styles from './SkillGallery.module.css'

export type Photo = {
  id: string
  src: string
  alt: string
}

export type SkillGalleryProps = {
  photos: Photo[]
  showArrows?: boolean
}

export const SkillGallery = ({ photos, showArrows = false }: SkillGalleryProps) => {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)

  if (photos.length === 0) {
    return null
  }

  const currentIndex = Math.min(activePhotoIndex, photos.length - 1)

  const visibleThumbnailPhotos = Array.from(
    { length: Math.min(3, photos.length - 1) },
    (_, index) => {
      const photoIndex = (currentIndex + index + 1) % photos.length

      return {
        photo: photos[photoIndex],
        index: photoIndex,
      }
    },
  )

  const hiddenPhotosCount = photos.length - 1 - visibleThumbnailPhotos.length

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

        {showArrows && (
          <>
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
          </>
        )}
      </div>

      {visibleThumbnailPhotos.length > 0 && (
        <div className={styles.thumbnails}>
          {visibleThumbnailPhotos.map(({ photo, index }, thumbnailIndex) => (
            <button
              key={photo.id}
              type="button"
              className={styles.thumbnail}
              onClick={() => setActivePhotoIndex(index)}
              aria-label={`Показать фото: ${photo.alt}`}
            >
              <img src={photo.src} alt="" className={styles.thumbnailImg} />

              {thumbnailIndex === visibleThumbnailPhotos.length - 1 && hiddenPhotosCount > 0 && (
                <div className={styles.overlay} aria-hidden="true">
                  +{hiddenPhotosCount}
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
