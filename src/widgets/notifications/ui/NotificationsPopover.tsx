
import { NotificationItem } from '@/entities/notification'
import styles from './NotificationsPopover.module.css'

interface Notification {
  id: number
  title: string
  description: string
  date: string
}

type PopoverNotification = Notification & {
  onAction?: () => void
}

interface NotificationsPopoverProps {
  newNotifications: PopoverNotification[]
  viewedNotifications: Notification[]
  onReadAll: () => void
  onClear: () => void
}

function NotificationIcon() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 5C12.8 5 8 10.5 8 17C8 21.2 10.2 23.7 12.2 26.1C13.4 27.5 14 29 14 30H26C26 29 26.6 27.5 27.8 26.1C29.8 23.7 32 21.2 32 17C32 10.5 27.2 5 20 5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 30H25M16 33H24M18 36H22"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M20 1V3M5 9L7 10M33 10L35 9M3 21H5M35 21H37"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function NotificationsPopover({
  newNotifications,
  viewedNotifications,
  onReadAll,
  onClear,
}: NotificationsPopoverProps) {
  return (
    <aside className={styles.popover} aria-label="Уведомления">
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.title}>Новые уведомления</h2>
          <button
            type="button"
            className={styles.action}
            onClick={onReadAll}
          >
            Прочитать все
          </button>
        </div>

        <div className={styles.list}>
          {newNotifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              title={notification.title}
              description={notification.description}
              date={notification.date}
              showAction={Boolean(notification.onAction)}
              onAction={notification.onAction}
              icon={<NotificationIcon />}
            />
          ))}

          {newNotifications.length === 0 && (
            <p className={styles.empty}>Новых уведомлений нет</p>
          )}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.title}>Просмотренные</h2>
          <button
            type="button"
            className={styles.action}
            onClick={onClear}
          >
            Очистить
          </button>
        </div>

        <div className={styles.list}>
          {viewedNotifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              title={notification.title}
              description={notification.description}
              date={notification.date}
              showAction={false}
              icon={<NotificationIcon />}
            />
          ))}

          {viewedNotifications.length === 0 && (
            <p className={styles.empty}>
              Просмотренных уведомлений нет
            </p>
          )}
        </div>
      </section>
    </aside>
  )
}
