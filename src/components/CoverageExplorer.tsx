'use client'

import { useState } from 'react'
import { type PackageId, packages, type ZoneId, zones } from '@/data/coverage'
import { Arrow } from './Arrow'
import { CarDiagram } from './CarDiagram'
import { QuoteLink } from './QuoteLink'
import styles from './CoverageExplorer.module.css'

/**
 * Pick a package to see its panels on the car; point at, focus or tap a zone to see what it
 * protects against. Everything works by keyboard: packages are a radio group, zones are buttons.
 */
export function CoverageExplorer({ initial = 'full-front' }: { initial?: PackageId }) {
  const [pkgId, setPkgId] = useState<PackageId>(initial)
  const [focus, setFocus] = useState<ZoneId | null>(null)
  const pkg = packages.find((p) => p.id === pkgId)!
  const shownZone = zones.find((z) => z.id === focus)
  const label = `Top view of a car. ${pkg.name} covers: ${pkg.zones
    .map((id) => zones.find((z) => z.id === id)?.name)
    .join(', ')}.`

  return (
    <div className={styles.explorer}>
      <div className={styles.controls}>
        <fieldset className={styles.packages}>
          <legend className={styles.legend}>Coverage package</legend>
          {packages.map((p) => (
            <label key={p.id} className={styles.pkg} data-checked={p.id === pkgId} id={p.id}>
              <input
                type="radio"
                name="coverage-package"
                value={p.id}
                checked={p.id === pkgId}
                onChange={() => setPkgId(p.id)}
              />
              <span className={styles.pkgName}>{p.name}</span>
              <span className={styles.pkgSummary}>{p.summary}</span>
            </label>
          ))}
        </fieldset>
        <QuoteLink intent={{ type: 'installation', coverage: pkgId }} className="btn btn-primary">
          Quote {pkg.name.toLowerCase()}
          <Arrow />
        </QuoteLink>
      </div>

      <div className={styles.visual}>
        <div className={styles.diagram}>
          <CarDiagram active={pkg.zones} focus={focus} label={label} />
        </div>
        <p className={styles.readout} aria-live="polite">
          {shownZone ? (
            <>
              <strong>{shownZone.name}.</strong> {shownZone.protects}
            </>
          ) : (
            'Point at or select a zone below to see what it protects against.'
          )}
        </p>
        <ul className={styles.zones} aria-label="Vulnerable areas">
          {zones.map((z) => (
            <li key={z.id}>
              <button
                type="button"
                className={styles.zone}
                data-on={pkg.zones.includes(z.id)}
                aria-pressed={focus === z.id}
                onPointerEnter={() => setFocus(z.id)}
                onPointerLeave={() => setFocus(null)}
                onFocus={() => setFocus(z.id)}
                onBlur={() => setFocus(null)}
                onClick={() => setFocus((f) => (f === z.id ? null : z.id))}
              >
                {z.name}
                <span className="visually-hidden">{pkg.zones.includes(z.id) ? ' (in this package)' : ''}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
