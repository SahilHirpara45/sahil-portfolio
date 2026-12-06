import "@/lib/node-polyfills";
import type { ComponentProps, ReactNode } from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { Mermaid } from "./mermaid";

type MdNode = {
  type: string;
  lang?: string | null;
  meta?: string | null;
  value?: string;
  name?: string;
  attributes?: unknown[];
  children?: MdNode[];
};

function remarkMermaid() {
  return (tree: MdNode) => {
    const walk = (node: MdNode) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (child.type === "code" && child.lang === "mermaid") {
          const caption = /caption="([^"]+)"/.exec(child.meta ?? "")?.[1];
          const attributes = [
            { type: "mdxJsxAttribute", name: "encoded", value: encodeURIComponent(child.value ?? "") },
          ];
          if (caption) attributes.push({ type: "mdxJsxAttribute", name: "caption", value: caption });
          return { type: "mdxJsxFlowElement", name: "Mermaid", attributes, children: [] };
        }
        walk(child);
        return child;
      });
    };
    walk(tree);
  };
}

function Callout({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="not-prose my-6 rounded-xl border border-accent/30 bg-accent-soft px-5 py-4">
      {title ? <p className="mb-1 text-sm font-semibold text-fg">{title}</p> : null}
      <div className="text-[15px] text-muted [&_p+p]:mt-2">{children}</div>
    </aside>
  );
}

function Anchor({ href = "", ...props }: ComponentProps<"a">) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    />
  );
}

function Table(props: ComponentProps<"table">) {
  return (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  );
}

const components = { Mermaid, Callout, a: Anchor, table: Table };

export async function MdxContent({ source }: { source: string }) {
  "use cache";
  const { content } = await compileMDX({
    source,
    components,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm, remarkMermaid],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypePrettyCode,
            {
              theme: { dark: "github-dark-dimmed", light: "github-light" },
              keepBackground: false,
              defaultLang: "plaintext",
            },
          ],
        ],
      },
    },
  });
  return <div className="prose">{content}</div>;
}
