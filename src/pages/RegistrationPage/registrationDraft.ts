export interface AccountDraft {
  email: string
  password: string
}

export interface ProfileDraft {
  name: string
  birthDate?: Date
  gender: string
  city: string
  avatar: File | null
  categories: string[]
  skills: string[]
}

export interface SkillDraft {
  skillName: string
  categoryIds: string[]
  subcategoryIds: string[]
  description: string
  images: File[]
}

export const registrationCities = ['Санкт-Петербург', 'Самара', 'Саратов', 'Москва', 'Казань', 'Екатеринбург', 'Нижний Новгород']

export const validAccount = (data: AccountDraft) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()) && data.password.length >= 8

export const validProfile = (data: ProfileDraft) =>
  Boolean(data.name.trim() && data.birthDate && Number.isFinite(data.birthDate.getTime()) &&
    data.birthDate <= new Date() && ['not_specified', 'male', 'female'].includes(data.gender) &&
    registrationCities.includes(data.city) && data.avatar?.type.startsWith('image/') && data.skills.length)

export const validSkill = (data: SkillDraft) =>
  Boolean(data.skillName.trim() && data.categoryIds.length && data.subcategoryIds.length &&
    data.description.trim() && data.images.length && data.images.every((file) => file.type.startsWith('image/')))
