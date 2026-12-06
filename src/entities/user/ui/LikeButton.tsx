import heartSymbol from './heart-symbol.svg?raw';
import styles from './LikeButton.module.css';

export interface LikeButtonProps {
  isLiked: boolean;
  count?: number;
  showCount?: boolean;
  onClick?: () => void;
}

export function LikeButton({ isLiked, count = 0, showCount = true, onClick }: LikeButtonProps) {

  return (
    <div className={styles.likeButton}>
      {showCount && <span className={styles.count}>{count}</span>}
      <button
        type="button"
        className={isLiked ? `${styles.heart} ${styles.isLiked}` : styles.heart}
        aria-pressed={isLiked}
        aria-label={isLiked ? 'Убрать лайк' : 'Поставить лайк'}
        onClick={onClick}
        dangerouslySetInnerHTML={{ __html: heartSymbol }}
      />
    </div>
  );
}
