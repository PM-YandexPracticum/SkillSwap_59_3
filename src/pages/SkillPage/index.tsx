import type { UserCardProps } from '@/widgets/UserCard';
import { SkillAuthor } from './ui/SkillAuthor';
import { SimilarOffers } from './ui/SimilarOffers';
import { SkillOfferCard } from './ui/SkillOfferCard';
import styles from './SkillPage.module.css';

export interface SkillPageProps {
  users?: UserCardProps[];
}

export default function SkillPage({ users = [] }: SkillPageProps) {
  return (
    <main className={styles.page}>
      <div className={styles.topRow}>
        <SkillAuthor />
        <SkillOfferCard />
      </div>
      <SimilarOffers users={users} />
    </main>
  );
}
