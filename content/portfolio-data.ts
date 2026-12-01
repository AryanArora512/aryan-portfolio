export const profileConfig = {
  name: "Aryan Arora",
  role: "Software Engineer | Flutter & Full-Stack Developer",
  shortRole: "Software Engineer",
  experience: "3 Years",
  experienceLabel: "3 Years of Professional Experience",
  location: "Jaipur, Rajasthan, India",
  shortLocation: "Jaipur, India",
  timezone: "IST (UTC+5:30)",
  availability: "Open to Full-Time & Freelance",
  email: "aroraaryan512@gmail.com",
  github: "https://github.com/AryanArora512",
  linkedin: "https://www.linkedin.com/in/aryan-arora-4615b21ab/",
  resumePath: "/resume.pdf",
  resumeFileName: "Aryan_Arora_Resume.pdf",
  siteUrl: "https://aryan-arora-dev.vercel.app",
};

export type NavLink = {
  id: string;
  label: string;
  href: string;
};

export const navigationLinks: NavLink[] = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export type CapabilityArea = {
  index: string;
  title: string;
  subtitle: string;
  whatIBuild: string;
  problemSolved: string;
  examples: string[];
  technologies: string[];
};

export const capabilityAreas: CapabilityArea[] = [
  {
    index: "01",
    title: "Mobile Applications",
    subtitle: "Cross-Platform Flutter & Native Integrations",
    whatIBuild:
      "Production Android and iOS applications with clean state management, offline-capable storage, real-time messaging, maps, and payments.",
    problemSolved:
      "Eliminated network drop failures and UI jank in field workflows through local-first data caching, proper stream lifecycle disposal, and modular feature architecture.",
    examples: [
      "Enterprise HRMS Mobile App",
      "UncleLau (Customer, Technician & Partner Apps)",
      "Sulaimania",
    ],
    technologies: ["Flutter", "Dart", "Android", "iOS", "Firebase", "Riverpod", "GetX", "BLoC"],
  },
  {
    index: "02",
    title: "Backend Systems",
    subtitle: "APIs, Relational Data & Access Control",
    whatIBuild:
      "Scalable REST APIs, real-time WebSocket services, role-based authentication layers, and normalized PostgreSQL and MySQL schemas.",
    problemSolved:
      "Prevented permission bypasses and data inconsistencies by enforcing RBAC at both dependency middleware and database service layers with strict schema contracts.",
    examples: [
      "Enterprise HRMS API & Payroll Engine",
      "OzRabas Multi-Portal Backend",
      "Rapidus Share Signaling Server",
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL", "REST APIs", "JWT + RBAC", "SQLAlchemy", "WebSockets"],
  },
  {
    index: "03",
    title: "Web Applications",
    subtitle: "Admin Dashboards, Portals & Product Frontends",
    whatIBuild:
      "Responsive React and Next.js web applications, operational admin consoles, customer portals, and type-safe frontend architectures.",
    problemSolved:
      "Replaced fragmented spreadsheets and manual operations with unified web dashboards featuring clean role-scoped workflows and server-rendered performance.",
    examples: [
      "Enterprise HRMS Admin Dashboard",
      "OzRabas CRM & Customer Portal",
      "Rapidus Share Web Client",
    ],
    technologies: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    index: "04",
    title: "AI-Powered Products",
    subtitle: "Structured LLM Pipelines & Integrations",
    whatIBuild:
      "Production AI features combining OpenAI and Gemini APIs, function calling, retrieval-augmented generation (RAG), and Pydantic schema validation.",
    problemSolved:
      "Eliminated malformed LLM JSON outputs breaking downstream pipelines by enforcing function-calling schemas, multi-step clarification, and Pydantic validation.",
    examples: [
      "OzRabas AI Itinerary Engine",
      "Server-side PDF Proposal Pipeline",
    ],
    technologies: ["OpenAI API", "Gemini API", "RAG", "Function Calling", "Pydantic"],
  },
];

export type SkillItem = {
  name: string;
  note: string;
};

export type SkillGroup = {
  id: string;
  index: string;
  title: string;
  whatIBuild: string;
  usageContext: string;
  items: SkillItem[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "mobile",
    index: "01",
    title: "Mobile Development",
    whatIBuild:
      "Cross-platform iOS and Android apps engineered for responsive UI, offline resilience, real-time sync, and store release stability.",
    usageContext: "Shipped 4 client apps to Google Play and production enterprise workforce apps.",
    items: [
      { name: "Flutter", note: "Cross-platform mobile UI & custom libraries" },
      { name: "Dart", note: "Strongly-typed app logic & async streams" },
      { name: "Android", note: "Play Store builds, permissions & native channels" },
      { name: "iOS", note: "Cross-platform builds & adaptive Cupertino UX" },
      { name: "Riverpod", note: "Testable reactive state & dependency injection" },
      { name: "GetX", note: "Lightweight routing & controller state" },
      { name: "BLoC", note: "Predictable event-driven feature architecture" },
      { name: "Firebase", note: "Auth, Firestore, FCM push & cloud storage" },
    ],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend Development",
    whatIBuild:
      "Maintainable APIs, authentication pipelines, relational data models, and low-latency realtime communication layers.",
    usageContext: "Powering multi-portal SaaS backends, enterprise HRMS payroll, and live signaling.",
    items: [
      { name: "Python", note: "Async backend services & validation tooling" },
      { name: "FastAPI", note: "High-concurrency REST APIs & dependency injection" },
      { name: "REST APIs", note: "Versioned contracts & OpenAPI documentation" },
      { name: "JWT Authentication", note: "Access/refresh rotation & RBAC guards" },
      { name: "PostgreSQL", note: "Normalized relational schemas & JSONB storage" },
      { name: "MySQL", note: "Structured transactional application data" },
      { name: "SQLite", note: "Local-first mobile persistence & offline caching" },
      { name: "SQLAlchemy", note: "Typed ORM models, joins & migrations" },
      { name: "WebSockets", note: "Bidirectional chat, tracking & signaling" },
    ],
  },
  {
    id: "web",
    index: "03",
    title: "Web Development",
    whatIBuild:
      "Server-rendered marketing and product apps, operational CRM consoles, and interactive web workflows.",
    usageContext: "Built multi-portal travel CRMs, HRMS admin dashboards, and P2P web apps.",
    items: [
      { name: "React", note: "Component systems & interactive operational UIs" },
      { name: "Next.js", note: "App Router SSR, SEO metadata & API routes" },
      { name: "TypeScript", note: "End-to-end type safety across UI & APIs" },
      { name: "JavaScript", note: "Browser APIs, WebRTC & DOM performance" },
      { name: "Tailwind CSS", note: "Token-driven responsive design systems" },
    ],
  },
  {
    id: "ai",
    index: "04",
    title: "AI Engineering",
    whatIBuild:
      "Reliable AI workflows where model outputs are constrained, validated, and integrated directly into product databases and documents.",
    usageContext: "Automated multi-day itinerary generation feeding downstream PDF rendering.",
    items: [
      { name: "OpenAI API", note: "Function calling & structured completions" },
      { name: "Gemini API", note: "Multimodal & fast inference integrations" },
      { name: "Prompt Engineering", note: "Multi-step clarification & context control" },
      { name: "Function Calling", note: "Deterministic tool & schema invocation" },
      { name: "RAG", note: "Grounded retrieval for domain-specific context" },
      { name: "Structured Output Validation", note: "Eliminating malformed JSON at runtime" },
      { name: "Pydantic", note: "Strict Python runtime schema enforcement" },
    ],
  },
  {
    id: "cloud",
    index: "05",
    title: "Cloud & DevOps",
    whatIBuild:
      "Reproducible container deployments, object storage fallbacks, reverse proxies, and disciplined Git workflows.",
    usageContext: "Self-contained Docker Compose stacks and edge object storage in production.",
    items: [
      { name: "Docker", note: "Containerized FastAPI & web services" },
      { name: "Docker Compose", note: "Multi-service client-operable deployments" },
      { name: "Cloudflare R2", note: "Zero-egress presigned file storage fallback" },
      { name: "Vercel", note: "Next.js edge hosting & preview workflows" },
      { name: "Render", note: "Managed backend service hosting" },
      { name: "Railway", note: "Rapid database & service provisioning" },
      { name: "Linux", note: "VM administration, process & log inspection" },
      { name: "Nginx", note: "Reverse proxy routing & TLS termination" },
      { name: "Git and GitHub", note: "Branching workflows, code review & CI" },
    ],
  },
];

export type ProjectCategory = "Mobile" | "Full-Stack" | "AI" | "Realtime";

export type FeaturedProjectItem = {
  slug: string;
  title: string;
  subtitle: string;
  statusLabel: "Production · Client Work" | "Client Work" | "Personal Project";
  availabilityNote: string;
  categories: ProjectCategory[];
  featured?: boolean;
  summary: string;
  details: string[];
  stack: string[];
  contribution: string;
  previewType: "hrms" | "ozrabas" | "rapidus" | "unclelau" | "spark" | "sulaimania" | "gymshark";
};

export const featuredProjects: FeaturedProjectItem[] = [
  {
    slug: "enterprise-hrms",
    title: "Enterprise HRMS",
    subtitle: "Workforce, Attendance, Leave & Payroll System",
    statusLabel: "Production · Client Work",
    availabilityNote: "Private client production system",
    categories: ["Full-Stack", "Mobile"],
    featured: true,
    summary:
      "End-to-end workforce management system replacing spreadsheets for 200+ employees across a React admin dashboard, Flutter mobile client, FastAPI backend, and PostgreSQL database deployed via Docker Compose.",
    details: [
      "Employee management, attendance tracking, and leave approval workflows",
      "Edge-case-tested payroll calculation modules with multi-rate & mid-month join rules",
      "React web admin dashboard paired with offline-capable Flutter mobile application",
      "JWT authentication with refresh rotation and defense-in-depth RBAC",
    ],
    stack: ["React", "Flutter", "FastAPI", "PostgreSQL", "Docker", "JWT", "RBAC"],
    contribution:
      "Sole engineer owning database schema, FastAPI APIs, React dashboard, Flutter app, and Docker deployment.",
    previewType: "hrms",
  },
  {
    slug: "ozrabas",
    title: "OzRabas — AI Travel Platform",
    subtitle: "CRM, Customer & Admin Portals with AI Itinerary Engine",
    statusLabel: "Client Work",
    availabilityNote: "Private B2B client platform",
    categories: ["AI", "Full-Stack"],
    summary:
      "Multi-portal B2B luxury travel platform combining CRM operations, customer and admin portals, structured AI itinerary generation, and server-side branded PDF proposals.",
    details: [
      "CRM, customer portal, and admin portal sharing a unified FastAPI backend",
      "AI itinerary generation powered by OpenAI function calling",
      "Strict Pydantic validation and PostgreSQL JSONB persistence",
      "Server-side PDF generation for pixel-accurate travel proposals",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "OpenAI", "Pydantic"],
    contribution:
      "Engineered full-stack portals, AI prompt orchestration, Pydantic validation, and server-side PDF rendering.",
    previewType: "ozrabas",
  },
  {
    slug: "rapidus-share",
    title: "Rapidus Share — Real-time P2P File Sharing",
    subtitle: "Browser-Native Transfer with WebRTC & R2 Fallback",
    statusLabel: "Personal Project",
    availabilityNote: "Personal engineering build",
    categories: ["Realtime", "Full-Stack"],
    summary:
      "Zero-account file transfer web application establishing direct WebRTC DataChannel peer transfers with QR room joining, disk-buffered chunking, and automatic Cloudflare R2 fallback.",
    details: [
      "Peer-to-peer file transfer over WebRTC DataChannel with Socket.IO signaling",
      "QR-based room joining and continuous incremental session updates",
      "Large file chunking and OPFS disk buffering to prevent browser memory crashes",
      "Automatic Cloudflare R2 presigned URL fallback when P2P negotiation times out",
    ],
    stack: ["Next.js", "WebRTC", "Socket.IO", "Cloudflare R2"],
    contribution:
      "Designed signaling protocol, WebRTC chunking/OPFS buffering, and Cloudflare R2 fallback pipeline.",
    previewType: "rapidus",
  },
  {
    slug: "unclelau",
    title: "UncleLau — Multi-App Service Platform",
    subtitle: "Customer, Technician & Partner Flutter Ecosystem",
    statusLabel: "Client Work",
    availabilityNote: "Private client mobile suite",
    categories: ["Mobile", "Realtime"],
    summary:
      "Three interconnected Flutter applications powering an on-demand service platform with appointment booking, live technician-customer chat, and GPS-based job navigation.",
    details: [
      "Dedicated Customer, Technician, and Partner Flutter applications",
      "Service appointment booking, status tracking, and partner reporting",
      "Real-time chat backed by Firebase and WebSockets with push notifications",
      "Google Maps SDK integration for live technician job navigation",
    ],
    stack: ["Flutter", "Firebase", "WebSockets", "Google Maps"],
    contribution:
      "Developed cross-platform features across all three apps, real-time chat, maps navigation, and memory leak fixes.",
    previewType: "unclelau",
  },
  {
    slug: "spark-love",
    title: "Spark — Dating Application",
    subtitle: "High-Framerate Flutter Matching & Realtime Chat",
    statusLabel: "Client Work",
    availabilityNote: "Private client mobile application",
    categories: ["Mobile", "Realtime"],
    summary:
      "Cross-platform Flutter dating application engineered for responsive interfaces, smooth discovery gestures, real-time matching, and fluid chat conversations.",
    details: [
      "Cross-platform Flutter mobile application with adaptive layouts",
      "Responsive profile discovery and interactive matching flows",
      "Real-time messaging synchronization with lifecycle-safe listeners",
      "UI/UX performance optimization to keep animations smooth on mid-tier devices",
    ],
    stack: ["Flutter", "Realtime", "UI/UX Performance"],
    contribution:
      "Built core Flutter screens, matching & chat flows, and optimized widget rebuild and rendering performance.",
    previewType: "spark",
  },
  {
    slug: "sulaimania",
    title: "Sulaimania",
    subtitle: "Offline-First Prayer, Quran, Audio & Compass App",
    statusLabel: "Client Work",
    availabilityNote: "Client mobile application",
    categories: ["Mobile"],
    summary:
      "Localized Islamic companion mobile application built with Flutter, delivering prayer times, Quran reading and audio playback, Qibla compass tools, and offline-friendly content downloads.",
    details: [
      "Location-aware prayer times and Islamic calendar views",
      "Quran reading access with bookmarks and downloadable audio playback",
      "Built-in sensor-driven Qibla compass utilities",
      "Offline-friendly data caching and multi-language localized UX",
    ],
    stack: ["Flutter", "Offline Support", "Audio", "Localization"],
    contribution:
      "Implemented offline audio/content persistence, compass integration, prayer schedules, and localization support.",
    previewType: "sulaimania",
  },
  {
    slug: "gymshark-ecommerce",
    title: "Gymshark-inspired E-commerce App",
    subtitle: "Scalable Flutter Apparel Storefront with Riverpod",
    statusLabel: "Personal Project",
    availabilityNote: "Personal architecture project",
    categories: ["Mobile"],
    summary:
      "Fitness apparel mobile commerce application built to demonstrate clean feature modularity and scalable Riverpod state management across browsing, cart, and checkout.",
    details: [
      "Filterable product catalogue with variant and size selection",
      "Reactive shopping cart with live subtotal and quantity updates",
      "Structured multi-step checkout flow and validation",
      "Scalable Riverpod provider architecture decoupling UI from repositories",
    ],
    stack: ["Flutter", "Riverpod"],
    contribution:
      "Architected product catalogue, cart state synchronization, checkout flow, and Riverpod provider structure.",
    previewType: "gymshark",
  },
];

export type ExperienceRole = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experienceTimeline: ExperienceRole[] = [
  {
    id: "bluetris",
    company: "Bluetris Technologies",
    role: "Mobile Application Developer (Full-Stack Contributor)",
    period: "April 2025 – Present",
    location: "Jaipur, India",
    current: true,
    summary:
      "Owning end-to-end engineering across enterprise web, mobile, backend API, and AI-enabled systems.",
    highlights: [
      "Architected and delivered the Enterprise HRMS across React dashboard, Flutter mobile app, FastAPI backend, and PostgreSQL.",
      "Designed REST API architecture, JWT authentication flows, and defense-in-depth RBAC enforcement.",
      "Implemented AI integration workflows with structured output validation and database persistence.",
      "Packaged services with Docker and Docker Compose for predictable client-operable deployments.",
    ],
    stack: ["Flutter", "React", "FastAPI", "PostgreSQL", "JWT + RBAC", "AI Integration", "Docker"],
  },
  {
    id: "deorwine",
    company: "Deorwine Infotech",
    role: "Mobile Application Developer",
    period: "December 2023 – April 2025",
    location: "Jaipur, India",
    summary:
      "Delivered production Flutter applications across multiple client domains with a focus on real-time integrations and release stability.",
    highlights: [
      "Shipped four Flutter applications to Google Play across client projects.",
      "Built the UncleLau three-app service platform (Customer, Technician, Partner).",
      "Integrated Firebase, REST APIs, GraphQL, Razorpay payment gateway, Google Maps, and real-time chat.",
      "Diagnosed and resolved production crashes and StreamController memory leaks to improve app stability.",
    ],
    stack: ["Flutter", "Dart", "Firebase", "REST APIs", "GraphQL", "Razorpay", "Google Maps"],
  },
];

export type WorkflowStep = {
  step: string;
  title: string;
  description: string;
};

export const workflowSteps: WorkflowStep[] = [
  {
    step: "01",
    title: "Understand the problem",
    description:
      "Clarify user workflows, operational constraints, edge cases, and what actually defines product success.",
  },
  {
    step: "02",
    title: "Plan architecture",
    description:
      "Define system boundaries, client-server responsibilities, offline requirements, and failure fallbacks.",
  },
  {
    step: "03",
    title: "Design data and APIs",
    description:
      "Model relational schemas, Pydantic/TypeScript contracts, auth scopes, and predictable API endpoints.",
  },
  {
    step: "04",
    title: "Build frontend and backend",
    description:
      "Implement modular Flutter, React/Next.js, and FastAPI services with clean state management and type safety.",
  },
  {
    step: "05",
    title: "Integrate and test",
    description:
      "Verify end-to-end flows, network edge cases, memory behavior, and real-device responsiveness.",
  },
  {
    step: "06",
    title: "Deploy and maintain",
    description:
      "Ship containerized backends and store/web builds with observability, documentation, and long-term clarity.",
  },
];
