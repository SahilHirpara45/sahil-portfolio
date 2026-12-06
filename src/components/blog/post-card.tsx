import Link from "next/link";
import type { Post } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/primitives";

export function PostCard({ post, headingLevel = "h3" }: { post: Post; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className="card card-hover group relative flex h-full flex-col p-6">
      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-muted">
        <Badge>{post.category}</Badge>
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        <span aria-hidden>·</span>
        <span>{post.readingMinutes} min read</span>
      </div>
      <H className="h3 group-hover:text-accent">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:rounded-xl">
          {post.title}
        </Link>
      </H>
      <p className="mt-3 text-[15px] text-muted">{post.description}</p>
    </article>
  );
}
