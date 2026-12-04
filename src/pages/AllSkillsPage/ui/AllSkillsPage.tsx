import { SkillCategoriesList } from '@/entities/skill/ui/SkillCategoriesList'
import styles from './AllSkillPage.module.css'

export function AllSkillsPage() {
  return (
    <section className={styles['all-skills-page']}>
      <div className={styles['all-skills-page__container']}>
        <SkillCategoriesList />
      </div>
    </section>
  )
}

export default AllSkillsPage