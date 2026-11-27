import { useState, useRef, useId, type DragEvent, type ChangeEvent } from 'react'
import iconGalleryAdd from './icon-gallery-add.svg'
import styles from './SkillImageUpload.module.css'

interface SkillImageUploadProps {
  /** Колбэк, который получает массив выбранных файлов */
  onChange?: (files: File[]) => void
  /** Дополнительный класс для настройки ширины из формы */
  className?: string
}

/**
 * Блок загрузки изображений навыка.
 * Поддерживает выбор файлов через кнопку и перетаскивание (drag&drop).
 */
export function SkillImageUpload({ onChange, className }: SkillImageUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const inputId = useId()

  // Выбор файлов через диалоговое окно
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = Array.from(e.target.files)
      onChange?.(filesArray)
    }
  }

  // Drag & Drop: при наведении файла
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault() // Обязательно, чтобы браузер разрешил drop
    setIsDragOver(true)
  }

  // Drag & Drop: файл убрали из области
  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  // Drag & Drop: файл отпустили над областью
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(false)

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const filesArray = Array.from(e.dataTransfer.files).filter(file =>
        file.type.startsWith('image/')
      )
      if (filesArray.length > 0) {
        onChange?.(filesArray)
      }
    }
  }

  // Клик по всей области открывает выбор файлов
  const handleBlockClick = () => {
    inputRef.current?.click()
  }

  return (
    <div
      className={`${styles.uploadArea} ${isDragOver ? styles.dragOver : ''} ${className ?? ''}`}
      onClick={handleBlockClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          inputRef.current?.click()
        }
      }}
    >
      {/* Скрытый input для выбора файлов */}
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        multiple
        accept="image/*"
        className={styles.hiddenInput}
        onChange={handleFileChange}
      />

      <p className={styles.hint}>Перетащите или выберите изображения навыка</p>

      <button type="button" className={styles.uploadButton}>
        <img src={iconGalleryAdd} alt="" className={styles.icon} width={24} height={24} />
        <span>Выбрать изображения</span>
      </button>
    </div>
  )
}