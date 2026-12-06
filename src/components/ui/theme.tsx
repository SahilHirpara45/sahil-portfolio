"use client";

import { useCallback, useLayoutEffect, useSyncExternalStore } from "react";
import { MonitorIcon, MoonIcon, SunIcon } from "./icons";

export type ThemePref = "dark" | "light" | "system";

const STORAGE_KEY = "theme";

export const themeScript = `(function(){try{var p=localStorage.getItem("${STORAGE_KEY}")||"dark";var t=p==="system"?(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"):p;var c=document.documentElement.classList;c.remove("dark","light");c.add(t)}catch(e){}})()`;

function resolve(pref: ThemePref): "dark" | "light" {
  if (pref === "system") {
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  return pref;
}

export function applyTheme(pref: ThemePref) {
  const root = document.documentElement;
  root.classList.remove("dark", "light");
  root.classList.add(resolve(pref));
  try {
    localStorage.setItem(STORAGE_KEY, pref);
  } catch {}
  window.dispatchEvent(new Event("themechange"));
}

function readPref(): ThemePref {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === "light" || v === "dark" || v === "system") return v;
  } catch {}
  return "dark";
}

function subscribe(cb: () => void) {
  window.addEventListener("themechange", cb);
  window.addEventListener("storage", cb);
  const mq = window.matchMedia("(prefers-color-scheme: light)");
  mq.addEventListener("change", cb);
  return () => {
    window.removeEventListener("themechange", cb);
    window.removeEventListener("storage", cb);
    mq.removeEventListener("change", cb);
  };
}

export function useThemePref() {
  return useSyncExternalStore(subscribe, readPref, () => "dark" as ThemePref);
}

const order: ThemePref[] = ["dark", "light", "system"];
const labels: Record<ThemePref, string> = {
  dark: "Dark theme",
  light: "Light theme",
  system: "System theme",
};

export function ThemeToggle() {
  const pref = useThemePref();

  // React clears the class set by the inline script on the dev Strict Mode remount.
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("dark") && !root.classList.contains("light")) {
      root.classList.add(resolve(readPref()));
    }
  }, []);

  const next = order[(order.indexOf(pref) + 1) % order.length];
  const onClick = useCallback(() => applyTheme(next), [next]);
  const Icon = pref === "light" ? SunIcon : pref === "system" ? MonitorIcon : MoonIcon;

  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-border-strong hover:text-fg"
      aria-label={`${labels[pref]}. Switch to ${labels[next].toLowerCase()}`}
      title={labels[next]}
      data-testid="theme-toggle"
    >
      <Icon size={16} />
    </button>
  );
}
