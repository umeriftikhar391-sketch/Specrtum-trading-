import { CoverageExplorer } from './CoverageExplorer'
import styles from './Coverage.module.css'

/** Home coverage section: keeps the #coverage anchor from the original one-page site. */
export function Coverage() {
  return (
    <section id="coverage" className="section" aria-labelledby="coverage-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Coverage</p>
          <h2 id="coverage-title">Coverage for your vehicle</h2>
          <p className={`lede ${styles.lede}`}>
            Paint protection film is a clear layer fitted over your car’s painted panels. Choose how much of the car
            you want covered and we’ll quote the installation.
          </p>
        </div>
        <CoverageExplorer />
      </div>
    </section>
  )
}
