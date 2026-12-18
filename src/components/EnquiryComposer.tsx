'use client'

import { type FormEvent, type ReactNode, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { films } from '@/data/films'
import {
  type EnquiryFields,
  type EnquiryType,
  type FieldErrors,
  type FieldName,
  QUOTE_INTENT_EVENT,
  type QuoteIntent,
  composeMessage,
  coverageOptions,
  emptyEnquiry,
  filmPreferenceGroups,
  needsCoverage,
  isSpam,
  validateEnquiry,
} from '@/lib/enquiry'
import { getPackage } from '@/data/coverage'
import { getProduct } from '@/data/products'
import { Arrow } from './Arrow'
import styles from './EnquiryComposer.module.css'

const typeOptions: ReadonlyArray<{ id: EnquiryType; label: string }> = [
  { id: 'installation', label: 'Installation' },
  { id: 'roll', label: 'Film Roll' },
]

const fieldOrder: FieldName[] = [
  'name',
  'phone',
  'email',
  'city',
  'make',
  'model',
  'year',
  'filmPreference',
  'coverage',
  'preferredDate',
  'film',
  'quantity',
  'notes',
]

/** Preselection carried in the URL by quote links on other pages (see quoteHref). */
function intentFromUrl(): Partial<EnquiryFields> | null {
  const q = new URLSearchParams(window.location.search)
  const type = q.get('type')
  if (type === 'roll') {
    const roll = films.find((f) => f.id === q.get('roll'))
    return { type: 'roll', ...(roll ? { film: roll.id } : {}) }
  }
  if (type === 'installation') {
    const pkg = getPackage(q.get('coverage') ?? '')
    const film = getProduct(q.get('film') ?? '')
    return { type: 'installation', ...(pkg ? { coverage: pkg.id } : {}), ...(film ? { filmPreference: film.slug } : {}) }
  }
  return null
}

type Status = { tone: 'info' | 'error'; text: string } | null

export function EnquiryComposer({ whatsappNumber, intro }: { whatsappNumber: string; intro: ReactNode }) {
  const uid = useId()
  const id = (name: string) => `${uid}-${name}`
  const [fields, setFields] = useState<EnquiryFields>(emptyEnquiry)
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<Status>(null)
  const [announcement, setAnnouncement] = useState('')
  const summaryRef = useRef<HTMLDivElement>(null)
  const messageRef = useRef<HTMLParagraphElement>(null)

  const message = useMemo(() => composeMessage(fields), [fields])
  const errors: FieldErrors = useMemo(() => (submitted ? validateEnquiry(fields) : {}), [submitted, fields])
  const canSend = whatsappNumber !== ''

  const update = useCallback(
    <K extends keyof EnquiryFields>(key: K, value: EnquiryFields[K]) => {
      setFields((prev) => ({ ...prev, [key]: value }))
      setStatus(null)
    },
    [],
  )

  const switchType = useCallback((type: EnquiryType) => {
    setFields((prev) => ({ ...prev, type }))
    setSubmitted(false)
    setStatus(null)
  }, [])

  // Read the URL after hydration so the server and client first render match
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const fromUrl = intentFromUrl()
      if (fromUrl) setFields((prev) => ({ ...prev, ...fromUrl }))
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  // Preselection from quote links on the same page
  useEffect(() => {
    const onIntent = (event: Event) => {
      const intent = (event as CustomEvent<QuoteIntent>).detail
      setFields((prev) =>
        intent.type === 'installation'
          ? {
              ...prev,
              type: 'installation',
              coverage: intent.coverage ?? prev.coverage,
              filmPreference: intent.filmPreference ?? prev.filmPreference,
            }
          : { ...prev, type: 'roll', film: intent.film ?? prev.film },
      )
      setSubmitted(false)
      setStatus(null)

      const film = intent.type === 'roll' ? films.find((f) => f.id === intent.film) : undefined
      const coverage =
        intent.type === 'installation' ? coverageOptions.find((c) => c.id === intent.coverage) : undefined
      setAnnouncement(
        film
          ? `Film Roll enquiry selected: ${film.name}.`
          : coverage
            ? `Installation enquiry selected: ${coverage.label}.`
            : 'Installation enquiry selected.',
      )

      const section = document.getElementById('quote')
      const heading = document.getElementById('quote-title')
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      section?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      heading?.focus({ preventScroll: true })
      history.replaceState(null, '', '#quote')
    }
    window.addEventListener(QUOTE_INTENT_EVENT, onIntent)
    return () => window.removeEventListener(QUOTE_INTENT_EVENT, onIntent)
  }, [])

  const focusField = (name: FieldName) => {
    const target =
      name === 'coverage'
        ? document.querySelector<HTMLInputElement>(`input[name="${id('coverage')}"]`)
        : document.getElementById(id(name))
    target?.focus()
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    const found = validateEnquiry(fields)
    if (Object.keys(found).length > 0) {
      setStatus(null)
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }

    // Bots fill the hidden field: show the normal confirmation, send nothing.
    if (isSpam(fields)) {
      setStatus({ tone: 'info', text: 'Thank you. Your enquiry is ready.' })
      return
    }

    if (canSend) {
      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
      const opened = window.open(url, '_blank', 'noopener,noreferrer')
      if (!opened) window.location.href = url
      setStatus({
        tone: 'info',
        text: 'WhatsApp is opening with your message. Press send in WhatsApp to deliver it to Spectrum Trading.',
      })
      return
    }

    try {
      await navigator.clipboard.writeText(message)
      setStatus({ tone: 'info', text: 'Enquiry copied. Paste it into your message to Spectrum Trading.' })
    } catch {
      const node = messageRef.current
      const selection = window.getSelection()
      if (node && selection) {
        const range = document.createRange()
        range.selectNodeContents(node)
        selection.removeAllRanges()
        selection.addRange(range)
      }
      setStatus({
        tone: 'error',
        text: 'Your browser blocked copying. The message is selected: press Ctrl+C (or ⌘C) to copy it.',
      })
    }
  }

  const errorList = fieldOrder.filter((name) => errors[name])
  const showErrors = submitted && errorList.length > 0
  const fieldError = (name: FieldName) =>
    showErrors && errors[name] ? (
      <p id={id(`${name}-error`)} className={styles.error}>
        {errors[name]}
      </p>
    ) : null
  const aria = (name: FieldName, hint?: string) => ({
    id: id(name),
    'aria-invalid': showErrors && errors[name] ? true : undefined,
    'aria-describedby':
      [hint, showErrors && errors[name] ? id(`${name}-error`) : null].filter(Boolean).join(' ') || undefined,
  })

  return (
    <div className={`split ${styles.split}`}>
      <div className={`split-start ${styles.side}`} data-reveal>
        {intro}
        <figure className={styles.draft} aria-labelledby={id('draft-label')}>
          <figcaption id={id('draft-label')} className={styles.draftHead}>
            {canSend ? 'Your WhatsApp message to Spectrum Trading' : 'Your enquiry message'}
          </figcaption>
          <p ref={messageRef} className={styles.bubble}>
            {message}
          </p>
        </figure>
      </div>
    <form
      className={`split-end ${styles.form}`}
      onSubmit={onSubmit}
      noValidate
      aria-describedby={id('intro')}
      data-reveal
    >
      <p id={id('intro')} className="visually-hidden">
        All fields are required unless marked optional.
      </p>
      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>

      {showErrors ? (
        <div ref={summaryRef} className={styles.summary} tabIndex={-1} role="alert" aria-labelledby={id('summary-title')}>
          <p id={id('summary-title')} className={styles.summaryTitle}>
            Check {errorList.length === 1 ? 'this field' : `these ${errorList.length} fields`}
          </p>
          <ul>
            {errorList.map((name) => (
              <li key={name}>
                <a
                  href={`#${id(name)}`}
                  onClick={(e) => {
                    e.preventDefault()
                    focusField(name)
                  }}
                >
                  {errors[name]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <fieldset className={styles.typeSwitch}>
        <legend className={styles.legend}>Enquiry type</legend>
        <div className={styles.segments}>
          {typeOptions.map((option) => (
            <label key={option.id} className={styles.segment} data-checked={fields.type === option.id}>
              <input
                type="radio"
                name={id('type')}
                value={option.id}
                checked={fields.type === option.id}
                onChange={() => switchType(option.id)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor={id('name')}>Your name</label>
          <input
            {...aria('name')}
            type="text"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => update('name', e.target.value)}
          />
          {fieldError('name')}
        </div>
        <div className={styles.field}>
          <label htmlFor={id('phone')}>
            Phone <span className={styles.optional}>(optional)</span>
          </label>
          <input
            {...aria('phone')}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={fields.phone}
            onChange={(e) => update('phone', e.target.value)}
          />
          {fieldError('phone')}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor={id('email')}>
            Email <span className={styles.optional}>(optional)</span>
          </label>
          <input
            {...aria('email')}
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => update('email', e.target.value)}
          />
          {fieldError('email')}
        </div>
        <div className={styles.field}>
          <label htmlFor={id('city')}>
            City <span className={styles.optional}>(optional)</span>
          </label>
          <input
            {...aria('city')}
            type="text"
            autoComplete="address-level2"
            value={fields.city}
            onChange={(e) => update('city', e.target.value)}
          />
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech; only bots fill it */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor={id('company')}>Company</label>
        <input
          id={id('company')}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={fields.company}
          onChange={(e) => setFields((prev) => ({ ...prev, company: e.target.value }))}
        />
      </div>

      <div key={fields.type} className={styles.variant}>
        {fields.type === 'installation' ? (
          <>
            <div className={styles.rowThree}>
              <div className={styles.field}>
                <label htmlFor={id('make')}>Vehicle make</label>
                <input
                  {...aria('make')}
                  type="text"
                  value={fields.make}
                  placeholder="e.g. Toyota"
                  onChange={(e) => update('make', e.target.value)}
                />
                {fieldError('make')}
              </div>
              <div className={styles.field}>
                <label htmlFor={id('model')}>Model</label>
                <input
                  {...aria('model')}
                  type="text"
                  value={fields.model}
                  placeholder="e.g. Corolla"
                  onChange={(e) => update('model', e.target.value)}
                />
                {fieldError('model')}
              </div>
              <div className={styles.field}>
                <label htmlFor={id('year')}>Year</label>
                <input
                  {...aria('year')}
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  value={fields.year}
                  placeholder="e.g. 2023"
                  onChange={(e) => update('year', e.target.value.replace(/\D/g, ''))}
                />
                {fieldError('year')}
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor={id('filmPreference')}>
                  Product <span className={styles.optional}>(optional)</span>
                </label>
                <select
                  {...aria('filmPreference')}
                  value={fields.filmPreference}
                  onChange={(e) => update('filmPreference', e.target.value as EnquiryFields['filmPreference'])}
                >
                  <option value="">No preference</option>
                  {filmPreferenceGroups.map((g) => (
                    <optgroup key={g.label} label={g.label}>
                      {g.options.map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                  <option value="unsure">Not sure yet, advise me</option>
                </select>
              </div>
              <div className={styles.field}>
                <label htmlFor={id('preferredDate')}>
                  Preferred date <span className={styles.optional}>(optional)</span>
                </label>
                <input
                  {...aria('preferredDate')}
                  type="date"
                  value={fields.preferredDate}
                  onChange={(e) => update('preferredDate', e.target.value)}
                />
                {fieldError('preferredDate')}
              </div>
            </div>

            {needsCoverage(fields.filmPreference) ? (
            <fieldset
              className={styles.choices}
              aria-invalid={showErrors && errors.coverage ? true : undefined}
              aria-describedby={showErrors && errors.coverage ? id('coverage-error') : undefined}
            >
              <legend className={styles.legend}>Coverage preference (film over paint)</legend>
              {coverageOptions.map((option) => (
                <label key={option.id} className={styles.choice} data-checked={fields.coverage === option.id}>
                  <input
                    type="radio"
                    name={id('coverage')}
                    value={option.id}
                    checked={fields.coverage === option.id}
                    onChange={() => update('coverage', option.id)}
                  />
                  <span className={styles.choiceText}>
                    <span className={styles.choiceLabel}>{option.label}</span>
                    <span className={styles.choiceHint}>{option.hint}</span>
                  </span>
                </label>
              ))}
              {fieldError('coverage')}
            </fieldset>
            ) : null}
          </>
        ) : (
          <div className={styles.rowRoll}>
            <div className={styles.field}>
              <label htmlFor={id('film')}>Film series</label>
              <select {...aria('film')} value={fields.film} onChange={(e) => update('film', e.target.value as EnquiryFields['film'])}>
                <option value="">Choose a film</option>
                {films.map((film) => (
                  <option key={film.id} value={film.id}>
                    {film.name}
                    {film.capSheet ? ', with cap sheet' : ''}
                  </option>
                ))}
              </select>
              {fieldError('film')}
            </div>
            <div className={styles.field}>
              <label htmlFor={id('quantity')}>Quantity (rolls)</label>
              <input
                {...aria('quantity')}
                type="text"
                inputMode="numeric"
                maxLength={2}
                value={fields.quantity}
                onChange={(e) => update('quantity', e.target.value.replace(/\D/g, ''))}
              />
              {fieldError('quantity')}
            </div>
          </div>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor={id('notes')}>
          Notes <span className={styles.optional}>(optional)</span>
        </label>
        <input
          {...aria('notes')}
          type="text"
          maxLength={500}
          value={fields.notes}
          placeholder={fields.type === 'installation' ? 'Any panels you have in mind' : 'Delivery city or timing'}
          onChange={(e) => update('notes', e.target.value)}
        />
        {fieldError('notes')}
      </div>

      <div className={styles.actions}>
        <button type="submit" className="btn btn-primary">
          {canSend ? 'Continue on WhatsApp' : 'Copy Enquiry'}
          <Arrow />
        </button>
        <p className={styles.actionNote}>
          {canSend
            ? 'Opens WhatsApp with this message ready. Nothing is sent until you press send there.'
            : 'Direct WhatsApp sending is not connected yet. Copy your enquiry to send it to Spectrum Trading.'}
        </p>
      </div>

      <p className={styles.status} data-tone={status?.tone} role="status" aria-live="polite">
        {status?.text}
      </p>
    </form>
    </div>
  )
}
