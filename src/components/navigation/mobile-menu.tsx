"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { site } from "@/lib/site.config";
import { cn } from "@/lib/utils";
import { CloseIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, MenuIcon } from "@/components/ui/icons";
import { buttonClass } from "@/components/ui/button";
import { isActive } from "./nav-links";

type NavLink = { readonly href: string; readonly label: string };

export function MobileMenu({ links }: { links: readonly NavLink[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted hover:text-fg lg:hidden"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        data-testid="mobile-menu-button"
      >
        <MenuIcon size={18} />
      </button>
      {open
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className="fixed inset-0 z-50 lg:hidden"
            >
              <button
                type="button"
                aria-label="Close menu"
                tabIndex={-1}
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={() => setOpen(false)}
              />
              <div className="fade-up absolute inset-y-0 right-0 flex w-[min(320px,88vw)] flex-col border-l border-border bg-bg p-6">
                <div className="mb-8 flex items-center justify-between">
                  <p id={titleId} className="eyebrow">
                    Menu
                  </p>
                  <button
                    ref={closeRef}
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setOpen(false)}
                    className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted hover:text-fg"
                  >
                    <CloseIcon size={18} />
                  </button>
                </div>
                <nav aria-label="Mobile">
                  <ul className="flex flex-col gap-1">
                    <li>
                      <Link
                        href="/"
                        aria-current={pathname === "/" ? "page" : undefined}
                        className={cn(
                          "block rounded-lg px-3 py-2.5 text-lg",
                          pathname === "/" ? "bg-surface text-fg" : "text-muted hover:text-fg",
                        )}
                      >
                        Home
                      </Link>
                    </li>
                    {links.map((link) => {
                      const active = isActive(pathname, link.href);
                      return (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "block rounded-lg px-3 py-2.5 text-lg",
                              active ? "bg-surface text-fg" : "text-muted hover:text-fg",
                            )}
                          >
                            {link.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
                <div className="mt-auto flex flex-col gap-3 pt-8">
                  <a
                    href={site.resumePath}
                    download={site.resumeFileName}
                    className={buttonClass("primary", "md")}
                  >
                    <DownloadIcon size={16} /> Download resume
                  </a>
                  <div className="flex items-center gap-2">
                    <a href={`mailto:${site.email}`} className={cn(buttonClass("secondary", "md"), "flex-1")}>
                      <MailIcon size={16} /> Email
                    </a>
                    <a
                      href={site.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className={buttonClass("secondary", "md")}
                    >
                      <LinkedInIcon size={16} />
                    </a>
                    <a
                      href={site.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className={buttonClass("secondary", "md")}
                    >
                      <GitHubIcon size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
