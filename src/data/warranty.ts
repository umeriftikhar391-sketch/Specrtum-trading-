/**
 * Plain-language summary of "3M™ Paint Protection Film / 3M™ Protection Wrap Film
 * Warranty Information" (EMEA), plus care guidance from the 3M product bulletins.
 * The 3M document is the authority; this is a summary, not the terms.
 */

export const warrantyFootnote =
  '*Terms and conditions apply. See our Warranty page or ask us for full details.'

export const warrantyTerms = [
  { film: 'Scotchgard™ Paint Protection Film Pro Series 200 Gloss and Matte', term: '10 years' },
  { film: '3M™ Paint Protection Film Series 100 Gloss', term: '7 years' },
  { film: '3M™ Paint Protection Film Series 50 Gloss', term: '5 years' },
  { film: '3M™ Protection Wrap Film Series (colored PPF)', term: '10 years' },
  { film: '3M™ Automotive Window Film: Crystalline™, Ceramic IR and Color Stable', term: 'Limited lifetime' },
] as const

/** The coverage, conditions and exclusions below are from the PPF / Protection Wrap Film warranty document. */
export const warrantyDoc = {
  label: 'Warranty information (PPF and Protection Wrap Film)',
  href: '/docs/3m-ppf-protection-wrap-warranty-information.pdf',
  size: '0.3 MB',
}

export const covered = ['Yellowing', 'Bubbling', 'Cracking'] as const

export const conditions = [
  'The right film was chosen for the job, following 3M’s technical guidance.',
  'The film was installed, maintained and cleaned exactly as 3M’s installation instructions set out.',
  'A Record of Installation was completed and signed when the installation was finished.',
  'You tell your installer in writing within 2 weeks of the defect appearing, with the Record of Installation and photos of the defect or a sample of the film.',
] as const

export const notCovered = [
  'Normal wear and tear',
  'Mechanical damage',
  'Discolouration from contamination on the film’s surface',
  'Film bonded over 3D areas where a relief cut was not made',
  'Misuse, accidents, improper handling, incorrect application, or improper or missing care',
  'Dents caused by rocks or road debris',
] as const

export const remedy = [
  'For an accepted claim, 3M replaces the film material free of charge.',
  'Removing the old film and fitting the replacement is not covered by 3M.',
  'The warranty is personal to the original purchaser and cannot be transferred.',
] as const

export const claimSteps = [
  {
    title: 'Spot it, photograph it',
    body: 'Take clear photos of the yellowing, bubbling or cracking as soon as you notice it.',
  },
  {
    title: 'Write to us within 2 weeks',
    body: 'Send the photos and the Record of Installation your installer signed to us in writing. We may ask for a small sample of the film.',
  },
  {
    title: 'We handle the claim with 3M',
    body: 'We check the film and pass the claim to 3M. If 3M accepts it, the replacement film material is free.',
  },
] as const

export const care = [
  {
    title: 'Wash gently',
    body: 'Use a wet, non-abrasive cleaner without solvents, with a pH between 6 and 8: neither strongly acidic nor strongly alkaline.',
  },
  {
    title: 'Let heat heal it',
    body: 'Minor scratches and marks in the film’s top layer disappear when heat is applied to the film surface.',
  },
  {
    title: 'Not permanent',
    body: 'The film can be removed later with heat from a steamer, peeled at 30–60° from the paint. Leave removal to an installer.',
  },
  {
    title: 'Installed in the right conditions',
    body: '3M recommends installing between 21 and 26°C (70–79°F). The film is applied wet.',
  },
] as const
