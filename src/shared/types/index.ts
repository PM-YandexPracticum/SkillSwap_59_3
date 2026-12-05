// ─── Skill ───────────────────────────────────────────────
export type SkillType = 'teach' | 'learn'

export interface Skill {
  id: string
  title: string
  description: string
  type: SkillType
  category: string
  tags: string[]
  imageUrl: string | null
  authorId: string
  createdAt: string
}

// ─── User ────────────────────────────────────────────────
export type Gender = 'male' | 'female' | 'not_specified'

export interface User {
  /** Уникальный ID пользователя */
  id: string
  /** Имя */
  name: string
  /** Ссылка на фотографию: путь из public */
  photo: string
  /** Пути к фотографиям галереи пользователя (навык) */
  galleryImages: string[]
  /** Город */
  city: string
  /** Возраст */
  age: number
  /** Дата рождения (ISO 8601: YYYY-MM-DD) */
  birthDate: string
  /** Пол */
  gender: Gender
  /** О себе; null — пользователь не заполнял */
  about: string | null
  /** Дата создания аккаунта (ISO 8601) */
  createdAt: string
  /** Название навыка, которому пользователь может научить */
  skillToTeach: string
    /** Описание занятия, которому пользователь может научить */
  skillToTeachDescription: string
  /** ID подкатегории из справочника навыков, соответствующей skillToTeach */
  skillToTeachSubcategoryId: string
  /** ID подкатегорий из справочника навыков, которым хочет научиться */
  skillsToLearn: string[]
  /** Email для имитации входа */
  email: string
  /** Пароль для имитации входа */
  password: string
  /** ID пользователей, которые лайкнули этого пользователя */
  likedByUserIds: string[]
  /** ID пользователей, которых лайкнул этот пользователь */
  likedUserIds: string[]
}



// ─── Request ─────────────────────────────────────────────
export type RequestStatus = 'pending' | 'accepted' | 'rejected' | 'inProgress' | 'done'

export interface SwapRequest {
  id: string
  skillId: string
  fromUserId: string
  toUserId: string
  status: RequestStatus
  createdAt: string
  updatedAt: string
}


// ─── Public User ────────────────────────────────────────

/** Публичный профиль пользователя без пароля */
export type PublicUser = Omit<User, 'password'>

// ─── Auth Session ───────────────────────────────────────

/** Данные сохранённой сессии */
export interface AuthSession {
  id: string
  token: string
}