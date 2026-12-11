import type {
  AboutContent,
  Achievement,
  JourneyCategory,
  JourneyItem,
  PortfolioContent,
  Profile,
  Project,
  SectionMeta,
  SkillShelf,
} from './types';

export const SECTIONS: SectionMeta[] = [
  {
    id: 'projects',
    label: 'Projects',
    objectLabel: 'Laptop',
    teaser: 'AI agents, dashboards, and full-stack builds.',
  },
  {
    id: 'skills',
    label: 'Skills',
    objectLabel: 'Bookshelf',
    teaser: 'Languages, web stack, AI/ML, and CS core.',
  },
  {
    id: 'about',
    label: 'About',
    objectLabel: 'Diary',
    teaser: 'My story, values, and creative interests.',
  },
  {
    id: 'achievements',
    label: 'Achievements',
    objectLabel: 'Photos',
    teaser: 'Hackathon finals, fellowships, and honors.',
  },
  {
    id: 'journey',
    label: 'Journey',
    objectLabel: 'Window',
    teaser: 'Internships, communities, and education.',
  },
  {
    id: 'contact',
    label: 'Contact',
    objectLabel: 'Envelope',
    teaser: 'Say hello, copy my email, or write a note.',
  },
];

export const PROFILE: Profile = {
  name: 'Nitya Gosain',
  tagline:
    'CS student who builds useful things, reads too many books, and takes photographs.',
  email: 'nityagosain@gmail.com',
  github: 'https://github.com/Nitya-003',
  linkedin: 'https://www.linkedin.com/in/nitya-gosain1103',
};

export const ABOUT: AboutContent = {
  entry:
    "Hi, I'm Nitya, a Computer Science Engineering student who loves turning ideas into useful technology. I enjoy building with people from all walks of life, and I believe kindness and empathy make teams (and software) better. Away from the screen you'll find me lost in a book or taking photographs that tell stories through words, music and art. If you love learning, creativity and tech, let's inspire each other.",
  traits: [
    'Emotional intelligence',
    'Kindness',
    'Empathy',
    'Collaboration',
    'Mentoring',
  ],
  interests: ['Reading', 'Photography', 'Writing', 'Music'],
  // TODO: Customize these "Currently" diary placeholder lines anytime.
  currently: {
    reading: 'A warm novel with a cup of tea (placeholder — swap in your current read)',
    building: 'Interactive web projects that blend thoughtful engineering and storytelling',
    listening: 'Soft acoustic and lo-fi playlists for late-evening coding sessions',
    note: 'Always curious, learning in public, and looking forward to collaborating with kind builders.',
  },
};

export const PROJECTS: Project[] = [
  {
    id: 'task-pilot',
    title: 'Task-Pilot',
    tagline:
      'Explainable, verification-driven AI desktop agent for file and folder management',
    description:
      'An explainable, verification-driven AI desktop agent that automates file and folder management from natural-language instructions. It builds dependency-aware DAGs with NetworkX for task planning and uses hybrid NLU supporting OpenAI, Gemini, and Ollama with an offline rule-based fallback. Safety controls enforce workspace sandboxing, path validation, dry-run execution, and approval for destructive actions.',
    tech: [
      'React 18',
      'TypeScript',
      'Vite 6',
      'Tailwind 3',
      'Python 3.11+',
      'FastAPI',
      'Uvicorn',
      'NetworkX',
      'SQLite',
      'SQLAlchemy 2',
    ],
    features: [
      'Task decomposition',
      'Failure recovery',
      'Real-time monitoring',
      'Post-execution verification',
    ],
    github: 'https://github.com/Nitya-003/Task-Pilot',
    screenshots: [],
    featured: true,
  },
  {
    id: 'crude-flow',
    title: 'Crude-Flow',
    tagline:
      'Real-time crude oil supply-chain intelligence dashboard for maritime risk monitoring',
    description:
      'A real-time crude oil supply-chain intelligence dashboard tracking tanker movements and chokepoints, predicting disruptions, and simulating geopolitical crises (uses simulated data for demo). Its ML pipeline combines Isolation Forest anomaly detection, Ridge Regression congestion forecasting, and a five-pillar Global Supply Disruption Risk Index.',
    tech: [
      'React 19',
      'TypeScript',
      'Vite 8',
      'Tailwind 4',
      'Python',
      'FastAPI',
      'WebSockets',
      'scikit-learn',
      'NumPy',
      'pandas',
      'SciPy',
    ],
    features: [
      'Interactive maritime map',
      'Live price ticker',
      'Alerts',
      'Alternative routes',
      'What-If crisis simulator',
    ],
    github: 'https://github.com/Nitya-003/Crude-Flow',
    screenshots: [],
    featured: true,
  },
  {
    id: 'legal-ease',
    title: 'Legal-Ease',
    tagline: 'AI legal document analysis and simplification platform',
    description:
      'An AI legal document analysis and simplification platform that explains clauses in plain language. It flags financial, privacy, and contract risks and answers questions directly about an uploaded document.',
    tech: [
      'Next.js 14',
      'React 18',
      'TypeScript',
      'Tailwind 4',
      'Radix UI',
      'Prisma',
      'SQLite',
      'OpenAI + Claude via Vercel AI SDK',
      'pdf-lib',
      'docx',
    ],
    features: [
      'PDF/DOCX/TXT upload',
      'PII masking',
      'Report generation',
      'JWT auth with HTTP-only cookies',
    ],
    github: 'https://github.com/Nitya-003/Legal-Ease',
    screenshots: [],
    featured: true,
  },
  {
    id: 'careerz',
    title: 'Careerz',
    tagline: 'Career-discovery and skill-development app',
    description:
      'A career-discovery and skill-development app that suggests career paths from skills, interests, education, and experience. It helps users evaluate fit through skill-match percentages and track their ongoing skill progress.',
    tech: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind',
      'Node.js',
      'Express 5',
      'SQLite (better-sqlite3)',
      'JWT + HTTP-only cookies',
      'bcrypt',
    ],
    features: [
      'Dashboard',
      'Skill-match percentages',
      'Skill progress tracking',
      'Saved roles',
    ],
    github: 'https://github.com/Nitya-003/Careerz',
    screenshots: [],
    featured: false,
  },
  {
    id: 'cropchain',
    title: 'CropChain',
    tagline: 'Blockchain farm-to-consumer supply chain tracker',
    description:
      'A blockchain farm-to-consumer supply chain tracker that records every stage of a crop batch on an immutable ledger. It combines smart contracts and role-based dashboards with IoT spoilage alerts and offline-first sync.',
    tech: [
      'Next.js 16',
      'React 19',
      'React Native/Expo',
      'Node.js',
      'Express',
      'MongoDB',
      'Redis/BullMQ',
      'Socket.IO',
      'Solidity',
      'Hardhat',
      'OpenZeppelin',
      'Ethers.js',
      'Gemini',
      'Flask',
      'scikit-learn',
      'Docker',
      'AWS',
      'Terraform',
      'GitHub Actions',
    ],
    features: [
      'QR batch verification',
      'Six-stage lifecycle',
      'Role dashboards',
      'Decentralized auctions',
      'IoT spoilage alerts',
      'Offline-first sync',
    ],
    github: 'https://github.com/Nitya-003/CropChain',
    screenshots: [],
    featured: false,
  },
  {
    id: 'share-it',
    title: 'Share-It',
    tagline: 'Secure file-sharing app for confidential documents',
    description:
      'A secure file-sharing app for confidential documents using time-bound, password-protected links. Built during the Civora Nexus internship with AES-256 encryption, rate limiting, and audit logging.',
    tech: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind',
      'Node.js',
      'Express',
      'MongoDB',
      'Multer',
      'JWT',
      'bcrypt',
      'AES-256',
      'Helmet',
      'express-rate-limit',
      'Docker',
    ],
    features: [
      'Expiring links',
      'Download tracking',
      'Audit logs',
      'Admin analytics',
      'Auto cleanup',
    ],
    github: 'https://github.com/Nitya-003/Share-It',
    screenshots: [],
    featured: false,
  },
  // TODO: Add NullLearn and FraudShield projects here later.
];

export const SKILLS: SkillShelf[] = [
  {
    id: 'programming',
    title: 'Programming',
    description:
      'Core languages for problem solving, scripting, web logic, and smart contracts.',
    items: [
      { name: 'C++' },
      { name: 'JavaScript' },
      { name: 'Solidity' },
      { name: 'TypeScript', optional: true },
      { name: 'Python', optional: true },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description:
      'Building responsive interfaces, APIs, and full-stack web experiences.',
    items: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'React.js' },
      { name: 'Node.js' },
      { name: 'Express' },
      { name: 'Tailwind CSS', optional: true },
      { name: 'Next.js', optional: true },
      { name: 'FastAPI', optional: true },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / ML',
    description:
      'Data analysis, classical ML models, and practical LLM-powered workflows.',
    items: [
      { name: 'scikit-learn', optional: true },
      { name: 'pandas', optional: true },
      { name: 'NumPy', optional: true },
      { name: 'LLM APIs (OpenAI, Gemini)', optional: true },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description:
      'Relational and document data stores for reliable application persistence.',
    items: [
      { name: 'SQL' },
      { name: 'MongoDB' },
      { name: 'SQLite', optional: true },
      { name: 'PostgreSQL', optional: true },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description:
      'Everyday environment, version control, collaboration, and container workflows.',
    items: [
      { name: 'VS Code' },
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Docker', optional: true },
    ],
  },
  {
    id: 'cs-fundamentals',
    title: 'CS Fundamentals',
    description:
      'Foundational computer science principles behind clean, dependable software.',
    items: [
      { name: 'Data Structures & Algorithms', confirm: true },
      { name: 'OOP', confirm: true },
      { name: 'DBMS', confirm: true },
      { name: 'Operating Systems', confirm: true },
      { name: 'Computer Networks', confirm: true },
    ],
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'sih-2026',
    title: 'College Finalist, Smart India Hackathon 2026',
    year: '2026',
    motif: 'trophy',
    description:
      'Reached the college-level finals at Smart India Hackathon 2026, building and pitching a collaborative technical solution under hackathon deadlines.',
  },
  {
    id: 'sih-2025',
    title: 'College Finalist, Smart India Hackathon 2025',
    year: '2025',
    motif: 'medal',
    description:
      'Selected as a college finalist at Smart India Hackathon 2025 after presenting a working prototype and problem-solving approach with the team.',
  },
  {
    id: 'algouniversity-fellowship',
    title: 'Qualified Stage 1, AlgoUniversity Tech Fellowship (top 8% nationwide)',
    motif: 'star',
    description:
      'Cleared Stage 1 of the AlgoUniversity Tech Fellowship, placing in the top 8% of applicants nationwide.',
  },
  {
    id: 'buildwithindia',
    title: 'Selected in top 20%, BuildwithIndia Hackathon',
    motif: 'rocket',
    description:
      'Selected among the top 20% of teams at the BuildwithIndia Hackathon.',
  },
  {
    id: 'writers-launchpad',
    title: "Application qualified, Writer's Launchpad",
    motif: 'pen',
    description:
      "Application qualified for Writer's Launchpad, celebrating storytelling and creative writing alongside software engineering.",
  },
];

export const JOURNEY_CATEGORIES: Record<JourneyCategory, string> = {
  work: 'Work',
  opensource: 'Open Source',
  organising: 'Organising',
  programs: 'Programs & Mentorship',
  communities: 'Communities',
  education: 'Education',
};

export const JOURNEY: JourneyItem[] = [
  {
    id: 'csir-npl',
    category: 'work',
    title: 'Full Stack Web Developer Intern',
    org: 'CSIR-NPL',
    start: '6 Jul 2026',
    end: '3 Sep 2026',
    description: 'Enhancement of an IoT Sensor Data Management System',
  },
  {
    id: 'civora-nexus',
    category: 'work',
    title: 'Full Stack Web Developer',
    org: 'Civora Nexus',
    start: 'Jul 2025',
    end: 'Aug 2025',
  },
  {
    id: 'placify-technologies',
    category: 'work',
    title: 'Web Development Executive',
    org: 'Placify Technologies',
    start: 'Oct 2024',
    end: 'Dec 2024',
  },
  {
    id: 'evepaper',
    category: 'work',
    title: 'Research and Promotions Intern',
    org: 'EvePaper',
    start: '',
    description: 'Researched and wrote articles',
    link: 'https://eveconsultancy.in/cross-border-data-transfers-legal-compliance/',
  },
  {
    id: 'open-source-contributor',
    category: 'opensource',
    title: 'Contributor',
    org: 'SSoC, GSSoC, DSCWoC, SWOC',
    start: '',
  },
  {
    id: 'hackground-india-2k25',
    category: 'organising',
    title: 'Core Crew (Media Core Division)',
    org: 'HackGround India 2k25',
    start: 'Jul 2025',
    end: 'Aug 2025',
    description:
      'High-impact social content, scripted reels, community growth, and narrative strategy with design teams',
  },
  {
    id: 'aws-student-community-day',
    category: 'organising',
    title: 'Event Coordinator and Core Team Member',
    org: 'AWS Student Community Day',
    start: '11 Sep 2026',
  },
  {
    id: 'codex-3',
    category: 'organising',
    title: 'Co-Organizer',
    org: 'BugBaar Global team',
    start: '11 Oct 2026',
    end: '13 Oct 2026',
    description: 'Codex 3.0 hackathon',
  },
  {
    id: 'infosys-pragati',
    category: 'programs',
    title: 'Apprentice',
    org: 'Infosys Pragati Cohort 4.0 (Path to Future)',
    start: 'Feb 2025',
    end: 'May 2025',
  },
  {
    id: 'code-without-barriers',
    category: 'programs',
    title: 'Mentee',
    org: 'Code Without Barriers',
    start: 'Mar 2025',
    end: 'Jul 2025',
  },
  {
    id: 'shefi',
    category: 'programs',
    title: 'Scholar',
    org: 'SheFi',
    start: '',
    description: 'Two cohorts',
  },
  {
    id: 'techneeds-igdtuw',
    category: 'programs',
    title: 'Apprentice',
    org: 'TechNeeds IGDTUW',
    start: 'Jun 2025',
    end: 'Sep 2025',
  },
  {
    id: 'codess-cafe',
    category: 'programs',
    title: 'Apprentice',
    org: 'Codess.Cafe',
    start: 'Oct 2024',
    end: 'Dec 2026',
  },
  {
    id: 'women-techmakers',
    category: 'communities',
    title: 'Member',
    org: 'Women Techmakers',
    start: 'Dec 2024',
    end: 'present',
  },
  {
    id: 'tech-equity-collective',
    category: 'communities',
    title: 'Member',
    org: 'Tech Equity Collective by Google',
    start: 'Dec 2024',
    end: 'Oct 2026',
  },
  {
    id: 'kurukshetra-university',
    category: 'education',
    title: 'B.Tech, Computer Science Engineering',
    org: 'Kurukshetra University',
    start: '2024',
    end: '2028',
  },
  {
    id: 'harvard-aspire-leader',
    category: 'education',
    title: 'Aspire Leader Program',
    org: 'Harvard Business School',
    start: 'Aug 2025',
    end: 'Oct 2025',
  },
  {
    id: 'class-12',
    category: 'education',
    title: 'Class 12',
    org: 'Government Senior Secondary School, Beholi',
    start: 'Mar 2023',
    end: 'Mar 2024',
    description: '85.8%',
  },
  {
    id: 'class-10',
    category: 'education',
    title: 'Class 10',
    org: 'Maharana Pratap Public School, Kurukshetra',
    start: 'Apr 2021',
    end: 'Mar 2022',
    description: '96%',
  },
];

export const PORTFOLIO_CONTENT: PortfolioContent = {
  profile: PROFILE,
  about: ABOUT,
  projects: PROJECTS,
  skills: SKILLS,
  achievements: ACHIEVEMENTS,
  journey: JOURNEY,
  journeyCategories: JOURNEY_CATEGORIES,
  sections: SECTIONS,
};
