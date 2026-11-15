"use client";

import { useState } from "react";
import Link from "next/link";
import type { EssayMeta } from "@/lib/content";
import { TagFilterBar } from "./tag-pills";

function formatDisplayDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function WritingList({
  essays,
  tags,
}: {
  essays: EssayMeta[];
  tags: string[];
}) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = activeTag
    ? essays.filter((e) => e.tags.includes(activeTag))
    : essays;

  return (
    <div className="space-y-8">
      <TagFilterBar tags={tags} activeTag={activeTag} onSelect={setActiveTag} />
      {filtered.length === 0 ? (
        <p className="text-sm text-muted">No essays match this topic yet.</p>
      ) : (
        <ul className="divide-y divide-border">
          {filtered.map((essay) => (
            <li key={essay.slug} className="py-6 first:pt-0">
              <article className="group">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
                  <time dateTime={essay.date}>
                    {formatDisplayDate(essay.date)}
                  </time>
                  <span>&middot;</span>
                  <span>{essay.readingTime}</span>
                </div>

                <h2 className="mt-2 text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
                  <Link href={`/writing/${essay.slug}`}>{essay.title}</Link>
                </h2>

                <p className="mt-1.5 text-sm leading-6 text-muted">
                  {essay.summary}
                </p>

                {essay.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {essay.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-foreground/[0.04] px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
