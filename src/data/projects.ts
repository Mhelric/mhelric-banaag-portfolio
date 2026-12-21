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
  /** Real, verifiable numbers (repo + live-site measurements, Dec 2026) */
  metrics?: ProjectMetric[]
  caseStudy?: CaseStudy
  /** Honest credit for how the project's art was made */
  artCredit?: string
  /** Trailer video (for games) */
  trailerUrl?: string
}

/** Static screenshots used as previews/underlays and on Case Study pages. */
export const PROJECT_PREVIEWS: Record<string, string> = {
  'pass-vault': '/projects/pass-vault.webp',
  'meru-art-studio': '/projects/meru-art-studio.webp',
  'pokedex-lens': '/projects/pokedex-lens.webp',
  mirusync: '/projects/mirusync.webp',
  'lovey-games': '/projects/lovey-game.webp',
  'neos-quest': '/projects/neos-quest/poster.webp',
  'palette-thief': '/projects/palette-thief.webp',
}

export const PROJECTS: Project[] = [
  {
    id: 'neos-quest',
    title: "Neo's Quest",
    tagline: 'A 2D pixel-art action-adventure, in development',
    category: 'Game Dev • Godot 4 Top-Down Action RPG',
    summary:
      "A Zelda-like top-down adventure about a blacksmith's boy and a bossy little Whisp putting the shattered Prism of Dawn back together. Playable now with 8-way movement and dodge rolls, sword-and-shield combat with timed parries, a 20-archetype enemy roster, and the regenerated Dawnhearth village and forge.",
    techStack: ['Godot 4', 'GDScript', 'Pixel Art', 'Generative AI', 'HyperFrames', 'GitHub Pages'],
    status: 'in-progress',
    featured: true,
    metrics: [
      { value: '104', label: 'GDScript files, ~26.7k lines' },
      { value: '20', label: 'enemy archetypes in roster' },
      { value: '1:33', label: 'trailer captured in-engine' },
    ],
    liveUrl: 'https://mhelric.github.io/neos-quest/',
    repoUrl: 'https://github.com/Mhelric/neos-quest',
    trailerUrl: 'https://mhelric.github.io/neos-quest/assets/video/neos_quest_trailer.mp4',
    artCredit:
      'Art made with generative AI, directed in my own style: I set the art direction, style guides and palettes, then review, clean up and approve every sprite before it goes in the game.',
  },
  {
    id: 'palette-thief',
    title: 'Palette Thief',
    tagline: 'Color-story analyzer for artists',
    category: 'Image Processing • Offline-First PWA',
    summary:
      'Drop in an illustration, painting or film still and read its color story: a palette clustered with weighted k-means++ in OKLab inside a Web Worker, value and warm/cool studies, and a harmony read on the painter\'s color wheel with suggested colors, plus a color-blind check. Saves palettes to a library and exports Procreate .swatches, Adobe .ase, GIMP/Krita .gpl, CSS and Tailwind, plus a share card. Light and dark themes; installs, works offline, and never uploads the image.',
    techStack: ['TypeScript', 'React', 'Tailwind CSS', 'Web Workers', 'OKLab / k-means++', 'PWA (Workbox)', 'Vitest', 'Vite', 'Vercel'],
    status: 'shipped',
    featured: true,
    metrics: [
      { value: '28–33 ms', label: 'palette time on a laptop CPU' },
      { value: '99 KB', label: 'gzipped JS, works offline' },
      { value: '100', label: 'unit tests: color math & file formats' },
    ],
    liveUrl: 'https://palette-thief-tau.vercel.app/',
    repoUrl: 'https://github.com/Mhelric/palette-thief',
    caseStudy: {
      problem:
        'Most palette pickers stop at five HEX codes. They cluster in RGB, so swatches don\'t match what the eye sees; they count the white backdrop behind character art as the main color; they hand back codes when painting apps want swatch files; and many upload the image, which rules out client work under NDA.',
      role:
        'Solo, from plan to launch: scoped the milestones, designed the UI (Figma mockup, then a written design system), built the color engine, the four studio views (including a color-blind simulation), the palette library, the binary and ZIP file writers, the offline PWA, and the CI and Vercel deployment.',
      challenges:
        'Keeping analysis fast and true at once: pixels are binned with exact per-bin means, then clustered with seeded, weighted k-means++ in OKLab, after a flat backdrop is detected and skipped. Harmony needed hues mapped from OKLCH onto the red-yellow-blue wheel painters learn on, then template fitting across every rotation. The Adobe .ase writer is a hand-written big-endian binary format.',
      outcome:
        'Shipped an installable, offline PWA that finds a palette in 28–33 ms (median, 8 colors) on a Ryzen 5 laptop, loads 99 KB of gzipped JS, and scores 100 for Lighthouse accessibility, best practices and SEO (95+ mobile performance), with $0 hosting and no data leaving the device.',
    },
  },
  {
    id: 'pass-vault',
    title: 'Pass-Vault',
    tagline: 'Zero-knowledge password & PIN manager',
    category: 'Security • Full-Stack PWA & Native Android APK',
    summary:
      'A zero-knowledge personal vault for passwords, PINs, cards, and recovery notes featuring client-side Argon2id + AES-256-GCM encryption, offline-first IndexedDB delta sync via Supabase, a 3-pane desktop workspace, and a signed Android APK (v1.0.21) with auto biometric unlock on launch.',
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
      { value: 'v1.0.21', label: 'web, Android APK & extension' },
    ],
    liveUrl: 'https://pass-vault-mhel.vercel.app/',
    repoUrl: 'https://github.com/Mhelric/password-manager',
    apkUrl: 'https://github.com/Mhelric/password-manager/releases/latest',
    caseStudy: {
      problem:
        'Everyday accounts, banking PINs, SIM/PUK codes, and 2FA recovery notes often end up scattered across plain text files or cloud notes apps where servers can read plaintext data or fail completely offline.',
      role:
        'Architected the monorepo (@vault/crypto, @vault/core, @vault/ui, @vault/pwa, @vault/extension), designed the client-side key hierarchy, built the responsive web workspace and native Android Capacitor bridge, and automated signed APK releases via GitHub Actions.',
      challenges:
        'Keeping all cryptographic operations strictly in-memory on the client (Argon2id/PBKDF2 KDF, HKDF subkey splitting, VEK wrapping, and AES-256-GCM with AAD binding) while supporting 5-strike PIN wipe protection, offline-first Dexie delta sync, and native Android BiometricPrompt + AndroidKeyStore hardware encryption.',
      outcome:
        'Shipped a cross-platform password and PIN manager across desktop/mobile web (3-pane resizable workspace, animated lock/sign-in scenes), a signed v1.0.21 Android APK with automatic biometric unlock & in-app updates, and a Manifest V3 browser extension.',
    },
  },
  {
    id: 'meru-art-studio',
    title: 'Meru Art Studio',
    tagline: 'Commission storefront & client workspace',
    category: 'Full-Stack • Client Workspace & Creative UI',
    summary:
      'A redesigned full-stack illustration storefront featuring a fresh editorial palette, opening animation, live USD/PHP commission pricing calculator, availability queue calendar, and scam-protected client WIP workspace backed by OAuth & hardened PostgreSQL RLS.',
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
        'Architected and engineered the full-stack web application from database schema to responsive frontend. Authored the Supabase PostgreSQL database schema with Row-Level Security (RLS) and locked-down workflow RPCs, built the automated WebP image optimization pipeline, and integrated Discord/Google OAuth authentication.',
      challenges:
        'Enforcing strict client vs. artist data isolation using PostgreSQL RLS policies and HTTP security headers while keeping the public queue view anonymized and accessible to unauthenticated visitors. Engineered a multi-step currency conversion and add-on pricing engine, plus an automated asset blur-up system for zero layout shift.',
      outcome:
        'Shipped a redesigned full-stack platform I use for my own commissions: an animated editorial storefront, 3-step order drawer with live USD/PHP pricing, availability calendar, client WIP tracking vaults, and an artist back-office panel.',
    },
  },
  {
    id: 'pokedex-lens',
    title: 'Pokédex Lens',
    tagline: 'AI visual scanner, battle sim & Android app',
    category: 'API Integration • Visual Recognition & Games Hub',
    summary:
      'A full-featured Pokédex PWA & Android APK combining PokéAPI data and SerpAPI Google Lens visual recognition with a Games Hub (Battle Simulator, Catching Sim, Who’s That Pokémon?), original chiptune themes, recorded dex narration clips, Team Builder, and PC Box storage.',
    techStack: [
      'JavaScript',
      'HTML5',
      'CSS3',
      'PokéAPI',
      'SerpAPI (Google Lens)',
      'Capacitor',
      'Android',
      'Vercel',
    ],
    status: 'shipped',
    featured: true,
    metrics: [
      { value: '2', label: 'APIs bridged: PokéAPI + Lens' },
      { value: '139', label: 'commits' },
      { value: 'v1.0.52', label: 'Android APK & installable PWA' },
    ],
    liveUrl: 'https://pokedexapp-v1.vercel.app/',
    repoUrl: 'https://github.com/Mhelric/Pokedex',
    apkUrl: 'https://github.com/Mhelric/Pokedex/releases/latest',
    caseStudy: {
      problem:
        'Traditional Pokédex apps require users to already know a Pokémon’s name or ID number and rarely go beyond static stat tables. Fans want instant visual identification plus interactive ways to build teams and battle.',
      role:
        'Designed and built the vanilla JS ES-module architecture, async PokéAPI + SerpAPI Google Lens scanner pipeline, interactive Games Hub (Battle Simulator, Catching Sim, trivia mini-game), chiptune audio & recorded dex narration system, and Capacitor Android APK release.',
      challenges:
        'Bridging unstructured visual search matches from SerpAPI (Google Lens) with strict PokéAPI species names while scaling sprite ratios accurately on battle fields and keeping offline PWA + native Android builds fast without heavy frameworks.',
      outcome:
        'Delivered a cross-platform Pokédex web app and v1.0.52 Android APK where users can identify Pokémon from photos, listen to recorded dex narration and original chiptune themes, build synergy-checked teams, and play built-in sims.',
    },
  },
  {
    id: 'mirusync',
    title: 'MiruSync',
    tagline: 'One tracker for MyAnimeList & AniList',
    category: 'Full-Stack • Monorepo, Cross-Platform PWA & Native Android APK',
    summary:
      'A cross-platform anime & manga tracker connecting MyAnimeList and AniList via OAuth2 + PKCE. Features offline-first IndexedDB delta sync (Dexie), live Supabase Realtime settings & in-app notifications, an Airing Today Android widget, persistent search, and automated APK updates (v1.2.40).',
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
      { value: '31', label: 'Android releases via CI' },
      { value: '75', label: 'APK downloads' },
      { value: '2', label: 'providers unified: MAL + AniList' },
    ],
    liveUrl: 'https://mirusync.vercel.app/',
    repoUrl: 'https://github.com/Mhelric/MiruSync',
    apkUrl: 'https://github.com/Mhelric/MiruSync/releases/latest',
    caseStudy: {
      problem:
        'Anime and manga fans are split between MyAnimeList and AniList, forced to deal with disparate interfaces, slow mobile browser apps, lack of offline support, and no unified cross-device settings sync.',
      role:
        'Architected and built the full monorepo (@mirusync/web, @mirusync/mobile, @mirusync/core), engineered unified adapter abstractions for MAL REST and AniList GraphQL, configured Supabase Realtime synchronization, and set up the Capacitor Android native release pipeline with Airing Today widget and in-app updater.',
      challenges:
        'Abstracting vastly different schema structures between AniList (GraphQL) and MyAnimeList (OAuth2 PKCE + REST) into a single unified MediaProvider interface, keeping APK size lean by streaming welcome scenes, and guaranteeing safe offline-write reconciliation.',
      outcome:
        'Deployed a responsive web app on Vercel and a v1.2.40 native Android APK (31 CI releases) with Ambient Aurora UI, Airing Today home-screen widget, live episode notifications, airing calendar, and cross-device sync.',
    },
  },
  {
    id: 'lovey-games',
    title: 'Lovey Game',
    tagline: "6-game real-time couple's arcade in under 45 KB",
    category: 'Mini Side Project • Real-Time Multiplayer & Android APK',
    summary:
      'A cozy real-time multiplayer couple’s arcade featuring Billiards (swipe-to-aim & 4-bounce guide), PawPals, Filipino Dama, Seeded Snakes & Ladders, Cat Uno, and Doodle Clash — built with Preact, <45 KB gzipped JS, Supabase Realtime, and an Android APK (v1.0.24) with Offline Hotspot Multiplayer.',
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
      { value: '6', label: 'real-time multiplayer games' },
      { value: '24', label: 'Android releases via CI' },
    ],
    liveUrl: 'https://lovey-game.vercel.app/',
    repoUrl: 'https://github.com/Mhelric/lovey-game',
    apkUrl: 'https://github.com/Mhelric/lovey-game/releases/latest',
    caseStudy: {
      problem:
        'Long-distance couples often deal with bloated, ad-heavy mobile game apps that lag or crash on entry-level Android phones like the Samsung Galaxy J2 Pro while lacking shared persistent rooms, offline hotspot play, and real-time reconnect recovery.',
      role:
        'Built 6 pure TypeScript game engines (Billiards, PawPals, Dama, Mulberry32-seeded Snakes & Ladders, Cat Uno, Doodle Clash), zero-dependency Supabase REST/WebSocket sync, native Android Offline Wi-Fi Hotspot multiplayer plugin, procedural Web Audio SFX, and automated signed Capacitor Android APK releases.',
      challenges:
        'Keeping the entire gzipped JS bundle under 45 KB and DOM node count under 400 with compositor-only animations so both a 2018 Samsung Galaxy J2 Pro (60 Hz) and a modern 120 Hz Poco X7 Pro run smoothly, while supporting seamless Online, Hotspot, and 1-Phone Pass & Play modes.',
      outcome:
        'Shipped a 6-game real-time multiplayer web arcade on Vercel and a ~1.9 MB self-updating v1.0.24 Android APK (24 CI releases) with custom Cartoon Cat avatars, floating stickers, and offline hotspot play.',
    },
  },
]
