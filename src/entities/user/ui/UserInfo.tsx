import { useState } from 'react'
import defaultPhoto from './user-icon-default.svg'
import styles from './UserInfo.module.css'

export interface UserInfoProps {
  name: string
  city: string
  age: number
  photo?: string | null
}

// «год» / «года» / «лет» в зависимости от числа
function getAgeWord(age: number): string {
  const lastTwo = age % 100
  const lastDigit = age % 10

  if (lastTwo >= 11 && lastTwo <= 14) return 'лет'
  if (lastDigit === 1) return 'год'
  if (lastDigit >= 2 && lastDigit <= 4) return 'года'
  return 'лет'
}

export function UserInfo({ name, city, age, photo }: UserInfoProps) {
  const [failedPhoto, setFailedPhoto] = useState<string | null>(null)
  const imgSrc = photo && photo !== failedPhoto ? photo : defaultPhoto

  return (
    <div className={styles.card}>
      <div className={styles.photoWrapper}>
        <img
          src={imgSrc}
          alt={name}
          className={imgSrc === defaultPhoto ? `${styles.photo} ${styles.placeholder}` : styles.photo}
          onError={() => setFailedPhoto(photo ?? null)}
        />
      </div>
      <div className={styles.info}>
        <span className={styles.name}>{name}</span>
        <span className={styles.meta}>
          {city}, {age} {getAgeWord(age)}
        </span>
      </div>
    </div>
  )
}
