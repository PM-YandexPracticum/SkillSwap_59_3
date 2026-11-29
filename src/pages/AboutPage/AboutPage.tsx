import type { FC } from 'react'
import tanzilaAvatar from '@/shared/assets/teamAvatars/tanzila.png'
import alexandra from '@/shared/assets/teamAvatars/alexandra.png'
import yana from '@/shared/assets/teamAvatars/yana.png'
import angelina from '@/shared/assets/teamAvatars/angelina.png'
import maria from '@/shared/assets/teamAvatars/maria.png'
import alina from '@/shared/assets/teamAvatars/alina.png'
import arat from '@/shared/assets/teamAvatars/arat.png'
import { TeamMemberCard } from './ui/TeamMemberCard'
import styles from './AboutPage.module.css'

export type TeamMember = {
  avatar: string
  name: string
  role: string
  about: string
  githubUrl: string
}

const teamMembers: TeamMember[] = [
  {
    avatar: tanzilaAvatar,
    name: 'Бисултанова Танзила',
    role: 'Тимлид',
    about:
      'Магистрант по направлению «Информатика и вычислительная техника». В данном проекте я координирую работу команды, распределяю задачи, провожу код-ревью и дорабатываю макет для общего удобства. Моя главная цель — создать для ребят такие условия, в которых каждый может выдать свой максимум без выгорания.',
    githubUrl: 'https://github.com/USERNAME',
  },
  {
    avatar: maria,
    name: 'Александрова Мария',
    role: 'Помощник тимлида',
    about:
      'Бакалавр по специальности «Компьютерный дизайн», магистрант по направлению «Управление разработкой цифровых продуктов». В проекте решаю собственные таски, а также оптимизирую сложные участки чужого кода. Моя главная задача — страховать тимлида и помогать команде поддерживать хорошее качество кода.',
    githubUrl: 'https://github.com/USERNAME',
  },
  {
    avatar: yana,
    name: 'Федина Яна',
    role: 'Сенсей моковых данных',
    about:
      'Бакалавр в области «Менеджмент и маркетинг». В проекте работала с версткой, типами, моками и пользовательской логикой. Из особо понравившегося: доработка компонентов загрузки аватара и изображений навыков стала для меня новым опытом, так как в курсе мы ее не проходили, и было интересно с этим разбираться.',
    githubUrl: 'https://github.com/USERNAME',
  },
  {
    avatar: angelina,
    name: 'Ангелина Слонихина',
    role: 'Гуру архитектуры',
    about:
      'Я магистр архитектуры, но сейчас изучаю frontend-разработку. Мне нравится, когда у всего есть своё место, понятная логика, поэтому в проекте я участвовала в выстраивании архитектуры, продумывании структуры и подготовке Notion-пространства, где команда хранит всю важную информацию по проекту.',
    githubUrl: 'https://github.com/USERNAME',
  },
  {
    avatar: alexandra,
    name: 'Храпкова Александра',
    role: 'Senior помидорка',
    about:
      'Инженер информационных систем и технологий, действующий фулстек-разработчик. Мне интересно разбираться в сложных системах и делать так, чтобы продукт работал надёжно и удобно. Благодаря коммерческому бэкграунду 5+ лет, я закрывала собственные задачи, а также давала экспертные советы по улучшению проекта.',
    githubUrl: 'https://github.com/USERNAME',
  },
  {
    avatar: alina,
    name: 'Новичкова Алина',
    role: 'Био-кодер',
    about:
      'По основной профессии я биотехнолог. Сейчас работаю на предприятии по производству биопрепаратов. Мне нравится сочетать совершенно разные области: биотехнологии, производство и IT. Поэтому в проекте я также работала над различными задачами: макет сверстать, разобраться с тяжелой системной логикой, подключать поиск с подсказками.',
    githubUrl: 'https://github.com/USERNAME',
  },
  {
    avatar: arat,
    name: 'Ондар Арат',
    role: 'LEGO-кодер',
    about:
      'Специалист по B2B-бизнесу в Дубае, осваиваю фронтенд. Мне важно создавать цифровые продукты с пониманием их пользы для конечного пользователя. Люблю разбираться в незнакомых системах, раскладывая хаос на понятную логику. В командном проекте собираю отдельные компоненты, как пазл, в единый интерфейс и проверяю чтобы все работало.',
    githubUrl: 'https://github.com/USERNAME',
  },
]

export const AboutPage: FC = () => {
  return (
    <section className={styles['about-page']} aria-labelledby="about-page-title">
      <h1 id="about-page-title" className={styles['about-page__title']}>
        Команда разработчиков SkillSwap
      </h1>

      <div className={styles['about-page__cards']}>
        {teamMembers.map((member) => (
          <TeamMemberCard
            key={`${member.name}-${member.role}`}
            avatar={member.avatar}
            name={member.name}
            role={member.role}
            about={member.about}
            gitHubUrl={member.githubUrl}
          />
        ))}
      </div>
    </section>
  )
}

export default AboutPage
