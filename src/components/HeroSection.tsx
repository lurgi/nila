import styles from './HeroSection.module.css';

export function HeroSection({ descriptionLines }: { descriptionLines: readonly [string, string] }) {
  const [firstLine, secondLine] = descriptionLines;

  return (
    <section className={`site-container ${styles.hero}`} aria-labelledby="hero-title">
      <div className={styles.copy}>
        <h1 id="hero-title">흩어진 댓글을 모으고,<br />필요한 댓글만 남기세요.</h1>
        <p className={styles.description}>{firstLine}<br />{' '}{secondLine}</p>
        <div className={styles.actions}>
          <button type="button" className="btn btn-primary" disabled>준비 중</button>
        </div>
        <ul className={styles.platformStack} aria-label="지원 채널" role="list">
          <li className={`${styles.platformAvatar} ${styles.instagram}`}>
            <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
              <rect x="4.5" y="4.5" width="15" height="15" rx="4" stroke="currentColor" strokeWidth="2" />
              <circle cx="12" cy="12" r="3.25" stroke="currentColor" strokeWidth="2" />
              <circle cx="17.25" cy="6.75" r="1" fill="currentColor" />
            </svg>
            <span className="sr-only">Instagram</span>
          </li>
          <li className={`${styles.platformAvatar} ${styles.facebook}`}>
            <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13.7 21v-8h2.8l.42-3.16H13.7V7.82c0-.91.26-1.53 1.62-1.53h1.73V3.47a23.3 23.3 0 0 0-2.52-.13c-2.5 0-4.2 1.47-4.2 4.18v2.32H7.5V13h2.83v8h3.37Z" />
            </svg>
            <span className="sr-only">Facebook</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
