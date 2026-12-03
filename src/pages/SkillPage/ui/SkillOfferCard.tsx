import { SkillDetails } from '@/entities/skill/ui';
import { Button } from '@/shared/ui/Button';
import { LikeButton } from '@/entities/user';
import styles from './SkillOfferCard.module.css';

const mockPhotos = [
  { id: '1', src: 'https://picsum.photos/600/400?random=1', alt: 'Барабаны 1' },
  { id: '2', src: 'https://picsum.photos/600/400?random=2', alt: 'Барабаны 2' },
  { id: '3', src: 'https://picsum.photos/600/400?random=3', alt: 'Барабаны 3' },
];

export const SkillOfferCard = () => {
  return (
    <div className={styles.card}>
      <div className={styles.actions}>
        <LikeButton isLiked={false} showCount={false} />
        <button className={styles.iconButton} aria-label="Поделиться">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
        </button>
        <button className={styles.iconButton} aria-label="Ещё">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
        </button>
      </div>

      <SkillDetails
        title="Игра на барабанах"
        category="Музыка и звук"
        subcategory="Ударные инструменты"
        description="Научу играть на барабанах с нуля. Разберем базовые ритмы, технику и координацию. Подойдет для новичков и тех, кто хочет прокачать свои навыки."
        photos={mockPhotos}
        showArrows={true}
      />

      <div className={styles.footer}>
        <Button className="filled">Предложить обмен</Button>
      </div>
    </div>
  );
};
