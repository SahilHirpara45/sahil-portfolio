import type { Metadata } from "next";
import { getProjects } from "@/lib/content";
import { ProjectCard } from "@/components/projects/project-card";
import { SectionHeader } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies by Sahil Hirpara: insurance claims workflows, a RAG system with citations, a creator marketplace, a courier admin and an insurance chatbot.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <section className="section pt-14 md:pt-20">
      <div className="container-site">
        <SectionHeader
          as="h1"
          eyebrow="Projects"
          title="Case studies"
          description="Five products I built and shipped: a UAE insurance claims platform, an AI agent, a RAG engine, a creator marketplace and a courier admin. Each one shows what I built, the impact and the stack."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <div key={p.slug} className={i === 0 ? "md:col-span-2" : undefined}>
              <ProjectCard project={p} size={i === 0 ? "lg" : "md"} headingLevel="h2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
