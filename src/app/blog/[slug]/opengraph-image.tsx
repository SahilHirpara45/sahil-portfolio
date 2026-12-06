import { getPost, getPosts } from "@/lib/content";
import { renderOg, ogSize } from "@/lib/og";

export const alt = "Article by Sahil Hirpara";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  return renderOg({
    eyebrow: post ? `${post.category} · ${post.readingMinutes} min read` : "Writing",
    title: post?.title ?? "Writing",
  });
}
