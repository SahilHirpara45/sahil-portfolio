"use client";

import { useEffect, useId, useRef, useState } from "react";

function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function Mermaid({ encoded, caption }: { encoded: string; caption?: string }) {
  const chart = decodeURIComponent(encoded);
  const rawId = useId();
  const id = `mmd-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [themeKey, setThemeKey] = useState(0);

  useEffect(() => {
    const onTheme = () => setThemeKey((k) => k + 1);
    window.addEventListener("themechange", onTheme);
    return () => window.removeEventListener("themechange", onTheme);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { default: mermaid } = await import("mermaid");
        const isLight = document.documentElement.classList.contains("light");
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
          themeVariables: {
            darkMode: !isLight,
            background: cssVar("--bg-elevated"),
            primaryColor: cssVar("--surface"),
            primaryTextColor: cssVar("--fg"),
            primaryBorderColor: cssVar("--border-strong"),
            secondaryColor: cssVar("--surface-2"),
            tertiaryColor: cssVar("--bg-elevated"),
            lineColor: cssVar("--fg-muted"),
            textColor: cssVar("--fg"),
            mainBkg: cssVar("--surface"),
            nodeBorder: cssVar("--border-strong"),
            clusterBkg: cssVar("--bg-elevated"),
            clusterBorder: cssVar("--border"),
            edgeLabelBackground: cssVar("--bg-elevated"),
            actorBkg: cssVar("--surface"),
            actorBorder: cssVar("--border-strong"),
            actorTextColor: cssVar("--fg"),
            signalColor: cssVar("--fg-muted"),
            signalTextColor: cssVar("--fg"),
            noteBkgColor: cssVar("--accent-soft"),
            noteBorderColor: cssVar("--accent"),
            noteTextColor: cssVar("--fg"),
            fontSize: "14px",
          },
          flowchart: { htmlLabels: true, curve: "basis", padding: 12 },
        });
        const { svg } = await mermaid.render(`${id}-${themeKey}`, chart);
        if (!cancelled && ref.current) {
          ref.current.innerHTML = svg;
          const el = ref.current.querySelector("svg");
          if (el) {
            el.setAttribute("role", "img");
            el.setAttribute("aria-label", caption ?? "Diagram");
            el.style.height = "auto";
          }
          setState("ready");
        }
      } catch {
        if (!cancelled) setState("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chart, id, themeKey, caption]);

  return (
    <figure className="not-prose my-8 rounded-xl border border-border bg-bg-elevated p-4 md:p-6" data-mermaid={state}>
      <div ref={ref} className="flex justify-center overflow-x-auto [&_svg]:mx-auto" />
      {state === "loading" ? (
        <div className="flex h-40 items-center justify-center font-mono text-xs text-muted" aria-hidden>
          Rendering diagram…
        </div>
      ) : null}
      {state === "error" ? (
        <pre className="overflow-x-auto font-mono text-xs text-muted">{chart}</pre>
      ) : null}
      {caption ? (
        <figcaption className="mt-4 text-center text-sm text-muted">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
