import { useState } from 'react'
import { useCities } from '@/shared/hooks/useCities'
import { RegistrationAccountStep } from './ui/RegistrationAccountStep'
import { RegistrationProfileStep } from './ui/RegistrationProfileStep'
import { RegistrationSkillStep } from './ui/RegistrationSkillStep'
import {
  validAccount,
  validProfile,
  type AccountDraft,
  type ProfileDraft,
  type SkillDraft,
} from './registrationDraft'

export default function RegistrationPage() {
  const { cities } = useCities()

  const [step, setStep] = useState(1)
  const [account, setAccount] = useState<AccountDraft>({
    email: '',
    password: '',
  })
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

  if (step === 1)
    return (
      <RegistrationAccountStep
        data={account}
        onChange={setAccount}
        onContinue={() => {
          if (validAccount(account)) setStep(2)
        }}
      />
    )

  if (step === 2)
    return (
      <RegistrationProfileStep
        data={profile}
        cities={cities}
        onChange={setProfile}
        onBack={() => setStep(1)}
        onContinue={() => {
          if (validProfile(profile, cities)) {
            setStep(3)
          }
        }}
      />
    )

  return <RegistrationSkillStep data={skill} onChange={setSkill} onBack={() => setStep(2)} />
}

