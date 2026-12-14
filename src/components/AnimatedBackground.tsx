import styles from './AnimatedBackground.module.css';

interface AnimatedBackgroundProps {
  variant?: 'green' | 'red' | 'gta' | 'xmas';
}

export default function AnimatedBackground({
  variant = 'green',
}: AnimatedBackgroundProps) {
  const themeClass =
    variant === 'red'
      ? styles.redTheme
      : variant === 'gta'
        ? styles.gtaTheme
        : variant === 'xmas'
          ? styles.xmasTheme
          : styles.greenTheme;

  return (
    <div className={`${styles.container} ${themeClass}`}>
      <div className={styles.burstWrap}>
        <div className={styles.burst}></div>
      </div>
      <div className={styles.glowPulse}></div>
      <div className={styles.horizonGlow}></div>
      <div className={styles.snowField}>
        <div className={`${styles.snowLayer} ${styles.snowBack}`}></div>
        <div className={`${styles.snowLayer} ${styles.snowMid}`}></div>
        <div className={`${styles.snowLayer} ${styles.snowFront}`}></div>
      </div>
      <div className={styles.fairyLights}>
        <div className={`${styles.fairyEdge} ${styles.fairyTop}`}></div>
        <div className={`${styles.fairyEdge} ${styles.fairyRight}`}></div>
        <div className={`${styles.fairyEdge} ${styles.fairyBottom}`}></div>
        <div className={`${styles.fairyEdge} ${styles.fairyLeft}`}></div>
      </div>
    </div>
  );
}
