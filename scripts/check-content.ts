import fs from "node:fs";
import path from "node:path";

const cwd = process.cwd();
const errors: string[] = [];
const warnings: string[] = [];

const resume = path.join(cwd, "public", "resume", "Sahil-Hirpara-Resume.pdf");
if (!fs.existsSync(resume)) errors.push("Resume PDF is missing: public/resume/Sahil-Hirpara-Resume.pdf");

const projectsDir = path.join(cwd, "src", "content", "projects");
const slugs = fs
  .readdirSync(projectsDir)
  .filter((f) => f.endsWith(".mdx"))
  .map((f) => f.replace(/\.mdx$/, ""));

const cover = fs.readFileSync(path.join(cwd, "src", "components", "projects", "project-cover.tsx"), "utf8");
const diagram = fs.readFileSync(path.join(cwd, "src", "components", "projects", "project-diagram.tsx"), "utf8");
for (const slug of slugs) {
  if (!cover.includes(`"${slug}"`)) errors.push(`No cover for project "${slug}" in project-cover.tsx`);
  if (!diagram.includes(`"${slug}"`)) errors.push(`No diagram for project "${slug}" in project-diagram.tsx`);
}

if (!process.env.NEXT_PUBLIC_SITE_URL) {
  warnings.push("NEXT_PUBLIC_SITE_URL is not set; canonical URLs default to https://sahilhirpara.vercel.app");
}
if (!process.env.RESEND_API_KEY) {
  warnings.push("RESEND_API_KEY is not set; the contact form will ask visitors to email directly.");
}

for (const w of warnings) console.warn(`warn  ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`error ${e}`);
  process.exit(1);
}
console.log(`Content check passed (${slugs.length} projects).`);
