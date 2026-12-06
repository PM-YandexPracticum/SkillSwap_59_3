import type { AuthSession } from '@/shared/types'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'

/** Читает сохранённую сессию из localStorage */
export function getAuthSession(): AuthSession | null {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.AUTH_USER)

    if (!raw) return null

    const parsed: unknown = JSON.parse(raw)

    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      !('id' in parsed) ||
      !('token' in parsed) ||
      typeof parsed.id !== 'string' ||
      typeof parsed.token !== 'string'
    ) {
      return null
    }

    return {
      id: parsed.id,
      token: parsed.token,
    }
  } catch {
    return null
  }
}

/** Создаёт и сохраняет сессию пользователя */
export function saveAuthSession(id: string): AuthSession {
  const session: AuthSession = {
    id,
    token: `mock_token_${id}`,
  }

  localStorage.setItem(
    LOCAL_STORAGE_KEYS.AUTH_USER,
    JSON.stringify(session),
  )

  return session
}

/** Удаляет сохранённую сессию */
export function clearAuthSession(): void {
  localStorage.removeItem(LOCAL_STORAGE_KEYS.AUTH_USER)
}