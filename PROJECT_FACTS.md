# Project facts

Internal source sheet for the public site. Not published. Every claim on the site must trace to a line here.

Sources:

- `D:\Resume\ATS Resumes\content\master.js` (resume master, 7 variants). Called **resume** below.
- Code on this machine, read on 1–2 Dec 2026. Called **code** below.
- Numbers marked `~` are resume estimates (`// VERIFY` in `master.js`). The owner chose to keep them as written.

Owner decisions (7 Dec 2026): show every resume claim even where the local code does not show it; stack lists are the union of resume and code; numbers are resume numbers plus code facts; Methaq uses resume wording plus "key engineer on the claims modules", without team size; project pages use a short format.

## Identity

- Name: Sahil Hirpara
- Public title: Full Stack AI Engineer (resume `fsai` variant headline)
- Official job title at Opash: Senior Software Developer (Jul 2023–Present); Software Developer, started as intern (Jan 2022–Jun 2023)
- Experience line: 4.5+ years (resume summary)
- Location: Surat, India
- Email: sahilhirpara2000@gmail.com
- Phone: +91 90997 15416 (on the resume; shown on the contact page only)
- LinkedIn: https://www.linkedin.com/in/sahil-hirpara-75359122
- GitHub: https://github.com/SahilHirpara45
- Education: B.E. in Computer Engineering, Sarvajanik College of Engineering and Technology, Surat, 2018–2022, CGPA 8.10/10
- Resume PDF on the site: `Sahil_Hirpara_Full_Stack_AI_Engineer.pdf` from `output/pdf`

## Git identities used to attribute Methaq work

`sah-opash`, `Sahil H. Vionextech`, `Sahil <sahilhirpara2000@gmail.com>`. Another contributor with a similar name is not counted.

## Project 01 — Methaq Insurance (UAE motor insurance platform)

Resume: Next.js, TypeScript, Node.js claims platform; 10+ end-to-end claim flows with multi-level approvals (~); reusable component library cut new-flow time by ~30%; ~35% faster page load and Lighthouse 90+ (fe/fs variants); ~40% faster API via MongoDB indexes and aggregation; JWT + RBAC; on-site in the UAE for rollout and soft launch.

Code (commit counts are Sahil's own, non-merge, all branches):

| Repo | Commits | Period | Areas |
| --- | --- | --- | --- |
| `methaq-crm-v2` (staff CRM, Next.js + MUI + Redux Toolkit + Formik/Yup + CASL + i18next RTL) | 1,093 | Mar 2025–Sep 2026 | claims (1,855 file touches), garages, proposals, finance, cancel requests, settings, motor/health/general insurance, sub-admins, module access |
| `methaq-api` (Express + Mongoose + Agenda + Jest/Supertest) | 177 | Feb 2025–Sep 2026 | `controllers/claims/motor/admin`, claim models, admin claim routes, `helpers/motor-claim/*` with tests |
| `methaq-web` (customer site, Next.js + MUI + i18next) | 32 | Mar–May 2025 | UAE Pass motor purchase flow, manual flow, compare-quote download, OTP, health insurance stepper |
| `methaq-fnol` (customer claim intake) | 20 | Nov 2025–May 2026 | claim forms, document upload and validation, TPPD flow |

Features confirmed by Sahil's commit messages:

- Motor claims approval chain: multi-role chain (Claim Agent, HOD, Supervisor, COO, CEO signature on salvage), Direct Approve, "Return to Claim Agent", reject/return rules per role, Approval Chain Reports tab and export.
- Third-party insurer (TPI) recovery workflow: registration intake, survey, recovery amount assessment, recovery check before Premia settlement, short-paid cycles, credit-note cap at outstanding, sold-salvage deduction, recovery debit-note PDF generation and regeneration, 72-hour email deadline filters, `.eml` confirmation required to approve recovery.
- Total loss: depreciation calculation, transfer certificate approval, salvage list with storage location, Mobaya (salvage sale) section, salvage KPI dashboard.
- Garage quotations: reject and requote, agency vs repair quotes, LPO (local purchase order) hold until quotation fully approved.
- Loss-adjuster side flow, process aging table, surveyor productivity report helpers, dashboard analytics.
- In-flight data migrations with rollback scripts (`scripts/recovery-migration`, repair TPI recovery gate).
- 39 test files authored under `helpers/motor-claim/__tests__` and related (Jest).
- Earlier (2025): commercial vehicle and test-plate proposals, new-car flow, BMI fields in health proposals, standalone policy cancellation with Excel import/export, cancellation endorsements with credit-note validate/extract (OCR) APIs, document validation and OCR extraction for cancellation documents (registration card, possession certificate, RTA mirror, export certificate, Emirates ID name match), "All issues" failure log with OCR response, broker agent pages (discount, permissions, commission), module and route permissions, garage and surveyor roles.
- S3 URL resolution for legacy AWS document URLs across CRM pages.
- Customer site: UAE Pass flow for buying motor insurance, compare-quote download, promo code validation, OTP verification.
- FNOL: duplicate-claim restriction on TPPD by email and police report number, Emirates ID / driving licence validation including expiry and non-UAE documents, document requirements by vehicle and property type.

Team context: the CRM and API are team platforms with many contributors. The site says "I built" only for the areas above and calls the platform a team product.

Not claimed: `kb-assistant`, `finance` module docs, `mobile`, `lead-routing` (authored by others).

## Project 02 — Multi-Source RAG System

Public repo: https://github.com/SahilHirpara45/RAG-System. All commits by Sahil, Sep 2026.

Code (`backend/config/index.js`, `services/rag.service.js`, `README.md`):

- Sources: PDF, DOCX, TXT upload; website crawl (max depth 3, max 50 pages, cheerio); manual Q&A pairs.
- Chunking: 500 tokens with 50-token overlap.
- Embeddings: `gemini-embedding-001`, 3072 dimensions, via the OpenAI SDK pointed at Gemini's OpenAI-compatible endpoint. Paid OpenAI is a config switch.
- Vector store: ChromaDB (Docker Compose), cosine distance converted to similarity `1 - d/2`.
- Retrieval: top 5 chunks; average similarity is the confidence score; below 0.72 the bot says it is not confident instead of answering.
- Generation: `gemini-flash-lite-latest`, temperature 0.3, max 1,000 tokens, system prompt restricts answers to context and asks for source references; last 6 messages of history included.
- Response returns top 3 sources with scores for citations.
- MongoDB (Mongoose): users (user/agent/admin roles), training sources with status and chunk counts, chat sessions, messages with citations. JWT + bcrypt auth.
- Socket.IO real-time chat with typing indicators. Ingestion reports progress stages (extracting, chunking, embedding, storing).
- Frontend: Next.js, Tailwind CSS, Framer Motion; dashboard, training panel (drag and drop), chat with sources.

Resume says: LangChain, OpenAI, ~30% fewer hallucinated answers, sliding window + top-K memory. Code has no LangChain; the site lists the code stack. "~30%" kept on the site as a resume figure per owner's choice, attributed to the confidence threshold.

## Project 03 — Mini Social (brand and creator campaign marketplace)

Live: https://mini-social-rho.vercel.app

Code (`src/`): Next.js 14 App Router, MUI + MUI X Data Grid / Date Pickers, Redux Toolkit, React Hook Form + Yup, NextAuth, react-quill editor, react-dropzone, JSZip.

- Routes: brand dashboard, creator dashboard, creator signup, multi-step brief builder (`brand`, `campaign`, `offer`, `creators`, `content`, `timing`, `ask`, `review` steps).
- Creator dashboard tabs: All, To-do, Deadlines, Content submitted, Complete, Issue, Get help; modals for post link, issue report, content upload.

Resume: two-sided marketplace, role-based dashboards, automatic campaign activation at creator limit, campaign lifecycle (draft, live, content review, completed), brand approve/reject with feedback, Socket.IO notifications, ~50% fewer API calls, ~40% faster approval turnaround. Resume also lists Tailwind CSS and React Query; the code uses MUI and Redux Toolkit, so the site lists the code stack.

## Project 04 — Postpal (cross-border shopping and courier admin)

Live (login required): https://postpal-admin.web.app

Code (`D:\Projects\new-postpal-admin`): React (CRA), Redux Toolkit, React Bootstrap, Firebase, Formik + Yup, Chart.js, FullCalendar, TinyMCE, react-data-table-component, jsPDF. Page groups: orders, shipping, shopping, shipment inbox, route partners, users, admins, easyPay.

Git history on this machine is under another author (client repo copy), so only resume claims are used for what Sahil built: super-admin panel for the full order lifecycle; orders, packages, shipments and users modules with server-side pagination, filters, search and bulk actions across 10K+ records (~); Firebase (Firestore, Auth) logic for order processing, package consolidation and tracking with role-based admin permissions.

## Project 05 — AI Insurance Chatbot (Dialogflow)

Code (`D:\Projects\Chatbot - Dialogflow`), all commits by Sahil, Dec 2024:

- Dialogflow ES intents with Node.js/Express webhook fulfillment (`@google-cloud/dialogflow`, `dialogflow-fulfillment`), authenticated webhook.
- Fallback knowledge path: website crawl (Puppeteer/cheerio) and PDF/DOCX parsing into OpenAI `text-embedding-ada-002` embeddings stored in MongoDB; cosine similarity picks the best chunk; GPT-3.5 answers from it; similarity is the confidence score ("AI confidence logic").
- Live agent desk: agent registration and login (Formik), chat and message models, Socket.IO, dynamic contact list.
- Frontend: React + Vite + Tailwind CSS.

Resume: claim status, policy FAQs, document checklists, custom intents and entities.

## Experience-only entries

- Cashremit (international money transfer): React.js and Next.js transfer flows, live exchange rate, fees, recipients, history; Redux Toolkit.
- WFHGO (workforce productivity): intern to team lead within months; set up structure and standards; coordinated a 4-member team (~); time tracking, attendance, calendar, tasks, session analytics. React.js + Firebase.

## Skills on the site

Only `status: 'approved'` skills from `master.js`, plus tools the code confirms Sahil used directly: Docker (Compose for ChromaDB in the RAG repo), Mongoose, Jest (39 test files in methaq-api), Formik/Yup, React Hook Form, i18next (Arabic RTL), CASL, AWS S3 (URL resolution work), Google Gemini API, Dialogflow.

## Left out on purpose

- Agentic Insurance Claims Assistant (status `pending`, not built).
- Any client hostnames other than the public product links on the resume, credentials, customer data, screenshots of real records.
