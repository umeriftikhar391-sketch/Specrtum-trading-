import styles from './ProcessSteps.module.css'

const steps = [
  {
    title: 'Tell us your car',
    body: 'Send the make, model and year, and the film or look you have in mind.',
  },
  {
    title: 'Choose the film',
    body: 'We help you compare the 3M™ films and decide how much of the car to cover.',
  },
  {
    title: 'Get your quote',
    body: 'We reply with a price for the film you chose.',
  },
  {
    title: 'Fitted by a partner',
    body: 'We supply the film. An installation partner prepares the car and fits it.',
  },
  {
    title: 'Keep your warranty record',
    body: 'Ask your installer for the signed Record of Installation: you need it for any warranty claim.',
  },
] as const

/** Numbered steps from enquiry to fitted film. Spectrum Trading supplies; partners install. */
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
