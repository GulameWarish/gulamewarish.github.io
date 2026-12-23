import portraitHero from '../assets/photos/portrait-hero.jpg';
import portraitValley from '../assets/photos/portrait-valley.jpg';
import portraitSunglasses from '../assets/photos/portrait-sunglasses.jpg';
import portraitVintage from '../assets/photos/portrait-vintage.jpg';

export const PROFILE = {
  name: 'Gulame Warish',
  role: 'Software Engineer',
  headline: 'Full-Stack Architect & MERN Systems Engineer',
  location: 'Harpur Bhalha, Sitamarhi, Bihar, India',
  phone: '+91-9525532562',
  email: 'gulamewarish777@gmail.com',
  npmPackage: '@gulamewarish/gwui',
  availability: 'Available Immediately · Software Engineer / Full-Stack',
  summary:
    'Software Engineer at Shukla Enterprises and MCA (2026) graduate who architects production web systems (roboticductcleaning.com, vrfhomes.com, keralamaircon.com, coolsaga.in), published npm component libraries (@gulamewarish/gwui), and full-stack MERN applications with payment gateways, JWT security, and 250+ LeetCode rigor.',
  socials: {
    github: 'https://github.com/gulamewarish',
    linkedin: 'https://linkedin.com/in/gulamewarish',
    leetcode: 'https://leetcode.com/gulamewarish',
    npm: 'https://www.npmjs.com/package/@gulamewarish/gwui',
  },
  photos: {
    hero: portraitHero,
    valley: portraitValley,
    sunglasses: portraitSunglasses,
    vintage: portraitVintage,
  },
  stats: [
    { label: 'Production Sites', value: '4+ Live', sub: 'Shukla Enterprises' },
    { label: 'LeetCode Solved', value: '250+', sub: 'Graphs, Trees, PBDS' },
    { label: 'Open Source', value: 'npm', sub: '@gulamewarish/gwui' },
    { label: 'MCA Score', value: '81.1%', sub: 'LNCT Bhopal (2026)' },
  ],
};

export const EXPERIENCE = [
  {
    id: 'shukla-enterprises',
    company: 'Shukla Enterprises',
    role: 'Software Engineer',
    type: 'Production Web & Full-Stack Engineering',
    period: 'Industry Experience',
    location: 'India · Remote / Hybrid',
    summary:
      'Engineered end-to-end production web platforms for Shukla Enterprises, owning system architecture, responsive UI/UX, performance optimization, SEO, and client conversion pipelines.',
    highlights: [
      'Architected and shipped multiple live commercial web applications from zero to production.',
      'Built modular, high-speed responsive interfaces with strong Core Web Vitals and SEO structure.',
      'Integrated structured service catalogs, interactive lead-capture workflows, and production hosting.',
    ],
    deployments: [
      {
        name: 'roboticductcleaning.com',
        url: 'https://roboticductcleaning.com',
        tagline: 'Industrial Robotic HVAC & Duct Cleaning Platform',
        description:
          'Production web platform showcasing robotic duct inspection & HVAC sanitization services with conversion-focused architecture, service breakdowns, and lead-capture flows.',
        stack: ['React / Modern Web', 'Responsive UI', 'SEO & Performance', 'Lead Pipeline'],
        accent: 'from-cyan-400 to-blue-500',
      },
      {
        name: 'vrfhomes.com',
        url: 'https://vrfhomes.com',
        tagline: 'Smart VRF HVAC & Climate Engineering Portal',
        description:
          'Commercial & residential VRF air-conditioning solutions platform engineered for fast load times, clear technical service presentation, and seamless client inquiries.',
        stack: ['Full-Stack Web', 'Glass/Modern UI', 'Mobile-First', 'Production Ops'],
        accent: 'from-emerald-400 to-cyan-500',
      },
      {
        name: 'keralamaircon.com',
        url: 'https://keralamaircon.com',
        tagline: 'Regional HVAC & Air Conditioning Engineering Portal',
        description:
          'Full-featured HVAC & air-conditioning service platform for Kerala, built for high-speed mobile performance, structured service discovery, and direct customer booking inquiries.',
        stack: ['React / Modern Web', 'Responsive UI', 'Technical SEO', 'Lead Capture'],
        accent: 'from-violet-400 to-indigo-500',
      },
      {
        name: 'coolsaga.in',
        url: 'https://coolsaga.in',
        tagline: 'Cooling & Climate Solutions Brand Platform',
        description:
          'Modern climate & cooling solutions web application engineered with conversion-focused UX, fast asset delivery, and scalable component architecture.',
        stack: ['Full-Stack Web', 'Modern UI/UX', 'SEO Optimized', 'Production Hosting'],
        accent: 'from-amber-400 to-orange-500',
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'zenui',
    title: 'ZenUI',
    subtitle: 'Published npm React Component Library & Interactive Playground',
    period: 'Nov 2025 – Mar 2026',
    category: 'Open Source & SaaS',
    badge: 'npm: @gulamewarish/gwui',
    accent: 'from-cyan-400 via-sky-500 to-indigo-500',
    stack: [
      'React.js',
      'TypeScript',
      'tsup',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Redux Toolkit',
      'Tailwind CSS',
      'Recharts',
      'Motion',
      'Firebase',
      'Razorpay',
    ],
    summary:
      'A production-grade reusable React component library published to npm as @gulamewarish/gwui, paired with a full-stack interactive playground featuring live code editing, analytics, JWT/Firebase auth, and Razorpay payments.',
    highlights: [
      'Built reusable React components with interactive previews & live code editing using React Live and Sandpack.',
      'Published @gulamewarish/gwui to npm using TypeScript and tsup — installable in any React project.',
      'Engineered responsive frontend with Redux Toolkit, React Router, Tailwind CSS, Recharts, and Motion.',
      'Designed REST APIs with Node.js & Express.js secured via JWT, bcrypt hashing, cookies, CORS, and MongoDB/Mongoose.',
      'Integrated Firebase authentication and Razorpay payment processing end-to-end.',
    ],
    architecture: {
      frontend: 'React + Redux Toolkit + Sandpack / React Live + Motion',
      backend: 'Node.js + Express REST API + JWT + bcrypt + Cookies',
      database: 'MongoDB + Mongoose',
      integrations: 'npm Registry (@gulamewarish/gwui), Firebase Auth, Razorpay',
    },
    links: {
      github: 'https://github.com/gulamewarish',
      live: 'https://www.npmjs.com/package/@gulamewarish/gwui',
    },
  },
  {
    id: 'padhai-buddy',
    title: 'Padhai Buddy',
    subtitle: 'Full-Stack Digital Study, Diagrams & PDF Platform',
    period: 'Dec 2025 – Aug 2026',
    category: 'EdTech Full-Stack',
    badge: 'Stripe + PDFKit',
    accent: 'from-violet-400 via-purple-500 to-fuchsia-500',
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Redux Toolkit',
      'React Markdown',
      'Mermaid',
      'Recharts',
      'Motion',
      'Firebase',
      'Stripe',
      'PDFKit',
    ],
    summary:
      'A full-stack digital study workspace enabling students to author Markdown notes with Mermaid diagrams, track study analytics, generate custom PDF documents via PDFKit, and manage subscriptions via Stripe.',
    highlights: [
      'Built a full-stack digital study platform with React.js, Node.js, Express.js, and MongoDB.',
      'Developed rich rendering with React Markdown, Mermaid diagrams, Recharts analytics, and Motion animations.',
      'Created secure REST APIs with Express.js using JWT authentication, cookies, CORS, and MongoDB/Mongoose.',
      'Integrated Stripe for payments, Firebase for auth, and server-side PDF generation with PDFKit.',
    ],
    architecture: {
      frontend: 'React + Redux Toolkit + React Markdown + Mermaid + Recharts',
      backend: 'Node.js + Express.js + PDFKit Engine',
      database: 'MongoDB + Mongoose',
      integrations: 'Stripe Checkout, Firebase Auth, JWT Cookies',
    },
    links: {
      github: 'https://github.com/gulamewarish',
    },
  },
  {
    id: 'padly',
    title: 'Padly',
    subtitle: 'Real-Time Autosave Digital Notes & Knowledge Workspace',
    period: 'Oct 2025 – Aug 2026',
    category: 'Productivity',
    badge: 'Zero-Loss Autosave',
    accent: 'from-emerald-400 via-teal-500 to-cyan-500',
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'REST APIs',
      'Tailwind CSS',
    ],
    summary:
      'A sleek, responsive digital notes application engineered for zero-loss writing with structured autosave synchronization, full CRUD operations, and persistent MongoDB storage.',
    highlights: [
      'Built a responsive notes app where users can create, edit, delete, and organize digital notes.',
      'Engineered Node.js/Express.js REST APIs with MongoDB/Mongoose for full CRUD and persistent storage.',
      'Implemented structured autosave synchronization so note content stays synced and edits are never lost.',
    ],
    architecture: {
      frontend: 'React.js + Debounced Autosave State',
      backend: 'Node.js + Express.js REST API',
      database: 'MongoDB + Mongoose',
      integrations: 'Structured Data Sync Engine',
    },
    links: {
      github: 'https://github.com/gulamewarish',
    },
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend & Motion',
    skills: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Redux Toolkit',
      'React Router',
      'Tailwind CSS',
      'Framer Motion',
      'HTML5 / CSS3',
      'Recharts',
      'Sandpack / React Live',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Payments',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT & bcrypt',
      'CORS & Cookies',
      'Razorpay',
      'Stripe',
      'PDFKit',
      'Python',
      'JavaScript (ES6+)',
    ],
  },
  {
    id: 'data',
    title: 'Databases & Cloud',
    skills: [
      'MongoDB',
      'Mongoose',
      'PostgreSQL',
      'SQL',
      'Redis',
      'Firebase',
      'Docker',
      'Linux',
      'Git & GitHub',
      'tsup / npm',
    ],
  },
  {
    id: 'cs',
    title: 'Core CS & DSA',
    skills: [
      'Data Structures & Algorithms',
      '250+ LeetCode Solved',
      'Graphs & Trees',
      'Segment Trees',
      'Policy-Based DS (PBDS)',
      'Object-Oriented Programming',
      'DBMS',
      'System Design',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'LNCT Group of Colleges, Bhopal, Madhya Pradesh',
    period: '2024 – 2026',
    score: '81.1%',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'IMS Noida, Noida, Uttar Pradesh',
    period: '2021 – 2024',
    score: '64.8%',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Published Open-Source npm Library',
    detail: 'Authored & published @gulamewarish/gwui on npm using TypeScript and tsup.',
  },
  {
    title: '1st Prize — College Technical Project Competition (2025)',
    detail: 'Awarded 1st place for full-stack engineering excellence and product execution.',
  },
  {
    title: 'Advanced DSA & Competitive Programming (2023 – 2026)',
    detail: 'Implemented Graphs, Trees, Segment Trees & Policy-Based Data Structures; 250+ LeetCode.',
  },
  {
    title: 'Certifications',
    detail: 'Ultimate Web Development Course (2025) & Front-End Web Developer Bootcamp.',
  },
];
