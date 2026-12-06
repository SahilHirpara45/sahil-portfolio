const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");

export const site = {
  name: "Sahil Hirpara",
  shortName: "Sahil",
  initials: "SH",
  jobTitle: "Full Stack AI Engineer",
  eyebrow: "Full Stack AI Engineer · 4.5+ years",
  headline: "Full stack products, AI agents and RAG systems that hold up in production.",
  subheadline:
    "I build MERN and Next.js platforms for insurance, fintech and marketplace clients, and ship Generative AI on top of them: AI agents with tool calling, RAG pipelines and LLM features.",
  supporting:
    "Most recently: claim approval chains, third-party recovery and salvage workflows for a UAE motor insurer, a RAG engine that cites its sources, and an insurance AI agent that hands off to a human when it is not sure.",
  locationLine: "Surat, India · Open to remote and relocation",
  locality: "Surat",
  region: "Gujarat",
  country: "India",
  company: "Opash Software",
  yearsLine: "4.5+ years",
  summary:
    "Full Stack AI Engineer with 4.5+ years of experience building web apps with the MERN stack, Next.js and TypeScript, and shipping Generative AI with LLMs, AI agents, tool calling, Retrieval-Augmented Generation (RAG) and semantic search. I have delivered insurance and marketplace platforms for international clients, including on-site work in the UAE.",
  metaDescription:
    "Sahil Hirpara, Full Stack AI Engineer in Surat. MERN, Next.js, TypeScript, AI agents, RAG and LLM features for insurance, fintech and marketplace products.",
  contactBand:
    "Open to Full Stack, MERN and AI Engineer roles. Remote, hybrid or relocation.",
  roles: [
    "Full Stack AI Engineer",
    "Full Stack Developer",
    "MERN Stack Developer",
    "Frontend Engineer",
  ],
  knowsAbout: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "AI agents",
    "Agentic AI",
    "Tool calling",
    "Retrieval-Augmented Generation",
    "Large Language Models",
    "Vector databases",
    "Insurance claims workflows",
  ],
  githubUrl: "https://github.com/SahilHirpara45",
  githubHandle: "SahilHirpara45",
  linkedinUrl: "https://www.linkedin.com/in/sahil-hirpara-75359122",
  linkedinHandle: "sahil-hirpara",
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "sahilhirpara2000@gmail.com",
  phone: "+91 90997 15416",
  phoneHref: "+919099715416",
  url: envUrl || "https://sahilhirpara.vercel.app",
  resumePath: "/resume/Sahil-Hirpara-Resume.pdf",
  resumeFileName: "Sahil_Hirpara_Full_Stack_AI_Engineer.pdf",
  portraitPath: null as string | null,
} as const;

export const proof = [
  { value: "4.5+", label: "Years building production web apps" },
  { value: "10+", label: "Insurance claim flows delivered for a UAE insurer" },
  { value: "~40%", label: "Faster APIs through MongoDB optimization" },
  { value: "1,300+", label: "Commits shipped to a live insurance platform" },
] as const;

export const snapshot = [
  { label: "Role", value: "Full Stack AI Engineer" },
  { label: "Experience", value: "4.5+ years, Opash Software" },
  { label: "Based in", value: "Surat, India" },
  { label: "Work mode", value: "Remote, hybrid or relocation" },
  {
    label: "Core stack",
    value: "React, Next.js, TypeScript, Node.js, MongoDB",
  },
  { label: "AI", value: "AI agents, tool calling, RAG, LLM APIs" },
] as const;

export const pillars = [
  {
    title: "Insurance-grade workflows",
    body: "Multi-role approval chains, claim lifecycles, third-party recovery, salvage and settlement rules where one wrong state costs real money.",
    tags: ["Approval chains", "State rules", "RBAC"],
  },
  {
    title: "AI agents and RAG",
    body: "AI agents that call tools, follow guardrails and hand off to a human when unsure, plus RAG pipelines from ingestion to cited answer: crawling, chunking, embeddings and vector search.",
    tags: ["AI agents", "Tool calling", "RAG"],
  },
  {
    title: "Frontend at scale",
    body: "Next.js and React apps with hundreds of screens: data-heavy dashboards, multi-step forms, Arabic right-to-left layouts and reusable components.",
    tags: ["Next.js", "TypeScript", "MUI"],
  },
  {
    title: "Backend and APIs",
    body: "Node.js and Express services on MongoDB with aggregation pipelines, JWT auth, real-time Socket.IO updates and tests around the money paths.",
    tags: ["Node.js", "MongoDB", "Jest"],
  },
] as const;

export const principles = [
  {
    title: "Model the workflow before the screen",
    body: "Claims, campaigns and orders are state machines. I write down the states, who can move them and what blocks them, then build the UI around that.",
  },
  {
    title: "Let the AI say it does not know",
    body: "My RAG bot refuses to answer when retrieval confidence is under 0.72 and shows the sources it used. A wrong confident answer is worse than none.",
  },
  {
    title: "Test the money paths",
    body: "Recovery amounts, credit notes and settlement gates get unit tests before release. I wrote 39 test files around those helpers.",
  },
  {
    title: "Ship next to the people who use it",
    body: "I worked on-site in the UAE during rollout, took requirements from claim teams directly and fixed production issues the same day.",
  },
] as const;

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Skills" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;
