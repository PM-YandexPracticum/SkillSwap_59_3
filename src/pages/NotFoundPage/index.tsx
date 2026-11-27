
import { IllustratedMessage } from '@/shared/ui/IllustratedMessage'
import error404 from '@/shared/ui/IllustratedMessage/error-404.svg'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/shared/ui/Button/Button'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <main className={styles.page}>
      <IllustratedMessage
        image={error404}
        imageAlt="Ошибка 404"
        title="Страница не найдена"
        description="К сожалению, эта страница недоступна. Вернитесь на главную страницу или попробуйте позже."
        actions={
          <>
            <Button className="outline">Сообщить об ошибке</Button>
            <Button className="filled" onClick={() => navigate('/')}>
              На главную
            </Button>
          </>
        }
      />
    </main>
  )
}