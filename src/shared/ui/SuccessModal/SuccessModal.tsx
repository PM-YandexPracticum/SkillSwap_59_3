import { Button } from '@/shared/ui/Button'
import { IllustratedMessage } from '@/shared/ui/IllustratedMessage'

import styles from './SuccessModal.module.css'

export interface SuccessModalProps {
  isOpen: boolean
  image: string
  imageAlt?: string
  title: string
  description: string
  onDone: () => void
}

export function SuccessModal({
  isOpen,
  image,
  imageAlt = '',
  title,
  description,
  onDone,
}: SuccessModalProps) {
  if (!isOpen) return null

  return (
    <div className={styles.overlay}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className={styles.message}>
          <IllustratedMessage
            image={image}
            imageAlt={imageAlt}
            title={title}
            description={description}
            actions={
              <Button className="filled" onClick={onDone}>
                Готово
              </Button>
            }
          />
        </div>
      </div>
    </div>
  )
}