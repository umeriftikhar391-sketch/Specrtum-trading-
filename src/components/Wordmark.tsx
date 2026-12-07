import styles from './Wordmark.module.css'

/** Temporary text wordmark until the original Spectrum Trading logo file is supplied. */
export function Wordmark() {
  return (
    <span className={styles.wordmark}>
      <span className={styles.top}>Spectrum</span>
      <span className={styles.bottom}>Trading</span>
    </span>
  )
}
