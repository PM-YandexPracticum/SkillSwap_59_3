import { Link } from 'react-router-dom'
import type { SkillType } from '@/shared/types'
import { LikeButton, UserInfo } from '../../entities/user'
import { SkillTag } from '../../entities/skill'
import { Button } from '../../shared/ui/Button'
import styles from './UserCard.module.css'

export interface UserCardSkill {
  name: string
  category: string
  skillType: SkillType
}

export interface UserCardProps {
  id: string
  onLike?: (userId: string) => void
  name: string
  city: string
  age: number
  photo: string
  isLiked: boolean
  likesCount: number
  skills: UserCardSkill[]
  skillId?: string
}

const MAX_VISIBLE_LEARN_SKILLS = 2

export function UserCard({
  id,
  onLike,
  name,
  city,
  age,
  photo,
  isLiked,
  likesCount,
  skills,
  skillId,
}: UserCardProps) {
  const teachSkills = skills.filter((skill) => skill.skillType === 'teach')
  const learnSkills = skills.filter((skill) => skill.skillType === 'learn')
  const hiddenLearnSkills = Math.max(0, learnSkills.length - MAX_VISIBLE_LEARN_SKILLS)

  return (
    <div className={styles.card}>
      <div className={styles.userBlock}>
        <UserInfo name={name} city={city} age={age} photo={photo} />
        <div className={styles.likeButton}>
          <LikeButton isLiked={isLiked} count={likesCount} onClick={() => onLike?.(id)} />
        </div>
      </div>

      <section className={styles.teachSection}>
        <h3 className={styles.sectionTitle}>Может научить:</h3>
        <div className={styles.tags}>
          {teachSkills.map((skill) => (
            <SkillTag key={skill.name} category={skill.category}>
              {skill.name}
            </SkillTag>
          ))}
        </div>
      </section>

      <section className={styles.learnSection}>
        <h3 className={styles.sectionTitle}>Хочет научиться:</h3>
        <div className={styles.tags}>
          {learnSkills.slice(0, MAX_VISIBLE_LEARN_SKILLS).map((skill) => (
            <SkillTag key={skill.name} category={skill.category}>
              {skill.name}
            </SkillTag>
          ))}
          {hiddenLearnSkills > 0 && <SkillTag category="more">+{hiddenLearnSkills}</SkillTag>}
        </div>
      </section>

      <div className={styles.footer}>
        {skillId ? (
          <Link to={`/skill/${skillId}`} className={styles.detailsLink}>
            <Button className="filled">Подробнее</Button>
          </Link>
        ) : (
          <Button className="filled">Подробнее</Button>
        )}
      </div>
    </div>
  )
}
