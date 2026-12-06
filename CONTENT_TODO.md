# Content to-do

Internal list. Nothing here is published.

## Deploy

- [ ] Push to GitHub and import on Vercel (steps in `README.md`)
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the final domain
- [ ] Optional: `RESEND_API_KEY` so the contact form sends mail (otherwise it shows an email fallback)

## From you

- [ ] Profile photo for the About page (`public/portrait.jpg`, then set `portraitPath` in `site.config.ts`)
- [ ] Notice period and preferred relocation cities, if you want them in the recruiter snapshot
- [ ] Confirm the resume numbers marked `// VERIFY` in `D:\Resume\ATS Resumes\content\master.js` (~30% faster claim flows, ~40% faster APIs, ~35% page load, Lighthouse 90+, 10K+ Postpal records, ~50% fewer API calls, ~40% faster approvals, ~30% fewer hallucinations, 4-member team). They are on the site as written. Replace them with real numbers, or soften them, before interviews
- [ ] Postpal: git history on this machine is under another author, so the case study uses only resume claims. Add specifics you remember (modules, integrations)
- [ ] The UAE on-site trip: month and year, if you want it on the timeline

## Interview prep

The site shows everything on your resume plus what the code shows. Be ready to explain these in an interview:

- How each `~` number was measured (before and after values, which tool)
- LangChain in the RAG project (the local code calls the OpenAI SDK directly with Gemini as the default model)
- Tailwind CSS and React Query in Mini Social, and Material UI in Postpal (the local copies use MUI/Redux and React Bootstrap)
- Socket.IO notifications in Mini Social
- Skills you can also add to the resume, with proof in your own code: Docker (RAG repo), Mongoose, Jest (39 test files in methaq-api), React Hook Form, Formik + Yup

## Nice to have

- [ ] Screenshots or a 30-second screen recording of the RAG System with sample data (the Mini Social live site opens on a login page with placeholder text, so it was not used)
- [ ] Replace the lorem-ipsum text on the Mini Social login page, since the case study links to it
- [ ] Make `Chatbot-Dialogflow` public on GitHub (remove keys first) and add the link to its case study
- [ ] Pin `RAG-System` on your GitHub profile and add a README screenshot
- [ ] One more blog post every month or two, from a real problem you solved
