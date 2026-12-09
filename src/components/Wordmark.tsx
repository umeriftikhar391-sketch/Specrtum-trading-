import styles from './Wordmark.module.css'

/**
 * Spectrum Trading lockup: the three-chevron mark from the client's catalogue beside the
 * two-line wordmark. Redrawn as SVG from the catalogue; swap for the original logo file
 * (SVG preferred) when the client supplies it.
 */
export function Wordmark() {
  return (
    <span className={styles.lockup}>
      <svg className={styles.mark} viewBox="0 0 40 32" aria-hidden="true" focusable="false">
        <path d="M2 3h7l12 13L9 29H2l12-13Z" fill="#0b3f7a" />
        <path d="M10 3h7l12 13-12 13h-7l12-13Z" fill="#0065d6" />
        <path d="M18 3h7l13 13-13 13h-7l12-13Z" fill="#8fd0f5" />
      </svg>
      <span className={styles.wordmark}>
        <span className={styles.top}>Spectrum</span>{' '}
        <span className={styles.bottom}>Trading</span>
      </span>
    </span>
  )
}
