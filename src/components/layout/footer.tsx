import Link from "next/link";
import { navLinks, site } from "@/lib/site.config";
import { GitHubIcon, LinkedInIcon, MailIcon, RssIcon } from "@/components/ui/icons";

async function buildYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await buildYear();
  return (
    <footer className="border-t border-border">
      <div className="container-site grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div>
          <p className="text-[15px] font-semibold">{site.name}</p>
          <p className="mt-2 max-w-sm text-sm text-muted">
            {site.jobTitle} in {site.locality}. Building full stack products and AI features that
            hold up in production.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted hover:border-border-strong hover:text-fg"
            >
              <GitHubIcon size={16} />
            </a>
            <a
              href={site.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted hover:border-border-strong hover:text-fg"
            >
              <LinkedInIcon size={16} />
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label="Send an email"
              className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted hover:border-border-strong hover:text-fg"
            >
              <MailIcon size={16} />
            </a>
            <a
              href="/feed.xml"
              aria-label="RSS feed"
              className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted hover:border-border-strong hover:text-fg"
            >
              <RssIcon size={16} />
            </a>
          </div>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-3">Site</p>
          <ul className="grid gap-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-3">Hiring?</p>
          <ul className="grid gap-2 text-sm">
            <li>
              <Link href="/resume" className="text-muted hover:text-fg">
                Resume
              </Link>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="break-all text-muted hover:text-fg">
                {site.email}
              </a>
            </li>
            <li>
              <Link href="/contact" className="text-muted hover:text-fg">
                Send a message
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}
          </p>
          <p>Built with Next.js, TypeScript and MDX</p>
        </div>
      </div>
    </footer>
  );
}
