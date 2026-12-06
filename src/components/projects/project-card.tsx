import Link from "next/link";
import type { Project } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/primitives";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { ProjectCover } from "./project-cover";

export function ProjectCard({
  project,
  size = "md",
  headingLevel = "h3",
}: {
  project: Project;
  size?: "lg" | "md";
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  const tech = (project.cardTech ?? project.stack.flatMap((s) => s.items)).slice(0, size === "lg" ? 5 : 4);
  return (
    <article className="card card-hover group relative flex h-full flex-col p-3">
      <ProjectCover slug={project.slug} className={size === "lg" ? "h-52 md:h-60" : "h-44"} />
      <div className="flex flex-1 flex-col px-2 pt-5 pb-3">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] text-accent">{String(project.order).padStart(2, "0")}</span>
          <Badge>{project.category}</Badge>
          <Badge tone={project.status === "Live in production" || project.status === "Live" ? "success" : "neutral"}>
            {project.status}
          </Badge>
        </div>
        <H className={cn("h3 flex items-start justify-between gap-3", size === "lg" && "md:text-2xl")}>
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-xl">
            {project.title}
          </Link>
          <ArrowUpRightIcon
            size={18}
            className="mt-1 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
          />
        </H>
        <p className="mt-2 text-[15px] text-muted">{project.summary}</p>
        {project.highlights.length ? (
          <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-4">
            {project.highlights.slice(0, 2).map((h) => (
              <div key={h.label} className="flex flex-col-reverse">
                <dt className="text-xs text-muted">{h.label}</dt>
                <dd className="text-lg font-semibold tracking-tight text-fg">{h.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <p className="mt-auto pt-5 font-mono text-[11px] text-muted">{tech.join(" · ")}</p>
      </div>
    </article>
  );
}
