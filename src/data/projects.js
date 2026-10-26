export const projects = [
  {
    slug: 'campusgo',
    title: 'CampusGo',
    category: 'Full-Stack & Transit',
    tagline: 'Smart university transit & route management system',
    description: 'A university transit application built to streamline campus navigation and transportation schedules. Features a dedicated frontend and high-concurrency backend architecture.',
    longDescription: 'CampusGo was designed to solve the logistical challenges of navigating a large university campus. By providing real-time transit updates and intuitive routing, it bridges the gap between student schedules and campus transportation services. The architecture heavily modularizes the frontend utilizing both React and Vue paradigms, while relying on a robust Express backend to handle high-concurrency requests during peak campus hours.',
    features: [
      'Real-time transit tracking & estimated arrival times',
      'Interactive campus mapping with optimized route vectors',
      'Modular frontend architecture combining React & Vue paradigms',
      'High-performance Express API designed for peak campus traffic'
    ],
    metrics: [
      { label: 'Active Transit Routes', value: '12+' },
      { label: 'Avg API Response', value: '<45ms' },
      { label: 'Campus Coverage', value: '100%' }
    ],
    techStack: ['React', 'Vue', 'Vite', 'Express', 'Tailwind CSS'],
    role: 'Full-Stack Developer',
    year: '2026',
    featured: true,
    link: 'https://campusgo-black.vercel.app/',
    images: ['/campusgo.png', '/campusgo1.png']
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
    techStack: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
    role: 'Frontend Architect',
    year: '2025',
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
    images: ['/screen.png']
  },
  {
    slug: 'campulse',
    title: 'Campulse',
    category: 'Community & Social',
    tagline: 'Campus pulse and real-time student networking platform',
    description: 'A dynamic student networking and campus pulse application, built with a modern React and TypeScript stack for high performance and type safety.',
    longDescription: 'Campulse serves as the heartbeat of the student community, offering a centralized hub for campus news, events, and networking. Built as a Single Page Application using React and Vite, it delivers instant content updates and a native-app-like feel. The strict TypeScript implementation ensures robust data handling and scalability.',
    features: [
      'Live dynamic event feeds and announcement broadcasting',
      'Student networking and collaborative study hubs',
      'Optimistic UI state for lightning-fast user interactions',
      'Scalable modular component architecture'
    ],
    metrics: [
      { label: 'Interaction Latency', value: '<20ms' },
      { label: 'Client Bundle', value: '<120kB' },
      { label: 'Device Support', value: 'Universal' }
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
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
    skills: ['Vue 3 (Composition API)', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'State Management (Pinia/Redux)']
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
    skills: ['System Architecture', 'Clean Code Principles', 'Git & GitHub Workflows', 'Performance Optimization', 'SEO & Web Vitals']
  }
];

export const experienceData = [
  {
    period: '2025 - Present',
    role: 'Full-Stack Engineer & Architect',
    organization: 'Independent Projects & Contract Solutions',
    description: 'Architecting end-to-end web applications, transit tracking systems, and client portals using React, Vue, Next.js, Laravel, and Supabase. Specializing in high-performance UIs and scalable data layers.'
  },
  {
    period: '2025',
    role: 'Frontend Developer & UI Specialist',
    organization: 'FaroukTechWorld & Regional Clients',
    description: 'Engineered responsive commercial portals, automated pricing calculation tools, and direct customer lead generation systems that drastically reduced quoting response times.'
  },
  {
    period: '2024 - 2025',
    role: 'Web Applications Developer',
    organization: 'Student Community & Open-Source Projects',
    description: 'Built campus pulse platforms (Campulse, CampusGo), networking solutions, and interactive tools prioritizing mobile-first accessibility and zero-latency state synchronization.'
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
