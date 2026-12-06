export type ExperienceProject = {
  name: string;
  context: string;
  href?: string;
  caseStudy?: string;
  points: string[];
};

export type ExperienceEntry = {
  id: string;
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  note?: string;
  summary: string;
  projects: ExperienceProject[];
};

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "opash-senior",
    title: "Senior Software Developer",
    company: "Opash Software",
    location: "Surat, India",
    start: "Jul 2023",
    end: "Present",
    summary:
      "Full stack and AI engineering for international clients in insurance, fintech and marketplaces, from database schema and APIs to high-performance UI, including on-site product rollout in the UAE.",
    projects: [
      {
        name: "Methaq Insurance",
        context: "UAE client, motor insurance claims platform",
        caseStudy: "/projects/methaq-motor-claims",
        points: [
          "Delivered a large-scale motor insurance claims platform for a UAE insurer using Next.js, TypeScript and Node.js, covering 10+ end-to-end claim flows with multi-level approvals and full edge-case handling.",
          "Architected a reusable, type-safe React.js component library and multi-step claim forms with complex conditional validations, document uploads and live status tracking, cutting development time for new claim flows by ~30%.",
          "Designed Node.js and Express.js REST APIs for claim submission, multi-level approval workflows, document handling and status transitions, secured with JWT authentication and Role-Based Access Control (RBAC).",
          "Improved page load time by ~35% and raised Lighthouse performance scores to 90+ using Server-Side Rendering (SSR), code splitting, lazy loading, memoization and API payload optimization.",
          "Optimized MongoDB queries with compound indexes and aggregation pipelines, reducing average API response time by ~40% for claim listings and reporting dashboards.",
          "Built the multi-role approval chain, third-party recovery workflow with debit-note PDFs, and total loss and salvage flows, backed by 39 automated test files.",
          "Worked on-site in the UAE during product rollout and soft launch, gathering requirements directly with client stakeholders and resolving critical production issues in real time.",
        ],
      },
      {
        name: "Mini Social",
        context: "Brand and creator campaign marketplace",
        href: "https://mini-social-rho.vercel.app",
        caseStudy: "/projects/mini-social",
        points: [
          "Developed a two-sided marketplace where brands launch advertising campaigns and creators discover and request to join them, with role-based dashboards and automatic campaign activation once creator limits are reached.",
          "Built responsive, data-rich dashboards with Next.js, TypeScript, Tailwind CSS and React Query, using server-state caching to cut redundant API calls by ~50%.",
          "Modeled a multi-stage campaign lifecycle (draft, live, content review, completed) in Node.js and MongoDB with enforced status transitions, content approval or rejection by brands, and creator reward calculation.",
          "Implemented real-time notifications and campaign status updates with Socket.io, reducing content-approval turnaround for brands by ~40%.",
          "Built the content review workflow that lets brands approve or reject creator submissions with feedback, using Redux Toolkit for predictable state across campaign stages.",
        ],
      },
      {
        name: "Postpal",
        context: "Global shopping and courier platform, admin panel",
        href: "https://postpal-admin.web.app",
        caseStudy: "/projects/postpal-admin",
        points: [
          "Built the super-admin panel for a cross-border shopping and courier platform in React.js and Material UI, managing orders, packages and shipments from purchase to international delivery across 10K+ records.",
          "Developed data-heavy admin modules for orders, packages, shipments and users with server-side pagination, advanced filters, search and bulk actions.",
          "Implemented backend logic on Firebase (Firestore, Authentication) for order processing, package consolidation and shipment tracking, with granular role-based admin permissions.",
        ],
      },
    ],
  },
  {
    id: "opash-developer",
    title: "Software Developer",
    company: "Opash Software",
    location: "Surat, India",
    start: "Jan 2022",
    end: "Jun 2023",
    note: "Started as intern",
    summary:
      "Joined as an intern and grew to team lead within months, building React.js and Next.js products for fintech and workforce clients.",
    projects: [
      {
        name: "WFHGO",
        context: "Workforce productivity and time tracking platform",
        points: [
          "Grew from intern to team lead within months on a React.js and Firebase workforce productivity app: set up the project structure and coding standards and coordinated tasks across a 4-member team.",
          "Built time tracking, attendance, calendar and task management modules, plus session and participant analytics dashboards giving managers real-time insight into team productivity.",
        ],
      },
      {
        name: "Cashremit",
        context: "International money transfer app",
        points: [
          "Built responsive money-transfer flows in React.js and Next.js, including live exchange-rate display, fee calculation, recipient management and transaction history.",
          "Integrated REST APIs with Redux Toolkit for predictable state management across multi-step transfer and verification flows.",
        ],
      },
    ],
  },
];

export const education = {
  degree: "B.E. in Computer Engineering",
  school: "Sarvajanik College of Engineering and Technology, Surat",
  score: "CGPA 8.10 / 10",
  start: "2018",
  end: "2022",
};
