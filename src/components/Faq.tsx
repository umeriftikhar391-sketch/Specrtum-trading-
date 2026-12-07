import { photos } from '@/config/images'
import { Photo } from './Photo'
import styles from './Faq.module.css'

const faqs = [
  {
    q: 'What is paint protection film?',
    a: 'Paint protection film (PPF) is a clear film fitted over a car’s painted panels. It adds a layer between the paint and the road. The films listed here are gloss films, made to keep a glossy finish.',
  },
  {
    q: 'What coverage can I ask about?',
    a: 'You can ask for a quote on high-impact areas, such as the hood, front bumper and mirrors, or on the full vehicle. Choose one in the quote form and add any panels you have in mind as a note.',
  },
  {
    q: 'Do the displayed prices include installation?',
    a: 'No. The prices shown are for film rolls only and are per roll. They exclude GST, and delivery charges apply. Installation is quoted separately for your vehicle.',
  },
  {
    q: 'What should I share to get a quote?',
    a: 'For installation, share your vehicle’s make, model and year, and the coverage you want. For a film roll, share the film series and how many rolls you need.',
  },
]

export function Faq() {
  return (
    <section id="faqs" className="section section-paper section-fit" aria-labelledby="faqs-title">
      <div className="container">
        <div className="split">
          <div className="split-start">
            <div data-reveal>
              <h2 id="faqs-title">FAQs</h2>
              <p className={`lede ${styles.lede}`}>Short answers about the film, the prices and what a quote needs.</p>
            </div>
            {photos.application.src ? (
              <figure className={styles.figure} data-reveal>
                <div className={styles.frame}>
                  <Photo
                    photo={photos.application}
                    sizes="(min-width: 64rem) 36vw, 100vw"
                    className={styles.photo}
                  />
                </div>
                {photos.application.stockCredit ? (
                  <figcaption className={styles.caption}>Illustrative photo: clear film being fitted over a hood.</figcaption>
                ) : null}
              </figure>
            ) : null}
          </div>
          <div className={`split-end ${styles.list}`}>
            {faqs.map((item) => (
              <details key={item.q} className={styles.item} data-reveal>
                <summary className={styles.summary}>
                  <span>{item.q}</span>
                  <span className={styles.icon} aria-hidden="true" />
                </summary>
                <p className={styles.answer}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
