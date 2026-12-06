import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts, getProjects } from "@/lib/content";
import { site } from "@/lib/site.config";
import { formatDate } from "@/lib/utils";
import { MdxContent } from "@/components/mdx/mdx-content";
import { TableOfContents } from "@/components/mdx/toc";
import { PostCard } from "@/components/blog/post-card";
import { Badge } from "@/components/ui/primitives";
import { CopyButton } from "@/components/ui/copy-button";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/icons";
import { JsonLd } from "@/components/seo/json-ld";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      authors: [site.name],
      tags: post.tags,
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const [post, posts, projects] = await Promise.all([getPost(slug), getPosts(), getProjects()]);
  if (!post) notFound();

  const index = posts.findIndex((p) => p.slug === post.slug);
  const newer = posts[index - 1];
  const older = posts[index + 1];
  const related = posts.filter((p) => post.related.includes(p.slug)).slice(0, 2);
  const project = post.project ? projects.find((p) => p.slug === post.project) : undefined;
  const url = `${site.url}/blog/${post.slug}`;

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.publishedAt,
          url,
          author: { "@type": "Person", name: site.name, url: site.url },
          keywords: post.tags.join(", "),
        }}
      />
      <header className="relative overflow-hidden border-b border-border">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="container-site relative pt-10 pb-12 md:pt-14 md:pb-14">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-muted">
              <li>
                <Link href="/blog" className="hover:text-fg">
                  Blog
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-fg">{post.category}</li>
            </ol>
          </nav>
          <div className="mb-5 flex flex-wrap items-center gap-2 text-sm text-muted">
            <Badge tone="accent">{post.category}</Badge>
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <span aria-hidden>·</span>
            <span>{post.readingMinutes} min read</span>
          </div>
          <h1 className="h1 max-w-4xl">{post.title}</h1>
          <p className="mt-5 max-w-3xl text-lg text-muted md:text-xl">{post.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <CopyButton value={url} label="Copy link" copiedLabel="Link copied" size="sm" />
            {project ? (
              <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
                From the {project.shortTitle} case study <ArrowRightIcon size={13} />
              </Link>
            ) : null}
          </div>
        </div>
      </header>

      <div className="container-site py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
          <aside>
            <TableOfContents headings={post.headings} />
          </aside>
          <div className="min-w-0">
            <MdxContent source={post.body} />
            {post.tags.length ? (
              <ul className="mt-12 flex flex-wrap gap-2" aria-label="Tags">
                {post.tags.map((t) => (
                  <li key={t} className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted">
                    #{t}
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="card mt-10 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold">{site.name}</p>
                <p className="text-sm text-muted">
                  {site.jobTitle}. I write about the systems I build.
                </p>
              </div>
              <Link href="/contact" className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
                Get in touch <ArrowRightIcon size={13} />
              </Link>
            </div>
          </div>
        </div>

        {related.length ? (
          <section aria-labelledby="related-heading" className="mt-16 border-t border-border pt-10">
            <h2 id="related-heading" className="h3 mb-6">
              Related posts
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </section>
        ) : null}

        <nav aria-label="More posts" className="mt-12 grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
          {older ? (
            <Link href={`/blog/${older.slug}`} className="card card-hover group p-5">
              <span className="flex items-center gap-2 text-sm text-muted">
                <ArrowLeftIcon size={14} /> Older
              </span>
              <span className="mt-2 block font-semibold group-hover:text-accent">{older.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer ? (
            <Link href={`/blog/${newer.slug}`} className="card card-hover group p-5 text-right">
              <span className="flex items-center justify-end gap-2 text-sm text-muted">
                Newer <ArrowRightIcon size={14} />
              </span>
              <span className="mt-2 block font-semibold group-hover:text-accent">{newer.title}</span>
            </Link>
          ) : null}
        </nav>
      </div>
    </article>
  );
}
