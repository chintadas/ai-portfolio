import type { Metadata } from "next";
import Link from "next/link";
import { Rss } from "lucide-react";
import { WritingList } from "@/components/writing-list";
import { siteConfig } from "@/config/site";
import { getAllEssays, getUniqueTags } from "@/lib/content";

export const metadata: Metadata = {
  title: siteConfig.blogTitle,
  description:
    "Essays and field notes on software engineering in the AI world.",
};

export default function WritingPage() {
  const essays = getAllEssays();
  const tags = getUniqueTags(essays);

  return (
    <div className="space-y-10">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            {siteConfig.blogTitle}
          </h1>
          <p className="max-w-xl text-base leading-7 text-muted">
            Thoughts on software architecture, evals, agent reliability, and
            shipping production systems with AI.
          </p>
        </div>

        <Link
          href="/rss.xml"
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:text-foreground"
        >
          <Rss className="h-3.5 w-3.5" />
          <span>RSS Feed</span>
        </Link>
      </header>

      <WritingList essays={essays} tags={tags} />
    </div>
  );
}
