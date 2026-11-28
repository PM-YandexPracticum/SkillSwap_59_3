import { useNavigate } from 'react-router-dom'

import { Button } from '@/shared/ui/Button/Button'
import { IllustratedMessage } from '@/shared/ui/IllustratedMessage'
import error500 from '@/shared/ui/IllustratedMessage/error-500.svg'

import styles from './ServerErrorPage.module.css'

export default function ServerErrorPage() {
  const navigate = useNavigate()

  return (
    <main className={styles.page}>
      <IllustratedMessage
        image={error500}
        imageAlt="Ошибка 500"
        title="На сервере произошла ошибка"
        description="Попробуйте позже или вернитесь на главную страницу"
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