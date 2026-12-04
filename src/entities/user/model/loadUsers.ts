
import type { User } from '@/shared/types'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'

type UserProfileOverride = Partial<Omit<User, 'id' | 'password'>> & {
  id: string
}

/**
 * Читает массив пользователей из localStorage.
 */
function readLocalUsers(key: string): User[] {
  const raw = localStorage.getItem(key)

  if (!raw) {
    return []
  }

  const parsed: unknown = JSON.parse(raw)

  if (!Array.isArray(parsed)) {
    throw new Error(`Некорректный формат данных: ${key}`)
  }

  return parsed as User[]
}

/**
 * Читает частичные изменения профилей из localStorage.
 */
function readProfileOverrides(): UserProfileOverride[] {
  const raw = localStorage.getItem(
    LOCAL_STORAGE_KEYS.USER_PROFILE_OVERRIDES,
  )

  if (!raw) {
    return []
  }

  const parsed: unknown = JSON.parse(raw)

  if (!Array.isArray(parsed)) {
    throw new Error('Некорректный формат изменений профилей')
  }

  return parsed as UserProfileOverride[]
}

/**
 * Загружает и объединяет пользователей:
 * 1. Стартовые пользователи из JSON.
 * 2. Зарегистрированные пользователи из localStorage.
 * 3. Частичные изменения профилей по ID.
 */
export async function loadUsers(): Promise<User[]> {
  const response = await fetch('/db/users.json')

  if (!response.ok) {
    throw new Error('Не удалось загрузить пользователей')
  }

  const initialUsers: User[] = await response.json()

  const registeredUsers = readLocalUsers(
    LOCAL_STORAGE_KEYS.REGISTERED_USERS,
  )

  const profileOverrides = readProfileOverrides()

  const usersMap = new Map<string, User>()

  initialUsers.forEach((user) => {
    usersMap.set(user.id, user)
  })

  registeredUsers.forEach((user) => {
    usersMap.set(user.id, {
      ...usersMap.get(user.id),
      ...user,
    })
  })

  profileOverrides.forEach((override) => {
    const existingUser = usersMap.get(override.id)

    if (existingUser) {
      usersMap.set(override.id, {
        ...existingUser,
        ...override,
      })
    }
  })

  return Array.from(usersMap.values())
}