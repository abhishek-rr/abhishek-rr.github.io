import Link from "next/link";
import Nav from "@/components/Nav";
import { getAllPosts } from "@/lib/posts";
import { BLOG_DESCRIPTION, BLOG_PATH, BLOG_TITLE, FEED_PATH, feedAlternate, postPath } from "@/lib/site";

export const metadata = {
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  alternates: { canonical: BLOG_PATH, types: feedAlternate },
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <>
      <Nav />
      <main className="max-w-4xl mx-auto px-6 pt-28 pb-20 min-h-screen">
        <div className="flex items-center justify-between gap-4 mb-2">
          <h1 className="text-terminal-green text-2xl font-bold">~/blog</h1>
          <a
            href={FEED_PATH}
            className="text-terminal-cyan text-sm hover:underline underline-offset-2"
            aria-label="Subscribe using RSS"
          >
            RSS
          </a>
        </div>
        <p className="text-text-muted text-sm mb-12">
          thoughts, notes, and things i&apos;m figuring out
        </p>

        {posts.length === 0 ? (
          <p className="text-text-muted text-sm">no posts yet.</p>
        ) : (
          <ul className="space-y-6">
            {posts.map((post) => (
              <li key={post.slug} className="group">
                <Link
                  href={postPath(post.slug)}
                  className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                >
                  <time dateTime={post.date} className="text-text-muted text-xs shrink-0 tabular-nums">
                    {post.date}
                  </time>
                  <span className="text-text-primary group-hover:text-terminal-green transition-colors">
                    {post.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>

      <footer className="border-t border-surface-border py-8 px-6 text-center text-xs text-text-muted">
        <p>&copy; {new Date().getFullYear()} Abhishek Ranjane</p>
      </footer>
    </>
  );
}
