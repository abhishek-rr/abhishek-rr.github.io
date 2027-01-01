import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const postsDir = path.join(process.cwd(), "posts");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  description: string;
};

export type Post = PostMeta & { contentHtml: string };

function readPost(slug: string) {
  const raw = fs.readFileSync(path.join(postsDir, `${slug}.md`), "utf8");
  const { data, content } = matter(raw);
  const date = data.date instanceof Date
    ? data.date.toISOString().slice(0, 10)
    : String(data.date ?? "");

  if (typeof data.title !== "string" || !data.title.trim()) {
    throw new Error(`Post "${slug}" requires a title`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
    throw new Error(`Post "${slug}" requires a valid YYYY-MM-DD date`);
  }

  const meta: PostMeta = {
    slug,
    title: data.title,
    date,
    description: typeof data.description === "string" ? data.description : "",
  };

  return { meta, content };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDir)) return [];

  return fs
    .readdirSync(postsDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => readPost(file.slice(0, -3)).meta)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getPost(slug: string): Post {
  if (!/^[a-z0-9-]+$/.test(slug)) {
    throw new Error(`Invalid post slug: ${slug}`);
  }

  const { meta, content } = readPost(slug);
  return { ...meta, contentHtml: marked.parse(content, { async: false }) };
}
