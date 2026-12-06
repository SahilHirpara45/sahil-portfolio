const ragSteps = [
  { label: "Ingest", detail: "PDF · URL · Q&A" },
  { label: "Chunk", detail: "500 tokens / 50 overlap" },
  { label: "Embed", detail: "3072-dim vectors" },
  { label: "Retrieve", detail: "top 5 · ChromaDB" },
  { label: "Gate", detail: "conf 0.86 ≥ 0.72" },
  { label: "Answer", detail: "3 cited sources" },
];

const chain = ["Agent", "HOD", "COO", "Approved"];

const CYCLE = 7.2;

export function HeroPipeline() {
  return (
    <div className="relative" aria-hidden>
      <div className="absolute -inset-6 -z-10 rounded-[28px] bg-accent-soft blur-2xl" />
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-border-strong" />
            <span className="size-2.5 rounded-full bg-border-strong" />
            <span className="size-2.5 rounded-full bg-border-strong" />
          </div>
          <span className="font-mono text-[11px] text-muted">what-i-build.ts</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-success uppercase">
            <span className="size-1.5 rounded-full bg-success" style={{ animation: "blink 1.6s steps(2) infinite" }} />
            live
          </span>
        </div>

        <div className="p-4 sm:p-5">
          <p className="mb-3 font-mono text-[11px] text-muted">
            <span className="text-accent">01</span> rag.query(&quot;Is flood damage covered?&quot;)
          </p>
          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {ragSteps.map((s, i) => (
              <li
                key={s.label}
                className="rounded-lg border border-border bg-bg-elevated px-3 py-2.5"
                style={{
                  animation: `pulse-step ${CYCLE}s ease-in-out infinite`,
                  animationDelay: `${(i * CYCLE) / ragSteps.length / 1.4}s`,
                }}
              >
                <span className="flex items-center gap-1.5 text-[13px] font-medium text-fg">
                  <span
                    className="size-1.5 rounded-full bg-accent"
                    style={{
                      animation: `pulse-dot ${CYCLE}s ease-in-out infinite`,
                      animationDelay: `${(i * CYCLE) / ragSteps.length / 1.4}s`,
                    }}
                  />
                  {s.label}
                </span>
                <span className="mt-0.5 block font-mono text-[10px] leading-4 text-muted">{s.detail}</span>
              </li>
            ))}
          </ol>

          <div className="my-4 border-t border-dashed border-border" />

          <p className="mb-3 font-mono text-[11px] text-muted">
            <span className="text-accent">02</span> claim.approve(&#123; amount, notes &#125;)
          </p>
          <ol className="flex items-center">
            {chain.map((step, i) => (
              <li key={step} className="flex flex-1 items-center last:flex-none">
                <span
                  className="rounded-md border border-border bg-bg-elevated px-2.5 py-1.5 font-mono text-[11px] whitespace-nowrap text-fg"
                  style={{
                    animation: `pulse-step ${CYCLE}s ease-in-out infinite`,
                    animationDelay: `${CYCLE / 2 + i * 0.7}s`,
                  }}
                >
                  {step}
                </span>
                {i < chain.length - 1 ? (
                  <span className="relative mx-1.5 h-px flex-1 overflow-hidden bg-border-strong">
                    <span
                      className="absolute inset-y-0 left-0 w-1/3 bg-accent"
                      style={{
                        animation: `travel-x ${CYCLE / 2}s linear infinite`,
                        animationDelay: `${i * 0.7}s`,
                      }}
                    />
                  </span>
                ) : null}
              </li>
            ))}
          </ol>

          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
            <div>
              <p className="text-sm font-semibold text-fg">MERN</p>
              <p className="font-mono text-[10px] text-muted">+ Next.js</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-fg">Agents</p>
              <p className="font-mono text-[10px] text-muted">+ tool calling</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-fg">RAG</p>
              <p className="font-mono text-[10px] text-muted">+ citations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
