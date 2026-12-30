import { business, hasWhatsApp } from '@/config/business'
import { EnquiryComposer } from './EnquiryComposer'
import styles from './Quote.module.css'

export function Quote() {
  return (
    <section id="quote" className={`section section-dark on-dark ${styles.section}`} aria-labelledby="quote-title">
      <div className="container">
        <EnquiryComposer
          whatsappNumber={business.whatsappNumber}
          intro={
            <>
              <h2 id="quote-title" tabIndex={-1} className={styles.title}>
                Get a Quote for Your Vehicle.
              </h2>
              <p className={`lede ${styles.lede}`}>
                Choose film for your car or a film roll and add a few details. Your message builds below as you type
                {hasWhatsApp ? ', ready to send on WhatsApp.' : ', ready to copy and send.'}
              </p>
            </>
          }
        />
      </div>
    </section>
  )
}
