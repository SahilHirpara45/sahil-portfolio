import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { education } from "@/lib/experience";
import { languages } from "@/lib/expertise";
import { principles, site } from "@/lib/site.config";
import { ButtonLink } from "@/components/ui/button";
import { Badge, TagList } from "@/components/ui/primitives";
import { ArrowRightIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MapPinIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sahil Hirpara: Full Stack AI Engineer in Surat with 4.5+ years building insurance, fintech and marketplace products.",
  alternates: { canonical: "/about" },
};

const timeline = [
  {
    year: "2018–2022",
    title: "B.E. in Computer Engineering",
    body: `${education.school}, ${education.score}.`,
  },
  {
    year: "Jan 2022",
    title: "Joined Opash Software as an intern",
    body: "Started on WFHGO, a React and Firebase productivity app, and was leading a 4-member team within months.",
  },
  {
    year: "2022–2023",
    title: "Software Developer",
    body: "React and Next.js product work for fintech and workforce clients, including Cashremit's money transfer flows.",
  },
  {
    year: "Jul 2023",
    title: "Senior Software Developer",
    body: "Full stack work on Mini Social and Postpal, then the Methaq insurance platform for a UAE insurer.",
  },
  {
    year: "Recent",
    title: "On-site in the UAE, and deeper into AI",
    body: "Rollout and soft launch with Methaq's claims team, then RAG systems with confidence gates and citations.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="container-site relative grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_320px] lg:items-center">
          <div>
            <p className="eyebrow mb-4">About</p>
            <h1 className="h1">
              I like the part where software meets <span className="serif-accent">real rules</span>.
            </h1>
            <div className="mt-8 grid max-w-2xl gap-5 text-lg text-muted">
              <p>
                I&apos;m {site.name}, a {site.jobTitle} based in {site.locality}, India. For the
                last {site.yearsLine} I have been building web products at {site.company}, from
                intern to Senior Software Developer.
              </p>
              <p>
                Most of my work sits where the business logic is hardest: insurance claims with
                multi-role approvals, third-party recovery and settlement rules, campaign
                lifecycles in a two-sided marketplace, and order flows that cross borders. I
                build both sides of that work: MongoDB schemas and Express APIs, and the Next.js
                screens the operations team uses all day.
              </p>
              <p>
                Lately I have been shipping Generative AI on top of that: RAG pipelines that cite
                their sources and chatbots that hand off to a person when they are unsure. On the
                claims side I wire document validation into forms, so a wrong upload is caught
                before a human has to find it.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.resumePath}
                download={site.resumeFileName}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-4 text-[15px] font-medium text-accent-fg hover:brightness-110"
              >
                <DownloadIcon size={15} /> Download resume
              </a>
              <ButtonLink href={site.linkedinUrl} variant="secondary">
                <LinkedInIcon size={15} /> LinkedIn
              </ButtonLink>
              <ButtonLink href={site.githubUrl} variant="secondary">
                <GitHubIcon size={15} /> GitHub
              </ButtonLink>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[320px]">
            <div className="card p-3">
              {site.portraitPath ? (
                <Image
                  src={site.portraitPath}
                  alt={`Portrait of ${site.name}`}
                  width={600}
                  height={720}
                  className="aspect-[5/6] w-full rounded-lg object-cover"
                  priority
                />
              ) : (
                <div className="hero-grid relative flex aspect-[5/6] w-full items-center justify-center overflow-hidden rounded-lg border border-border bg-surface">
                  <div className="hero-glow absolute inset-0" aria-hidden />
                  <span className="relative font-serif text-8xl text-accent italic" aria-hidden>
                    {site.initials}
                  </span>
                </div>
              )}
              <div className="px-2 pt-4 pb-1">
                <p className="font-semibold">{site.name}</p>
                <p className="text-sm text-muted">{site.jobTitle}</p>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                  <MapPinIcon size={14} className="text-accent" /> {site.locationLine}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="path-heading" className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow mb-3">The path so far</p>
            <h2 id="path-heading" className="h2">
              Intern to senior engineer at one company, across five products
            </h2>
            <p className="mt-4 text-muted">
              Staying at one company let me follow products from the first commit to production
              support, and take on more of each system every year.
            </p>
          </div>
          <ol className="relative border-l border-border pl-8">
            {timeline.map((t) => (
              <li key={t.title} className="relative pb-10 last:pb-0">
                <span className="absolute top-1.5 -left-[37px] size-2.5 rounded-full border-2 border-bg bg-accent" aria-hidden />
                <p className="font-mono text-xs text-accent">{t.year}</p>
                <h3 className="mt-1 text-lg font-semibold">{t.title}</h3>
                <p className="mt-1.5 text-muted">{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="how-heading" className="section border-t border-border">
        <div className="container-site">
          <p className="eyebrow mb-3">How I work</p>
          <h2 id="how-heading" className="h2 max-w-2xl">
            What a team gets when I join
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="card p-6">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="facts-heading" className="section border-t border-border">
        <div className="container-site grid gap-5 md:grid-cols-3">
          <h2 id="facts-heading" className="sr-only">
            Quick facts
          </h2>
          <div className="card p-6">
            <p className="eyebrow mb-3">Education</p>
            <p className="font-semibold">{education.degree}</p>
            <p className="mt-1 text-sm text-muted">{education.school}</p>
            <p className="mt-3 flex flex-wrap gap-2">
              <Badge tone="accent">{education.score}</Badge>
              <Badge>
                {education.start}–{education.end}
              </Badge>
            </p>
          </div>
          <div className="card p-6">
            <p className="eyebrow mb-3">Languages I code in</p>
            <TagList items={languages} />
          </div>
          <div className="card p-6">
            <p className="eyebrow mb-3">Looking for</p>
            <p className="text-muted">{site.contactBand}</p>
            <Link href="/contact" className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
              Start a conversation <ArrowRightIcon size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
