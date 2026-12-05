export { NotificationItem } from './NotificationItem';
export type { NotificationItemProps } from './NotificationItem';

/*
Пример импорта и использования компонента NotificationItem:
import { NotificationItem } from '@/entities/notification/ui';

        <NotificationItem
          title="Николай принял ваш обмен"
          description="Перейдите в профиль, чтобы обсудить детали"
          date="Сегодня"
          showAction={true}
          icon={
            <span>
              <svg >КАКАЯ-ТО КАРТИНКА</svg>
            </span>
          }
        />

        <NotificationItem
          title="Олег принял ваш обмен"
          description="Примите обмен, чтобы обсудить детали"
          date="Вчера"
          showAction={false}
          icon={
            <span>
              <svg >КАКАЯ-ТО КАРТИНКА</svg>
            </span>
          }
        />
*/