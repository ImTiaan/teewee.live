'use client';

import styles from './StreamScreen.module.css';
import AnimatedBackground from './AnimatedBackground';

interface StreamScreenProps {
  title: string;
  variant?: 'green' | 'red' | 'gta' | 'xmas';
}

export default function StreamScreen({
  title: _title,
  variant = 'green',
}: StreamScreenProps) {
  const themeClass =
    variant === 'red'
      ? styles.redTheme
      : variant === 'gta'
        ? styles.gtaTheme
        : variant === 'xmas'
          ? styles.xmasTheme
          : styles.greenTheme;

  const logoClass =
    variant === 'red'
      ? styles.logoRed
      : variant === 'gta'
        ? styles.logoGta
        : variant === 'xmas'
          ? styles.logoXmas
          : styles.logoGreen;

  return (
    <div className={`${styles.container} ${themeClass}`}>
      <AnimatedBackground variant={variant} />
      <div className={styles.content}>
        <div className={styles.centerStack}>
          <div className={styles.logoContainer}>
            <img
              src="/screens/assets/logo.png"
              alt="Stream Logo"
              className={`${styles.logo} ${logoClass}`}
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement;
                target.style.display = 'none';
                const nextSibling = target.nextElementSibling as HTMLElement;
                if (nextSibling) nextSibling.style.display = 'flex';
              }}
            />
            <div className={styles.logoPlaceholder} style={{ display: 'none' }}>
              tw
            </div>
          </div>

        </div>

        <div className={styles.socials}>
          <div className={styles.socialItem}>
            <img src="https://cdn.simpleicons.org/twitch/white" alt="Twitch" />
            <span>its_teewee</span>
          </div>
          <div className={styles.socialItem}>
            <img src="https://cdn.simpleicons.org/kick/white" alt="Kick" />
            <span>itsteewee</span>
          </div>
          <div className={styles.socialItem}>
            <img src="https://cdn.simpleicons.org/youtube/white" alt="YouTube" />
            <span>itsteewee</span>
          </div>
          <div className={styles.socialItem}>
            <img src="https://cdn.simpleicons.org/tiktok/white" alt="TikTok" />
            <span>teeweeTT</span>
          </div>
          <div className={styles.socialItem}>
            <img src="https://cdn.simpleicons.org/instagram/white" alt="Instagram" />
            <span>teeweeIG</span>
          </div>
        </div>
      </div>
    </div>
  );
}
