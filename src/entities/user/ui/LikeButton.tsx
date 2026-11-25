import { useState } from 'react';
import heartSymbol from './heart-symbol.svg?raw';
import styles from './LikeButton.module.css';

export interface LikeButtonProps {
  /** Текущее состояние лайка */
  isLiked: boolean;
  /** Количество лайков */
  count?: number;
}

export function LikeButton({ isLiked: initialIsLiked, count = 808 }: LikeButtonProps) {
  const [isLiked, setIsLiked] = useState(initialIsLiked);

  return (
    <div className={styles.likeButton}>
      <span className={styles.count}>{count}</span>
      <button
        type="button"
        className={isLiked ? `${styles.heart} ${styles.isLiked}` : styles.heart}
        aria-pressed={isLiked}
        aria-label={isLiked ? 'Убрать лайк' : 'Поставить лайк'}
        onClick={() => setIsLiked((prev) => !prev)}
        dangerouslySetInnerHTML={{ __html: heartSymbol }}
      />
    </div>
  );
}
