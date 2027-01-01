import Link from "next/link";
import Nav from "@/components/Nav";
import { getAllPosts, getPost } from "@/lib/posts";
import { BLOG_PATH, feedAlternate, postPath } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  return {
    title: `${post.title} — Abhishek Ranjane`,
    description: post.description,
    alternates: { canonical: postPath(post.slug), types: feedAlternate },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: postPath(post.slug),
      publishedTime: post.date,
      authors: ["Abhishek Ranjane"],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  return (
    <>
      <Nav />
      <main className="max-w-2xl mx-auto px-6 pt-28 pb-20 min-h-screen">
        <Link
          href={BLOG_PATH}
          className="text-text-muted text-xs hover:text-terminal-green transition-colors"
        >
          ← back
        </Link>

        <h1 className="text-terminal-green text-2xl font-bold mt-6 mb-1">
          {post.title}
        </h1>
        <time dateTime={post.date} className="block text-text-muted text-xs mb-10">{post.date}</time>

        <article
          className="prose-terminal"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </main>

      <footer className="border-t border-surface-border py-8 px-6 text-center text-xs text-text-muted">
        <p>&copy; {new Date().getFullYear()} Abhishek Ranjane</p>
      </footer>
    </>
  );
}
