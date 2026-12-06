import Link from "next/link";
import { navLinks, site } from "@/lib/site.config";
import { ThemeToggle } from "@/components/ui/theme";
import { NavLinks } from "@/components/navigation/nav-links";
import { MobileMenu } from "@/components/navigation/mobile-menu";
import { PaletteTrigger } from "@/components/navigation/command-palette";
import { DownloadIcon } from "@/components/ui/icons";
import { buttonClass } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-bg/80 backdrop-blur-md supports-[backdrop-filter]:bg-bg/65">
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 rounded-md"
          aria-label={`${site.name}, home`}
        >
          <span className="relative inline-flex size-8 items-center justify-center rounded-lg border border-border-strong bg-surface font-mono text-[13px] font-semibold text-fg transition-colors group-hover:border-accent">
            {site.initials}
            <span className="absolute -right-0.5 -bottom-0.5 size-2 rounded-full bg-accent" />
          </span>
          <span className="hidden text-[15px] font-semibold tracking-tight sm:inline">
            {site.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <NavLinks links={navLinks} />
        </nav>

        <div className="flex items-center gap-2">
          <PaletteTrigger />
          <a
            href={site.resumePath}
            download={site.resumeFileName}
            className={`${buttonClass("primary", "sm")} hidden sm:inline-flex`}
          >
            <DownloadIcon size={14} />
            Resume
          </a>
          <ThemeToggle />
          <MobileMenu links={navLinks} />
        </div>
      </div>
    </header>
  );
}
