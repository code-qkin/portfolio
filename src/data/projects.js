export const projects = [
  {
    slug: 'campusgo',
    title: 'CampusGo',
    category: 'Full-Stack & Transit',
    tagline: 'Smart university transit & route management system',
    description: 'A university transit application built to streamline campus navigation and transportation schedules. Features a dedicated frontend and high-concurrency backend architecture.',
    longDescription: 'CampusGo was designed to solve the logistical challenges of navigating a large university campus. By providing real-time transit updates and intuitive routing, it bridges the gap between student schedules and campus transportation services. The architecture modularizes the frontend utilizing React and Vue paradigms with MapLibre geospatial mapping, backed by a robust Laravel/Express API to handle high-concurrency requests during peak campus hours.',
    features: [
      'Real-time transit tracking & estimated arrival times',
      'Interactive campus mapping with MapLibre geospatial vectors',
      'Modular frontend architecture combining React & Vue paradigms',
      'High-performance backend API designed for peak campus traffic'
    ],
    metrics: [
      { label: 'Active Transit Routes', value: '12+' },
      { label: 'Avg API Response', value: '<45ms' },
      { label: 'Campus Coverage', value: '100%' }
    ],
    techStack: ['React', 'Vue', 'Laravel', 'Vite', 'Tailwind CSS'],
    role: 'Full-Stack Developer',
    year: '2026',
    featured: true,
    link: 'https://campusgo-black.vercel.app/',
    images: ['/campusgo.png', '/campusgo1.png']
  },
  {
    slug: 'campusnest',
    title: 'CampusNest',
    category: 'Full-Stack & Marketplace',
    tagline: 'Verified student housing & escrow-protected accommodation',
    description: 'A curated student accommodation marketplace built with Next.js, TypeScript, and Firebase. Features student ID verification, escrow payment protection, and host dashboards.',
    longDescription: 'CampusNest solves the trust and safety gap in off-campus student housing. Built on Next.js and Firebase, it enforces manual Student ID and selfie verification for hosts and tenants, pairs listings with an escrow protection workflow so funds are only released after physical inspection, and provides a sleek, high-contrast dashboard for managing curated spaces.',
    features: [
      'Student ID & real-time selfie verification workflow',
      'Escrow-protected booking and payment release logic',
      'Interactive listings explorer and user dashboard',
      'Smooth Framer Motion transitions with Firebase Auth & Firestore'
    ],
    metrics: [
      { label: 'Verification', value: 'ID + Selfie' },
      { label: 'Payment Safety', value: 'Escrow' },
      { label: 'Auth & DB', value: 'Firebase' }
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Firebase', 'Framer Motion', 'Tailwind CSS'],
    role: 'Full-Stack Engineer',
    year: '2026',
    featured: true,
    images: ['/campusnest.png']
  },
  {
    slug: 'jobbot',
    title: 'Jobbot',
    category: 'Full-Stack & AI Systems',
    tagline: 'AI-assisted job discovery, matching & application workflow engine',
    description: 'A Next.js and Drizzle ORM career automation dashboard featuring Greenhouse job discovery, deterministic skill matching, Gmail OAuth inbox classification, and Groq/Voyage AI tailoring.',
    longDescription: 'Jobbot is a full-stack career intelligence and application management platform built with Next.js 16, React 19, TypeScript, Drizzle ORM, and PostgreSQL/SQLite. It automates Greenhouse job discovery, GitHub project indexing, deterministic candidate-to-role matching, and AI-assisted application tailoring using provider-neutral Groq and Voyage adapters with durable request reservations and caching. Security and auditability are built in with salted session tokens, hash-bound owner approvals, immutable application versions, and read-only Gmail OAuth inbox classification.',
    features: [
      'Greenhouse job discovery & deterministic skill-profile matching',
      'Provider-neutral Groq & Voyage AI adapters with quota caching',
      'Read-only Gmail OAuth integration & automated inbox classification',
      'Immutable application versioning, CV vault & Drizzle ORM persistence'
    ],
    metrics: [
      { label: 'ORM & DB', value: 'Drizzle + PG' },
      { label: 'AI Providers', value: 'Groq + Voyage' },
      { label: 'Audit Trail', value: 'Immutable' }
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Drizzle ORM', 'PostgreSQL', 'Zod'],
    role: 'Full-Stack Engineer',
    year: '2026',
    featured: true,
    images: ['/jobbot.png']
  },
  {
    slug: 'lattice',
    title: 'Lattice',
    category: 'Web3 & AI Systems',
    tagline: 'Autonomous multichain Web3 intelligence & execution engine',
    description: 'A production-oriented multichain Web3 intelligence, trend-discovery, and execution monorepo supporting EVM and Solana ecosystems with AI-assisted research.',
    longDescription: 'Lattice is an ambitious Turborepo monorepo engineered to ingest low-latency blockchain streams across EVM and Solana, detect smart-money behavior and trend acceleration, score opportunities, and manage risk-controlled execution. Architected across dedicated web, api, worker, and ingestor apps using TypeScript, pnpm, and the Vercel AI SDK with Google Gemini integration.',
    features: [
      'Multi-app Turborepo architecture (web, api, worker, ingestor)',
      'Low-latency EVM & Solana blockchain stream ingestion',
      'AI-powered research & scoring pipeline via Vercel AI SDK',
      'Strict risk-control boundaries and automated execution engine'
    ],
    metrics: [
      { label: 'Chains', value: 'EVM + Solana' },
      { label: 'Architecture', value: 'Turborepo' },
      { label: 'AI Engine', value: 'Gemini SDK' }
    ],
    techStack: ['TypeScript', 'Turborepo', 'AI SDK', 'Node.js', 'Vitest'],
    role: 'Systems Architect',
    year: '2026',
    featured: true,
    images: ['/lattice.png']
  },
  {
    slug: 'farouktechworld',
    title: 'FaroukTechWorld',
    category: 'Commercial & Repair Portal',
    tagline: 'Instant repair pricing & customer acquisition portal',
    description: 'A responsive React-based digital storefront for a premier phone repair shop in Ibadan, Nigeria. Features instant repair quotes and direct customer messaging.',
    longDescription: 'FaroukTechWorld is a digital storefront and service portal for a leading phone repair business in Ibadan, Nigeria. It features a comprehensive repair catalog, instant pricing estimation for various iPhone models, and seamless integration with WhatsApp for direct customer communication. Built with Vite and React, it ensures incredibly fast load times and a premium user experience.',
    features: [
      'Instant repair pricing calculator for multi-brand smartphones',
      'One-click WhatsApp direct integration for rapid client conversion',
      'Mobile-first responsive design catalog',
      'Ultra-optimized asset delivery achieving 99+ Lighthouse performance'
    ],
    metrics: [
      { label: 'Quote Speed', value: 'Instant' },
      { label: 'Lighthouse Score', value: '99/100' },
      { label: 'WhatsApp Leads', value: '+140%' }
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    role: 'Full-Stack Engineer',
    year: '2025 - Present',
    featured: true,
    link: 'https://farouktechworld.vercel.app/',
    images: ['/farouktechworld.png', '/farouktechworld2.png', '/farouktechworld3.png']
  },
  {
    slug: 'techmart',
    title: 'TechMart',
    category: 'E-Commerce & BaaS',
    tagline: 'High-performance electronics retail platform',
    description: 'A modern e-commerce platform built with React and TypeScript, leveraging Supabase for real-time inventory and database authentication.',
    longDescription: 'TechMart reimagines the online electronics retail experience. By leveraging React and TypeScript, the platform guarantees type safety and an error-free shopping experience. Supabase provides a scalable backend as a service, managing user authentication, product databases, and real-time inventory updates with PostgreSQL.',
    features: [
      'Role-based secure authentication and user profiles',
      'Real-time inventory sync backed by PostgreSQL and Supabase',
      'Dynamic shopping cart with optimistic state updates',
      'Strict TypeScript codebase ensuring enterprise reliability'
    ],
    metrics: [
      { label: 'Type Safety', value: '100%' },
      { label: 'Data Latency', value: 'Real-time' },
      { label: 'Security', value: 'Row-Level (RLS)' }
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Supabase', 'Tailwind CSS', 'PostgreSQL'],
    role: 'Full-Stack Engineer',
    year: '2026',
    featured: true,
    images: ['/techmart.png']
  },
  {
    slug: 'campulse',
    title: 'Campulse',
    category: 'Community & Social',
    tagline: 'Campus pulse and real-time student networking platform',
    description: 'A dynamic student networking and campus pulse application, built with a modern React and TypeScript stack for high performance and type safety.',
    longDescription: 'Campulse (also deployed as CamSphere) serves as the heartbeat of the student community, offering a centralized hub for campus news, events, and networking. Built as a Single Page Application using React, TypeScript, and Vite with Firebase and Laravel backend support, it delivers instant content updates and a native-app-like feel.',
    features: [
      'Live dynamic event feeds and announcement broadcasting',
      'Student networking and collaborative study hubs',
      'Optimistic UI state for lightning-fast user interactions',
      'Scalable modular component architecture with Firebase rules'
    ],
    metrics: [
      { label: 'Interaction Latency', value: '<20ms' },
      { label: 'Client Bundle', value: '<120kB' },
      { label: 'Device Support', value: 'Universal' }
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Firebase', 'Laravel', 'Tailwind CSS'],
    role: 'Lead Developer',
    year: '2025',
    featured: false,
    link: 'https://camsphere.vercel.app/',
    images: ['/campulse.png', '/campulse1.png', '/campulse2.png']
  },
  {
    slug: 'suriname-bitcoin',
    title: 'Suriname Bitcoin',
    category: 'FinTech & Web3',
    tagline: 'Next.js cryptocurrency platform and educational hub',
    description: 'A cryptocurrency focused Next.js application tailored for the Suriname market, featuring modern fonts, SSR, and optimized asset loading.',
    longDescription: 'Suriname Bitcoin is a specialized web platform aimed at educating and onboarding users into the cryptocurrency ecosystem within Suriname. Utilizing Next.js for server-side rendering, the site achieves exceptional SEO and initial load performance. The UI employs the sleek Vercel Geist design aesthetic for modern financial clarity.',
    features: [
      'Server-side rendering (SSR) for maximized international SEO',
      'Live crypto market price integrations & currency calculator',
      'High-contrast FinTech aesthetic tailored for trust and speed',
      'Fully responsive accessible design on all screen viewports'
    ],
    metrics: [
      { label: 'SEO Score', value: '100/100' },
      { label: 'SSR Render', value: '<80ms' },
      { label: 'Accessibility', value: 'A11y Compliant' }
    ],
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    role: 'Frontend Developer',
    year: '2026',
    featured: false,
    link: 'https://www.surinamebitcoin.finance',
    images: ['/surinamebitcoin.png']
  }
];

export const skillsData = [
  {
    category: 'Frontend Engineering',
    skills: ['Vue 3 (Composition API)', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion']
  },
  {
    category: 'Backend & APIs',
    skills: ['Node.js', 'Express', 'Laravel (PHP)', 'RESTful APIs', 'Authentication & JWT', 'WebSockets / Real-time']
  },
  {
    category: 'Databases & Cloud',
    skills: ['Supabase', 'Firebase', 'PostgreSQL', 'MySQL', 'MongoDB', 'Cloudflare Pages', 'Vercel']
  },
  {
    category: 'Architecture & Workflow',
    skills: ['System Architecture', 'Turborepo Monorepos', 'API Security & QA Testing', 'Git & GitHub Workflows', 'SEO & Web Vitals']
  }
];

export const experienceData = [
  {
    period: '2025 - Present',
    role: 'Full-Stack Engineer',
    organization: 'FaroukTechWorld',
    description: 'Leading full-stack web engineering for FaroukTechWorld—architecting the digital storefront, instant repair pricing calculator, inventory data pipeline, admin catalog workflows, and direct WhatsApp lead routing.'
  },
  {
    period: '2025 - Present',
    role: 'Full-Stack Engineer & Architect',
    organization: 'Independent Projects & Contract Solutions',
    description: 'Architecting end-to-end web applications, transit tracking systems (CampusGo), verified housing marketplaces (CampusNest), and multichain Web3/AI monorepos (Lattice) using React, Vue, Next.js, Laravel, Firebase, and Supabase.'
  },
  {
    period: '2025',
    role: 'Software Engineering & QA Intern (SIWES)',
    organization: 'SchoolTry',
    description: 'Contributed to tertiary academic platform QA/STLC validation, database model design, cross-browser release readiness, and Postman API security testing.'
  },
  {
    period: '2024 - 2025',
    role: 'Web Applications Developer',
    organization: 'Student Community & Open-Source Projects',
    description: 'Built campus pulse platforms (Campulse / CamSphere) and networking solutions prioritizing mobile-first accessibility and zero-latency state synchronization.'
  }
];

export const testimonialsData = [
  {
    quote: 'Abubakr delivered a clean, lightning-fast website for our repair business that immediately increased our customer inquiries through WhatsApp. The pricing calculator worked flawlessly from day one.',
    author: 'Farouk',
    title: 'Founder, FaroukTechWorld'
  },
  {
    quote: 'The transit tracking architecture built for CampusGo resolved critical navigation confusion for our university community. Abubakr understands both intuitive UI and backend stability.',
    author: 'Campus Transit Committee',
    title: 'CampusGo Initiative'
  },
  {
    quote: 'Strong technical acumen with React, TypeScript, and modern backend services. Abubakr writes clean, well-structured code that is exceptionally easy to scale.',
    author: 'Collaborating Engineer',
    title: 'Open Source Colleague'
  }
];
