export interface CaseStudy {
  problem: string
  role: string
  challenges: string
  outcome: string
}

export interface ProjectMetric {
  value: string
  label: string
}

export interface Project {
  id: string
  title: string
  tagline: string
  category: string
  summary: string
  techStack: string[]
  status: 'shipped' | 'in-progress'
  liveUrl?: string
  repoUrl?: string
  apkUrl?: string
  featured?: boolean
  /** Real, verifiable numbers (repo + live-site measurements, Nov 2026) */
  metrics?: ProjectMetric[]
  caseStudy?: CaseStudy
  /** Honest credit for how the project's art was made */
  artCredit?: string
  /** Trailer video (for games) */
  trailerUrl?: string
}

/** Static screenshots used as previews (cheap to load, no live iframe needed). */
export const PROJECT_PREVIEWS: Record<string, string> = {
  'pass-vault': '/projects/pass-vault.webp',
  'meru-art-studio': '/projects/meru-art-studio.webp',
  'pokedex-lens': '/projects/pokedex-lens.webp',
  mirusync: '/projects/mirusync.webp',
  'lovey-games': '/projects/lovey-game.webp',
  'neos-quest': '/projects/neos-quest/poster.webp',
}

export const PROJECTS: Project[] = [
  {
    id: 'neos-quest',
    title: "Neo's Quest",
    tagline: 'A 2D pixel-art action-adventure, in development',
    category: 'Game Dev • Godot 4 Top-Down Action RPG',
    summary:
      "A Zelda-like top-down adventure about a blacksmith's boy and a bossy little Whisp putting the shattered Prism of Dawn back together. The current build is playable: 8-way movement with a dodge roll, sword-and-shield combat with a timed parry, a living village, and Arthur's house and forge.",
    techStack: ['Godot 4', 'GDScript', 'Pixel Art', 'Generative AI', 'HyperFrames', 'GitHub Pages'],
    status: 'in-progress',
    featured: true,
    metrics: [
      { value: '104', label: 'GDScript files, ~26.7k lines' },
      { value: '24', label: 'headless test suites' },
      { value: '1:33', label: 'trailer captured in-engine' },
    ],
    liveUrl: 'https://mhelric.github.io/neos-quest/',
    repoUrl: 'https://github.com/Mhelric/neos-quest',
    trailerUrl: 'https://mhelric.github.io/neos-quest/assets/video/neos_quest_trailer.mp4',
    artCredit:
      'Art made with generative AI, directed in my own style: I set the art direction, style guides and palettes, then review, clean up and approve every sprite before it goes in the game.',
  },
  {
    id: 'pass-vault',
    title: 'Pass-Vault',
    tagline: 'Zero-knowledge password & PIN manager',
    category: 'Security • Full-Stack PWA & Native Android APK',
    summary:
      'A zero-knowledge personal vault for passwords, PINs, cards, and recovery notes featuring client-side Argon2id + AES-256-GCM encryption, offline-first IndexedDB delta sync via Supabase, and a signed Android APK with native Fingerprint & Face Unlock.',
    techStack: [
      'TypeScript',
      'React',
      'Tailwind CSS',
      'Argon2id / AES-GCM',
      'Capacitor',
      'Android',
      'Supabase',
      'Vite',
      'Vercel',
    ],
    status: 'shipped',
    featured: true,
    metrics: [
      { value: '5', label: 'package monorepo' },
      { value: '23', label: 'crypto & core unit tests' },
      { value: '3', label: 'platforms: web, Android, extension' },
    ],
    liveUrl: 'https://pass-vault-mhel.vercel.app/',
    apkUrl: 'https://github.com/Mhelric/password-manager/releases/latest',
    caseStudy: {
      problem:
        'Everyday accounts, banking PINs, SIM/PUK codes, and 2FA recovery notes often end up scattered across plain text files or cloud notes apps where servers can read plaintext data or fail completely offline.',
      role:
        'Architected the monorepo (@vault/crypto, @vault/core, @vault/ui, @vault/pwa, @vault/extension), designed the client-side key hierarchy, built the responsive web workspace and native Android Capacitor bridge, and automated signed APK releases via GitHub Actions.',
      challenges:
        'Keeping all cryptographic operations strictly in-memory on the client (Argon2id/PBKDF2 KDF, HKDF subkey splitting, VEK wrapping, and AES-256-GCM with AAD binding) while supporting 5-strike PIN wipe protection, offline-first Dexie delta sync, and native Android BiometricPrompt + AndroidKeyStore hardware encryption.',
      outcome:
        'Shipped a cross-platform password and PIN manager across desktop/mobile web (with collapsible/resizable 3-pane layout), a signed native Android APK with in-app update checks and biometric unlock, and a Manifest V3 browser extension.',
    },
  },
  {
    id: 'meru-art-studio',
    title: 'Meru Art Studio',
    tagline: 'Commission storefront & client workspace',
    category: 'Full-Stack • Client Workspace & Creative UI',
    summary:
      'A production full-stack illustration storefront, live USD/PHP commission pricing calculator, availability queue calendar, and scam-protected client workspace with OAuth & PostgreSQL Row-Level Security.',
    techStack: [
      'TypeScript',
      'React',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Framer Motion',
      'Vite',
      'Vercel',
    ],
    status: 'shipped',
    featured: true,
    metrics: [
      { value: '45', label: 'Row-Level Security policies' },
      { value: '14', label: 'SQL migrations' },
      { value: '71', label: 'unit tests' },
    ],
    liveUrl: 'https://meru-art-studio.vercel.app/',
    repoUrl: 'https://github.com/Mhelric/meru-art-studio',
    caseStudy: {
      problem:
        'Freelance illustrators face heavy administrative friction: coordinating variable pricing across multiple currencies, managing scattered reference files via DMs, tracking queue availability, and mitigating chargeback scams. Static link-in-bio pages lack live slot tracking, automated currency math, and secure client WIP delivery.',
      role:
        'Architected and engineered the full-stack web application from database schema to responsive frontend. Authored the Supabase PostgreSQL database schema with Row-Level Security (RLS), built the automated WebP image optimization pipeline, and integrated Discord/Google OAuth authentication.',
      challenges:
        'Enforcing strict client vs. artist data isolation using PostgreSQL RLS policies while keeping the public queue view anonymized and accessible to unauthenticated visitors. Engineered a multi-step currency conversion and add-on pricing engine, plus an automated asset blur-up system for zero layout shift.',
      outcome:
        'Shipped a full-stack platform I use for my own commissions: a 3-step order drawer with live USD/PHP pricing, an availability calendar, client WIP tracking vaults, and an artist back-office panel.',
    },
  },
  {
    id: 'pokedex-lens',
    title: 'Pokédex Lens',
    tagline: 'Identify Pokémon from a photo',
    category: 'API Integration • Visual Recognition UI',
    summary:
      'An interactive Pokédex web application combining PokéAPI data with SerpAPI Google Lens visual recognition to identify Pokémon directly from uploaded or captured images.',
    techStack: ['JavaScript', 'HTML5', 'CSS3', 'PokéAPI', 'SerpAPI (Google Lens)', 'Vercel'],
    status: 'shipped',
    featured: true,
    metrics: [
      { value: '2', label: 'APIs bridged: PokéAPI + Lens' },
      { value: '84', label: 'commits' },
      { value: '0', label: 'frameworks: vanilla JS' },
    ],
    liveUrl: 'https://pokedexapp-v1.vercel.app/',
    repoUrl: 'https://github.com/Mhelric/Pokedex',
    caseStudy: {
      problem:
        'Traditional Pokédex apps require users to already know a Pokémon’s name or ID number. Casual fans or players spotting a Pokémon in media need a way to identify it visually and immediately inspect its stats, types, and evolutions.',
      role:
        'Designed the responsive Pokédex interface, structured the asynchronous API pipeline between visual search results and PokéAPI endpoints, and deployed the production build on Vercel.',
      challenges:
        'Bridging unstructured visual search matches from SerpAPI (Google Lens) with strict PokéAPI species names required normalizing strings, filtering noisy matches, and handling loading/error states gracefully so the UI stays responsive.',
      outcome:
        'Delivered a fast, mobile-friendly web app where users can both browse/search the classic Pokédex and identify Pokémon from images, complete with clean stat visualizations.',
    },
  },
  {
    id: 'mirusync',
    title: 'MiruSync',
    tagline: 'One tracker for MyAnimeList & AniList',
    category: 'Full-Stack • Monorepo, Cross-Platform PWA & Native Android APK',
    summary:
      'A cross-platform media tracker connecting to MyAnimeList and AniList via OAuth2 + PKCE. Features offline-first IndexedDB delta sync (Dexie), live settings and notifications sync via Supabase Realtime, release calendar with .ics export, and an automated Android APK release pipeline.',
    techStack: [
      'TypeScript',
      'React',
      'Tailwind CSS',
      'Capacitor',
      'Android',
      'Supabase',
      'Dexie (IndexedDB)',
      'TanStack Query',
      'AniList GraphQL',
      'MAL API v2',
      'Netlify / Vercel',
    ],
    status: 'shipped',
    featured: true,
    metrics: [
      { value: '30', label: 'Android releases via CI' },
      { value: '71', label: 'APK downloads' },
      { value: '2', label: 'providers unified: MAL + AniList' },
    ],
    liveUrl: 'https://mirusync.vercel.app/',
    repoUrl: 'https://github.com/Mhelric/MiruSync',
    apkUrl: 'https://github.com/Mhelric/MiruSync/releases/latest',
    caseStudy: {
      problem:
        'Anime and manga fans are split between MyAnimeList and AniList, forced to deal with disparate interfaces, slow mobile browser apps, lack of offline support, and no unified cross-device settings sync.',
      role:
        'Architected and built the full monorepo (@mirusync/web, @mirusync/mobile, @mirusync/core), engineered unified adapter abstractions for MAL REST and AniList GraphQL, configured Supabase Realtime synchronization, and set up the Capacitor Android native release pipeline.',
      challenges:
        'Abstracting vastly different schema structures between AniList (GraphQL) and MyAnimeList (OAuth2 PKCE + REST) into a single unified MediaProvider interface, and designing an offline write queue that guarantees safe reconciliation once connection is restored.',
      outcome:
        'Deployed a responsive web app on Vercel and a native Android APK with live episode push notifications, an airing calendar, and real-time settings sync across devices.',
    },
  },
  {
    id: 'lovey-games',
    title: 'Lovey Game',
    tagline: "Real-time couple's arcade in under 45 KB",
    category: 'Mini Side Project • Real-Time Multiplayer & Android APK',
    summary:
      'A cozy real-time multiplayer couple’s arcade featuring Traditional Filipino Dama, Seeded Snakes & Ladders, Cat Uno, and Doodle Clash — engineered with Preact, inline SVG vectors, <45 KB gzipped JS, Supabase Realtime + PostgreSQL state recovery, and a lightweight signed Android APK.',
    techStack: [
      'TypeScript',
      'Preact',
      'Supabase',
      'Capacitor',
      'Android',
      'Vite',
      'Vercel',
    ],
    status: 'shipped',
    featured: true,
    metrics: [
      { value: '45 KB', label: 'gzipped JS, measured live' },
      { value: '4', label: 'real-time multiplayer games' },
      { value: '12', label: 'Android releases via CI' },
    ],
    liveUrl: 'https://lovey-game.vercel.app/',
    repoUrl: 'https://github.com/Mhelric/lovey-game',
    apkUrl: 'https://github.com/Mhelric/lovey-game/releases/latest',
    caseStudy: {
      problem:
        'Long-distance couples often deal with bloated, ad-heavy mobile game apps that lag or crash on entry-level Android phones like the Samsung Galaxy J2 Pro while lacking shared persistent rooms and real-time reconnect recovery.',
      role:
        'Built the pure TypeScript game engines (Dama, Mulberry32-seeded Snakes & Ladders, Uno, Doodle Clash), zero-dependency Supabase REST/WebSocket sync, procedural Web Audio SFX, and automated the signed Capacitor Android APK pipeline with in-app update prompts.',
      challenges:
        'Keeping the entire gzipped JS bundle under 45 KB and DOM node count under 400 with compositor-only animations so both a 2018 Samsung Galaxy J2 Pro (60 Hz) and a modern 120 Hz Poco X7 Pro run smoothly without scrollbars or frame drops.',
      outcome:
        'Shipped a 4-game real-time multiplayer web arcade on Vercel and a compact, self-updating Android APK with custom Cartoon Cat avatars, floating stickers, and instant match rejoin.',
    },
  },
]
