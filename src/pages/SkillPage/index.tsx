import type { UserCardProps } from '@/widgets/UserCard';
import { SkillAuthor } from './ui/SkillAuthor';
import { SimilarOffers } from './ui/SimilarOffers';
import { SkillOfferCard } from './ui/SkillOfferCard';
import styles from './SkillPage.module.css';

export interface SkillPageProps {
  users?: UserCardProps[];
}

const mockSkillData = {
  title: "Игра на барабанах",
  category: "Музыка и звук",
  subcategory: "Ударные инструменты",
  description: "Научу играть на барабанах с нуля. Разберем базовые ритмы, технику и координацию. Подойдет для новичков и тех, кто хочет прокачать свои навыки.",
  photos: [
    { id: '1', src: 'https://picsum.photos/600/400?random=1', alt: 'Барабаны 1' },
    { id: '2', src: 'https://picsum.photos/600/400?random=2', alt: 'Барабаны 2' },
    { id: '3', src: 'https://picsum.photos/600/400?random=3', alt: 'Барабаны 3' },
  ],
};

export default function SkillPage({ users = [] }: SkillPageProps) {
  return (
    <main className={styles.page}>
      <div className={styles.topRow}>
        <SkillAuthor />
        <SkillOfferCard {...mockSkillData} />
      </div>
      <SimilarOffers users={users} />
    </main>
  );
}
