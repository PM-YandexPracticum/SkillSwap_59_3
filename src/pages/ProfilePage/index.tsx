import { useState, useEffect } from 'react'
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { setUser } from '@/entities/user/model/usersSlice'
import { loadUsers } from '@/entities/user/model/loadUsers'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'
import type { PublicUser, Gender } from '@/shared/types'
import Input from '@/shared/ui/Input/Input'
import { DateField } from '@/shared/ui/DateField/DateField'
import { SelectField } from '@/shared/ui/SelectField/SelectField'
import { CityCombobox } from '@/shared/ui/CityCombobox/CityCombobox'
import { Textarea } from '@/shared/ui/Textarea/Textarea'
import { AvatarUpload } from '@/shared/ui/AvatarUpload/AvatarUpload'
import { Button } from '@/shared/ui/Button'
import { ProfileSidebar } from '@/pages/ProfilePage/ui/ProfileSidebar'
import { useCities } from '@/shared/hooks/useCities'

import styles from './ProfilePage.module.css'

const genderOptions = [
  { value: 'female', label: 'Женский' },
  { value: 'male', label: 'Мужской' },
  { value: 'not_specified', label: 'Не указывать' },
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

type FormFields = Pick<PublicUser, 'name' | 'email' | 'birthDate' | 'gender' | 'city' | 'about' | 'photo'>
type UserProfileOverride = Partial<FormFields> & { id: string }

const formatLocalDate = (date: Date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export default function ProfilePage() {
  const dispatch = useAppDispatch()
  const currentUserId = useAppSelector((state) => state.auth.currentUserId)
  const users = useAppSelector((state) => state.users.users)
  const currentUser = users.find((u) => u.id === currentUserId)
  const { cities } = useCities()

  const [profile, setProfile] = useState<ProfileData>({
    email: '',
    name: '',
    birthDate: undefined,
    gender: '',
    city: '',
    about: '',
    avatar: null,
  })

  const [emailError, setEmailError] = useState('')

  useEffect(() => {
    if (currentUser) {
      setProfile({
        email: currentUser.email,
        name: currentUser.name,
        birthDate: currentUser.birthDate ? new Date(`${currentUser.birthDate}T00:00:00`) : undefined,
        gender: currentUser.gender,
        city: currentUser.city,
        about: currentUser.about || '',
        avatar: currentUser.photo,
      })
    }
  }, [currentUser])

  const updateField = <K extends keyof ProfileData>(field: K, value: ProfileData[K]) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }))
    if (field === 'email') setEmailError('')
  }

  const handleAvatarChange = (file: File) => {
    const reader = new FileReader()
    reader.onloadend = () => {
      const base64String = reader.result as string
      updateField('avatar', base64String)
    }
    reader.readAsDataURL(file)
  }

  const handleSave = async () => {
    if (!currentUser) return

    const emailTrimmed = profile.email.trim()

    if (!emailTrimmed) {
      setEmailError('Поле почты не может быть пустым')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(emailTrimmed)) {
      setEmailError('Некорректный формат email')
      return
    }

    const allUsers = await loadUsers()

    const isEmailTaken = allUsers.some(
      (u) => u.id !== currentUser.id && u.email.toLowerCase() === emailTrimmed.toLowerCase()
    )

    if (isEmailTaken) {
      setEmailError('Email уже используется')
      return
    }

    const birthDateStr = profile.birthDate
      ? formatLocalDate(profile.birthDate)
      : currentUser.birthDate

    const updatedUser: PublicUser = {
      ...currentUser,
      name: profile.name.trim(),
      email: emailTrimmed,
      birthDate: birthDateStr,
      gender: profile.gender as Gender,
      city: profile.city,
      about: profile.about.trim(),
      photo: profile.avatar || currentUser.photo,
    }

    const overridesRaw = localStorage.getItem(LOCAL_STORAGE_KEYS.USER_PROFILE_OVERRIDES)
    let overrides: UserProfileOverride[] = []
    if (overridesRaw) {
      try {
        overrides = JSON.parse(overridesRaw)
      } catch {
        overrides = []
      }
    }

    const newOverride: UserProfileOverride = {
      id: currentUser.id,
      name: updatedUser.name,
      email: updatedUser.email,
      birthDate: updatedUser.birthDate,
      gender: updatedUser.gender,
      city: updatedUser.city,
      about: updatedUser.about,
      photo: updatedUser.photo,
    }

    const overrideIndex = overrides.findIndex((o) => o.id === currentUser.id)
    if (overrideIndex >= 0) {
      overrides[overrideIndex] = { ...overrides[overrideIndex], ...newOverride }
    } else {
      overrides.push(newOverride)
    }

    try {
      localStorage.setItem(LOCAL_STORAGE_KEYS.USER_PROFILE_OVERRIDES, JSON.stringify(overrides))
    } catch {
      alert('Не удалось сохранить данные. Возможно, размер фото слишком велик (превышен лимит localStorage). Попробуйте выбрать фото меньшего размера.')
      return
    }

    dispatch(setUser(updatedUser))

    alert('Данные сохранены!')
  }

  if (!currentUser) {
    return <div className={styles.page}>Загрузка...</div>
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
              {emailError && (
                <span style={{ color: 'var(--color-error)', fontSize: '12px', display: 'block', marginTop: '4px' }}>
                  {emailError}
                </span>
              )}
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

            <CityCombobox
              cities={cities}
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
          <Button className=" button filled" onClick={() => { void handleSave() }}>
            Сохранить
          </Button>
        </div>

        <div className={styles.avatar}>
          <AvatarUpload
            initialPreview={currentUser.photo}
            onChange={handleAvatarChange}
          />
        </div>
      </section>
    </main>
  )
}
