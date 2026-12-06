import type { Metadata } from "next";
import Link from "next/link";
import { languages, skillGroups } from "@/lib/expertise";
import { TagList } from "@/components/ui/primitives";
import { ArrowRightIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Skills of Sahil Hirpara: React, Next.js, TypeScript, Node.js, MongoDB, RAG, embeddings, LLM APIs, Jest and Docker, with where each was used.",
  alternates: { canonical: "/skills" },
};

const evidence: Record<string, { label: string; href: string }[]> = {
  frontend: [
    { label: "Methaq claims CRM", href: "/projects/methaq-motor-claims" },
    { label: "Mini Social brief builder", href: "/projects/mini-social" },
  ],
  backend: [
    { label: "Methaq claims API", href: "/projects/methaq-motor-claims" },
    { label: "RAG System API", href: "/projects/rag-system" },
  ],
  ai: [
    { label: "RAG System", href: "/projects/rag-system" },
    { label: "Insurance AI agent", href: "/projects/insurance-chatbot" },
  ],
  data: [
    { label: "ChromaDB + MongoDB in the RAG System", href: "/projects/rag-system" },
    { label: "Firestore in Postpal", href: "/projects/postpal-admin" },
  ],
  quality: [{ label: "39 Jest test files on claims helpers", href: "/projects/methaq-motor-claims" }],
  practices: [{ label: "On-site rollout in the UAE", href: "/experience" }],
};

export default function SkillsPage() {
  return (
    <section className="section pt-14 md:pt-20">
      <div className="container-site">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow mb-3">Skills</p>
          <h1 className="h1">The toolkit, with receipts</h1>
          <p className="mt-5 text-lg text-muted">
            Every group links to the project where I used it, so you can see the tool in context
            instead of a list of logos.
          </p>
          <div className="mt-6">
            <p className="eyebrow mb-2">Languages</p>
            <TagList items={languages} />
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((g) => (
            <section key={g.id} aria-labelledby={`skill-${g.id}`} className="card flex flex-col p-6 md:p-7">
              <h2 id={`skill-${g.id}`} className="h3">
                {g.title}
              </h2>
              <p className="mt-1.5 text-muted">{g.blurb}</p>
              <TagList items={g.items} className="mt-5" />
              {evidence[g.id]?.length ? (
                <div className="mt-auto pt-6">
                  <p className="eyebrow mb-2">Used in</p>
                  <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
                    {evidence[g.id].map((e) => (
                      <li key={e.label}>
                        <Link href={e.href} className="inline-flex items-center gap-1 text-accent hover:underline">
                          {e.label} <ArrowRightIcon size={12} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
