import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL, feedAlternate } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Abhishek Ranjane",
  description: "Software Development Engineer",
  alternates: { types: feedAlternate },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
