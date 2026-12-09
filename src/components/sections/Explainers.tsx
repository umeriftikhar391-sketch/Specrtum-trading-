import { ProcessSteps } from '../ui/ProcessSteps'
import { Threats } from '../ui/Threats'

export function ThreatsSection() {
  return (
    <section className="section" aria-labelledby="threats-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Protection</p>
          <h2 id="threats-title">What the film stands up to</h2>
          <p className="lede">A clear polyurethane layer between your paint and the road.</p>
        </div>
        <Threats />
      </div>
    </section>
  )
}

export function ProcessSection() {
  return (
    <section className="section section-raised" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Process</p>
          <h2 id="process-title">From enquiry to handover</h2>
          <p className="lede">Five steps, and you know what happens at each one.</p>
        </div>
        <ProcessSteps />
      </div>
    </section>
  )
}
