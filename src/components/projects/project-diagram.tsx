import { Fragment } from "react";

const diagrams: Record<string, { caption: string; rows: string[][] }> = {
  "methaq-motor-claims": {
    caption: "How a motor claim moves from first notice to settlement",
    rows: [
      ["Customer FNOL", "Claim intake", "Survey and quotes"],
      ["Approval chain", "TPI recovery", "Premia settlement"],
    ],
  },
  "rag-system": {
    caption: "Train once, then every question is retrieved, gated and cited",
    rows: [
      ["Files, URLs, Q&A", "Chunk and embed", "ChromaDB"],
      ["Question", "Top 5 + confidence gate", "Cited answer"],
    ],
  },
  "mini-social": {
    caption: "From a brand's brief to approved creator content",
    rows: [
      ["Brief builder", "Campaign live", "Creators join"],
      ["Content submitted", "Brand review", "Completed"],
    ],
  },
  "postpal-admin": {
    caption: "The order lifecycle the admin panel manages",
    rows: [
      ["Order placed", "Purchased for user", "Warehouse"],
      ["Consolidated", "Shipped", "Delivered"],
    ],
  },
  "insurance-chatbot": {
    caption: "Known intents go to Dialogflow, everything else to the knowledge base or a person",
    rows: [
      ["Customer message", "Dialogflow intent", "Webhook answer"],
      ["No match", "Embedding search", "Live agent"],
    ],
  },
};

export function ProjectDiagram({ slug }: { slug: string }) {
  const d = diagrams[slug];
  if (!d) return null;
  return (
    <figure className="card p-5 md:p-6">
      <div className="flex flex-col gap-3">
        {d.rows.map((row, r) => (
          <ol key={r} className="flex flex-col gap-2 md:flex-row md:items-center md:gap-0">
            {row.map((label, i) => (
              <Fragment key={label}>
                <li className="flex-1 rounded-lg border border-border bg-surface px-3 py-2.5 text-center text-sm text-fg md:min-w-0">
                  <span className="mr-2 font-mono text-[11px] text-accent">
                    {String(r * row.length + i + 1).padStart(2, "0")}
                  </span>
                  {label}
                </li>
                {i < row.length - 1 ? (
                  <li aria-hidden className="mx-auto h-3 w-px bg-border-strong md:mx-0 md:h-px md:w-6 md:shrink-0" />
                ) : null}
              </Fragment>
            ))}
          </ol>
        ))}
      </div>
      <figcaption className="mt-4 text-sm text-muted">{d.caption}</figcaption>
    </figure>
  );
}
