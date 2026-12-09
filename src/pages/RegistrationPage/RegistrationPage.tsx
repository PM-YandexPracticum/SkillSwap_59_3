import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import type { AppDispatch } from '@/store'
import { setCurrentUserId } from '@/features/auth/model/authSlice'
import { setUser } from '@/entities/user/model/usersSlice'
import { saveAuthSession } from '@/features/auth/model/authUtils'
import { loadUsers } from '@/entities/user/model/loadUsers'
import { SuccessModal } from '@/shared/ui/SuccessModal'
import { useCities } from '@/shared/hooks/useCities'
import { RegistrationAccountStep } from './ui/RegistrationAccountStep'
import { RegistrationProfileStep } from './ui/RegistrationProfileStep'
import {
  RegistrationSkillStep,
  type RegistrationSkillStepPayload,
} from './ui/RegistrationSkillStep'
import {
  validAccount,
  validProfile,
  type AccountDraft,
  type ProfileDraft,
  type SkillDraft,
} from './registrationDraft'
import type { User, PublicUser } from '@/shared/types'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'
import doneIcon from '@/shared/ui/SuccessModal/done.svg'

export default function RegistrationPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch<AppDispatch>()
  const { cities } = useCities()

  const [step, setStep] = useState(1)
  const [account, setAccount] = useState<AccountDraft>({ email: '', password: '' })
  const [profile, setProfile] = useState<ProfileDraft>({
    name: '',
    gender: '',
    city: '',
    avatar: null,
    categories: [],
    skills: [],
  })
  const [skill, setSkill] = useState<SkillDraft>({
    skillName: '',
    categoryIds: [],
    subcategoryIds: [],
    description: '',
    images: [],
  })
  const [emailError, setEmailError] = useState('')
  const [isSuccessOpen, setIsSuccessOpen] = useState(false)

  const handleClose = () => {
    const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname
    navigate(from ?? '/')
  }

  const handleAccountContinue = async () => {
    if (!validAccount(account)) return

    const users = await loadUsers()
    const emailTaken = users.some(
      (user) => user.email.toLowerCase() === account.email.trim().toLowerCase(),
    )

    if (emailTaken) {
      setEmailError('Email уже используется')
      return
    }

    setEmailError('')
    setStep(2)
  }

  const handleFinish = async (payload: RegistrationSkillStepPayload) => {
    const photo = profile.avatar ? await fileToDataUrl(profile.avatar) : ''
    const galleryImages = await Promise.all(payload.images.map(fileToDataUrl))

    const newUser: User = {
      id: `user_${Date.now()}`,
      name: profile.name,
      email: account.email,
      password: account.password,
      photo,
      galleryImages,
      city: profile.city,
      age: calculateAge(profile.birthDate),
      birthDate: profile.birthDate
        ? [
            profile.birthDate.getFullYear(),
            String(profile.birthDate.getMonth() + 1).padStart(2, '0'),
            String(profile.birthDate.getDate()).padStart(2, '0'),
          ].join('-')
        : '',
      gender: profile.gender as User['gender'],
      about: '',
      createdAt: new Date().toISOString(),
      skillToTeach: payload.skillName,
      skillToTeachDescription: payload.description,
      skillToTeachSubcategoryId: payload.subcategoryIds[0],
      skillsToLearn: profile.skills,
      likedUserIds: [],
      likedByUserIds: [],
    }

    const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.REGISTERED_USERS)
    const registered: User[] = stored ? JSON.parse(stored) : []
    registered.push(newUser)
    localStorage.setItem(LOCAL_STORAGE_KEYS.REGISTERED_USERS, JSON.stringify(registered))

    saveAuthSession(newUser.id)
    dispatch(setCurrentUserId(newUser.id))

    const { password, ...publicUser } = newUser
    void password
    dispatch(setUser(publicUser as PublicUser))

    setIsSuccessOpen(true)
  }

  const handleSuccessDone = () => {
    setIsSuccessOpen(false)
    navigate('/')
  }

  if (step === 1) {
    return (
      <RegistrationAccountStep
        data={account}
        onChange={setAccount}
        onContinue={handleAccountContinue}
        onClose={handleClose}
        error={emailError}
      />
    )
  }
  if (step === 2) {
    return (
      <RegistrationProfileStep
        data={profile}
        cities={cities}
        onChange={setProfile}
        onClose={handleClose}
        onBack={() => setStep(1)}
        onContinue={() => {
          if (validProfile(profile, cities)) setStep(3)
        }}
      />
    )
  }
  return (
    <>
      <RegistrationSkillStep
        data={skill}
        onChange={setSkill}
        onBack={() => setStep(2)}
        onNext={handleFinish}
        onClose={handleClose}
      />
      <SuccessModal
        isOpen={isSuccessOpen}
        image={doneIcon}
        imageAlt="Успех"
        title="Ваше предложение создано"
        description="Теперь вы можете предложить обмен"
        onDone={handleSuccessDone}
      />
    </>
  )
}

function calculateAge(birthDate?: Date): number {
  if (!birthDate) return 0
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const m = today.getMonth() - birthDate.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }
  return age
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
