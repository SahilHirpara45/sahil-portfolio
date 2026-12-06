"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { applyTheme, useThemePref } from "@/components/ui/theme";
import type { PaletteItem } from "./command-palette";

const groups: PaletteItem["group"][] = ["Pages", "Projects", "Writing", "Actions"];

export default function PaletteDialog({
  open,
  onOpenChange,
  items,
  email,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: PaletteItem[];
  email: string;
}) {
  const router = useRouter();
  const pref = useThemePref();
  const [status, setStatus] = useState("");

  const run = async (item: PaletteItem) => {
    if (item.href) {
      onOpenChange(false);
      router.push(item.href);
      return;
    }
    if (item.action === "copy-email") {
      try {
        await navigator.clipboard.writeText(email);
        setStatus(`Copied ${email}`);
      } catch {
        setStatus(email);
      }
      setTimeout(() => onOpenChange(false), 700);
      return;
    }
    if (item.action === "theme") {
      applyTheme(pref === "light" ? "dark" : "light");
      onOpenChange(false);
      return;
    }
    if (item.action === "resume") {
      onOpenChange(false);
      window.open("/resume/Sahil-Hirpara-Resume.pdf", "_blank", "noopener");
    }
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={(v) => {
        setStatus("");
        onOpenChange(v);
      }}
      label="Command palette"
      overlayClassName="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
      contentClassName="fixed inset-x-4 top-[12vh] z-50 mx-auto max-w-xl overflow-hidden rounded-xl border border-border-strong bg-bg-elevated shadow-2xl"
      data-testid="command-palette"
    >
      <div className="border-b border-border px-4">
        <Command.Input
          placeholder="Search pages, projects, posts..."
          className="h-12 w-full bg-transparent text-[15px] text-fg outline-none placeholder:text-muted"
        />
      </div>
      <Command.List className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
        <Command.Empty className="px-3 py-6 text-center text-sm text-muted">
          No results.
        </Command.Empty>
        {groups.map((group) => {
          const groupItems = items.filter((i) => i.group === group);
          if (!groupItems.length) return null;
          return (
            <Command.Group
              key={group}
              heading={group}
              className="mb-1 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted [&_[cmdk-group-heading]]:uppercase"
            >
              {groupItems.map((item) => (
                <Command.Item
                  key={`${group}-${item.label}`}
                  value={`${item.label} ${item.hint ?? ""}`}
                  onSelect={() => run(item)}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-fg data-[selected=true]:bg-accent-soft data-[selected=true]:text-fg"
                >
                  <span className="truncate">{item.label}</span>
                  {item.hint ? (
                    <span className="shrink-0 truncate text-xs text-muted">{item.hint}</span>
                  ) : null}
                </Command.Item>
              ))}
            </Command.Group>
          );
        })}
      </Command.List>
      <div className="flex items-center justify-between border-t border-border px-4 py-2 font-mono text-[11px] text-muted">
        <span aria-live="polite">{status || "Enter to open · Esc to close"}</span>
        <span>Ctrl K</span>
      </div>
    </Command.Dialog>
  );
}
