// "Make the Jump: The Teacher's Career Kit for Instructional Design" (December 2026): the paid
// follow-on to the free guide "From classroom to instructional design", sold as a Beehiiv digital
// product. Facts on its sales page are copied from the kit itself; every figure is the kit's,
// from the source it cites.
export const KIT = {
  slug: 'teacher-career-kit',
  title: 'Make the Jump',
  subtitle: "The Teacher's Career Kit for Instructional Design",
  price: 'US$7',
  // Beehiiv product checkout. Empty until the product is live; the page then shows "Coming soon".
  checkout: '',
  parts: 9,
  templates: 5,
  researched: 'December 2026',
  event: 'Career kit checkout click',
};

// What the free guide gives, and what the kit adds. Used for the comparison table.
export const COMPARE = [
  { what: 'Book One: a short book by Jim Lounsbury on making the jump, from documentary to lecturing to learning design', free: false, kit: true },
  { what: 'What employers ask for, from 1,030 job ads', free: true, kit: true },
  { what: 'The four gaps and a six-step plan', free: true, kit: true },
  { what: 'A week-by-week 90-day plan that fits around a teaching load', free: false, kit: true },
  { what: 'A 24-task translation bank and 12 before-and-after CV bullets', free: 'Short table', kit: true },
  { what: 'A full sample CV in designer language', free: false, kit: true },
  { what: 'LinkedIn headline formulas and an About-section template', free: false, kit: true },
  { what: 'Three portfolio project blueprints, built from material you already have', free: 'One brief', kit: true },
  { what: 'Which tools to learn, in what order, with free routes', free: false, kit: true },
  { what: 'Job titles to search in the US, Canada, Australia and New Zealand', free: false, kit: true },
  { what: 'Outreach and informational-chat scripts', free: false, kit: true },
  { what: '20 interview questions with answer frameworks, and the design task', free: false, kit: true },
  { what: 'Pay in each country, negotiating an offer and your first 90 days', free: false, kit: true },
];

export const PARTS = [
  { n: 1, title: 'Is this move right for you?', body: 'The four kinds of employer, what each pays in the US, Australia and New Zealand, and a seven-point self-check.' },
  { n: 2, title: 'The 90-day plan', body: 'Get clear, build proof, go to market: a week-by-week checklist for 5 to 7 hours a week.' },
  { n: 3, title: 'Rewrite your CV', body: 'Five rules, a 24-task translation bank, 12 bullet rewrites, the keywords job ads use, and a full sample CV.' },
  { n: 4, title: 'LinkedIn makeover', body: 'Three headline formulas, an About-section template, skills and the Featured section.' },
  { n: 5, title: 'Your portfolio', body: 'Three project blueprints for workplace audiences, the six-part case study, and where to host it free.' },
  { n: 6, title: 'Tools, in order', body: 'What to learn first, what it costs, the free routes, and how employers want you to use AI.' },
  { n: 7, title: 'Finding the jobs', body: 'Ten job titles by country and sector, where to look, and four outreach scripts.' },
  { n: 8, title: 'The interview', body: '20 common questions, what each one is really asking, your angle, and how to handle the design task.' },
  { n: 9, title: 'Offers and your first 90 days', body: 'Permanent, fixed-term or contract; how to negotiate; and settling into the role.' },
];

// Samples copied from the kit (Part 3 and Part 4).
export const SAMPLE_TRANSLATE = [
  { did: 'Pre-tests and diagnostic checks', says: 'Conducted learner needs analysis' },
  { did: 'Planning with a specialist teacher', says: 'Worked with subject matter experts to translate expertise into learning' },
  { did: 'Excursion or camp planning', says: 'Managed multi-stakeholder projects to deadline and budget' },
];
export const SAMPLE_BULLET = {
  before: 'Rewrote the Year 8 maths unit',
  after: 'Redesigned a 10-week unit after learner data showed gaps; end-of-unit results rose 15 percentage points',
};
