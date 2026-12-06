export type ProjectCaseStudy = {
  challenge: string;
  decisions: string[];
  tradeoffs: string[];
};

export type ProjectCardData = {
  number: string;
  title: string;
  kicker: string;
  description: string;
  role: string;
  period?: string;
  contribution?: string;
  outcome: string;
  tags: string[];
  nodes: string[];
  flow: Array<{ label: string; detail: string }>;
  caseStudy: ProjectCaseStudy;
  visualPriority?: "featured" | "compact";
  image?: { src: string; alt: string; objectPosition?: string };
  link?: string;
  linkLabel?: string;
  repository?: string;
};

const projectList = [
  {
    number: "04",
    title: "MediCare",
    kicker: "IN DEVELOPMENT / FAMILY HEALTH PRODUCT",
    description:
      "A family health product combining multi-family access, medication, vaccination, appointments, real-time chat and controlled AI/OCR workflows in one mobile experience.",
    role: "Full-stack developer",
    period: "Mar 2026 — ongoing",
    outcome: "Product is actively being completed and remains in development.",
    tags: ["React Native", "Spring Boot", "Java", "FastAPI", "PostgreSQL", "Redis", "Docker"],
    nodes: ["MOBILE", "CORE API", "REALTIME", "AI/OCR"],
    flow: [
      { label: "01 / mobile access", detail: "React Native provides the family-facing mobile experience." },
      { label: "02 / health services", detail: "Core workflows cover medication, vaccination and appointments." },
      { label: "03 / realtime care", detail: "Family access and chat connect people to active care workflows." },
      { label: "04 / ai-assisted input", detail: "Controlled AI/OCR workflows support structured health information." },
    ],
    caseStudy: {
      challenge: "Bring family health workflows into one mobile product while the product is still being completed.",
      decisions: [
        "Keep the family-facing experience in React Native.",
        "Separate core health services from controlled AI/OCR workflows.",
        "Treat realtime care workflows as a first-class system path.",
      ],
      tradeoffs: [
        "Keep AI-assisted input bounded so it supports, rather than replaces, the health workflow.",
        "Continue evolving the product while preserving clear service boundaries.",
      ],
    },
    visualPriority: "featured",
    image: { src: "/images/projects/medicare-login-v2.png", alt: "MediCare mobile health product preview", objectPosition: "center 28%" },
    link: undefined,
  },
  {
    number: "01",
    title: "Dfriend",
    kicker: "LIVE / PRODUCTION PRODUCT",
    description:
      "A production EdTech platform with dedicated student and teacher experiences, class management, metrics, exercise uploads, AI analysis and streamed progress updates.",
    role: "Full-stack developer",
    period: "Feb–Oct 2026",
    contribution: "Designed frontend and backend components for student and teacher workflows, including exercise uploads and real-time progress updates.",
    outcome: "The product remains live; my involvement concluded in October 2026.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "NestJS", "Prisma", "PostgreSQL", "MongoDB", "Redis", "BullMQ", "FastAPI", "Socket.IO", "SSE", "OpenAI / Groq", "Docker"],
    nodes: ["STUDENT", "TEACHER", "AI PIPELINE", "EVENTS"],
    flow: [
      { label: "01 / role entry", detail: "Student and teacher journeys enter through separate role-aware surfaces in the Next.js product." },
      { label: "02 / secure session", detail: "JWT authentication is carried through HttpOnly cookies and role-based redirects." },
      { label: "03 / classroom domain", detail: "Classes, joining, student metrics, classmates and teacher management form the core workflows." },
      { label: "04 / exercise intake", detail: "Teachers upload exercises and receive a job identifier for the processing workflow." },
      { label: "05 / ai processing", detail: "A Python FastAPI service coordinates document parsing and AI analysis with OpenAI/Groq adapters." },
      { label: "06 / live progress", detail: "SSE and Socket.IO return upload, analysis and completion progress to the frontend." },
    ],
    caseStudy: {
      challenge: "Support distinct student and teacher workflows while asynchronous AI processing runs inside a live product with real users.",
      decisions: [
        "Model student and teacher experiences as separate role-aware product surfaces.",
        "Give exercise uploads a job identity so processing can be tracked independently.",
        "Keep AI analysis in a dedicated FastAPI service and return progress events to the frontend.",
      ],
      tradeoffs: [
        "Use both SSE and Socket.IO where the product needs different realtime delivery patterns.",
        "Keep the product live while the AI-assisted learning workflow continues to evolve.",
      ],
    },
    visualPriority: "featured",
    image: { src: "/images/projects/dfriend-learning-v2.png", alt: "Dfriend AI-assisted learning product preview", objectPosition: "center" },
    link: "https://www.dfriend.online/",
    linkLabel: "Visit live product",
  },
  {
    number: "02",
    title: "Bình Lợi Tourism Platform",
    kicker: "LIVE / TOURISM PLATFORM",
    description: "A live tourism platform serving visitors and local staff.",
    role: "Full-stack developer",
    contribution: "Designed and built core frontend and backend components from the ground up, connecting visitor-facing interfaces to support, feedback and workshop booking workflows for local staff.",
    outcome: "Live production platform used by visitors and staff.",
    tags: ["JavaScript", "Node.js", "REST APIs"],
    nodes: ["VISITORS", "WEB UI", "SERVICES", "STAFF"],
    flow: [
      { label: "01 / visitor interface", detail: "Visitors use the site to explore local tourism and workshop offerings." },
      { label: "02 / service requests", detail: "Frontend forms and chat connect visitors to backend services for support, feedback and booking changes." },
      { label: "03 / staff workflows", detail: "Local staff receive context and can follow up on requests." },
    ],
    caseStudy: {
      challenge: "Connect a public tourism experience to the operational workflows local staff use to support visitors.",
      decisions: [
        "Build visitor-facing interfaces and the service integration together.",
        "Connect support chat, feedback and workshop booking changes to staff workflows.",
        "Keep the handoff to staff explicit where a visitor needs follow-up.",
      ],
      tradeoffs: [
        "Keep the visitor experience simple while preserving enough context for staff to act.",
      ],
    },
    visualPriority: "featured",
    link: "https://dulichbinhloi.com/",
    linkLabel: "Visit live product",
  },
  {
    number: "03",
    title: "Costume Rental Studio",
    kicker: "DEPLOYED DEMO / RENTAL MANAGEMENT",
    description: "A full-stack costume rental management demo with a customer storefront and a staff workspace.",
    role: "Full-stack developer",
    contribution: "Designed and built the frontend and backend from the ground up, including the interfaces, APIs and data models for catalog browsing, availability, bookings, deposits and inventory management.",
    outcome: "Completed as a deployed demo; the public repository is available if the demo is offline.",
    tags: ["React", "TypeScript", "PostgreSQL", "Prisma"],
    nodes: ["STOREFRONT", "RENTAL API", "INVENTORY", "STAFF"],
    flow: [
      { label: "01 / storefront", detail: "Customers browse the catalog and check availability before booking." },
      { label: "02 / rental workflow", detail: "Backend services coordinate booking requests and deposits." },
      { label: "03 / staff workspace", detail: "Staff manage inventory and follow rentals through the operational workflow." },
    ],
    caseStudy: {
      challenge: "Support both a customer storefront and the staff work required to manage physical costume rentals.",
      decisions: [
        "Design customer and staff workflows around the same rental domain.",
        "Keep booking, availability and inventory connected through the API and data model.",
        "Build a deployed demo with a public source repository for review.",
      ],
      tradeoffs: [
        "Keep the storefront focused on booking while exposing operational detail in the staff workspace.",
      ],
    },
    visualPriority: "compact",
    link: "https://studio.bincrydev.id.vn/",
    linkLabel: "Open demo",
    repository: "https://github.com/BinCry/Costume-Rental-Studio",
  },
  {
    number: "06",
    title: "SmartSaving",
    kicker: "DEPLOYED DEMO / FINANCIAL MANAGEMENT",
    description:
      "A deployed web platform for managing savings books, deposits, withdrawals, interest rules, reports and role-based account access.",
    role: "Full-stack developer",
    period: "Mar — Jun 2026",
    outcome: "Completed as a project demo and deployed on Vercel.",
    tags: ["React", "Vite", "Tailwind CSS", "Axios", "React Router", "Spring Boot", "Java", "Spring Security", "JPA / Hibernate", "PostgreSQL / Supabase", "JWT", "Docker", "Maven"],
    nodes: ["REACT / VITE", "SPRING API", "SECURITY", "POSTGRES"],
    flow: [
      { label: "01 / client app", detail: "React and Vite render the responsive savings-book, transaction and account workflows." },
      { label: "02 / api services", detail: "Spring Boot exposes REST endpoints for savings books, deposits, withdrawals and reports." },
      { label: "03 / secure access", detail: "Spring Security, JWT and BCrypt protect the Admin, Teller and Customer roles." },
      { label: "04 / persistence", detail: "JPA/Hibernate stores users, savings books, transactions and rate settings in PostgreSQL/Supabase." },
    ],
    caseStudy: {
      challenge: "Turn savings-book and transaction workflows into a complete financial-management demo with distinct account roles.",
      decisions: [
        "Keep the React/Vite client focused on responsive workflow presentation.",
        "Expose domain operations through Spring Boot REST services.",
        "Use Spring Security and JWT to make role boundaries visible in the product flow.",
      ],
      tradeoffs: [
        "Prioritize a complete deployed demo across the core financial workflows.",
        "Keep persistence and security concerns in the backend rather than duplicating them in the client.",
      ],
    },
    visualPriority: "compact",
    image: { src: "/images/projects/smartsaving-dashboard.png", alt: "SmartSaving financial dashboard preview", objectPosition: "center" },
    link: "https://se-104-q21-grour-6-smartsaving.vercel.app/login",
    linkLabel: "Open deployed demo",
  },
  {
    number: "05",
    title: "Agentic Coding Agent",
    kicker: "PRIVATE / AGENTIC CODING",
    description:
      "A dependency-light AI coding agent that turns a repository task into a bounded, evidence-grounded workflow with structured decisions, controlled tools and final reporting.",
    role: "Agentic AI Developer",
    period: "Jul 2026 — ongoing",
    outcome: "Private repository under active development with skill routing, repository RAG, controlled MCP tools, approval gates and a resumable coding workflow.",
    tags: ["Python 3.11+", "OpenAI Responses", "OpenRouter", "Repository RAG", "MCP / JSON-RPC", "SQLite"],
    nodes: ["STATE", "EVIDENCE", "TOOLS", "REPORT"],
    flow: [
      { label: "01 / intake", detail: "Issue enters a persisted task state inside a workspace policy boundary." },
      { label: "02 / analyze", detail: "The agent selects the applicable skills and records the task context." },
      { label: "03 / retrieve", detail: "Repository RAG searches bounded source chunks and attaches line citations." },
      { label: "04 / verify", detail: "Evidence is checked for grounding, freshness and file-digest consistency." },
      { label: "05 / plan", detail: "The model returns a typed, structured plan before any mutation is allowed." },
      { label: "06 / execute", detail: "Allowlisted MCP-shaped tools handle patches, tests and repository reads." },
      { label: "07 / recover", detail: "Failed tests route through bounded debugging, re-retrieval or repair decisions." },
      { label: "08 / finalize", detail: "Review, modified-file evidence, tests and citations reconcile into a final report." },
    ],
    caseStudy: {
      challenge: "Make repository-level coding work bounded, inspectable and recoverable instead of treating an agent as an unconstrained chat loop.",
      decisions: [
        "Persist task state and evidence so the workflow can resume and be reviewed.",
        "Require retrieval and verification before planning or mutation.",
        "Keep tools allowlisted and finish with a reconciled report.",
      ],
      tradeoffs: [
        "Prefer controlled, evidence-grounded execution over unconstrained autonomy.",
        "Accept more workflow checkpoints in exchange for safer repository changes.",
      ],
    },
    visualPriority: "compact",
    image: { src: "/images/projects/agentic-workflow.png", alt: "Agentic Coding Agent workflow architecture preview", objectPosition: "center" },
    link: undefined,
  },
] satisfies ProjectCardData[];

export const projects: ProjectCardData[] = [...projectList].sort((a, b) => Number(a.number) - Number(b.number));
