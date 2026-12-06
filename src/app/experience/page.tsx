import type { Metadata } from "next";
import Link from "next/link";
import { education, experienceEntries } from "@/lib/experience";
import { site } from "@/lib/site.config";
import { Badge } from "@/components/ui/primitives";
import { ArrowRightIcon, ArrowUpRightIcon, DownloadIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Work history of Sahil Hirpara: Senior Software Developer at Opash Software, building insurance, marketplace and fintech products since 2022.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <section className="section pt-14 md:pt-20">
      <div className="container-site">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Experience</p>
            <h1 className="h1">{site.yearsLine} at Opash Software</h1>
            <p className="mt-5 text-lg text-muted">
              From intern in January 2022 to Senior Software Developer, shipping products for
              clients in the UAE and worldwide.
            </p>
          </div>
          <a
            href={site.resumePath}
            download={site.resumeFileName}
            className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-lg border border-border bg-bg-elevated px-4 text-[15px] font-medium hover:border-border-strong md:self-auto"
          >
            <DownloadIcon size={15} /> Resume (PDF)
          </a>
        </div>

        <ol className="grid gap-14">
          {experienceEntries.map((role) => (
            <li key={role.id} className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <p className="font-mono text-sm text-accent">
                  {role.start} to {role.end}
                </p>
                <h2 className="h3 mt-2">{role.title}</h2>
                <p className="mt-1 text-muted">
                  {role.company} · {role.location}
                </p>
                {role.note ? (
                  <p className="mt-3">
                    <Badge>{role.note}</Badge>
                  </p>
                ) : null}
                <p className="mt-4 text-[15px] text-muted">{role.summary}</p>
              </div>
              <div className="grid gap-5">
                {role.projects.map((proj) => (
                  <article key={proj.name} className="card p-6 md:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold">{proj.name}</h3>
                        <p className="text-sm text-muted">{proj.context}</p>
                      </div>
                      <div className="flex flex-wrap gap-3 text-sm">
                        {proj.caseStudy ? (
                          <Link href={proj.caseStudy} className="inline-flex items-center gap-1 text-accent hover:underline">
                            Case study <ArrowRightIcon size={13} />
                          </Link>
                        ) : null}
                        {proj.href ? (
                          <a
                            href={proj.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-muted hover:text-fg"
                          >
                            Live site <ArrowUpRightIcon size={13} />
                          </a>
                        ) : null}
                      </div>
                    </div>
                    <ul className="mt-5 grid gap-3 text-[15px] text-muted">
                      {proj.points.map((pt) => (
                        <li key={pt} className="flex gap-3">
                          <span className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </li>
          ))}
        </ol>

        <section aria-labelledby="edu-heading" className="mt-20 border-t border-border pt-12">
          <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
            <div>
              <p className="font-mono text-sm text-accent">
                {education.start} to {education.end}
              </p>
              <h2 id="edu-heading" className="h3 mt-2">
                Education
              </h2>
            </div>
            <div className="card p-6 md:p-7">
              <h3 className="text-lg font-semibold">{education.degree}</h3>
              <p className="text-sm text-muted">{education.school}</p>
              <p className="mt-3">
                <Badge tone="accent">{education.score}</Badge>
              </p>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
