export interface Skill {
  name: string
  style: string
}

export interface SkillGroup {
  title: string
  subtitle: string
  description: string
  skills: Skill[]
}

const TAG = {
  blue: 'border-blue-500/40 bg-blue-500/10 text-blue-700 dark:border-blue-500/30 dark:text-blue-300',
  cyan: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/30 dark:text-cyan-300',
  teal: 'border-teal-500/40 bg-teal-500/10 text-teal-700 dark:border-teal-400/30 dark:text-teal-300',
  purple: 'border-purple-500/40 bg-purple-500/10 text-purple-700 dark:border-purple-400/30 dark:text-purple-300',
  amber: 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:border-amber-400/30 dark:text-amber-300',
  orange: 'border-orange-500/40 bg-orange-500/10 text-orange-700 dark:border-orange-500/30 dark:text-orange-300',
  emerald: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:border-emerald-500/30 dark:text-emerald-300',
  lime: 'border-lime-600/40 bg-lime-500/10 text-lime-700 dark:border-lime-400/30 dark:text-lime-300',
  sky: 'border-sky-500/40 bg-sky-500/10 text-sky-700 dark:border-sky-400/30 dark:text-sky-300',
  indigo: 'border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:border-indigo-400/30 dark:text-indigo-300',
  violet: 'border-violet-500/40 bg-violet-500/10 text-violet-700 dark:border-violet-400/30 dark:text-violet-300',
  pink: 'border-pink-500/40 bg-pink-500/10 text-pink-700 dark:border-pink-400/30 dark:text-pink-300',
  zinc: 'border-zinc-500/35 bg-zinc-500/10 text-zinc-700 dark:border-zinc-400/30 dark:bg-zinc-400/10 dark:text-zinc-200',
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Web & Front-End',
    subtitle: 'Primary Stack',
    description:
      'Responsive, accessible interfaces in React and TypeScript—from layout systems and motion to Web Workers and offline-first PWAs.',
    skills: [
      { name: 'React', style: TAG.cyan },
      { name: 'TypeScript', style: TAG.blue },
      { name: 'Tailwind CSS', style: TAG.teal },
      { name: 'Preact', style: TAG.purple },
      { name: 'JavaScript (ES6+)', style: TAG.amber },
      { name: 'HTML & CSS', style: TAG.orange },
      { name: 'Web Workers & PWAs', style: TAG.sky },
    ],
  },
  {
    title: 'Back-End, APIs & Data',
    subtitle: 'Shipped in Production',
    description:
      'Supabase/PostgreSQL backends with Row-Level Security, REST & GraphQL integrations, OAuth2/PKCE, native Android builds, and offline sync.',
    skills: [
      { name: 'Supabase & PostgreSQL', style: TAG.emerald },
      { name: 'Row-Level Security', style: TAG.emerald },
      { name: 'REST & GraphQL APIs', style: TAG.blue },
      { name: 'OAuth2 / PKCE', style: TAG.indigo },
      { name: 'Node.js & Python', style: TAG.amber },
      { name: 'Capacitor & Android', style: TAG.lime },
      { name: 'IndexedDB / Offline Sync', style: TAG.sky },
    ],
  },
  {
    title: 'Design & Illustration',
    subtitle: '5+ Years Commercial',
    description:
      'Studio and freelance illustration work that carries straight into UI: hierarchy, color, composition, and custom assets.',
    skills: [
      { name: 'Character & Concept Art', style: TAG.pink },
      { name: 'Digital Illustration', style: TAG.pink },
      { name: 'UI Visual Hierarchy', style: TAG.blue },
      { name: 'Color & Composition', style: TAG.amber },
      { name: 'Asset Optimization', style: TAG.emerald },
    ],
  },
  {
    title: 'AI Workflows & Delivery',
    subtitle: 'Workflow & CI/CD',
    description:
      'I own the architecture, security model, and design, pairing LLM coding tools, prompt engineering, and CI/CD automation to ship reliably.',
    skills: [
      { name: 'Prompt Engineering', style: TAG.violet },
      { name: 'Claude Code & Gemini', style: TAG.violet },
      { name: 'MCP Tool Workflows', style: TAG.purple },
      { name: 'Git & GitHub Actions', style: TAG.zinc },
      { name: 'Vite, Vitest & Vercel', style: TAG.indigo },
      { name: 'Client Communication', style: TAG.teal },
    ],
  },
]
