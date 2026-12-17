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
    kicker: "TEAM MOBILE PROJECT / FAMILY HEALTH",
    description:
      "Families need one place to manage relatives’ health records and book appointments on their behalf.",
    role: "Full-stack developer · team project",
    period: "Mar 2026 — ongoing",
    contribution: "Built across the React Native app and Spring Boot API, including real-time consultation chat and role-based access for users, doctors and admins.",
    outcome: "Mobile coursework project in development with a public source repository.",
    tags: ["React Native", "TypeScript", "Spring Boot", "Java", "FastAPI", "PostgreSQL", "Redis", "Docker"],
    nodes: ["FAMILY PROFILE", "BOOKING", "DOCTOR REVIEW", "CONSULTATION"],
    flow: [
      { label: "01 / family profile", detail: "A family member selects their own profile or a relative’s profile they have permission to manage." },
      { label: "02 / booking", detail: "The mobile app lets the user choose a doctor and request an appointment for the selected profile." },
      { label: "03 / doctor review", detail: "The API applies profile and role checks before a doctor can review the appointment request." },
      { label: "04 / consultation", detail: "The participants use a real-time chat room after the doctor accepts the request." },
    ],
    caseStudy: {
      challenge: "Connect appointment booking to the right family profile while keeping each role’s access explicit.",
      decisions: [
        "Keep family records and appointment booking together in the React Native experience.",
        "Enforce family-profile permissions separately from system roles in the Spring Boot API.",
        "Open the consultation chat after the appointment request is accepted.",
      ],
      tradeoffs: [
        "Keep OCR and AI-assisted input optional so users can complete the core flows manually.",
      ],
    },
    visualPriority: "compact",
    image: { src: "/images/projects/medicare-login-v2.png", alt: "MediCare coursework app sign-in preview", objectPosition: "center 28%" },
    repository: "https://github.com/ken1301/MediCare",
  },
  {
    number: "01",
    title: "Dfriend",
    kicker: "LIVE PRODUCTION / EARLY EDTECH BUILD",
    description:
      "Teachers needed to manage classes and track exercise progress while students worked in a separate learning space.",
    role: "Full-stack developer",
    period: "Feb–Oct 2026",
    contribution: "Designed and built the initial frontend and backend from scratch for class management, exercise uploads and real-time progress updates.",
    outcome: "This case study covers my work through October 2026. The live link shows the current product.",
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
      challenge: "In the early build, teachers needed to see progress while uploaded exercises were processed asynchronously.",
      decisions: [
        "Model student and teacher experiences as separate role-aware product surfaces.",
        "Give exercise uploads a job identity so processing can be tracked independently.",
        "Keep AI analysis in a dedicated FastAPI service and return progress events to the frontend.",
      ],
      tradeoffs: [
        "Use both SSE and Socket.IO where the product needs different realtime delivery patterns.",
        "Track uploads by job ID so processing can continue independently of the teacher’s browser request.",
      ],
    },
    visualPriority: "featured",
    image: { src: "/images/projects/dfriend-learning-v2.png", alt: "Dfriend learning interface from the early build", objectPosition: "center" },
    link: "https://www.dfriend.online/",
    linkLabel: "Live · current product",
  },
  {
    number: "02",
    title: "Bình Lợi Tourism Platform",
    kicker: "LIVE PRODUCTION / TOURISM PLATFORM",
    description: "Visitors needed a way to get help and reschedule workshops with local staff.",
    role: "Full-stack developer · team of 5",
    period: "Apr 2026 — ongoing",
    contribution: "Built visitor-to-staff live chat and integrated an AI helpdesk with staff handoff and workshop rescheduling.",
    outcome: "Commercially delivered by the team and live with visitors and local staff.",
    tags: ["Node.js", "PostgreSQL", "EJS", "Playwright", "JavaScript", "REST APIs"],
    nodes: ["VISITORS", "WEB UI", "SERVICES", "STAFF"],
    flow: [
      { label: "01 / visitor interface", detail: "Visitors use the site to explore local tourism and workshop offerings." },
      { label: "02 / service requests", detail: "Frontend forms and chat connect visitors to backend services for support, feedback and booking changes." },
      { label: "03 / staff workflows", detail: "Local staff receive context and can follow up on requests." },
    ],
    caseStudy: {
      challenge: "Connect a public tourism experience to the operational workflows local staff use to support visitors.",
      decisions: [
        "Connect live support chat to the staff and destination-manager workflows.",
        "Integrate helpdesk handoff and workshop rescheduling into the support flow.",
        "Keep the handoff to staff explicit where a visitor needs follow-up.",
      ],
      tradeoffs: [
        "Keep the visitor experience simple while preserving enough context for staff to act.",
      ],
    },
    visualPriority: "featured",
    link: "https://dulichbinhloi.com/",
    linkLabel: "Live site",
  },
  {
    number: "03",
    title: "Costume Rental Studio",
    kicker: "HOSTED DEMO / OOAD COURSEWORK",
    description: "Costume rental staff need to track each physical item from booking through return and deposit settlement.",
    role: "Full-stack developer · team of 4",
    period: "Sep 2026 — ongoing",
    contribution: "Designed and built React interfaces and REST API features from the ground up with the team, modeled rental data in Prisma and set up automated tests and CI/CD.",
    outcome: "Completed as a hosted coursework demo with public source and a documented rental workflow.",
    tags: ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "Docker", "GitHub Actions"],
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
        "Track individual costume units by branch through assignment, handover and return.",
      ],
      tradeoffs: [
        "Keep the storefront focused on booking while exposing operational detail in the staff workspace.",
      ],
    },
    visualPriority: "compact",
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
