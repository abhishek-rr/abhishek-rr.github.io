export const SITE_URL = "https://abhishek-rr.github.io";
export const BLOG_TITLE = "Abhishek Ranjane — Blog";
export const BLOG_DESCRIPTION = "Personal thoughts, notes, and things I'm figuring out";
export const BLOG_PATH = "/blog/";
export const FEED_PATH = "/feed.xml";

export const feedAlternate = {
  "application/rss+xml": [{ title: BLOG_TITLE, url: FEED_PATH }],
};

export function postPath(slug: string): string {
  return `${BLOG_PATH}${slug}/`;
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}
