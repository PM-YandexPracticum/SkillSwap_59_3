import type { FC } from 'react'
import irinaAvatar from '@/shared/assets/teamAvatars/cat_avatar_01.png'
import ivanAvatar from '@/shared/assets/teamAvatars/cat_avatar_02.png'
import filippAvatar from '@/shared/assets/teamAvatars/cat_avatar_03.png'
import tatyanaAvatar from '@/shared/assets/teamAvatars/cat_avatar_04.png'
import kirillAvatar from '@/shared/assets/teamAvatars/cat_avatar_05.png'
import anastasiaAvatar from '@/shared/assets/teamAvatars/cat_avatar_06.png'
import svetlanaAvatar from '@/shared/assets/teamAvatars/cat_avatar_07.png'
import evgenyAvatar from '@/shared/assets/teamAvatars/cat_avatar_08.png'
import adelAvatar from '@/shared/assets/teamAvatars/cat_avatar_09.png'
import andreyAvatar from '@/shared/assets/teamAvatars/cat_avatar_10.png'
import polinaAvatar from '@/shared/assets/teamAvatars/cat_avatar_11.png'
import olegVAvatar from '@/shared/assets/teamAvatars/cat_avatar_12.png'
import olegSAvatar from '@/shared/assets/teamAvatars/cat_avatar_13.png'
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
    avatar: irinaAvatar,
    name: 'Галимова Ирина',
    role: 'Тимлид',
    about:
      'Разбираюсь в компьютерных технологиях и системном анализе, сейчас углубляю знания в магистратуре. В этом проекте я выступаю в роли координатора: помогаю команде с распределением задач, ревьюю код и полирую макет для общего удобства. Для меня важно создать комфортную рабочую среду, где каждый может показать свой лучший результат в здоровом темпе.',
    githubUrl: 'https://github.com/irinagalimova',
  },
  {
    avatar: ivanAvatar,
    name: 'Швецов Иван',
    role: 'Помощник тимлида',
    about:
      'Имею бэкграунд в визуальном проектировании, а сейчас прокачиваюсь в управлении цифровыми продуктами. На проекте не только пилю свои фичи, но и разбираюсь со сложными кусками чужого кода, помогая их оптимизировать. Моя ключевая задача — подстраховать тимлида и помогать ребятам держать высокую планку качества кода.',
    githubUrl: 'https://github.com/ivanshvetcov999-creator',
  },
  {
    avatar: filippAvatar,
    name: 'Соловьёв Филипп',
    role: 'Сенсей моковых данных',
    about:
      'Имею опыт развития международного B2B-бизнеса в Дубае, а сейчас фокусируюсь на фронтенде. Мне важно делать продукты, которые приносят реальную пользу людям. Обожаю разбираться в новых системах и наводить порядок в хаосе, выстраивая понятную логику. В команде я тот, кто собирает отдельные компоненты, словно пазл, в цельный интерфейс и тестирует, чтобы всё корректно работало.',
    githubUrl: 'https://github.com/philippsolovyev',
  },
  {
    avatar: tatyanaAvatar,
    name: 'Беликова Татьяна',
    role: 'Гуру архитектуры',
    about:
      'Пришла в разработку из сферы бизнеса и продвижения, поэтому хорошо понимаю логику продукта. В этом проекте занималась версткой, прописывала типы, настраивала моки и клиентскую логику. Больше всего запомнилась работа над загрузкой аватарок и картинок для навыков: в программе курса такого не было, и мне очень понравилось разбираться с этой задачей с нуля.',
    githubUrl: 'https://github.com/belikovskayat01',
  },
  {
    avatar: kirillAvatar,
    name: 'Колосов Кирилл',
    role: 'Senior помидорка',
    about:
      'Имею опыт работы в клиентском сервисе, поэтому всегда смотрю на продукт глазами обычного пользователя. На проекте я не только закрывал свои задачи по коду, но и активно тестировал чужие фичи, отлавливая неочевидные баги и краевые случаи. Моя главная цель — сделать так, чтобы пользователь нигде не споткнулся и получил от продукта только приятные эмоции.',
    githubUrl: 'https://github.com/oneeyedjo',
  },
  {
    avatar: anastasiaAvatar,
    name: 'Триандофилиди Анастасия',
    role: 'Био-кодер',
    about:
      'Пришла из мира науки и высокотехнологичного производства, но обожаю миксовать непохожие области и применять этот опыт в IT. На проекте тоже успела поработать над разными задачами: сверстать макет, распутать сложную системную логику и прикрутить поиск с подсказками.',
    githubUrl: 'https://github.com/Triandofilidi-A',
  },
  {
    avatar: svetlanaAvatar,
    name: 'Воробьева Светлана',
    role: 'LEGO-кодер',
    about:
      'Имею опыт развития международного B2B-бизнеса в Дубае, а сейчас фокусируюсь на фронтенде. Мне важно делать продукты, которые приносят реальную пользу людям. Обожаю разбираться в новых системах и наводить порядок в хаосе, выстраивая понятную логику. В команде я тот, кто собирает отдельные компоненты, словно пазл, в цельный интерфейс и тестирует, чтобы всё корректно работало.',
    githubUrl: 'https://github.com/svetlanus',
  },
  {
    avatar: evgenyAvatar,
    name: 'Сапожников Евгений',
    role: 'LEGO-кодер',
    about:
      'Имею бэкграунд в инженерном деле, поэтому люблю, когда любой механизм работает без лишнего шума и сбоев. На проекте я занимался настройкой сборки, подключал внешние библиотеки и помогал оптимизировать скорость работы компонентов. Мне нравится наводить чистоту в коде и решать нестандартные технические головоломки вместе с командой.',
    githubUrl: 'https://github.com/EvgeniiSapozhnikov',
  },
  {
    avatar: adelAvatar,
    name: 'Биккенин Адель',
    role: 'LEGO-кодер',
    about:
      'Имею бэкграунд в работе с документацией и строгими регламентами, где цена опечатки слишком велика. На проекте беру на себя сложные формы, настройку валидации и обработку ошибок. Моя главная задача — сделать так, чтобы пользователь мог легко ввести любые данные, а система мягко и понятно подсказывала каждый шаг.',
    githubUrl: 'https://github.com/adel-pro2000',
  },
  {
    avatar: andreyAvatar,
    name: 'Сидоров Андрей',
    role: 'LEGO-кодер',
    about:
      'В разработку привел интерес к медиа и созданию вовлекающего контента, поэтому в интерфейсах ценю динамику и отклик. В этом проекте отвечаю за плавность переходов, работу модальных окон и интерактивные элементы. Мне нравится оживлять статичные страницы, чтобы с приложением было приятно взаимодействовать с первой секунды.',
    githubUrl: 'https://github.com/AndreySidA1',
  },
  {
    avatar: polinaAvatar,
    name: 'Пурина Полина',
    role: 'LEGO-кодер',
    about:
      'Опыт организации крупных мероприятий научил держать в голове десятки деталей и вовремя тушить любые пожары. В этом проекте помогаю команде с планированием спринтов, слежу за дедлайнами и фиксирую договоренности после созвонов. Мне важно, чтобы никто не терялся в потоке задач и мы спокойно двигались к релизу.',
    githubUrl: 'https://github.com/purensh',
  },
  {
    avatar: olegVAvatar,
    name: 'Воротилкин Олег',
    role: 'LEGO-кодер',
    about:
      'В прошлом занимаюсь рукоделием и предметным дизайном, поэтому обожаю собирать сложные вещи из аккуратных базовых деталей. На проекте создаю библиотеку переиспользуемых компонентов: кнопки, карточки, инпуты и единые стили. Моя цель — сделать так, чтобы вся команда могла быстро собирать новые экраны как из готового конструктора.',
    githubUrl: 'https://github.com/MotivationDestroyer',
  },
  {
    avatar: olegSAvatar,
    name: 'Салей Олег',
    role: 'LEGO-кодер',
    about:
      'Опыт работы в аналитике и исследованиях научил быстро находить нужное в огромном потоке информации. В этом проекте отвечаю за умную фильтрацию, сортировку списков и логику отображения карточек. Мне нравится делать так, чтобы пользователь мог в пару кликов отсеять всё лишнее и сразу увидеть именно то, что искал.',
    githubUrl: 'https://github.com/saleioleg',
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
