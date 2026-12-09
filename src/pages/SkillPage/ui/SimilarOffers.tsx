import { useState } from 'react';
import type { UserCardProps } from '@/widgets/UserCard';
import { UserCard } from '@/widgets/UserCard';
import arrowIcon from './ArrowButton.svg';
import styles from './SimilarOffers.module.css';

const CARD_WIDTH = 324;
const GAP = 24;
const VISIBLE_CARDS = 4;
const STEP = CARD_WIDTH + GAP;

export interface SimilarOffersProps {
  /** Участники с похожими навыками */
  users: UserCardProps[];
  onLike: (userId: string) => void;
  className?: string;
}

export function SimilarOffers({ users, onLike, className = '' }: SimilarOffersProps) {
  const [index, setIndex] = useState(0);
  const maxIndex = Math.max(0, users.length - VISIBLE_CARDS);
  const currentIndex = Math.min(index, maxIndex);

  const canScrollLeft = currentIndex > 0;
  const canScrollRight = currentIndex < maxIndex;

  return (
    <section className={[styles.section, className].filter(Boolean).join(' ')}>
      <h2 className={styles.title}>Похожие предложения</h2>

      <div className={styles.viewport}>
        <div className={styles.window}>
          <div
            className={styles.track}
            style={{ transform: `translateX(-${currentIndex * STEP}px)` }}
          >
            {users.map((user) => (
              <UserCard key={user.id} {...user} onLike={onLike} />
            ))}
          </div>
        </div>

        {canScrollLeft && (
          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowLeft}`}
            aria-label="Предыдущие предложения"
            onClick={() => setIndex(currentIndex - 1)}
          >
            <img src={arrowIcon} alt="" width={32} height={32} />
          </button>
        )}

        {canScrollRight && (
          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowRight}`}
            aria-label="Следующие предложения"
            onClick={() => setIndex(currentIndex + 1)}
          >
            <img src={arrowIcon} alt="" width={32} height={32} />
          </button>
        )}
      </div>
    </section>
  );
}
