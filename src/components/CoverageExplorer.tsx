'use client'

import { type ReactNode, useState } from 'react'
import type { Coverage } from '@/lib/enquiry'
import { Arrow } from './Arrow'
import { CarDiagram } from './CarDiagram'
import { QuoteLink } from './QuoteLink'
import styles from './Coverage.module.css'

const intents: ReadonlyArray<{ id: Coverage; title: string; body: string }> = [
  {
    id: 'high-impact',
    title: 'High-impact areas',
    body: 'The panels that meet the road first. People commonly ask about the hood, front bumper and mirrors.',
  },
  {
    id: 'full-vehicle',
    title: 'Full vehicle',
    body: 'Film across every painted panel of the car, quoted for your make, model and year.',
  },
]

/** The two coverage enquiries; pointing at or focusing one shows its panels on the diagram. */
export function CoverageExplorer({ intro, media }: { intro: ReactNode; media?: ReactNode }) {
  const [active, setActive] = useState<Coverage>('high-impact')

  return (
    <div className={`split ${styles.split}`}>
      <div className={`split-start ${styles.text}`}>
        {intro}
        <ul className={styles.intents} aria-label="Coverage enquiries">
          {intents.map((intent) => (
            <li key={intent.id}>
              <QuoteLink
                intent={{ type: 'installation', coverage: intent.id }}
                className={styles.intent}
                onPointerEnter={() => setActive(intent.id)}
                onFocus={() => setActive(intent.id)}
              >
                <span className={styles.hit} data-active={active === intent.id}>
                  <span className={styles.intentText}>
                    <span className={styles.intentTitle}>{intent.title}</span>
                    <span className={styles.intentBody}>{intent.body}</span>
                    <span className={styles.intentAction}>
                      Quote {intent.title.toLowerCase()}
                      <Arrow />
                    </span>
                  </span>
                </span>
              </QuoteLink>
            </li>
          ))}
        </ul>
      </div>

      <div className={`split-end ${styles.visual}`}>
        {media ?? (
          <div className={styles.diagram}>
            <CarDiagram active={active} />
          </div>
        )}
      </div>
    </div>
  )
}
