import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.bottomStrip}>
        <div className={styles.stripItem}>
          <span className={styles.icon}>📍</span> Shop No 61-64, Xth Central Mall, Kandivali West
        </div>
        <div className={styles.stripDivider}>|</div>
        <div className={styles.stripItem}>
          <span className={styles.icon}>📞</span> 070864 44449
        </div>
        <div className={styles.stripDivider}>|</div>
        <div className={styles.stripItem}>
          <span className={styles.icon}>🕘</span> Open till 9:30 PM
        </div>
      </div>
    </footer>
  );
}
