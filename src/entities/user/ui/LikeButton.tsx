import { useState } from 'react';
import heartSymbol from './heart-symbol.svg?raw';
import styles from './LikeButton.module.css';

export interface LikeButtonProps {
  isLiked: boolean;
  count?: number;
  showCount?: boolean;
}

export function LikeButton({ isLiked: initialIsLiked, count = 808, showCount = true }: LikeButtonProps) {
  const [isLiked, setIsLiked] = useState(initialIsLiked);

  return (
    <div className={styles.likeButton}>
      {showCount && <span className={styles.count}>{count}</span>}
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
