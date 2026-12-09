export interface StoredNotification {
  id: number
  text: string
  read: boolean
  createdAt: string
}

export const NOTIFICATIONS_UPDATED_EVENT = 'skillswap:notifications-updated'

export function getNotificationsStorageKey(userId: string | number): string {
  return `skillswap_notifications_${userId}`
}

export function readNotifications(userId?: string | number | null): StoredNotification[] {
  if (!userId || typeof window === 'undefined') return []

  try {
    const raw = window.localStorage.getItem(getNotificationsStorageKey(userId))
    if (!raw) return []

    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed.filter(
      (item): item is StoredNotification =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as StoredNotification).id === 'number' &&
        typeof (item as StoredNotification).text === 'string' &&
        typeof (item as StoredNotification).read === 'boolean' &&
        typeof (item as StoredNotification).createdAt === 'string',
    )
  } catch {
    return []
  }
}

export function writeNotifications(
  userId: string | number,
  notifications: StoredNotification[],
): void {
  if (typeof window === 'undefined') return

  window.localStorage.setItem(
    getNotificationsStorageKey(userId),
    JSON.stringify(notifications),
  )
  window.dispatchEvent(
    new CustomEvent(NOTIFICATIONS_UPDATED_EVENT, { detail: { userId } }),
  )
}

export function addExchangeNotification(
  userId: string | number,
  authorName: string,
): StoredNotification[] {
  const current = readNotifications(userId)
  const nextNotification: StoredNotification = {
    id: Date.now(),
    text: `Вы предложили обмен ${authorName}`,
    read: false,
    createdAt: new Date().toISOString(),
  }

  const updated = [nextNotification, ...current]
  writeNotifications(userId, updated)
  return updated
}

export function markAllNotificationsRead(userId: string | number): StoredNotification[] {
  const updated = readNotifications(userId).map((item) => ({
    ...item,
    read: true,
  }))
  writeNotifications(userId, updated)
  return updated
}

export function clearViewedNotifications(userId: string | number): StoredNotification[] {
  const updated = readNotifications(userId).filter((item) => !item.read)
  writeNotifications(userId, updated)
  return updated
}

export function formatNotificationDate(isoDate: string): string {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return isoDate

  const now = new Date()
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const startOfDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const diffDays = Math.round(
    (startOfToday.getTime() - startOfDate.getTime()) / (1000 * 60 * 60 * 24),
  )

  if (diffDays === 0) return 'сегодня'
  if (diffDays === 1) return 'вчера'

  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
  }).format(date)
}