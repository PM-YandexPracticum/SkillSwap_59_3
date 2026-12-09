import { useLayoutEffect, useRef } from 'react'
import type { MouseEvent } from 'react'

import { Button } from '@/shared/ui/Button'
import { IllustratedMessage } from '@/shared/ui/IllustratedMessage'

import doneIcon from './done.svg'
import notificationIcon from './notification.svg'
import styles from './SuccessModal.module.css'

export interface SuccessModalProps {
  isOpen: boolean
  image: string
  imageAlt?: string
  title: string
  description: string
  onDone: () => void
  onClose?: () => void
}

export function SuccessModal({
  isOpen,
  image,
  imageAlt = '',
  title,
  description,
  onDone,
  onClose,
}: SuccessModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!isOpen) return

    const previouslyFocused = document.activeElement
    const modal = modalRef.current
    const doneButton = modal?.querySelector<HTMLButtonElement>('button')

    doneButton?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose?.()
        return
      }

      if (event.key === 'Tab') {
        event.preventDefault()
        doneButton?.focus()
      }
    }

    function handleFocusIn(event: FocusEvent) {
      if (modal && !modal.contains(event.target as Node)) {
        doneButton?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('focusin', handleFocusIn)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('focusin', handleFocusIn)

      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
        previouslyFocused.focus()
      }
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  function handleOverlayClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      onClose?.()
    }
  }

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div
        ref={modalRef}
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div
          className={[
            styles.message,
            image === doneIcon ? styles.done : '',
            image === notificationIcon ? styles.notification : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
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