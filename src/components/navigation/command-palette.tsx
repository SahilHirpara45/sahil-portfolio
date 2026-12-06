"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { SearchIcon } from "@/components/ui/icons";

export type PaletteItem = {
  group: "Pages" | "Projects" | "Writing" | "Actions";
  label: string;
  hint?: string;
  href?: string;
  action?: "copy-email" | "theme" | "resume";
};

const OPEN_EVENT = "palette:open";

const PaletteDialog = dynamic(() => import("./palette-dialog"), { ssr: false });

export function PaletteTrigger() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="hidden h-9 items-center gap-2 rounded-lg border border-border bg-bg-elevated px-2.5 text-sm text-muted transition-colors hover:border-border-strong hover:text-fg md:inline-flex"
      aria-label="Open command palette"
      data-testid="palette-trigger"
    >
      <SearchIcon size={14} />
      <span className="hidden xl:inline">Search</span>
      <kbd className="rounded border border-border px-1.5 font-mono text-[11px] leading-5">Ctrl K</kbd>
    </button>
  );
}

export function CommandPalette({ items, email }: { items: PaletteItem[]; email: string }) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setLoaded(true);
        setOpen((v) => !v);
      }
    };
    const onOpen = () => {
      setLoaded(true);
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  if (!loaded) return null;
  return <PaletteDialog open={open} onOpenChange={setOpen} items={items} email={email} />;
}
