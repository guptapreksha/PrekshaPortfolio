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

// platform: "web" shows a globe icon, "mobile" a phone icon. features = the short list on the card.
// Project cards in the Work section + their "Case study" popups.
// Sources: PrekshaGupta_FS_Resume.pdf; Scott Stonebridge from scottstonebridge.com and its store listings.
// Case-study sections challenges / architecture / results / lessons are optional: leave one out and it isn't shown.
// Links: liveUrl (website), appStoreUrl, playStoreUrl, githubUrl show as buttons in the case study when filled in.
export const projects = [
  {
    slug: "pet-emporio",
    title: "Pet Emporio",
    kind: "Full Stack Marketplace · Web & Mobile",
    blurb:
      "A pet-care marketplace with 7 role-based Next.js portals and 3 React Native apps (customer, doctor, groomer), plus real-time chat and video consultations.",
    stack: ["Next.js", "React Native", "Expo", "TypeScript", "WebSocket", "Jitsi", "REST APIs"],
    platform: "web",
    features: [
      "7 role-based web portals (admin, seller, doctor and more)",
      "3 React Native apps: customer, doctor, groomer",
      "Real-time chat with WebSocket",
      "Video consultations with Jitsi",
    ],
    caseStudy: {
      overview:
        "Pet Emporio brings pet owners, vets, groomers and sellers into one marketplace: shopping, grooming and vet bookings, and online consultations across web and mobile.",
      problem:
        "Each type of user (customers, doctors, groomers, sellers and admins) needed its own tools, but all of them had to work on the same bookings, orders and records.",
      solution:
        "Built a role-based platform: 7 Next.js portals for every user type and 3 React Native apps for customers, doctors and groomers, connected to shared APIs with WebSocket chat and Jitsi video calls.",
      keyFeatures: [
        "Customer app: shop products, book grooming and vet appointments, chat and video-call with doctors.",
        "Doctor app: manage appointments and run video consultations with pet owners.",
        "Groomer app: handle bookings, customers and their pets day to day.",
        "7 role-based Next.js web portals so every user type has a dedicated dashboard.",
      ],
      challenges: [
        "Keeping bookings, chats and records in sync across 3 mobile apps and 7 web portals.",
        "Adding real-time chat (WebSocket) and video consultations (Jitsi) into the React Native apps.",
      ],
      contribution:
        "Developed the Next.js portals and React Native apps, and integrated WebSocket chat and Jitsi video consultations.",
    },
  },
  {
    slug: "solmar-villas",
    title: "SolmarVillas",
    kind: "Booking Platform · Web",
    blurb:
      "A villa-booking platform built with Drupal and React, showing amenities, live availability and pricing from the Traveltek API, with group enquiries routed through Salesforce.",
    stack: ["React", "Drupal", "Traveltek API", "Salesforce API", "REST APIs"],
    platform: "web",
    features: [
      "Live availability & pricing via Traveltek API",
      "Villa amenities, photos and details",
      "Adjoining villas for large groups",
      "Group enquiries routed through Salesforce",
    ],
    caseStudy: {
      overview:
        "SolmarVillas is a holiday villa-booking platform where guests browse villas, check amenities and see real-time availability and prices before booking.",
      problem:
        "Guests needed accurate, up-to-date availability and pricing, and large groups had no easy way to ask about booking several villas next to each other.",
      solution:
        "Built the platform with Drupal and React, pulling live availability and pricing from the Traveltek API, and added an adjoining-villas feature that sends group enquiries straight to the Solmar team through the Salesforce API.",
      keyFeatures: [
        "Villa pages with amenities, photos, live availability and pricing.",
        "Real-time data from the Traveltek API, so prices and dates are always current.",
        "Adjoining-villas feature for large groups booking neighbouring villas.",
        "Group enquiries routed to the Solmar team through the Salesforce API.",
      ],
      contribution:
        "Built the villa-booking experience in React on Drupal, integrated the Traveltek API, and developed the adjoining-villas feature with its Salesforce integration.",
    },
  },
  {
    slug: "shopperbeats",
    title: "ShopperBeats",
    kind: "Multivendor E-Commerce · Web",
    blurb:
      "A multivendor e-commerce website with an admin panel, Stripe payments and order tracking through Amazon Shipping APIs.",
    stack: ["React", "Node.js", "Stripe", "Amazon Shipping API", "REST APIs"],
    platform: "web",
    features: [
      "Multivendor product catalogue",
      "Admin panel for vendors and orders",
      "Secure Stripe checkout",
      "Order tracking via Amazon Shipping APIs",
    ],
    caseStudy: {
      overview:
        "ShopperBeats is a multivendor marketplace where several sellers list products in one store, and customers pay securely and track their orders.",
      problem:
        "The business needed one store for many vendors, with secure payments, shipment tracking and a way for admins to manage it all.",
      solution:
        "Built a multivendor e-commerce website with an admin panel, Stripe payments and order tracking powered by Amazon Shipping APIs.",
      keyFeatures: [
        "Multivendor catalogue: several sellers listing products in one store.",
        "Admin panel to manage vendors, products and orders.",
        "Secure checkout with Stripe payments.",
        "Order tracking through Amazon Shipping APIs.",
      ],
      contribution:
        "Created the storefront and admin panel, and integrated Stripe payments and Amazon Shipping order tracking.",
    },
  },
  {
    slug: "blue-sky-peptide",
    title: "Blue Sky Peptide",
    kind: "E-Commerce Revamp · Next.js",
    blurb:
      "A full revamp of the Blue Sky Peptide e-commerce site in Next.js, improving page-load speed by ~30% and organic traffic by ~25%.",
    stack: ["Next.js", "React", "SEO", "Performance Optimisation"],
    platform: "web",
    features: [
      "Next.js storefront rebuild",
      "~30% faster page loads",
      "~25% more organic traffic",
      "SEO across product and content pages",
    ],
    caseStudy: {
      overview:
        "Blue Sky Peptide is an online store. I revamped the site in Next.js to make it faster and easier to find in search.",
      problem:
        "Slow pages were hurting the shopping experience and holding back search rankings.",
      solution:
        "Rebuilt the storefront in Next.js with a focus on page speed and SEO, so pages load faster and rank better.",
      keyFeatures: [
        "Next.js storefront rebuilt for speed.",
        "SEO improvements across product and content pages.",
        "Faster page loads on desktop and mobile.",
      ],
      results: [
        "~30% faster page-load speed.",
        "~25% more organic traffic.",
      ],
      contribution:
        "Led the Next.js revamp, focusing on performance tuning and SEO.",
    },
  },
  {
    slug: "scott-stonebridge-app",
    title: "Scott Stonebridge Psychic",
    kind: "Mobile App · iOS & Android",
    blurb:
      "The official Scott Stonebridge app, “Psychic Guidance In Your Pocket”: readings, meditations, updates and exclusive content from the UK psychic medium, built in React Native.",
    stack: ["React Native", "iOS", "Android", "REST APIs"],
    platform: "mobile",
    features: [
      "Browse and book psychic readings",
      "Guided meditations",
      "Updates and exclusive content",
      "Released on iOS and Android",
    ],
    appStoreUrl: "https://apps.apple.com/us/app/scott-stonebridge-psychic/id6766878822",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.scottsstoneapp",
    caseStudy: {
      overview:
        "The Scott Stonebridge app brings the UK psychic medium's readings, meditations, updates and exclusive content to iPhone and Android.",
      problem:
        "Scott's clients book readings and listen to meditations through his website. They needed a simple way to do it from their phone, anytime and anywhere.",
      solution:
        "Built a cross-platform React Native app that puts readings, meditations, updates and exclusive content in one place, released on both the App Store and Google Play.",
      keyFeatures: [
        "Browse and book psychic readings.",
        "Listen to guided meditations.",
        "Latest updates and exclusive content from Scott.",
        "One codebase for iOS and Android.",
      ],
      contribution:
        "Developed the React Native app and released it to the App Store and Google Play.",
    },
  },
  {
    slug: "peace-mind-music",
    title: "Peace Mind Music",
    kind: "Mobile App · React Native + Node.js",
    blurb:
      "A React Native playlist app for artist Phil Barlow, with a Node.js and MongoDB backend and a WordPress landing page linking to both app stores.",
    stack: ["React Native", "Node.js", "MongoDB", "WordPress"],
    platform: "mobile",
    features: [
      "Playlists of the artist's music",
      "Node.js + MongoDB backend",
      "WordPress landing page",
      "Links to both app stores",
    ],
    caseStudy: {
      overview:
        "Peace Mind Music is a playlist app for artist Phil Barlow, letting listeners stream and enjoy his music on their phones.",
      problem:
        "The artist needed his own app for fans to listen to his music, plus a website to point people to it.",
      solution:
        "Engineered a React Native playlist app backed by a Node.js and MongoDB API, and a WordPress landing page linking to both app stores.",
      keyFeatures: [
        "Playlists of the artist's music in a React Native app.",
        "Node.js and MongoDB backend for tracks and playlists.",
        "WordPress landing page linking to the App Store and Google Play.",
      ],
      contribution:
        "Built the React Native app, the Node.js and MongoDB backend, and the WordPress landing page.",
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
