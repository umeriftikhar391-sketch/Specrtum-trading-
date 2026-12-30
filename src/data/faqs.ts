/**
 * FAQ answers draw on the 3M documents and the client's statements. Exceptions, all general
 * knowledge: ceramic coating vs PPF, installation timing, and the limits of self-healing.
 */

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
    a: 'Series 50 and Pro Series 200 are made to be virtually invisible. Scotchgard™ Pro Series 200 Gloss pairs high gloss and excellent clarity with low orange peel, so the paint underneath stays the star.',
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
    a: 'The warranty backed by 3M* covers yellowing, bubbling and cracking: 10 years for Pro Series 200 and Protection Wrap Film, 7 years for Series 100, and 5 years for Series 50. 3M™ automotive window films carry a limited lifetime warranty. Terms and conditions apply; see the Warranty page.',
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
    a: 'Photograph the defect and tell us in writing within 2 weeks of it appearing, with the Record of Installation your installer signed. We check the film and pass the claim to 3M. Full steps are on the Warranty page.',
  },
  {
    q: 'Do you install the film?',
    a: 'No. We supply genuine 3M™ film. Installation is done by our network of detailing and installation partners, including 3M Approved Autocare Centers. See the Installer Network page.',
  },
  {
    q: 'How long does an installation take?',
    a: 'It depends on the vehicle and the coverage you choose. The film is applied wet and needs time to settle, so your installer confirms the timing.',
  },
  {
    q: 'What coverage can I ask about?',
    a: 'You can ask for a quote on high-impact areas, such as the hood, front bumper and mirrors, or on the full vehicle. Choose a package in the quote form and add any panels you have in mind as a note.',
  },
  {
    q: 'How much does it cost?',
    a: 'Every enquiry is quoted for your vehicle: the price depends on the product, the car and how much of it is covered. Send the quote form and we reply with a price.',
  },
  {
    q: 'Will window film affect my phone or GPS?',
    a: '3M™ Crystalline™, Ceramic IR and Color Stable window films are non-metallized, so 3M states they do not interfere with mobile devices, GPS or satellite radio. Ceramic IR is also stated as compatible with 5G.',
  },
  {
    q: 'How dark can my window film be?',
    a: 'Each series comes in several shades, named by how much visible light passes through: a 70 lets through about 70%, a 5 about 5%. Window tint rules vary, so ask us which shades suit your vehicle and local regulations.',
  },
  {
    q: 'Car wrap film or Protection Wrap Film?',
    a: 'Car wrap film changes your car’s colour and finish. 3M™ Protection Wrap Film is colored paint protection film: it changes the colour and also protects the paint underneath, with a 10-year warranty backed by 3M*.',
  },
  {
    q: 'What should I share to get a quote?',
    a: 'For film for your car, share your vehicle’s make, model and year, the product you are interested in and, for paint protection film, the coverage you want. For a film roll, share the film series and how many rolls you need.',
  },
]
