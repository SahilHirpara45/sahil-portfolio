import { getProject, getProjects } from "@/lib/content";
import { renderOg, ogSize } from "@/lib/og";

export const alt = "Project case study by Sahil Hirpara";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProject(slug);
  return renderOg({
    eyebrow: project ? `Case study · ${project.category}` : "Case study",
    title: project?.title ?? "Project",
    footer: project?.cardTech?.join(" · "),
  });
}
