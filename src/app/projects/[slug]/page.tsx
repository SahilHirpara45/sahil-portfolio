import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/content";
import { site } from "@/lib/site.config";
import { MdxContent } from "@/components/mdx/mdx-content";
import { TableOfContents } from "@/components/mdx/toc";
import { ProjectDiagram } from "@/components/projects/project-diagram";
import { Badge } from "@/components/ui/primitives";
import { ButtonLink } from "@/components/ui/button";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, GitHubIcon, LockIcon } from "@/components/ui/icons";
import { JsonLd } from "@/components/seo/json-ld";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: project.title,
      description: project.description,
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const [project, projects] = await Promise.all([getProject(slug), getProjects()]);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[index - 1];
  const next = projects[index + 1];

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          url: `${site.url}/projects/${project.slug}`,
          author: { "@type": "Person", name: site.name, url: site.url },
          datePublished: project.publishedAt,
          keywords: project.stack.flatMap((s) => s.items).join(", "),
        }}
      />
      <header className="relative overflow-hidden border-b border-border">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="container-site relative pt-10 pb-12 md:pt-14 md:pb-16">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-muted">
              <li>
                <Link href="/projects" className="hover:text-fg">
                  Projects
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-fg">
                {project.shortTitle}
              </li>
            </ol>
          </nav>
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <Badge tone="accent">{project.category}</Badge>
            <Badge
              tone={project.status === "Live in production" || project.status === "Live" ? "success" : "neutral"}
            >
              {project.status}
            </Badge>
            <span className="font-mono text-xs text-muted">{project.period}</span>
          </div>
          <h1 className="h1 max-w-4xl">{project.title}</h1>
          <p className="mt-5 max-w-3xl text-lg text-muted md:text-xl">{project.summary}</p>

          <dl className="mt-8 grid max-w-3xl gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="eyebrow mb-1">My role</dt>
              <dd className="text-fg">{project.role}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-1">Team</dt>
              <dd className="text-fg">{project.team}</dd>
            </div>
          </dl>

          {project.links.live || project.links.github ? (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.links.live ? (
                <ButtonLink href={project.links.live} variant="primary">
                  Visit live site <ArrowUpRightIcon size={15} />
                </ButtonLink>
              ) : null}
              {project.links.github ? (
                <ButtonLink href={project.links.github} variant="secondary">
                  <GitHubIcon size={15} /> View the code
                </ButtonLink>
              ) : null}
              {project.links.liveNote ? (
                <span className="text-sm text-muted">{project.links.liveNote}</span>
              ) : null}
            </div>
          ) : null}
        </div>
      </header>

      <div className="container-site py-12 md:py-16">
        {project.highlights.length ? (
          <dl className="mb-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
            {project.highlights.map((h) => (
              <div key={h.label} className="flex flex-col-reverse bg-bg-elevated p-5">
                <dt className="mt-1 text-sm text-muted">{h.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight md:text-3xl">{h.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        <ProjectDiagram slug={project.slug} />

        {project.screenshot ? (
          <figure className="card mt-8 overflow-hidden p-2">
            <Image
              src={project.screenshot.src}
              alt={project.screenshot.alt}
              width={project.screenshot.width}
              height={project.screenshot.height}
              className="h-auto w-full rounded-lg border border-border"
              sizes="(min-width: 1120px) 1056px, 100vw"
            />
          </figure>
        ) : null}

        {project.confidentialityNote ? (
          <aside className="mt-8 flex items-start gap-3 rounded-xl border border-border bg-surface px-5 py-4 text-sm text-muted">
            <LockIcon size={16} className="mt-0.5 shrink-0 text-accent" />
            <p>{project.confidentialityNote}</p>
          </aside>
        ) : null}

        <div className="mt-12 grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
          <aside className="lg:order-none">
            <TableOfContents headings={project.headings} />
          </aside>
          <div className="min-w-0">
            <MdxContent source={project.body} />

            <section aria-labelledby="stack-heading" className="mt-14 max-w-[68ch]">
              <h2 id="stack-heading" className="h3 mb-5">
                Stack at a glance
              </h2>
              <dl className="grid gap-4 sm:grid-cols-2">
                {project.stack.map((group) => (
                  <div key={group.group} className="card p-4">
                    <dt className="eyebrow mb-2">{group.group}</dt>
                    <dd className="text-sm text-fg">{group.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </div>

        <nav aria-label="More projects" className="mt-16 grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
          {prev ? (
            <Link href={`/projects/${prev.slug}`} className="card card-hover group p-5">
              <span className="flex items-center gap-2 text-sm text-muted">
                <ArrowLeftIcon size={14} /> Previous project
              </span>
              <span className="mt-2 block font-semibold group-hover:text-accent">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/projects/${next.slug}`} className="card card-hover group p-5 text-right">
              <span className="flex items-center justify-end gap-2 text-sm text-muted">
                Next project <ArrowRightIcon size={14} />
              </span>
              <span className="mt-2 block font-semibold group-hover:text-accent">{next.title}</span>
            </Link>
          ) : null}
        </nav>

        <div className="card mt-10 flex flex-col items-start justify-between gap-5 p-6 md:flex-row md:items-center md:p-8">
          <div>
            <p className="h3">Building something similar?</p>
            <p className="mt-1 text-muted">I am happy to walk through this project in detail in an interview.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact">Get in touch</ButtonLink>
            <ButtonLink href="/resume" variant="secondary">
              View resume
            </ButtonLink>
          </div>
        </div>
      </div>
    </article>
  );
}
