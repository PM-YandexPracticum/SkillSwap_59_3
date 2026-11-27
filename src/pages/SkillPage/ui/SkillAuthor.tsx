import { UserInfo } from '@/entities/user';
import { SkillTag } from '@/entities/skill';
import type { Skill } from '@/shared/types';
import styles from './SkillAuthor.module.css';
import avatar from '@/entities/user/ui/user-icon-default.svg';

interface SkillAuthorProps {
  name: string;
  city: string;
  age: number;
  photo: string;
  about: string;
  skillsToTeach: Skill[];
  skillsToLearn: Skill[];
}

const MAX_VISIBLE_SKILLS = 2;

function SkillList({ skills }: { skills: Skill[] }) {
  const visibleSkills = skills.slice(0, MAX_VISIBLE_SKILLS);
  const remainingCount = skills.length - visibleSkills.length;

  return (
    <div className={styles.tags}>
      {visibleSkills.map((skill) => (
        <SkillTag key={skill.id} category={skill.category}>
          {skill.title}
        </SkillTag>
      ))}

      {remainingCount > 0 && (
        <SkillTag category="more" className={styles.count}>
          +{remainingCount}
        </SkillTag>
      )}
    </div>
  );
}

// Временные mock-данные для разработки компонента
const mockSkillsToTeach: Skill[] = [
  {
    id: '1',
    title: 'Английский язык',
    description: '',
    type: 'teach',
    category: 'languages',
    tags: [],
    imageUrl: null,
    authorId: '1',
    createdAt: '',
  },
  
];

const mockSkillsToLearn: Skill[] = [
  {
    id: '5',
    title: 'Тайм-Менеджмент',
    description: '',
    type: 'learn',
    category: 'education',
    tags: [],
    imageUrl: null,
    authorId: '1',
    createdAt: '',
  },
  {
    id: '6',
    title: 'Медитация',
    description: '',
    type: 'learn',
    category: 'health',
    tags: [],
    imageUrl: null,
    authorId: '1',
    createdAt: '',
  }
];

export function SkillAuthor({
  name = 'Иван',
  city = 'Санкт-Петербург',
  age = 34,
  photo = avatar,
  about = 'Привет! Люблю ритм, кофе по утрам и людей, которые не боятся пробовать новое',
  skillsToTeach = mockSkillsToTeach,
  skillsToLearn = mockSkillsToLearn,
}: Partial<SkillAuthorProps> = {}) {
  return (
    <article className={styles.card}>
      <UserInfo name={name} city={city} age={age} photo={photo} />

      <section className={styles.section}>
        <h3 className={styles.heading}></h3>
        <p className={styles.about}>{about}</p>
      </section>

      <section className={styles.section}>
        <h3 className={styles.heading}>Может научить</h3>
        <SkillList skills={skillsToTeach} />
      </section>

      <section className={styles.section}>
        <h3 className={styles.heading}>Хочет научиться</h3>
        <SkillList skills={skillsToLearn} />
      </section>
    </article>
  );
}
