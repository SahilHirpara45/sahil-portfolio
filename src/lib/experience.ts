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
      "Full stack and AI work for international clients in insurance and marketplaces, from database schema and APIs to production UI, plus on-site rollout in the UAE.",
    projects: [
      {
        name: "Methaq Insurance",
        context: "UAE motor insurance claims platform",
        caseStudy: "/projects/methaq-motor-claims",
        points: [
          "Delivered a large-scale motor insurance claims platform for a UAE insurer with Next.js, TypeScript and Node.js, covering 10+ end-to-end claim flows with multi-level approvals.",
          "Built the multi-role approval chain (Claim Agent, HOD, Supervisor, COO), Direct Approve and Return to Claim Agent, with an approval-chain report and export.",
          "Built the third-party recovery workflow: intake, survey, recovery assessment, debit-note PDFs, short-paid cycles and a recovery check that gates settlement in the core insurance system.",
          "Architected reusable React components and multi-step claim forms with conditional validation, document uploads and live status tracking, cutting development time for new claim flows by ~30%.",
          "Optimized MongoDB queries with compound indexes and aggregation pipelines, reducing average API response time by ~40% for claim listings and reporting dashboards.",
          "Wrote 39 Jest test files around recovery, settlement and approval helpers, and in-flight data migrations with rollback scripts.",
          "Worked on-site in the UAE during rollout and soft launch, gathering requirements with client stakeholders and resolving production issues in real time.",
        ],
      },
      {
        name: "Mini Social",
        context: "Brand and creator campaign marketplace",
        href: "https://mini-social-rho.vercel.app",
        caseStudy: "/projects/mini-social",
        points: [
          "Developed a two-sided marketplace where brands launch campaigns and creators request to join, with role-based dashboards and automatic campaign activation once creator limits are reached.",
          "Built the multi-step campaign brief builder and the content review workflow where brands approve or reject creator submissions with feedback.",
          "Implemented real-time notifications and campaign status updates, reducing content-approval turnaround for brands by ~40%.",
        ],
      },
      {
        name: "Postpal",
        context: "Global shopping and courier platform, admin panel",
        caseStudy: "/projects/postpal-admin",
        points: [
          "Built the super-admin panel for a cross-border shopping and courier platform, managing orders from purchase on behalf of users to international delivery.",
          "Developed data-heavy modules for orders, packages, shipments and users with server-side pagination, filters, search and bulk actions across 10K+ records.",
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
      "Joined as an intern and was leading a small team within months, building React.js products for fintech and workforce clients.",
    projects: [
      {
        name: "WFHGO",
        context: "Workforce productivity and time tracking platform",
        points: [
          "Grew from intern to team lead within months on a React.js and Firebase app: set up the project structure and coding standards and coordinated tasks across a 4-member team.",
          "Built time tracking, attendance, calendar and task modules, plus session and participant analytics dashboards for managers.",
        ],
      },
      {
        name: "Cashremit",
        context: "International money transfer app",
        points: [
          "Built responsive money-transfer flows in React.js and Next.js: live exchange rates, fee calculation, recipient management and transaction history.",
          "Integrated REST APIs with Redux Toolkit for predictable state across multi-step transfer and verification flows.",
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
