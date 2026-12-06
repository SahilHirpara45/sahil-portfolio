export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    blurb: "Production React and Next.js apps, from dashboards to multi-step forms.",
    items: [
      "React.js",
      "Next.js (App Router, SSR, SSG)",
      "TypeScript",
      "Redux Toolkit",
      "React Query",
      "Zustand",
      "React Hook Form",
      "Formik + Yup",
      "Material UI",
      "Tailwind CSS",
      "Ant Design",
      "Bootstrap",
      "SCSS",
      "i18next (Arabic RTL)",
    ],
  },
  {
    id: "backend",
    title: "Backend and APIs",
    blurb: "Node.js services with clear contracts, auth and real-time updates.",
    items: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "GraphQL",
      "Socket.IO / WebSockets",
      "JWT",
      "OAuth 2.0",
      "RBAC (CASL)",
      "Firebase (Auth, Firestore)",
    ],
  },
  {
    id: "ai",
    title: "AI agents and Generative AI",
    blurb: "AI agents with tools and guardrails, and grounded LLM features with citations.",
    items: [
      "AI agents",
      "Agentic AI",
      "Tool calling",
      "Human-in-the-loop",
      "Retrieval-Augmented Generation (RAG)",
      "Large Language Models (LLMs)",
      "LangChain",
      "Vector embeddings",
      "Semantic search",
      "Prompt engineering",
      "OpenAI / Gemini / Claude APIs",
      "Dialogflow",
    ],
  },
  {
    id: "data",
    title: "Databases",
    blurb: "Document and vector stores, tuned for the queries the product runs.",
    items: [
      "MongoDB (aggregation, indexing)",
      "Mongoose",
      "ChromaDB (vector DB)",
      "Firebase Firestore",
    ],
  },
  {
    id: "quality",
    title: "Testing and delivery",
    blurb: "Tests around business rules, CI/CD and painless deploys.",
    items: [
      "Jest",
      "Git and GitHub",
      "GitHub Actions (CI/CD)",
      "Docker",
      "AWS S3",
      "Vercel",
      "Firebase Hosting",
    ],
  },
  {
    id: "practices",
    title: "Practices",
    blurb: "How I work with teams and clients.",
    items: [
      "System design",
      "API design",
      "Component-driven architecture",
      "Web performance optimization",
      "Responsive and cross-browser UI",
      "Production support",
      "Client collaboration",
    ],
  },
];

export const languages = ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"];
