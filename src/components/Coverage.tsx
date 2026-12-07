import { photos } from '@/config/images'
import { CoverageExplorer } from './CoverageExplorer'
import { Photo } from './Photo'
import { Reveal } from './Reveal'
import styles from './Coverage.module.css'

export function Coverage() {
  const media = photos.application.src ? (
    <Reveal className={styles.photoFrame}>
      <Photo photo={photos.application} sizes="(min-width: 64rem) 55vw, 100vw" className={styles.photo} />
    </Reveal>
  ) : undefined

  return (
    <section id="coverage" className="section" aria-labelledby="coverage-title">
      <div className="container">
        <CoverageExplorer
          media={media}
          intro={
            <>
              <h2 id="coverage-title">Coverage for your vehicle</h2>
              <p className={`lede ${styles.lede}`}>
                Paint protection film is a clear layer fitted over your car’s painted panels. Choose how much of the
                car you want covered and we’ll quote the installation.
              </p>
            </>
          }
        />
      </div>
    </section>
  )
}
