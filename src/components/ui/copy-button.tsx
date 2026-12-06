"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { buttonClass } from "./button";
import { CheckIcon, CopyIcon } from "./icons";

export function CopyButton({
  value,
  label,
  copiedLabel = "Copied",
  variant = "secondary",
  size = "md",
  className,
}: {
  value: string;
  label: string;
  copiedLabel?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={cn(buttonClass(variant, size), className)}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.prompt("Copy this:", value);
        }
      }}
    >
      {copied ? <CheckIcon size={15} className="text-success" /> : <CopyIcon size={15} />}
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
