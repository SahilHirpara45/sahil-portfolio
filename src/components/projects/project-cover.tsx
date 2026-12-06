import { cn } from "@/lib/utils";

function Node({
  children,
  active,
  className,
}: {
  children: React.ReactNode;
  active?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-md border px-2 py-1 font-mono text-[10px] leading-none whitespace-nowrap",
        active ? "border-accent/60 bg-accent-soft text-accent" : "border-border-strong bg-bg-elevated text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

function Line({ vertical }: { vertical?: boolean }) {
  return vertical ? (
    <span className="mx-auto block h-3 w-px bg-border-strong" aria-hidden />
  ) : (
    <span className="block h-px w-3 shrink-0 bg-border-strong sm:w-4" aria-hidden />
  );
}

function MethaqCover() {
  return (
    <div className="flex flex-col items-center gap-0">
      <div className="flex items-center">
        <Node>FNOL</Node>
        <Line />
        <Node>Survey</Node>
        <Line />
        <Node>Quote</Node>
      </div>
      <Line vertical />
      <div className="flex items-center">
        <Node>Agent</Node>
        <Line />
        <Node>HOD</Node>
        <Line />
        <Node>COO</Node>
        <Line />
        <Node active>Approved</Node>
      </div>
      <Line vertical />
      <div className="flex items-center">
        <Node>TPI recovery</Node>
        <Line />
        <Node active>Settlement</Node>
      </div>
    </div>
  );
}

function RagCover() {
  return (
    <div className="flex w-full max-w-[260px] flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <Node>PDF</Node>
        <Node>URL</Node>
        <Node>Q&amp;A</Node>
      </div>
      <div className="grid grid-cols-12 gap-1 rounded-md border border-border-strong bg-bg-elevated p-2" aria-hidden>
        {Array.from({ length: 36 }).map((_, i) => (
          <span
            key={i}
            className={cn(
              "size-1.5 rounded-full",
              [3, 8, 14, 22, 27].includes(i) ? "bg-accent" : "bg-border-strong",
            )}
          />
        ))}
      </div>
      <div className="rounded-md border border-accent/50 bg-accent-soft px-2.5 py-1.5">
        <p className="font-mono text-[10px] text-accent">answer · 3 sources · conf 0.86</p>
      </div>
    </div>
  );
}

function MiniSocialCover() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-col gap-1.5">
        <Node active>Brand</Node>
        <Node>Brief</Node>
      </div>
      <div className="flex flex-col items-center gap-1" aria-hidden>
        <span className="h-px w-8 bg-border-strong" />
        <span className="h-px w-8 bg-accent" />
        <span className="h-px w-8 bg-border-strong" />
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <Node>Creator</Node>
        <Node>Creator</Node>
        <Node active>Content</Node>
        <Node>Review</Node>
      </div>
    </div>
  );
}

function PostpalCover() {
  return (
    <div className="flex w-full max-w-[280px] flex-col gap-3">
      <div className="flex items-center">
        <Node>Buy</Node>
        <Line />
        <Node>Warehouse</Node>
        <Line />
        <Node>Consolidate</Node>
      </div>
      <div className="flex items-center justify-end">
        <Node>Ship</Node>
        <Line />
        <Node active>Delivered</Node>
      </div>
      <div className="rounded-md border border-border-strong bg-bg-elevated p-2" aria-hidden>
        {[70, 45, 85].map((w, i) => (
          <span key={i} className="mb-1 block h-1.5 rounded bg-border-strong last:mb-0" style={{ width: `${w}%` }} />
        ))}
      </div>
    </div>
  );
}

function ChatbotCover() {
  return (
    <div className="flex w-full max-w-[240px] flex-col gap-1.5">
      <span className="self-end rounded-lg rounded-br-sm border border-border-strong bg-bg-elevated px-2.5 py-1 font-mono text-[10px] text-muted">
        claim status?
      </span>
      <span className="self-start rounded-lg rounded-bl-sm border border-accent/50 bg-accent-soft px-2.5 py-1 font-mono text-[10px] text-accent">
        intent: claim.status
      </span>
      <span className="self-end rounded-lg rounded-br-sm border border-border-strong bg-bg-elevated px-2.5 py-1 font-mono text-[10px] text-muted">
        is flood covered?
      </span>
      <span className="self-start rounded-lg rounded-bl-sm border border-border-strong bg-bg-elevated px-2.5 py-1 font-mono text-[10px] text-muted">
        fallback → embeddings
      </span>
    </div>
  );
}

const covers: Record<string, () => React.JSX.Element> = {
  "methaq-motor-claims": MethaqCover,
  "rag-system": RagCover,
  "mini-social": MiniSocialCover,
  "postpal-admin": PostpalCover,
  "insurance-chatbot": ChatbotCover,
};

export function ProjectCover({ slug, className }: { slug: string; className?: string }) {
  const Cover = covers[slug];
  return (
    <div
      className={cn(
        "hero-grid relative flex items-center justify-center overflow-hidden rounded-lg border border-border bg-surface px-4 py-8",
        className,
      )}
      aria-hidden
    >
      {Cover ? <Cover /> : null}
    </div>
  );
}
