import { renderOg, ogSize } from "@/lib/og";
import { site } from "@/lib/site.config";

export const alt = `${site.name}, ${site.jobTitle}`;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({
    eyebrow: `${site.jobTitle} · ${site.yearsLine}`,
    title: "Full stack products and AI systems that hold up in production.",
    footer: "MERN · Next.js · TypeScript · RAG · LLMs",
  });
}
