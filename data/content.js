// ✏️ ALL TEXT ON THE SITE LIVES HERE. Edit this file, nothing else needed.
// Content source: the preksha-gupta---portfolio reference project (src/data/portfolioData.ts + components).

export const profile = {
  name: "Preksha Gupta",
  firstName: "Preksha",
  role: "Full Stack Developer · React Developer · App Developer",
  subtitle: "AI-Integrated Development | Prompt Engineering",
  location: "Jaipur, India",
  status: "Full Stack & Mobile Engineer",
  intro:
    "Building high-performance full stack web and React Native applications with type-safe architecture and AI-assisted workflows.",
  email: "prekshag1510@gmail.com",
  phone: "+91-7425884678",
  links: {
    github: "https://github.com/guptapreksha",
    linkedin: "https://www.linkedin.com/in/prekshagupta1510/",
  },
  // Resume button is hidden in the hero until a PDF exists. To show it: put the PDF in /public
  // and un-comment the Resume button in app/page.jsx.
  resume: "/Preksha-Gupta-Resume.pdf",
};

export const stats = [
  { value: "3+", label: "Years experience" },
  { value: "5+", label: "Apps built" },
  { value: "10+", label: "Store releases" },
  { value: "10K+", label: "Users impacted" },
  { value: "50+", label: "Features built" },
];

// Scrolling strip under the hero
export const marquee = [
  "React.js", "Next.js", "Node.js", "Python", "TypeScript", "Express.js", "FastAPI", "MongoDB",
  "PostgreSQL", "React Native", "Redux Toolkit", "Tailwind CSS", "Firebase", "Docker", "Claude Code",
];

// About section: based on PrekshaGupta_FS_Resume.pdf (professional summary + technical skills)
export const about = {
  heading: "Full Stack Developer, from interface to API.",
  paragraphs: [
    "Full Stack Web Developer with 3.9+ years of experience creating responsive web applications with React, Next.js, Node.js and Python (FastAPI), plus working knowledge of React Native.",
    "Strong in REST APIs, payments, SEO, performance tuning and debugging, with hands-on CMS (WordPress, Drupal), Figma prototyping and AI-assisted development experience. A clear communicator who collaborates well with clients and teams.",
  ],
  domains: [
    {
      icon: "web",
      title: "Frontend Development",
      subtitle: "React.js · Next.js · Redux · Zustand",
      items: [
        "Building responsive web apps with React.js and Next.js, HTML5 and CSS3",
        "Managing app state with Redux and lightweight Zustand stores",
        "Turning Figma prototypes into pixel-accurate, reusable components",
        "Tuning performance and SEO: faster page loads, 90+ Lighthouse scores",
        "Building on CMS platforms: WordPress and Drupal",
      ],
    },
    {
      icon: "server",
      title: "Backend & APIs",
      subtitle: "Node.js · Express.js · FastAPI",
      items: [
        "Designing REST APIs with Node.js, Express.js and Python (FastAPI)",
        "Integrating payments (Stripe, Razorpay) and third-party APIs (Salesforce, Traveltek, Amazon Shipping)",
        "Real-time features with WebSocket / Socket.IO chat and Jitsi video calls",
        "Working with MongoDB, PostgreSQL, Firebase and Supabase",
        "Deploying web apps to production with SSL, Docker and CI/CD pipelines",
      ],
    },
    {
      icon: "mobile",
      title: "Mobile & AI-Assisted Dev",
      subtitle: "React Native · Expo · Claude Code",
      items: [
        "Building cross-platform apps with React Native, Expo, React Navigation and NativeWind",
        "Publishing apps to the App Store and Google Play",
        "Speeding up feature delivery by ~30% with AI tools (Claude, Cursor, MCP)",
        "Practicing prompt engineering for developer tooling and workflows",
        "Every AI output still goes through manual review and testing",
      ],
    },
  ],
};

export const projects = [
  {
    slug: "pet-care-ecosystem",
    title: "Pet Care Center Platform",
    kind: "Mobile & Full-Stack Platform",
    blurb:
      "Comprehensive pet-care platform featuring 3 React Native Expo mobile apps (Customer, Doctor, Groomer) and 7 web portals (Admin, Customer, Groomer, Doctor, Seller, Pharmacy, Lab-Technician).",
    stack: ["React Native (Expo Router)", "TypeScript", "TanStack Query", "Zustand", "NativeWind", "Firebase", "Razorpay", "WebSocket", "Jitsi Meet", "React Hook Form", "REST Microservices"],
    highlights: ["3 mobile apps", "7 web portals", "Video calls + live chat"],
    visual: "pets",
    // The reference listed GitHub/live links for each project, but they don't resolve (404 / no such site).
    // Add real URLs here and a link will appear in the case study.
    githubUrl: "",
    liveUrl: "",
    caseStudy: {
      overview:
        "Pet Care Center is a multi-app platform uniting healthcare, grooming, e-commerce, and lab management for pet care professionals and pet owners.",
      problem:
        "Pet owners, veterinarians, groomers, and sellers required a unified ecosystem to handle appointment bookings, telehealth consults, e-commerce, pharmacy items, and lab records.",
      solution:
        "Engineered an end-to-end pet care platform comprising 3 cross-platform React Native (Expo) mobile apps and 7 web portals, equipped with Jitsi video calls, WebSocket chat, Razorpay checkout, and TanStack Query state sync.",
      keyFeatures: [
        "Customer App: Product & pharmacy shopping, grooming/vet service bookings, Jitsi telehealth video/audio calls, and Razorpay checkout.",
        "Doctor App: Telehealth consultations, live video/audio calls, appointment calendar management, patient medical histories, and digital e-prescriptions.",
        "Groomer App: Staff-facing operations platform covering appointment scheduling, customer/pet profiles, in-app payments, promotions, and performance reports.",
        "7 Web Portals: Dedicated web portals for Admin, Customer, Groomer, Doctor, Seller, Pharmacy, and Lab-Technician for centralized operation.",
      ],
      challenges: [
        "Synchronizing real-time state and medical records across 3 mobile applications and 7 web portals.",
        "Integrating low-latency Jitsi video calls and WebSocket messaging inside Expo without bloating bundle size.",
      ],
      contribution:
        "Architected mobile application modules for Customer, Doctor, and Groomer apps, integrated Razorpay payments, Jitsi video calls, and synchronized APIs across web portals.",
      architecture: [
        "Expo Router file-based routing architecture with NativeWind styling across mobile apps.",
        "TanStack Query for asynchronous state hydration and REST microservices API caching.",
        "Firebase Authentication with Google & Facebook social sign-in and crash logging.",
      ],
      results: [
        "30% faster checkout completion rate with Razorpay integration.",
        "Sub-second real-time consultation chat delivery over WebSockets.",
      ],
      lessons:
        "Modularizing video call native modules ensured smooth performance and rapid startup across iOS and Android.",
    },
  },
  {
    slug: "ecommerce-shopping-platform",
    title: "E-Commerce Shopping Platform",
    kind: "Web & E-Commerce",
    blurb:
      "High-conversion web shopping platform with instant debounced search, dynamic cart management, coupon system, wishlist, and address autocompletion.",
    stack: ["React.js", "Redux Toolkit", "TypeScript", "Tailwind CSS", "Google Maps API", "Razorpay", "REST API"],
    highlights: ["Instant search", "Maps address autocomplete", "Razorpay checkout"],
    visual: "shop",
    githubUrl: "",
    liveUrl: "",
    caseStudy: {
      overview:
        "Modern e-commerce shopping platform optimized for performance, conversion, and effortless user experience.",
      problem:
        "E-commerce customers experienced friction during product filtering, cart updating, and checkout verification on mobile and web browsers.",
      solution:
        "Developed a high-performance single-page e-commerce web application featuring instant debounced search, Redux Toolkit state slice, Google Maps location API, and dynamic payment processing.",
      keyFeatures: [
        "Instant debounced product search and multi-category filtering.",
        "Dynamic shopping cart and wishlist management with optimistic UI updates.",
        "Address autocompletion and location verification via Google Maps API.",
        "Streamlined multi-step checkout with integrated payment gateway.",
      ],
      challenges: [
        "Optimizing high-frequency cart re-renders during quantity updates.",
        "Ensuring accurate address validation and smooth payment gateway checkout.",
      ],
      contribution:
        "Engineered cart & wishlist state managers, built instant search autocomplete filters, and designed responsive web UI layouts.",
      architecture: [
        "Redux Toolkit slice architecture for predictable cart state updates.",
        "Google Maps JavaScript API for address autocompletion and location geocoding.",
      ],
      results: [
        "35% growth in platform user engagement.",
        "30% reduction in checkout drop-off rates.",
      ],
      lessons:
        "Optimistic UI updates during cart modifications created a noticeably snappy shopping experience.",
    },
  },
  {
    slug: "react-native-music-healing",
    title: "Sound Therapy & Music Healing App",
    kind: "Mobile & Audio Tech",
    blurb:
      "Cross-platform sound therapy and frequency audio mobile app featuring binaural beats, ambient sound mixer, background playback, and custom sleep timers.",
    stack: ["React Native (Expo)", "TypeScript", "Expo AV", "Zustand", "NativeWind", "Framer Motion", "AsyncStorage"],
    highlights: ["Background playback", "Multi-track mixer", "Sleep timers"],
    visual: "music",
    githubUrl: "",
    liveUrl: "",
    caseStudy: {
      overview:
        "Mobile sound therapy and frequency healing app helping users relax, meditate, and improve sleep through tailored soundscapes.",
      problem:
        "Users seeking audio meditation and sound frequency therapy lacked an offline-capable mobile app with background playback controls and custom audio soundscape mixing.",
      solution:
        "Engineered a React Native (Expo) sound healing app featuring persistent background audio playback, multi-track sound mixing, customizable sleep timers, and curated audio tracks.",
      keyFeatures: [
        "High-quality audio streaming and offline playback with Expo AV audio engine.",
        "Background audio control allowing play/pause and track skipping while screen is locked.",
        "Interactive multi-track sound frequency & ambient sound mixer (binaural beats, rain, white noise).",
        "Customizable sleep timers, session streaks, and favorite soundscape presets.",
      ],
      challenges: [
        "Maintaining persistent audio playback when switching apps or locking device screen.",
        "Optimizing multi-track audio buffer synchronization without audio glitches or memory leaks.",
      ],
      contribution:
        "Built Expo AV audio engine wrapper, background audio lifecycle hooks, interactive sound mixer UI, and local preset storage with Zustand.",
      architecture: [
        "Expo AV audio playback engine with native lock-screen media controls.",
        "Zustand lightweight store for managing sound layer volume levels and preset state.",
      ],
      results: [
        "Zero audio stutter during multi-track ambient sound mixing.",
        "Smooth lock-screen background playback with minimal battery usage.",
      ],
      lessons:
        "Properly disposing unused audio buffer instances prevented memory leaks during long listening sessions.",
    },
  },
];

// `hl: true` marked core skills; all pills now render the same, so the flag is no longer used
export const skills = [
  {
    group: "Languages",
    description: "Core programming languages spanning web, backend, and native mobile development",
    items: [
      { name: "JavaScript (ES6+)", hl: true }, { name: "TypeScript", hl: true }, { name: "Python", hl: true },
      { name: "Java" }, { name: "Kotlin" }, { name: "Swift" }, { name: "C++" },
    ],
  },
  {
    group: "Frontend & Mobile",
    description: "Cross-platform mobile apps and modern, type-safe web UI architectures",
    items: [
      { name: "React.js", hl: true }, { name: "React Native", hl: true }, { name: "Expo Router", hl: true },
      { name: "Redux Toolkit", hl: true }, { name: "Zustand", hl: true }, { name: "React Navigation" },
      { name: "Tailwind CSS", hl: true }, { name: "NativeWind" }, { name: "TanStack Query" }, { name: "Figma to Code" },
    ],
  },
  {
    group: "Backend & APIs",
    description: "REST/GraphQL services, real-time communication, and microservice integration",
    items: [
      { name: "Node.js", hl: true }, { name: "Express.js", hl: true }, { name: "FastAPI", hl: true },
      { name: "REST APIs", hl: true }, { name: "Microservices" }, { name: "GraphQL (basics)" },
      { name: "Webhooks" }, { name: "Socket.IO" },
    ],
  },
  {
    group: "Data & Cloud",
    description: "Relational databases, BaaS platforms, and containerized deployments",
    items: [
      { name: "PostgreSQL", hl: true }, { name: "SQL", hl: true }, { name: "Firebase", hl: true },
      { name: "Supabase" }, { name: "Docker" },
    ],
  },
  {
    group: "CI/CD & Developer Tooling",
    description: "Version control, automated pipelines, and release management tooling",
    items: [
      { name: "Git", hl: true }, { name: "GitHub", hl: true }, { name: "GitHub Actions" }, { name: "GitLab" },
      { name: "CI/CD Pipeline Design" }, { name: "Jira" }, { name: "Postman", hl: true },
      { name: "App Store Connect" }, { name: "Play Console" }, { name: "Android Studio / Xcode" },
    ],
  },
  {
    group: "Testing & Quality",
    description: "Automated testing and code quality practices for reliable releases",
    items: [
      { name: "Jest", hl: true }, { name: "RN Testing Library" }, { name: "Code Reviews", hl: true },
      { name: "Clean Code Practices" },
    ],
  },
  {
    group: "Methodologies & AI Tools",
    description: "Agile execution, computer-science fundamentals, and AI-assisted development",
    items: [
      { name: "Agile / Scrum", hl: true }, { name: "Sprint Planning" }, { name: "DSA" }, { name: "OOPS" },
      { name: "Claude Code", hl: true }, { name: "Cursor AI", hl: true }, { name: "Prompt Engineering", hl: true },
    ],
  },
];

// Source: PrekshaGupta_FS_Resume.pdf (Experience). Wrap words in **double stars** to show them bold.
// start/end ("YYYY-MM", end: null = present) are used to show the duration, e.g. "1 yr 5 mos".
export const experience = [
  {
    company: "Dotsquares",
    role: "Associate Programmer",
    period: "Aug 2025 – Present",
    start: "2025-08",
    end: null,
    place: "Jaipur",
    summary: "Building full stack web platforms and React Native apps for international clients, from booking systems to multi-portal marketplaces.",
    points: [
      "Built **SolmarVillas** (Drupal, React), a villa-booking platform showing amenities, live availability and pricing from the Traveltek API.",
      "Added an adjoining-villas feature for large groups, routing inquiries to the Solmar team through the Salesforce API.",
      "Revamped the **Blue Sky Peptide** Next.js e-commerce site, improving page-load speed by **~30%** and organic traffic by **~25%**.",
      "Developed **Pet Emporio**, a pet-care marketplace with **7** role-based Next.js portals and **3** React Native apps (customer, doctor, groomer), plus chat (WebSocket) and video consultations (Jitsi).",
      "Created **ShopperBeats**, a multivendor e-commerce website with an admin panel, Stripe payments and order tracking through Amazon Shipping APIs.",
      "Deployed web apps to production with SSL, integrating FastAPI, Razorpay and Firebase Authentication; published 3 apps to the App Store and Google Play.",
      "Accelerated feature delivery by **~30%** using AI tools (Claude, Cursor, MCP).",
    ],
    projects: ["SolmarVillas", "Blue Sky Peptide", "Pet Emporio", "ShopperBeats"],
    metrics: [
      { label: "Faster page loads", value: "~30%" },
      { label: "Organic traffic", value: "+25%" },
      { label: "Faster delivery with AI", value: "~30%" },
      { label: "Apps published", value: "3" },
    ],
    tech: ["Next.js", "React", "React Native", "Drupal", "FastAPI", "WebSocket", "Jitsi", "Stripe", "Razorpay", "Firebase Auth", "Salesforce API", "Traveltek API", "Amazon Shipping API", "Claude / Cursor"],
  },
  {
    company: "Codebird Technologies",
    role: "Frontend Developer",
    period: "Mar 2024 – Jun 2025",
    start: "2024-03",
    end: "2025-06",
    place: "Jaipur",
    summary: "Owned client projects end to end, from Figma mockups and React builds to a React Native app with its own Node.js backend.",
    points: [
      "Launched a Telegram tap-to-earn game in React with referrals, a leaderboard and daily rewards, lifting retention by **~35%**.",
      "Mocked up the **MyLocat** website in Figma and built it in React, scoring **90+ on Lighthouse**.",
      "Engineered **Peace Mind Music** for artist Phil Barlow: a React Native playlist app with a Node.js and MongoDB backend, plus a WordPress landing page linking to both app stores.",
      "Handled client communication and delivered projects from planning to launch.",
    ],
    projects: ["Telegram Tap-to-Earn Game", "MyLocat", "Peace Mind Music"],
    metrics: [
      { label: "User retention", value: "+35%" },
      { label: "Lighthouse score", value: "90+" },
    ],
    tech: ["React", "React Native", "Node.js", "MongoDB", "Figma", "WordPress", "Telegram Mini App"],
  },
  {
    company: "Hidden Talent",
    role: "Junior Software Developer",
    period: "Jan 2023 – Feb 2024",
    start: "2023-01",
    end: "2024-02",
    place: "Bhilwara",
    summary: "Started my professional journey building responsive web pages and mobile screens alongside senior developers.",
    points: [
      "Developed **8+** responsive pages in React.js and mobile screens in React Native.",
      "Fixed **20+** critical bugs and integrated REST APIs across web and mobile apps.",
      "Crafted **10+** reusable Figma layouts, cutting designer-to-developer handoff time by **~30%**.",
      "Collaborated with senior developers across **10+** sprints on peer reviews and debugging.",
    ],
    metrics: [
      { label: "Responsive pages", value: "8+" },
      { label: "Critical bugs fixed", value: "20+" },
      { label: "Faster design handoff", value: "~30%" },
      { label: "Sprints delivered", value: "10+" },
    ],
    tech: ["React.js", "React Native", "REST APIs", "Figma", "Git"],
  },
];

export const process = {
  heading: "From first requirement to production release.",
  lead: "The step-by-step process behind every build.",
  // icon: a lucide-react icon name, mapped in components/StepSlider.jsx
  steps: [
    { icon: "Target", title: "Idea & Requirements", subtitle: "Discovery", text: "Gathering requirements and mapping user flows for the web app, mobile app and admin side." },
    { icon: "PenTool", title: "UI/UX Design", subtitle: "Figma", text: "Designing responsive screens and reusable components as clickable Figma prototypes." },
    { icon: "Network", title: "Architecture & Planning", subtitle: "Structure & Data Flow", text: "Planning folder structure, data models and API contracts before writing code." },
    { icon: "GitCommitHorizontal", title: "Project Setup & Version Control", subtitle: "Git, GitHub & GitLab", text: "Setting up the repo, branching strategy and code reviews from day one." },
    { icon: "Database", title: "Database & Backend Services", subtitle: "MongoDB, PostgreSQL & Firebase", text: "Modelling data and wiring up MongoDB, PostgreSQL, Firebase or Supabase." },
    { icon: "Server", title: "API Development", subtitle: "Node.js, Express & FastAPI", text: "Designing REST and GraphQL APIs with authentication and validation." },
    { icon: "Globe", title: "Web Development", subtitle: "React & Next.js", text: "Building fast, SEO-friendly web apps, portals and admin dashboards." },
    { icon: "Smartphone", title: "Mobile App Development", subtitle: "React Native & Expo", text: "Building cross-platform Android and iOS apps from a shared codebase." },
    { icon: "Layers", title: "State Management", subtitle: "Redux Toolkit & Zustand", text: "Structuring predictable global and local state across web and mobile." },
    { icon: "CreditCard", title: "Payments & Integrations", subtitle: "Stripe, Razorpay & Webhooks", text: "Integrating payments, third-party APIs, real-time chat (Socket.IO) and video calls." },
    { icon: "CircleCheck", title: "Testing & QA", subtitle: "Jest & RN Testing Library", text: "Unit tests for business logic plus manual QA across devices and screen sizes." },
    { icon: "RefreshCw", title: "CI/CD Pipeline", subtitle: "GitHub Actions & GitLab CI", text: "Automated builds, tests and deployments on every merge." },
    { icon: "Gauge", title: "Performance & SEO", subtitle: "Lighthouse 90+", text: "Optimising load speed, bundle size and SEO for better rankings and UX." },
    { icon: "CloudUpload", title: "Web Deployment", subtitle: "Docker, Vercel & SSL", text: "Containerising and deploying web apps and APIs to production with SSL." },
    { icon: "Package", title: "App Store Release", subtitle: "App Store Connect & Play Console", text: "Building signed releases and managing App Store and Play Store reviews." },
    { icon: "Activity", title: "Monitoring & Updates", subtitle: "Feedback & Iteration", text: "Tracking crashes and usage after launch, then shipping fixes and improvements." },
  ],
};

export const aiWorkflow = {
  heading: "My AI workflow.",
  lead: "From first prompt to production: how AI tools speed up each stage.",
  items: [
    { title: "Scaffold & Build", category: "Engineering", text: "Claude Code generates type-safe components, stores, and forms straight from a prompt.", example: "Multi-step checkout form generated in minutes, not hours.", gain: "60% faster builds", tool: "Claude Code" },
    { title: "Debug & Refine", category: "Development", text: "Cursor AI traces stack errors to catch re-render loops and hydration bugs early.", example: "Video call memory leak found and fixed in 10 minutes.", gain: "70% faster debugging", tool: "Cursor AI" },
    { title: "Review & Ship", category: "Deployment", text: "AI-assisted reviews trim dead code and flag bundle size or accessibility issues before release.", example: "400+ lines of redundant state logic removed pre-launch.", gain: "Leaner codebase", tool: "Prompt Engineering" },
  ],
};

export const education = [
  {
    degree: "B.Tech in Computer Science Engineering (CS)",
    institution: "Swami Keshvanand Institute Of Technology (SKIT), Jaipur",
    period: "Aug 2019 – Jun 2023",
    score: "CGPA: 9.2 / 10.0",
    highlights: ["Graduated with top academic honors (9.2 CGPA).", "Specialized in Web Architecture, Software Engineering, and Data Structures."],
  },
  {
    degree: "Class XII CBSE (PCM)",
    institution: "Green Valley Public School, Bhilwara",
    period: "Apr 2018 – Mar 2019",
    score: "CGPA: 8.2 / 10.0",
    highlights: ["Focus on Mathematics, Computer Science, and Physics."],
  },
  {
    degree: "Class X CBSE",
    institution: "Green Valley Public School, Bhilwara",
    period: "Apr 2016 – Mar 2017",
    score: "CGPA: 10.0 / 10.0",
    highlights: ["Awarded Merit Certificate for a perfect 10.0 CGPA score."],
  },
];

// Certificate photos live in public/certificates/ (originals in /certificates).
export const certificates = [
  {
    title: "Full Stack Developer",
    issuer: "OneRoadmap",
    date: "Jul 2025",
    text: "Passed OneRoadmap's skill certification test covering end-to-end web development, from interface to API.",
    tags: ["Frontend", "Backend & APIs", "Databases", "Web Architecture"],
    image: "/certificates/full-stack-developer.jpg",
    url: "https://oneroadmap.io/skills/fs/certificate/CERT-59C5901B",
  },
  {
    title: "Claude Code in Action",
    issuer: "Anthropic",
    date: "May 2026",
    text: "Learned AI-assisted development workflows, agentic coding with the Claude Code CLI, and improving developer productivity.",
    tags: ["AI-Assisted Dev", "Agentic Coding", "Claude Code", "Developer Productivity"],
    image: "/certificates/claude-code-in-action.jpg",
    url: "https://verify.skilljar.com/c/2tnzd5ndgv5n",
  },
  {
    title: "Claude with the Anthropic API",
    issuer: "Anthropic",
    date: "May 2026",
    text: "Building AI features with the Anthropic API: prompting, tool use and integrating Claude into real applications.",
    tags: ["Anthropic API", "Prompt Engineering", "Tool Use", "AI Integration"],
    image: "/certificates/claude-anthropic-api.jpg",
    url: "https://verify.skilljar.com/c/uc2eo9ebx6v2",
  },
  {
    title: "Introduction to Model Context Protocol",
    issuer: "Anthropic",
    date: "May 2026",
    text: "Connecting AI models to external tools and data sources by building MCP servers and clients.",
    tags: ["MCP", "MCP Servers", "Tool Integration", "AI Workflows"],
    image: "/certificates/intro-to-mcp.jpg",
    url: "https://verify.skilljar.com/c/m79s4ns6gcuy",
  },
];

// The contact heading ("Let's build something together.") is in app/page.jsx so "together" can be italic.
export const contact = {
  lead: "I'm always open to discussing new full stack web and mobile app projects, full-time roles, or opportunities to be part of your vision. Feel free to reach out!",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#process", label: "Process" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];
