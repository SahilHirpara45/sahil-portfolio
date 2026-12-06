# Sahil Hirpara — portfolio

Personal portfolio for Sahil Hirpara, Full Stack AI Engineer. Case studies, experience, skills, writing, resume and contact.

Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, MDX via `next-mdx-remote`, Mermaid diagrams, Resend for the contact form, Playwright and axe for tests.

## Run locally

Node 20.9 or newer (Node 22 LTS recommended).

```bash
npm install
npm run dev            # http://localhost:3000
```

The content loaders are cached. After editing an `.mdx` file, restart `npm run dev` to see the change.

## Checks

```bash
npm run typecheck
npm run lint
npm run check          # resume PDF, covers/diagrams per project, no placeholder copy
npm run build          # runs `check` first
npx playwright install chromium   # once
npm run test:e2e       # builds must exist; starts `next start` on port 3001
```

## Where things live

| What | File |
| --- | --- |
| Name, headline, proof stats, snapshot, pillars, principles | `src/lib/site.config.ts` |
| Work history and education | `src/lib/experience.ts` |
| Skills | `src/lib/expertise.ts` |
| Case studies | `src/content/projects/*.mdx` (file name = `slug`) |
| Blog posts | `src/content/blog/*.mdx` (`draft: true` hides a post in production) |
| Project card art and header diagram | `src/components/projects/project-cover.tsx`, `project-diagram.tsx` |
| Resume PDF | `public/resume/Sahil-Hirpara-Resume.pdf` |
| Theme colours | `src/app/globals.css` |
| Sources for every claim (not published) | `PROJECT_FACTS.md` |
| Open items for the owner | `CONTENT_TODO.md` |

### Update the resume

Rebuild the resumes in `D:\Resume\ATS Resumes` (`npm run build`), then:

```powershell
Copy-Item "D:\Resume\ATS Resumes\output\pdf\Sahil_Hirpara_Full_Stack_AI_Engineer.pdf" public\resume\Sahil-Hirpara-Resume.pdf
```

### Add a portrait

Put the photo at `public/portrait.jpg` and set `portraitPath: "/portrait.jpg"` in `src/lib/site.config.ts`.

### Add a project

1. Create `src/content/projects/<slug>.mdx` with the same frontmatter fields as the existing files.
2. Add a cover in `project-cover.tsx` and a diagram entry in `project-diagram.tsx` under the same slug. `npm run check` fails until both exist.

## Deploy on Vercel

1. Create an empty GitHub repo (for example `SahilHirpara45/portfolio`) and push:

   ```bash
   git remote add origin https://github.com/SahilHirpara45/portfolio.git
   git push -u origin main
   ```

2. On [vercel.com/new](https://vercel.com/new), import the repo. Framework preset: Next.js. No build settings to change.
3. In Project Settings → Environment Variables, add the values from `.env.example` that you need. `NEXT_PUBLIC_SITE_URL` must match the final domain (for example `https://sahilhirpara.vercel.app`, or your own domain).
4. Contact form: create a free key at [resend.com](https://resend.com/api-keys) with the same Gmail you want messages delivered to, and set `RESEND_API_KEY`. Leave `CONTACT_FROM_EMAIL` as `Portfolio <onboarding@resend.dev>` until you verify a domain.
5. Redeploy, then open `/`, `/contact`, `/resume`, `/sitemap.xml`, `/robots.txt` and `/feed.xml`.
6. Add the site to [Google Search Console](https://search.google.com/search-console) and submit `/sitemap.xml`.
7. Put the URL on LinkedIn (Featured and Contact info), the resume header, and the GitHub profile README in `docs/github-profile-README.md`.
