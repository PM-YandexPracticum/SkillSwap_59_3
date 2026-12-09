
import { useState } from 'react'
import { NotificationsPopover } from '../ui/NotificationsPopover'

interface Notification {
  id: number
  title: string
  description: string
  date: string
}

interface PopoverNotification extends Notification {
  onAction?: () => void
}

const initialNewNotifications: PopoverNotification[] = [
  {
    id: 1,
    title: 'Николай принял ваш обмен',
    description: 'Перейдите в профиль, чтобы обсудить детали',
    date: 'сегодня',
    onAction: () => console.log('Переход к обмену с Николаем'),
  },
  {
    id: 2,
    title: 'Татьяна приняла ваш обмен',
    description: 'Примите обмен, чтобы обсудить детали',
    date: 'сегодня',
     onAction: () => console.log('Переход к обмену с Татьяной'),
  },
]

const initialViewedNotifications: Notification[] = [
  {
    id: 3,
    title: 'Олег принял ваш обмен',
    description: 'Примите обмен, чтобы обсудить детали',
    date: 'вчера',
  },
  {
    id: 4,
    title: 'Игорь принял ваш обмен',
    description: 'Перейдите в профиль, чтобы обсудить детали',
    date: '23 мая',
  },
]

export function NotificationsPopoverExample() {
  const [newNotifications, setNewNotifications] = useState(
    initialNewNotifications,
  )
  const [viewedNotifications, setViewedNotifications] = useState(
    initialViewedNotifications,
  )

  const handleReadAll = () => {
    setViewedNotifications((current) => [
      ...newNotifications,
      ...current,
    ])
    setNewNotifications([])
  }

  const handleClear = () => {
    setViewedNotifications([])
  }

  return (
    <NotificationsPopover
      newNotifications={newNotifications}
      viewedNotifications={viewedNotifications}
      onReadAll={handleReadAll}
      onClear={handleClear}
    />
  )
}
