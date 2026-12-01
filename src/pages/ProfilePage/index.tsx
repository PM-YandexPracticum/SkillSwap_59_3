// TODO: реализовать страницу ProfilePage
import { useState } from 'react'
import Input from '@/shared/ui/Input/Input'
import { DateField } from '@/shared/ui/DateField/DateField'
import { SelectField } from '@/shared/ui/SelectField/SelectField'
import { CityCombobox } from '@/shared/ui/CityCombobox/CityCombobox'
import { Textarea } from '@/shared/ui/Textarea/Textarea'
import { AvatarUpload } from '@/shared/ui/AvatarUpload/AvatarUpload'
import { Button, ButtonLink } from '@/shared/ui/Button'
import { ProfileSidebar } from '@/pages/ProfilePage/ui/ProfileSidebar'

import styles from './ProfilePage.module.css'
import { Link } from 'react-router-dom'

const genderOptions = [
  { value: 'female', label: 'Женский' },
  { value: 'male', label: 'Мужской' },
  { value: 'other', label: 'Не указывать' },
]

type ProfileData = {
  email: string
  name: string
  birthDate: Date | undefined
  gender: string
  city: string
  about: string
  avatar: string | null
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<ProfileData>({
    email: '',
    name: '',
    birthDate: undefined,
    gender: '',
    city: '',
    about: '',
    avatar: null,
  })

  // Пока файл нужен только на стороне клиента.
  // Позже его можно будет передать в API.
  const [, setAvatarFile] = useState<File | null>(null)

  const updateField = <K extends keyof ProfileData>(field: K, value: ProfileData[K]) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  return (
    <main className={styles.page}>
      <ProfileSidebar />
      <section className={styles.content}>
        <div className={styles.form}>
          <div className={styles.fields}>
            <div className={`${styles.inputLink} ${styles.editableInput}`}>
              <Input
                label="Почта"
                type="email"
                placeholder="Введите электронную почту"
                value={profile.email}
                onChange={(event) => updateField('email', event.target.value)}
              />
              <button type="button" className={styles.passwordButton}>
                {' '}
                Изменить пароль{' '}
              </button>
            </div>

            <div className={styles.editableInput}>
              <Input
                label="Имя"
                placeholder="Введите имя"
                value={profile.name}
                onChange={(event) => updateField('name', event.target.value)}
              />
            </div>

            <div className={styles.smallField}>
              <DateField
                value={profile.birthDate}
                onChange={(date) => updateField('birthDate', date)}
              />

              <SelectField
                label="Пол"
                value={profile.gender}
                options={genderOptions}
                placeholder="Выберите пол"
                onChange={(value) => updateField('gender', value)}
              />
            </div>
            {/* Тестовый массив городов передан из компонента, при улучшении можно передать через пропс cities */}

            <CityCombobox
              label="Город"
              placeholder="Выберите город"
              value={profile.city}
              onChange={(value) => updateField('city', value)}
            />

            <div className={`${styles.editaleTextArea} ${styles.editableInput}`}>
              <Textarea
                label="О себе"
                placeholder="Расскажите немного о себе"
                value={profile.about}
                onChange={(value) => updateField('about', value)}
              />
            </div>
          </div>
          <Button className=" button filled">Сохранить</Button>
        </div>

        <div className={styles.avatar}>
          <AvatarUpload onChange={setAvatarFile} />
        </div>
      </section>
    </main>
  )
}
