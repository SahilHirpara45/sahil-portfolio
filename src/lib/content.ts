import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import { z } from "zod";
import { blogCategories, projectCategories, projectStatuses } from "@/types/content";

const CONTENT_DIR = path.join(process.cwd(), "src", "content");

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD");

export const projectSchema = z.object({
  slug: z.string().min(1),
  order: z.number().int().positive(),
  title: z.string().min(1),
  shortTitle: z.string().min(1),
  category: z.enum(projectCategories),
  status: z.enum(projectStatuses),
  period: z.string().min(1),
  summary: z.string().min(40),
  description: z.string().min(40),
  role: z.string().min(1),
  team: z.string().min(1),
  highlights: z.array(z.object({ value: z.string(), label: z.string() })).max(4),
  stack: z.array(z.object({ group: z.string(), items: z.array(z.string()).min(1) })).min(1),
  cardTech: z.array(z.string()).optional(),
  links: z
    .object({
      live: z.url().optional(),
      github: z.url().optional(),
      liveNote: z.string().optional(),
    })
    .default({}),
  screenshot: z
    .object({ src: z.string(), alt: z.string().min(10), width: z.number(), height: z.number() })
    .optional(),
  confidentialityNote: z.string().optional(),
  featured: z.boolean().default(false),
  publishedAt: isoDate,
});

export const postSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().min(40),
  publishedAt: isoDate,
  category: z.enum(blogCategories),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  related: z.array(z.string()).default([]),
  project: z.string().optional(),
});

export type Project = z.infer<typeof projectSchema> & { body: string; headings: Heading[] };
export type Post = z.infer<typeof postSchema> & {
  body: string;
  headings: Heading[];
  readingMinutes: number;
};
export type Heading = { id: string; text: string; level: 2 | 3 };

function extractHeadings(body: string): Heading[] {
  const withoutCode = body.replace(/```[\s\S]*?```/g, "");
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  for (const line of withoutCode.split("\n")) {
    const m = /^(#{1,3})\s+(.+?)\s*$/.exec(line);
    if (m) {
      const text = m[2].replace(/`/g, "");
      const id = slugger.slug(text);
      if (m[1].length > 1) headings.push({ id, text, level: m[1].length as 2 | 3 });
    }
  }
  return headings;
}

function readingMinutes(body: string) {
  const words = body.replace(/```[\s\S]*?```/g, "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

async function readDir(kind: "projects" | "blog") {
  const dir = path.join(CONTENT_DIR, kind);
  const files = (await fs.readdir(dir)).filter((f) => f.endsWith(".mdx"));
  return Promise.all(
    files.map(async (file) => {
      const raw = await fs.readFile(path.join(dir, file), "utf8");
      return { file, ...matter(raw) };
    }),
  );
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  const entries = await readDir("projects");
  const projects = entries.map(({ file, data, content }) => {
    const parsed = projectSchema.safeParse(data);
    if (!parsed.success) {
      throw new Error(`Invalid frontmatter in projects/${file}: ${parsed.error.message}`);
    }
    if (`${parsed.data.slug}.mdx` !== file) {
      throw new Error(`projects/${file}: slug must match the file name`);
    }
    return { ...parsed.data, body: content, headings: extractHeadings(content) };
  });
  return projects.sort((a, b) => a.order - b.order);
}

export async function getProject(slug: string) {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug) ?? null;
}

export async function getPosts(): Promise<Post[]> {
  "use cache";
  const entries = await readDir("blog");
  const posts = entries.map(({ file, data, content }) => {
    const parsed = postSchema.safeParse(data);
    if (!parsed.success) {
      throw new Error(`Invalid frontmatter in blog/${file}: ${parsed.error.message}`);
    }
    if (`${parsed.data.slug}.mdx` !== file) {
      throw new Error(`blog/${file}: slug must match the file name`);
    }
    return {
      ...parsed.data,
      body: content,
      headings: extractHeadings(content),
      readingMinutes: readingMinutes(content),
    };
  });
  return posts
    .filter((p) => process.env.NODE_ENV !== "production" || !p.draft)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getPost(slug: string) {
  const posts = await getPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}
