import styles from './ProcessSteps.module.css'

const steps = [
  {
    title: 'Consultation',
    body: 'We look at your car, how you drive it and what you want protected, then recommend a film and coverage.',
  },
  {
    title: 'Paint prep and decontamination',
    body: 'The paint is washed and decontaminated so nothing is trapped under the film.',
  },
  {
    title: 'Precision-cut install',
    body: 'Film is cut to your panels, using 3M™ Pattern and Solutions Center patterns where available, and applied wet.',
  },
  {
    title: 'Cure and inspection',
    body: 'The film settles, then every edge and panel is inspected before handover.',
  },
  {
    title: 'Warranty registration',
    body: 'We complete and sign your Record of Installation: you will need it for any warranty claim.',
  },
] as const

/** Numbered installation process. Steps describe the service; timings are quoted per vehicle. */
export function ProcessSteps() {
  return (
    <ol className={styles.list}>
      {steps.map((s, i) => (
        <li key={s.title} className={styles.step} data-reveal>
          <span className={styles.num} aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className={styles.title}>
            <span className="visually-hidden">Step {i + 1}: </span>
            {s.title}
          </h3>
          <p className={styles.body}>{s.body}</p>
        </li>
      ))}
    </ol>
  )
}
