import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/ui/icons";

const links = [
  { href: "/projects", label: "Case studies" },
  { href: "/experience", label: "Experience" },
  { href: "/blog", label: "Writing" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-site relative flex min-h-[60vh] flex-col items-start justify-center py-20">
        <p className="eyebrow mb-4">404 · confidence 0.12</p>
        <h1 className="h1 max-w-3xl">
          I&apos;m not confident this page <span className="serif-accent">exists</span>.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted">
          Like my RAG bot, I would rather say so than guess. Here are the closest matches:
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg-elevated px-4 py-2 text-[15px] hover:border-border-strong"
              >
                {l.label} <ArrowRightIcon size={14} className="text-accent" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <ButtonLink href="/">Back to home</ButtonLink>
        </div>
      </div>
    </section>
  );
}
