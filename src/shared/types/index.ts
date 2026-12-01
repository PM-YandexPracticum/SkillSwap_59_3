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
export interface User {
  /** Уникальный ID пользователя */
  id: string
  /** Имя */
  name: string
  /** Ссылка на фотографию: путь из public/ */
  photo: string
  /** Город */
  city: string
  /** Возраст */
  age: number
  /** Дата создания аккаунта (ISO 8601) — для сортировки */
  createdAt: string
  /** Название навыка, которому пользователь может научить */
  skillToTeach: string
  /** ID подкатегорий из справочника навыков, которым хочет научиться */
  skillsToLearn: string[]
  /** Логин для имитации входа */
  login: string
  /** Пароль для имитации входа */
  password: string
  /** ID пользователей, которые лайкнули этого пользователя (для счетчика)*/
  likedByUserIds: string[]
  /** ID пользователей, которых лайкнул этот пользователь (основа «Избранного») */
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

// ─── Auth ────────────────────────────────────────────────
export interface AuthUser {
  id: string
  name: string
  email: string
  token: string
}
