// "Which jump are you ready to make?": the self-check from the Make the Jump resource, online at
// /jump/. Wording is Jim's, from the printed version; keep the two in step. Each group maps to one
// pathway; most ticks wins, and a tie goes to the earlier pathway (each builds on the one before).
// Where a pathway's own resource doesn't exist yet, `href` points to the nearest existing guide.

export const JUMP = {
  title: 'Which jump are you ready to make?',
  intro: "Tick every statement that is true for you today. Don't overthink it.",
  tie: 'A tie: start with the earlier pathway. Each one builds on the skills of the one before.',
};

export const GROUPS = [
  {
    key: 'A',
    statements: [
      "I teach, lecture or train, and I'm curious about designing learning instead of delivering it.",
      'I\'ve never held a job with "designer", "learning" or "L&D" in the title.',
      'My biggest question is "would anyone hire me?"',
    ],
  },
  {
    key: 'B',
    statements: [
      'I already work as an instructional or learning designer.',
      "I'd like more control over my work, my clients or my income.",
      "People already ask me for help on the side, or I've thought about freelancing.",
    ],
  },
  {
    key: 'C',
    statements: [
      'I know a subject deeply, from research, a profession or years of practice.',
      'People regularly ask me to explain, teach or advise on it.',
      'I\'ve thought "this should be a course" more than once.',
    ],
  },
] as const;

export const PATHWAYS = [
  {
    n: 1,
    name: 'Pathway One',
    title: 'From Teacher to Designer',
    blurb: 'Start with what employers ask for, what already transfers from your teaching, and a six-step plan for the move.',
    cta: 'Get the free guide',
    href: '/reports/classroom-to-instructional-design/',
  },
  {
    n: 2,
    name: 'Pathway Two',
    title: 'From Designer to Consultant',
    blurb: 'Start with how consulting and contract work run: influence without authority, contracts and who owns the work.',
    cta: 'Read the consultant guide',
    href: '/guides/instructional-design-consultant/',
    also: { label: 'How contract projects run', href: '/guides/instructional-design-contract-work/' },
  },
  {
    n: 3,
    name: 'Pathway Three',
    title: 'From Expert to Entrepreneur',
    blurb: 'Start with how to turn what you know into a course people pay for and learn from.',
    cta: 'Read the course guide',
    href: '/guides/how-to-create-an-online-course-that-sells/',
  },
] as const;
