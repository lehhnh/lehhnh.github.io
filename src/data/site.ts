export const site = {
  name: 'Hanh Le',
  title: 'Hanh Le — Software Engineer',
  description:
    'Software engineer with a passion for cybersecurity and software testing. Full-stack projects, test automation and secure web apps.',
  tagline:
    'Software engineer with a passion for cybersecurity and software testing.',
  email: 'lthhanh04@gmail.com',
  github: 'https://github.com/lehhnh',
  linkedin: 'https://www.linkedin.com/in/hanh-le-64548037a',
  cv: 'CV-HanhLe.pdf',
  about: [
    "I'm an aspiring software engineer who loves building modern web applications, exploring secure system design, and learning new technologies to improve both performance and user experience.",
    'Outside of code, I play the piano — practising a hard passage slowly until it finally flows feels a lot like debugging.',
  ],
};

/**
 * Quick facts in the About section.
 * Each entry is a list of parts: shown one per line, or as chips when `chips: true`.
 */
export const facts: { label: string; parts: string[]; chips?: boolean }[] = [
  {
    label: 'education',
    parts: [
      'VNU-HCM University of Science (HCMUS)',
      'B.Sc. Information Technology — graduating Dec 2026',
    ],
  },
  { label: 'based in', parts: ['Ho Chi Minh City, Vietnam'] },
  {
    label: 'open to',
    chips: true,
    parts: ['Fresher roles', 'Full-stack', 'QA / Testing', 'Security'],
  },
  {
    label: 'languages',
    parts: [
      'Vietnamese — native',
      'English — TOEIC Listening & Reading 900, Speaking & Writing 340',
    ],
  },
];

/** The "right now" card in the About section. Set `openToWork` to false to hide the badge. */
export const now = {
  openToWork: true,
  items: [
    {
      label: 'Looking for',
      text: 'My first full-time role as a software engineer.',
    },
    {
      label: 'Learning',
      text: 'Networking for the CCNA, and building AI apps with RAG.',
    },
    {
      label: 'Building',
      text: 'A Q&A app for Vietnamese labour law, powered by RAG.',
    },
  ],
};

/**
 * Skills & tools.
 * - `logo` is a file name in public/logos/ (SVG).
 * - `invertOnDark` for black logos that disappear on the dark background.
 * - One group can be `featured`: it becomes the large tile, with its own `tag` and `blurb`.
 * A skill becomes clickable ("N projects →") when its name matches a project's `tags` or `stack`.
 */
export type Skill = { name: string; logo: string; invertOnDark?: boolean };
export type SkillGroup = {
  group: string;
  featured?: boolean;
  tag?: string;
  blurb?: string;
  items: Skill[];
};

export const skills: SkillGroup[] = [
  {
    group: 'Languages',
    featured: true,
    tag: 'daily drivers',
    blurb: 'What I reach for first — across web apps, APIs, scripts and tests.',
    items: [
      { name: 'JavaScript', logo: 'javascript.svg' },
      { name: 'TypeScript', logo: 'typescript.svg' },
      { name: 'Python', logo: 'python.svg' },
    ],
  },
  {
    group: 'Frontend',
    items: [
      { name: 'React', logo: 'react.svg' },
      { name: 'Next.js', logo: 'nextjs.svg', invertOnDark: true },
      { name: 'Tailwind CSS', logo: 'tailwindcss.svg' },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'Express', logo: 'express.svg', invertOnDark: true },
      { name: 'FastAPI', logo: 'fastapi.svg' },
      { name: 'Flask', logo: 'flask.svg', invertOnDark: true },
    ],
  },
  {
    group: 'Data & DevOps',
    items: [
      { name: 'PostgreSQL', logo: 'postgresql.svg' },
      { name: 'Docker', logo: 'docker.svg' },
      { name: 'Git', logo: 'git.svg' },
    ],
  },
  {
    group: 'Testing',
    items: [
      { name: 'Vitest', logo: 'vitest.svg' },
      { name: 'Playwright', logo: 'playwright.svg' },
    ],
  },
];

export const categoryLabels = {
  fullstack: 'Full-stack',
  testing: 'Testing',
  security: 'Security',
} as const;
