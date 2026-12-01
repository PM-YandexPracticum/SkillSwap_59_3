import { useEffect, useRef, useState } from 'react'
import styles from './ProfileMenu.module.css'

export type ProfileMenuUser = {
  name: string
  avatar: string
}

type ProfileMenuProps = {
  user?: ProfileMenuUser
}
const testUser: ProfileMenuUser = {
  // тестовый пользователь, которого надо будет удалить после того как появится авторизация
  name: 'Мария',
  avatar: 'https://avatars.githubusercontent.com/u/43904096?v=4&size=64', // не знаю где брать фото девушки с макета, вставил свою с гитхаба для проверки
}

export function ProfileMenu({ user = testUser }: ProfileMenuProps) {
  // и тут убрать testUser после того как появится авторизация
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return

    function handleMouseDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleMouseDown)

    return () => {
      document.removeEventListener('mousedown', handleMouseDown)
    }
  }, [isOpen])

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        type="button"
        className={styles.trigger}
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className={styles.name}>{user.name}</span>
        <img className={styles.avatar} src={user.avatar} alt="" width={48} height={48} />
      </button>

      {isOpen && (
        <ul className={styles.dropdown}>
          <li>
            <button type="button" className={styles.item} onClick={() => setIsOpen(false)}>
              Личный кабинет
            </button>
          </li>
          <li>
            <button type="button" className={styles.item} onClick={() => setIsOpen(false)}>
              Выйти из аккаунта
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M8.86782 22H8.99441C13.3177 22 15.4014 20.296 15.7617 16.4791C15.8006 16.0798 15.5085 15.7196 15.0996 15.6806C14.7101 15.6417 14.3401 15.9435 14.3011 16.3427C14.0187 19.4002 12.5777 20.5394 8.98467 20.5394H8.85809C4.89509 20.5394 3.49295 19.1373 3.49295 15.1743V8.82571C3.49295 4.86271 4.89509 3.46056 8.85809 3.46056H8.98467C12.5971 3.46056 14.0382 4.61928 14.3011 7.73515C14.3498 8.13437 14.6906 8.43622 15.0996 8.39727C15.5085 8.36806 15.8006 8.00779 15.7714 7.60857C15.4404 3.7332 13.3469 2 8.99441 2H8.86782C4.08691 2 2.04212 4.04479 2.04212 8.82571V15.1743C2.04212 19.9552 4.08691 22 8.86782 22Z"
                  fill="#253017"
                />
                <path
                  d="M9.10101 12.7302H20.1818C20.581 12.7302 20.9121 12.3992 20.9121 11.9999C20.9121 11.6007 20.581 11.2697 20.1818 11.2697H9.10101C8.70179 11.2697 8.37073 11.6007 8.37073 11.9999C8.37073 12.3992 8.70179 12.7302 9.10101 12.7302Z"
                  fill="#253017"
                />
                <path
                  d="M18.0102 15.9922C18.1952 15.9922 18.3802 15.9241 18.5263 15.778L21.7882 12.5161C22.0706 12.2337 22.0706 11.7663 21.7882 11.484L18.5263 8.22204C18.2439 7.93966 17.7765 7.93966 17.4942 8.22204C17.2118 8.50441 17.2118 8.97179 17.4942 9.25417L20.24 12L17.4942 14.7459C17.2118 15.0283 17.2118 15.4956 17.4942 15.778C17.6305 15.9241 17.8252 15.9922 18.0102 15.9922Z"
                  fill="#253017"
                />
              </svg>
            </button>
          </li>
        </ul>
      )}
    </div>
  )
}
