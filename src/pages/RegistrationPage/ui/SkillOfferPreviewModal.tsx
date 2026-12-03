import { useEffect, useState } from 'react'
import { SkillDetails } from '@/entities/skill/ui/SkillDetails'
import type { Photo } from '@/entities/skill/ui/SkillGallery'
import { mockSkillData } from '@/entities/skill/model/mockSkillData'
import { Button } from '@/shared/ui/Button'
import type { SkillDraft } from '../registrationDraft'
import styles from './SkillOfferPreviewModal.module.css'

export interface SkillOfferPreviewModalProps {
  data: SkillDraft
  onEdit: () => void
  onConfirm: () => void
}

export function SkillOfferPreviewModal({ data, onEdit, onConfirm }: SkillOfferPreviewModalProps) {
  const [photos, setPhotos] = useState<Photo[]>([])

  useEffect(() => {
    const nextPhotos = data.images.map((file, index) => ({
      id: `${file.name}-${file.lastModified}-${index}`,
      src: URL.createObjectURL(file),
      alt: file.name || `Фотография навыка ${index + 1}`,
    }))

    setPhotos(nextPhotos)

    return () => {
      nextPhotos.forEach((photo) => URL.revokeObjectURL(photo.src))
    }
  }, [data.images])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onEdit()
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onEdit])

  const categories = mockSkillData.categories
  const category = categories
    .filter((item) => data.categoryIds.includes(item.id))
    .map((item) => item.name)
    .join(', ')
  const subcategory = categories
    .flatMap((item) => item.subcategories)
    .filter((item) => data.subcategoryIds.includes(item.id))
    .map((item) => item.name)
    .join(', ')

  return (
    <div
      className={styles.backdrop}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onEdit()
      }}
    >
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="skill-offer-preview-title"
        aria-describedby="skill-offer-preview-description"
      >
        <header className={styles.heading}>
          <h2 id="skill-offer-preview-title">Ваше предложение</h2>
          <p id="skill-offer-preview-description">
            Пожалуйста, проверьте и подтвердите правильность данных
          </p>
        </header>

        <SkillDetails
          className={styles.previewDetails}
          title={data.skillName}
          category={category}
          subcategory={subcategory}
          description={data.description}
          photos={photos}
          showArrows={false}
          actions={(
            <>
              <Button className={`outline ${styles.editButton}`} onClick={onEdit}>
                Редактировать
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                  <path d="M12 20h9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  <path d="m16.5 3.5 4 4L8 20H4v-4L16.5 3.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Button>
              <Button className={`filled ${styles.confirmButton}`} onClick={onConfirm}>
                Готово
              </Button>
            </>
          )}
        />
      </section>
    </div>
  )
}
