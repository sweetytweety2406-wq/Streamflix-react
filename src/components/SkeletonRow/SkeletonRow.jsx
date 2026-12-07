import styles from './SkeletonRow.module.css';

export default function SkeletonRow({ isLarge = false }) {
  return (
    <div className={styles.row}>
      <div className={styles.titleSkeleton} />
      <div className={styles.cards}>
        {Array.from({ length: 7 }).map((_, idx) => (
          <div
            key={idx}
            className={`${styles.card} ${isLarge ? styles.cardLarge : ''}`}
          />
        ))}
      </div>
    </div>
  );
}
