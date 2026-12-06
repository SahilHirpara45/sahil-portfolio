import Link from "next/link";
import { getPosts, getProjects } from "@/lib/content";
import { experienceEntries } from "@/lib/experience";
import { skillGroups } from "@/lib/expertise";
import { pillars, principles, proof, site, snapshot } from "@/lib/site.config";
import { HeroPipeline } from "@/components/hero/hero-pipeline";
import { ProjectCard } from "@/components/projects/project-card";
import { PostCard } from "@/components/blog/post-card";
import { ButtonLink } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { SectionHeader, StatusDot, TagList } from "@/components/ui/primitives";
import {
  ArrowRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from "@/components/ui/icons";
import { JsonLd } from "@/components/seo/json-ld";

export default async function Home() {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const current = experienceEntries[0];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.name,
          jobTitle: site.jobTitle,
          url: site.url,
          email: `mailto:${site.email}`,
          image: `${site.url}/opengraph-image`,
          worksFor: { "@type": "Organization", name: site.company },
          address: {
            "@type": "PostalAddress",
            addressLocality: site.locality,
            addressRegion: site.region,
            addressCountry: site.country,
          },
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "Sarvajanik College of Engineering and Technology",
          },
          knowsAbout: site.knowsAbout,
          sameAs: [site.githubUrl, site.linkedinUrl],
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
        <div className="container-site relative grid items-center gap-14 pt-14 pb-16 md:pt-20 md:pb-24 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          <div>
            <div className="fade-up mb-6 flex flex-wrap items-center gap-x-4 gap-y-2" style={{ "--i": 0 } as React.CSSProperties}>
              <StatusDot label="Open to new roles" />
              <span className="eyebrow">{site.eyebrow}</span>
            </div>
            <h1 className="h1 fade-up text-[clamp(2.25rem,5vw,3.75rem)]" style={{ "--i": 1 } as React.CSSProperties}>
              Full stack products, <span className="serif-accent">AI agents</span> and RAG
              systems that hold up in production.
            </h1>
            <p className="fade-up mt-6 max-w-xl text-lg text-muted md:text-xl" style={{ "--i": 2 } as React.CSSProperties}>
              I&apos;m {site.name}, a {site.jobTitle} with {site.yearsLine} of experience.{" "}
              {site.subheadline}
            </p>
            <p className="fade-up mt-4 max-w-xl text-[15px] text-muted" style={{ "--i": 3 } as React.CSSProperties}>
              {site.supporting}
            </p>
            <p className="fade-up mt-6 flex items-center gap-2 text-sm text-muted" style={{ "--i": 4 } as React.CSSProperties}>
              <MapPinIcon size={15} className="text-accent" />
              {site.locationLine}
            </p>
            <div className="fade-up mt-8 flex flex-wrap items-center gap-3" style={{ "--i": 5 } as React.CSSProperties}>
              <ButtonLink href="/projects">
                View my work <ArrowRightIcon size={15} />
              </ButtonLink>
              <a href={site.resumePath} download={site.resumeFileName} className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-bg-elevated px-4 text-[15px] font-medium hover:border-border-strong">
                <DownloadIcon size={15} /> Download resume
              </a>
              <ButtonLink href="/contact" variant="ghost">
                Let&apos;s talk
              </ButtonLink>
            </div>
            <div className="fade-up mt-8 flex items-center gap-5 text-sm" style={{ "--i": 6 } as React.CSSProperties}>
              <a href={site.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-fg">
                <GitHubIcon size={16} /> GitHub
              </a>
              <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-fg">
                <LinkedInIcon size={16} /> LinkedIn
              </a>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-muted hover:text-fg">
                <MailIcon size={16} /> Email
              </a>
            </div>
          </div>
          <div className="fade-up lg:pl-4" style={{ "--i": 3 } as React.CSSProperties}>
            <HeroPipeline />
          </div>
        </div>
      </section>

      {/* Proof strip */}
      <section aria-label="Highlights" className="border-b border-border">
        <dl className="container-site grid grid-cols-2 gap-x-6 gap-y-8 py-8 md:grid-cols-4 md:gap-x-0 md:divide-x md:divide-border md:py-10">
          {proof.map((p) => (
            <div key={p.label} className="flex flex-col-reverse justify-end gap-1 md:px-8 md:first:pl-0">
              <dt className="text-sm text-muted">{p.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight md:text-4xl">{p.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Recruiter snapshot */}
      <section aria-labelledby="snapshot-heading" className="section pb-0 md:pb-0 lg:pb-0">
        <div className="container-site">
          <div className="card relative overflow-hidden p-6 md:p-10">
            <div className="hero-glow pointer-events-none absolute inset-0 opacity-70" aria-hidden />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
              <div>
                <p className="eyebrow mb-3">For recruiters and hiring managers</p>
                <h2 id="snapshot-heading" className="h2">
                  The 10&#8209;second version
                </h2>
                <p className="mt-4 text-muted">{site.contactBand}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={site.resumePath} download={site.resumeFileName} className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-4 text-[15px] font-medium text-accent-fg hover:brightness-110">
                    <DownloadIcon size={15} /> Resume (PDF)
                  </a>
                  <CopyButton value={site.email} label="Copy email" copiedLabel="Email copied" />
                  <ButtonLink href={site.linkedinUrl} variant="secondary">
                    <LinkedInIcon size={15} /> LinkedIn
                  </ButtonLink>
                </div>
              </div>
              <dl className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
                {snapshot.map((s) => (
                  <div key={s.label} className="bg-bg-elevated p-4">
                    <dt className="eyebrow mb-1.5">{s.label}</dt>
                    <dd className="text-[15px] text-fg">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section aria-labelledby="work-heading" className="section">
        <div className="container-site">
          <SectionHeader
            id="work-heading"
            eyebrow="Selected work"
            title="Projects with real users and real rules"
            description="Insurance platforms, AI agents, RAG and marketplaces. Each case study shows what I built, the impact in numbers and the stack."
            action={
              <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
                All projects <ArrowRightIcon size={14} />
              </Link>
            }
          />
          <div className="grid gap-5 md:grid-cols-2">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} size="lg" />
            ))}
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section aria-labelledby="build-heading" className="section border-t border-border">
        <div className="container-site">
          <SectionHeader
            id="build-heading"
            eyebrow="What I build"
            title="Four things I am hired for"
          />
          <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2">
            {pillars.map((p, i) => (
              <div key={p.title} className="bg-bg-elevated p-6 md:p-8">
                <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="h3 mt-3">{p.title}</h3>
                <p className="mt-3 text-muted">{p.body}</p>
                <TagList items={p.tags} className="mt-5" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section aria-labelledby="skills-heading" className="section border-t border-border">
        <div className="container-site">
          <SectionHeader
            id="skills-heading"
            eyebrow="Engineering toolkit"
            title="Tools I use in production"
            description="Only tools I have shipped with and can discuss in depth."
            action={
              <Link href="/skills" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
                Full skills list <ArrowRightIcon size={14} />
              </Link>
            }
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.slice(0, 6).map((g) => (
              <div key={g.id} className="card p-6">
                <h3 className="text-base font-semibold">{g.title}</h3>
                <p className="mt-1 text-sm text-muted">{g.blurb}</p>
                <TagList items={g.items.slice(0, 7)} className="mt-4" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section aria-labelledby="principles-heading" className="section border-t border-border">
        <div className="container-site">
          <SectionHeader
            id="principles-heading"
            eyebrow="How I work"
            title="Engineering habits that keep production calm"
          />
          <ol className="grid gap-5 md:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p.title} className="flex gap-5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border-strong font-mono text-xs text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-muted">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Experience snapshot */}
      <section aria-labelledby="exp-heading" className="section border-t border-border">
        <div className="container-site">
          <SectionHeader
            id="exp-heading"
            eyebrow="Experience"
            title={`${current.title} at ${current.company}`}
            description={current.summary}
            action={
              <Link href="/experience" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
                Full timeline <ArrowRightIcon size={14} />
              </Link>
            }
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {current.projects.map((proj) => (
              <div key={proj.name} className="card flex flex-col p-6">
                <p className="eyebrow">{proj.context}</p>
                <h3 className="h3 mt-2">{proj.name}</h3>
                <ul className="mt-4 grid gap-2.5 text-[15px] text-muted">
                  {proj.points.slice(0, 2).map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                {proj.caseStudy ? (
                  <Link href={proj.caseStudy} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm text-accent hover:underline">
                    Read the case study <ArrowRightIcon size={14} />
                  </Link>
                ) : null}
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            {current.start} to {current.end} · Earlier: Software Developer at {site.company}, Jan 2022
            to Jun 2023, started as an intern.
          </p>
        </div>
      </section>

      {/* Writing */}
      {posts.length ? (
        <section aria-labelledby="writing-heading" className="section border-t border-border">
          <div className="container-site">
            <SectionHeader
              id="writing-heading"
              eyebrow="Writing"
              title="Notes from building these systems"
              action={
                <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
                  All posts <ArrowRightIcon size={14} />
                </Link>
              }
            />
            <div className="grid gap-5 md:grid-cols-3">
              {posts.slice(0, 3).map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* CTA */}
      <section aria-labelledby="cta-heading" className="section border-t border-border">
        <div className="container-site">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-bg-elevated px-6 py-12 text-center md:px-12 md:py-16">
            <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
            <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
            <div className="relative mx-auto max-w-2xl">
              <p className="eyebrow mb-4">Hiring for a full stack or AI role?</p>
              <h2 id="cta-heading" className="h2">
                Let&apos;s build something that <span className="serif-accent">ships</span>.
              </h2>
              <p className="mt-4 text-muted md:text-lg">{site.contactBand}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <ButtonLink href="/contact">
                  Get in touch <ArrowRightIcon size={15} />
                </ButtonLink>
                <ButtonLink href={`mailto:${site.email}`} variant="secondary">
                  <MailIcon size={15} /> {site.email}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
