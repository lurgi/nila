import styles from './HeroSection.module.css';

export function HeroSection({ descriptionLines }: { descriptionLines: readonly [string, string] }) {
  const [firstLine, secondLine] = descriptionLines;

  return (
    <section className={`site-container ${styles.hero}`} aria-labelledby="hero-title">
      <div className={styles.copy}>
        <h1 id="hero-title">댓글을 살피는<br />더 나은 흐름.</h1>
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
          <li className={`${styles.platformAvatar} ${styles.youtube}`}>
            <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M5.5 5h13A3.5 3.5 0 0 1 22 8.5v7a3.5 3.5 0 0 1-3.5 3.5h-13A3.5 3.5 0 0 1 2 15.5v-7A3.5 3.5 0 0 1 5.5 5ZM10 8.5v7l6-3.5-6-3.5Z" />
            </svg>
            <span className="sr-only">YouTube</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
