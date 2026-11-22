export interface ExperienceItem {
  id: string
  role: string
  organization: string
  location: string
  period: string
  type: string
  current?: boolean
  highlights: string[]
  tags: string[]
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'topdeck-studio',
    role: 'Illustrator',
    organization: 'TopDeck Studio',
    location: 'Limassol, Cyprus · Remote',
    period: 'Jan 2026 — Present',
    type: 'Contract',
    current: true,
    highlights: [
      'Design and illustrate commercial character and creature assets tailored to international studio briefs and production pipelines.',
      'Collaborate remotely across time zones, delivering high-resolution artwork on schedule through structured review milestones.',
    ],
    tags: ['Character & Creature Design', 'Digital Art', 'Studio Pipeline', 'Remote Collaboration'],
  },
  {
    id: 'incub8-space-intern',
    role: 'Back End Developer Intern',
    organization: 'Incub8 Space',
    location: 'Kawit, Cavite · Hybrid',
    period: 'Jul 2025 — Aug 2025',
    type: 'Internship',
    highlights: [
      'Engineered and maintained backend services, relational database schemas, and authentication flows using Supabase and PostgreSQL.',
      'Collaborated in a hybrid engineering environment to connect backend data layers with frontend web interfaces.',
      'Received the Excellence Award for outstanding performance, dedication, and leadership.',
    ],
    tags: ['Supabase', 'PostgreSQL', 'Backend Development', 'Database Design', 'REST APIs'],
  },
  {
    id: 'meru-art-freelance',
    role: 'Freelance Digital Artist',
    organization: 'meru_art',
    location: 'Philippines · Remote',
    period: 'Apr 2022 — Present',
    type: 'Self-Employed',
    current: true,
    highlights: [
      'Over 4.5 years delivering commissioned character designs, reference sheets, D&D portraits, and promotional illustrations.',
      'Manage full client lifecycle including project scoping, pricing tiers, staged sketch/color approvals, and final asset delivery.',
    ],
    tags: ['Commissioned Art', 'Digital Art', 'Client Communication', 'Project Management'],
  },
  {
    id: 'cvsu-bscs',
    role: 'BS in Computer Science',
    organization: 'Cavite State University – Cavite City Campus',
    location: 'Cavite City, Philippines',
    period: 'Aug 2022 — Sep 2026',
    type: 'Education',
    highlights: [
      'Completed Bachelor of Science in Computer Science focusing on software engineering, relational databases, web application architecture, and algorithms.',
    ],
    tags: ['Computer Science', 'Software Engineering', 'Web Development', 'Data Structures'],
  },
  {
    id: 'mcdonalds-crew',
    role: 'Service Crew',
    organization: "McDonald's (087 Cavite City)",
    location: 'Cavite City · On-site',
    period: 'Feb 2025 — Present',
    type: 'Part-Time',
    current: true,
    highlights: [
      'Deliver fast, accurate customer service and team coordination in a high-pressure environment while balancing university studies and remote creative contracts.',
      'Previously served as Part-Time Service Crew at Chowking (Kawit, Cavite · Aug 2022 – Nov 2022), maintaining strict quality and operational standards during peak hours.',
    ],
    tags: ['Customer Service', 'Team Collaboration', 'Operations', 'Time Management'],
  },
]
