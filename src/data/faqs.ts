/** FAQ answers draw only on the 3M documents and the client catalogue; open questions are TODOs. */

export interface Faq {
  q: string
  a: string
}

export const faqs: readonly Faq[] = [
  {
    q: 'What is paint protection film?',
    a: 'Paint protection film (PPF) is a clear polyurethane film fitted over a car’s painted panels. It sits between the paint and the road, protecting against stone chips, scratches, bug damage, road tar, fluid stains and harsh UV and weathering.',
  },
  {
    q: 'Will people be able to see it?',
    a: 'The gloss films are made to be virtually invisible. Scotchgard™ Pro Series 200 Gloss pairs high gloss and excellent clarity with low orange peel, so the paint underneath stays the star.',
  },
  {
    q: 'Gloss or matte?',
    a: 'Every film in the range comes in gloss. Scotchgard™ Pro Series 200 also comes in a matte finish, for matte paint or to give gloss paint a matte look.',
  },
  {
    q: 'What does “self-healing” mean?',
    a: 'Minor scratches and marks in the film’s top layer disappear when heat is applied to the film surface. It works on light marks, not on deep cuts through the film.',
  },
  {
    q: 'How long is it warranted?',
    a: 'The warranty backed by 3M* covers yellowing, bubbling and cracking: 10 years for Pro Series 200 and Series 150, 7 years for Series 100, and 5 years for Series 50. Terms and conditions apply; see the Warranty page.',
  },
  {
    q: 'How do I wash a car with PPF?',
    a: 'Use a wet, non-abrasive cleaner without solvents, with a pH between 6 and 8. Pro Series 200’s hydrophobic top surface sheds water and dirt, which makes washing easier.',
  },
  {
    q: 'Can the film be removed?',
    a: 'Yes. It comes off with heat from a steamer, peeled at an angle of 30–60° from the paint. Removal should be done by an installer.',
  },
  {
    q: 'Ceramic coating or PPF?',
    a: 'A ceramic coating is a thin liquid layer that adds gloss and makes cleaning easier. PPF is a physical film made to take stone chips and scratches before they reach the paint. They do different jobs; ask us if you are weighing them up.',
  },
  {
    q: 'How do I make a warranty claim?',
    a: 'Photograph the defect and tell us in writing within 2 weeks of it appearing, with your signed Record of Installation. We check the film and pass the claim to 3M. Full steps are on the Warranty page.',
  },
  {
    q: 'How long does an installation take?',
    a: 'It depends on the vehicle and the coverage you choose. The film is applied wet and needs time to settle, so we confirm timing with your quote.',
  },
  {
    q: 'What coverage can I ask about?',
    a: 'You can ask for a quote on high-impact areas, such as the hood, front bumper and mirrors, or on the full vehicle. Choose a package in the quote form and add any panels you have in mind as a note.',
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
