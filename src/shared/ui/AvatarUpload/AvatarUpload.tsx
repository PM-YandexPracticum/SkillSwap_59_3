import { useState, useRef, useEffect } from 'react'
import type { ChangeEvent } from 'react'

import styles from './AvatarUpload.module.css'
import userIcon from './user-icon.svg'

interface AvatarUploadProps {
  value?: File | null
  initialPreview?: string | null
  onChange?: (file: File) => void
}

export function AvatarUpload({ value, initialPreview, onChange }: AvatarUploadProps) {
  const [localFile, setLocalFile] = useState<File | null>(null)
  const file = value === undefined ? localFile : value
  const [preview, setPreview] = useState<string | null>(initialPreview || null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file)
      setPreview(url)
      return () => { URL.revokeObjectURL(url) }
    } else {
      setPreview(initialPreview || null)
    }
  }, [file, initialPreview])

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]

    if (!selectedFile || !selectedFile.type.startsWith('image/')) return

    setLocalFile(selectedFile)
    onChange?.(selectedFile)
    event.target.value = ''
  }

  return (
    <>
      <button
        type="button"
        className={styles.container}
        onClick={handleClick}
        aria-label="Загрузить аватар"
      >
        <div className={styles.avatar}>
          {preview ? (
            <img
              src={preview}
              alt="Предпросмотр аватара"
              className={styles.image}
            />
          ) : (
            <img
              src={userIcon}
              alt=""
              className={styles.icon}
            />
          )}
        </div>

        <div className={styles.addButton} aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 3v10M3 8h10"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className={styles.input}
        aria-label="Выберите изображение аватара"
      />
    </>
  )
}
