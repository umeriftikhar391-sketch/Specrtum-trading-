import { CoverageExplorer } from './CoverageExplorer'
import styles from './Coverage.module.css'

export function Coverage() {
  return (
    <section id="coverage" className="section" aria-labelledby="coverage-title">
      <div className="container">
        <CoverageExplorer
          intro={
            <div data-reveal>
              <h2 id="coverage-title">Coverage for your vehicle</h2>
              <p className={`lede ${styles.lede}`}>
                Paint protection film is a clear layer fitted over your car’s painted panels. Choose how much of the
                car you want covered and we’ll quote the installation.
              </p>
            </div>
          }
        />
      </div>
    </section>
  )
}
