import {
  SkillCategory,
  ExperienceItem,
  ProjectItem,
  ProcessStep,
  AiWorkflow,
  Testimonial,
  EducationItem,
  CertificateItem
} from '../types';

export const PERSONAL_INFO = {
  name: 'Preksha Gupta',
  title: 'Web & React Native Developer',
  subtitle: 'AI-Integrated Development | Prompt Engineering',
  tagline: 'Building high-performance React Native & Web applications with type-safe architecture and AI-assisted workflows.',
  email: 'prekshag1510@gmail.com',
  phone: '+91-7425884678',
  location: 'Jaipur, India',
  linkedin: 'https://www.linkedin.com/in/prekshagupta1510/',
  github: 'https://github.com/guptapreksha',
  avatarUrl: '/src/assets/images/preksha_avatar_1784970867403.jpg',
  statusText: 'Available for web & mobile engineering roles'
};

export const HIGHLIGHT_STATS = [
  { label: 'Experience', value: '3+', subtitle: 'Years' },
  { label: 'Apps Built', value: '5+', subtitle: 'Projects' },
  { label: 'Store Releases', value: '10+', subtitle: 'Versions' },
  { label: 'Users Impacted', value: '10K+', subtitle: 'Users' },
  { label: 'Features Built', value: '50+', subtitle: 'Modules' }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Mobile & Frontend',
    description: 'Cross-platform mobile apps and responsive web architectures',
    skills: [
      { name: 'React Native', isHighlight: true, iconName: 'Smartphone' },
      { name: 'React.js', isHighlight: true, iconName: 'Code' },
      { name: 'TypeScript', isHighlight: true, iconName: 'FileCode' },
      { name: 'Expo Router', isHighlight: true, iconName: 'Layers' },
      { name: 'Zustand & Redux', isHighlight: true, iconName: 'Cpu' },
      { name: 'Tailwind / NativeWind', isHighlight: true, iconName: 'Palette' },
      { name: 'TanStack Query', isHighlight: false, iconName: 'Database' },
      { name: 'JavaScript (ES6+)', isHighlight: false, iconName: 'Zap' }
    ]
  },
  {
    category: 'Backend & APIs',
    description: 'Microservices integration and REST API services',
    skills: [
      { name: 'Node.js & Express', isHighlight: true, iconName: 'Server' },
      { name: 'REST Microservices', isHighlight: true, iconName: 'Network' },
      { name: 'FastAPI', isHighlight: false, iconName: 'Terminal' },
      { name: 'Firebase Auth', isHighlight: true, iconName: 'Flame' }
    ]
  },
  {
    category: 'AI & Methodologies',
    description: 'AI-assisted coding, prompt workflows, and Agile execution',
    skills: [
      { name: 'Claude Code', isHighlight: true, iconName: 'Sparkles' },
      { name: 'Cursor AI', isHighlight: true, iconName: 'Terminal' },
      { name: 'Prompt Engineering', isHighlight: true, iconName: 'MessageSquareText' },
      { name: 'Agile / Scrum', isHighlight: false, iconName: 'Kanban' }
    ]
  },
  {
    category: 'Tools & Platform',
    description: 'Build tooling and design handoff',
    skills: [
      { name: 'Git & GitHub', isHighlight: true, iconName: 'GitBranch' },
      { name: 'Figma to Code', isHighlight: true, iconName: 'Figma' },
      { name: 'Postman', isHighlight: false, iconName: 'Send' },
      { name: 'Android Studio / Xcode', isHighlight: false, iconName: 'Smartphone' }
    ]
  }
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'dotsquares',
    role: 'Associate Programmer',
    company: 'Dotsquares',
    duration: 'Aug 2025 – Present',
    type: 'Full-time',
    location: 'Jaipur, India',
    achievements: [
      'Executed frontend modules (Events, News, Blogs) for university platform, improving content delivery speed by 40%.',
      'Enhanced e-commerce platform with wishlist, cart management, and Google API integrations, increasing engagement by 35%.',
      'Collaborated in Agile/Scrum sprints, participating in daily stand-ups and client demos to ensure 25% better system stability.'
    ],
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Microservices', 'Google APIs'],
    metrics: [
      { label: 'Content Delivery', value: '+40%' },
      { label: 'User Engagement', value: '+35%' },
      { label: 'System Stability', value: '+25%' }
    ]
  },
  {
    id: 'codebird',
    role: 'Frontend Developer',
    company: 'Codebird Technologies Pvt Ltd',
    duration: 'Mar 2024 – Jun 2025',
    type: 'Full-time',
    location: 'Jaipur, India',
    achievements: [
      'Led frontend delivery for cross-functional projects, accelerating sprint efficiency by 30%.',
      'Integrated Web3 capabilities and optimized app bundles, improving overall speed and scalability by 35%.'
    ],
    technologies: ['React.js', 'React Native', 'TypeScript', 'Redux Toolkit', 'REST APIs'],
    metrics: [
      { label: 'Sprint Speed', value: '+30%' },
      { label: 'App Scalability', value: '+35%' }
    ]
  },
  {
    id: 'trees',
    role: 'Frontend Developer',
    company: 'TREES Enterprise',
    duration: 'Jun 2023 – Feb 2024',
    type: 'Full-time',
    location: 'Bhilwara, India',
    achievements: [
      'Designed responsive UI layouts in Figma, increasing user participation by 35%.',
      'Created consistent visual marketing assets, enforcing 40% higher brand uniformity across platforms.'
    ],
    technologies: ['Figma', 'HTML5/CSS3', 'JavaScript', 'Responsive UI'],
    metrics: [
      { label: 'Participation', value: '+35%' },
      { label: 'Brand Uniformity', value: '+40%' }
    ]
  }
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'pet-care-ecosystem',
    title: 'React Native Pet Care Center Platform',
    category: 'Mobile & Full-Stack Platform',
    shortDescription: 'Comprehensive pet-care platform featuring 3 React Native Expo mobile apps (Customer, Doctor, Groomer) and 7 web portals (Admin, Customer, Groomer, Doctor, Seller, Pharmacy, Lab-Technician).',
    image: '/src/assets/images/pet_care_mockup_1784970883095.jpg',
    problem: 'Pet owners, veterinarians, groomers, and sellers required a unified ecosystem to handle appointment bookings, telehealth consults, e-commerce, pharmacy items, and lab records.',
    solution: 'Engineered an end-to-end pet care platform comprising 3 cross-platform React Native (Expo) mobile apps and 7 web portals, equipped with Jitsi video calls, WebSocket chat, Razorpay checkout, and TanStack Query state sync.',
    techStack: ['React Native (Expo Router)', 'TypeScript', 'TanStack Query', 'Zustand', 'NativeWind', 'Firebase', 'Razorpay', 'WebSocket', 'Jitsi Meet', 'React Hook Form', 'REST Microservices'],
    keyFeatures: [
      'Customer App: Product & pharmacy shopping, grooming/vet service bookings, Jitsi telehealth video/audio calls, and Razorpay checkout.',
      'Doctor App: Telehealth consultations, live video/audio calls, appointment calendar management, patient medical histories, and digital e-prescriptions.',
      'Groomer App: Staff-facing operations platform covering appointment scheduling, customer/pet profiles, in-app payments, promotions, and performance reports.',
      '7 Web Portals: Dedicated web portals for Admin, Customer, Groomer, Doctor, Seller, Pharmacy, and Lab-Technician for centralized operation.'
    ],
    challengesSolved: [
      'Synchronizing real-time state and medical records across 3 mobile applications and 7 web portals.',
      'Integrating low-latency Jitsi video calls and WebSocket messaging inside Expo without bloating bundle size.'
    ],
    myContribution: 'Architected mobile application modules for Customer, Doctor, and Groomer apps, integrated Razorpay payments, Jitsi video calls, and synchronized APIs across web portals.',
    githubUrl: 'https://github.com/guptapreksha/pet-care-center-ecosystem',
    liveUrl: 'https://petcare-ecosystem.prekshagupta.dev',
    caseStudy: {
      overview: 'Pet Care Center is a multi-app platform uniting healthcare, grooming, e-commerce, and lab management for pet care professionals and pet owners.',
      architectureDetails: [
        'Expo Router file-based routing architecture with NativeWind styling across mobile apps.',
        'TanStack Query for asynchronous state hydration and REST microservices API caching.',
        'Firebase Authentication with Google & Facebook social sign-in and crash logging.'
      ],
      performanceGains: [
        '30% faster checkout completion rate with Razorpay integration.',
        'Sub-second real-time consultation chat delivery over WebSockets.'
      ],
      lessonsLearned: 'Modularizing video call native modules ensured smooth performance and rapid startup across iOS and Android.'
    }
  },
  {
    id: 'ecommerce-shopping-platform',
    title: 'E-Commerce Shopping Platform',
    category: 'Web & E-Commerce',
    shortDescription: 'High-conversion web shopping platform with instant debounced search, dynamic cart management, coupon system, wishlist, and address autocompletion.',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1200&auto=format&fit=crop',
    problem: 'E-commerce customers experienced friction during product filtering, cart updating, and checkout verification on mobile and web browsers.',
    solution: 'Developed a high-performance single-page e-commerce web application featuring instant debounced search, Redux Toolkit state slice, Google Maps location API, and dynamic payment processing.',
    techStack: ['React.js', 'Redux Toolkit', 'TypeScript', 'Tailwind CSS', 'Google Maps API', 'Razorpay', 'REST API'],
    keyFeatures: [
      'Instant debounced product search and multi-category filtering.',
      'Dynamic shopping cart and wishlist management with optimistic UI updates.',
      'Address autocompletion and location verification via Google Maps API.',
      'Streamlined multi-step checkout with integrated payment gateway.'
    ],
    challengesSolved: [
      'Optimizing high-frequency cart re-renders during quantity updates.',
      'Ensuring accurate address validation and smooth payment gateway checkout.'
    ],
    myContribution: 'Engineered cart & wishlist state managers, built instant search autocomplete filters, and designed responsive web UI layouts.',
    githubUrl: 'https://github.com/guptapreksha/ecommerce-shopping-platform',
    liveUrl: 'https://shop-demo.prekshagupta.dev',
    caseStudy: {
      overview: 'Modern e-commerce shopping platform optimized for performance, conversion, and effortless user experience.',
      architectureDetails: [
        'Redux Toolkit slice architecture for predictable cart state updates.',
        'Google Maps JavaScript API for address autocompletion and location geocoding.'
      ],
      performanceGains: [
        '35% growth in platform user engagement.',
        '30% reduction in checkout drop-off rates.'
      ],
      lessonsLearned: 'Optimistic UI updates during cart modifications created a noticeably snappy shopping experience.'
    }
  },
  {
    id: 'react-native-music-healing',
    title: 'React Native Sound Therapy & Music Healing App',
    category: 'Mobile & Audio Tech',
    shortDescription: 'Cross-platform sound therapy and frequency audio mobile app featuring binaural beats, ambient sound mixer, background playback, and custom sleep timers.',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop',
    problem: 'Users seeking audio meditation and sound frequency therapy lacked an offline-capable mobile app with background playback controls and custom audio soundscape mixing.',
    solution: 'Engineered a React Native (Expo) sound healing app featuring persistent background audio playback, multi-track sound mixing, customizable sleep timers, and curated audio tracks.',
    techStack: ['React Native (Expo)', 'TypeScript', 'Expo AV', 'Zustand', 'NativeWind', 'Framer Motion', 'AsyncStorage'],
    keyFeatures: [
      'High-quality audio streaming and offline playback with Expo AV audio engine.',
      'Background audio control allowing play/pause and track skipping while screen is locked.',
      'Interactive multi-track sound frequency & ambient sound mixer (binaural beats, rain, white noise).',
      'Customizable sleep timers, session streaks, and favorite soundscape presets.'
    ],
    challengesSolved: [
      'Maintaining persistent audio playback when switching apps or locking device screen.',
      'Optimizing multi-track audio buffer synchronization without audio glitches or memory leaks.'
    ],
    myContribution: 'Built Expo AV audio engine wrapper, background audio lifecycle hooks, interactive sound mixer UI, and local preset storage with Zustand.',
    githubUrl: 'https://github.com/guptapreksha/react-native-music-healing',
    liveUrl: 'https://music-healing.prekshagupta.dev',
    caseStudy: {
      overview: 'Mobile sound therapy and frequency healing app helping users relax, meditate, and improve sleep through tailored soundscapes.',
      architectureDetails: [
        'Expo AV audio playback engine with native lock-screen media controls.',
        'Zustand lightweight store for managing sound layer volume levels and preset state.'
      ],
      performanceGains: [
        'Zero audio stutter during multi-track ambient sound mixing.',
        'Smooth lock-screen background playback with minimal battery usage.'
      ],
      lessonsLearned: 'Properly disposing unused audio buffer instances prevented memory leaks during long listening sessions.'
    }
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Discover & Plan',
    subtitle: 'Requirements & Architecture',
    description: 'Gather requirements, map user flows, and architect the folder structure and data layer upfront.',
    deliverables: ['PRD & Scope', 'Architecture Plan'],
    icon: 'Search'
  },
  {
    stepNumber: '02',
    title: 'UI/UX Design',
    subtitle: 'Figma Prototyping',
    description: 'Design responsive, accessible screens in Figma with a reusable component and design token system.',
    deliverables: ['Figma System', 'Design Tokens'],
    icon: 'Figma'
  },
  {
    stepNumber: '03',
    title: 'Frontend Development',
    subtitle: 'React & React Native',
    description: 'Build cross-platform UI with type-safe, reusable components in React and React Native (Expo).',
    deliverables: ['TypeScript Components', 'Shared UI Kit'],
    icon: 'Code2'
  },
  {
    stepNumber: '04',
    title: 'State Management',
    subtitle: 'Redux Toolkit & Zustand',
    description: 'Structure predictable global and local state with Redux Toolkit slices and lightweight Zustand stores.',
    deliverables: ['Store Architecture', 'Typed Selectors'],
    icon: 'Layers'
  },
  {
    stepNumber: '05',
    title: 'API & Backend Integration',
    subtitle: 'REST, Firebase & TanStack Query',
    description: 'Wire up REST endpoints and Firebase services, handling caching and sync with TanStack Query.',
    deliverables: ['Data Layer', 'Auth & Storage'],
    icon: 'Database'
  },
  {
    stepNumber: '06',
    title: 'Testing & QA',
    subtitle: 'Unit & Manual Testing',
    description: 'Validate business logic with unit tests and run manual QA passes across devices and screen sizes.',
    deliverables: ['Test Coverage', 'Bug-Free Flows'],
    icon: 'CheckCircle2'
  },
  {
    stepNumber: '07',
    title: 'Build & Release',
    subtitle: 'Android, iOS & Web',
    description: 'Optimize bundle size, audit WCAG compliance, then build and ship to App Store, Play Store, and web.',
    deliverables: ['Lighthouse 95+', 'Store Submission'],
    icon: 'Rocket'
  },
  {
    stepNumber: '08',
    title: 'Monitor & Iterate',
    subtitle: 'Crash Logs & Feedback',
    description: 'Track crash reports and usage analytics post-launch, then ship fixes and improvements iteratively.',
    deliverables: ['Crash Monitoring', 'Continuous Updates'],
    icon: 'Activity'
  }
];

export const AI_WORKFLOWS: AiWorkflow[] = [
  {
    title: 'Scaffold & Build',
    category: 'Engineering',
    description: 'Claude Code generates type-safe components, stores, and forms straight from a prompt.',
    practicalExample: 'Multi-step checkout form generated in minutes, not hours.',
    productivityGain: '60% faster builds',
    toolUsed: 'Claude Code'
  },
  {
    title: 'Debug & Refine',
    category: 'Development',
    description: 'Cursor AI traces stack errors to catch re-render loops and hydration bugs early.',
    practicalExample: 'Video call memory leak found and fixed in 10 minutes.',
    productivityGain: '70% faster debugging',
    toolUsed: 'Cursor AI'
  },
  {
    title: 'Review & Ship',
    category: 'Deployment',
    description: 'AI-assisted reviews trim dead code and flag bundle size or accessibility issues before release.',
    practicalExample: '400+ lines of redundant state logic removed pre-launch.',
    productivityGain: 'Leaner codebase',
    toolUsed: 'Prompt Engineering'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Siddharth Sharma',
    role: 'Senior Engineering Manager',
    company: 'Dotsquares',
    text: 'Preksha bridges design and technical execution effortlessly. Her work on our university portal delivered a 40% speedup in content delivery with clean code.',
    relationship: 'Managed Preksha directly',
    avatarSeed: 'Siddharth'
  },
  {
    id: 't2',
    name: 'Vikram Mehta',
    role: 'Tech Lead',
    company: 'Codebird Technologies',
    text: 'Preksha led frontend delivery on key web and mobile projects. Her AI-assisted workflow with Cursor and Claude allowed her team to ship features 30% faster.',
    relationship: 'Worked together on Web & Mobile platforms',
    avatarSeed: 'Vikram'
  }
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'B.Tech in Computer Science Engineering (CS)',
    institution: 'Swami Keshvanand Institute Of Technology (SKIT), Jaipur',
    duration: 'Aug 2019 – Jun 2023',
    score: 'CGPA: 9.2 / 10.0',
    highlights: ['Graduated with top academic honors (9.2 CGPA).', 'Specialized in Web Architecture, Software Engineering, and Data Structures.']
  },
  {
    degree: 'Class XII CBSE (PCM)',
    institution: 'Green Valley Public School, Bhilwara',
    duration: 'Apr 2018 – Mar 2019',
    score: 'CGPA: 8.2 / 10.0',
    highlights: ['Focus on Mathematics, Computer Science, and Physics.']
  },
  {
    degree: 'Class X CBSE',
    institution: 'Green Valley Public School, Bhilwara',
    duration: 'Apr 2016 – Mar 2017',
    score: 'CGPA: 10.0 / 10.0',
    highlights: ['Awarded Merit Certificate for a perfect 10.0 CGPA score.']
  }
];

export const CERTIFICATES_LIST: CertificateItem[] = [
  {
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    date: 'May 2026',
    description: 'Hands-on certification in agentic coding workflows using the Claude Code CLI for real-world software engineering tasks.',
    credentialUrl: 'https://verify.skilljar.com/c/2tnzd5ndgv5n'
  },
  {
    title: 'Introduction to Agent Skills',
    issuer: 'Anthropic',
    date: 'May 2026',
    description: 'Certified in core concepts for building and orchestrating AI agent skills.'
  },
  {
    title: 'Full Stack Developer',
    issuer: 'OneRoadmap',
    date: 'Jul 2025',
    description: "Passed OneRoadmap's Full Stack Developer skill certification covering end-to-end web application development.",
    credentialUrl: 'https://oneroadmap.io/skills/fs/certificate/CERT-59C5901B'
  }
];
