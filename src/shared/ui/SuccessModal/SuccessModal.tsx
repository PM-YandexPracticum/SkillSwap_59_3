import { useLayoutEffect, useRef } from 'react'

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
  const modalRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!isOpen) return

    const previouslyFocused = document.activeElement
    const modal = modalRef.current
    const doneButton = modal?.querySelector<HTMLButtonElement>('button')

    doneButton?.focus()

    function handleKeyDown(event: KeyboardEvent) {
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
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className={styles.overlay}>
      <div
        ref={modalRef}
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