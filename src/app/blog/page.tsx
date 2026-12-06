import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { PostCard } from "@/components/blog/post-card";
import { Badge } from "@/components/ui/primitives";
import { ArrowRightIcon, RssIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes by Sahil Hirpara on RAG, chatbots, React forms and insurance workflows, written from real projects.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p.slug !== featured?.slug);

  return (
    <section className="section pt-14 md:pt-20">
      <div className="container-site">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Blog</p>
            <h1 className="h1">Notes from the build</h1>
            <p className="mt-5 text-lg text-muted">
              Short, specific write-ups of problems I solved in real projects, with diagrams and
              code.
            </p>
          </div>
          <a href="/feed.xml" className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
            <RssIcon size={15} /> RSS feed
          </a>
        </div>

        {featured ? (
          <article className="card card-hover group relative mb-8 grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-end md:p-10">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-muted">
                <Badge tone="accent">Featured</Badge>
                <Badge>{featured.category}</Badge>
                <time dateTime={featured.publishedAt}>{formatDate(featured.publishedAt)}</time>
                <span aria-hidden>·</span>
                <span>{featured.readingMinutes} min read</span>
              </div>
              <h2 className="h2 max-w-3xl group-hover:text-accent">
                <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0 after:rounded-xl">
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-4 max-w-2xl text-muted md:text-lg">{featured.description}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm text-accent">
              Read <ArrowRightIcon size={14} />
            </span>
          </article>
        ) : null}

        <div className="grid gap-5 md:grid-cols-2">
          {rest.map((post) => (
            <PostCard key={post.slug} post={post} headingLevel="h2" />
          ))}
        </div>
      </div>
    </section>
  );
}
