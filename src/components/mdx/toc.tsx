import type { Heading } from "@/lib/content";
import { cn } from "@/lib/utils";

function TocList({ headings }: { headings: Heading[] }) {
  return (
    <ol className="grid gap-1.5 text-sm">
      {headings.map((h) => (
        <li key={h.id} className={cn(h.level === 3 && "pl-3")}>
          <a href={`#${h.id}`} className="block py-0.5 text-muted transition-colors hover:text-fg">
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function TableOfContents({ headings }: { headings: Heading[] }) {
  const items = headings.filter((h) => h.level === 2);
  if (!items.length) return null;
  return (
    <>
      <details className="card mb-8 p-4 lg:hidden">
        <summary className="cursor-pointer text-sm font-medium">On this page</summary>
        <div className="mt-3">
          <TocList headings={items} />
        </div>
      </details>
      <nav aria-label="On this page" className="sticky top-24 hidden lg:block">
        <p className="eyebrow mb-3">On this page</p>
        <TocList headings={items} />
      </nav>
    </>
  );
}
