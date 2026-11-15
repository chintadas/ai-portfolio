import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MdxContent } from "@/components/mdx-content";
import { formatDate, getAllEssays, getEssayBySlug } from "@/lib/content";

export function generateStaticParams() {
  return getAllEssays().map((essay) => ({ slug: essay.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const essay = getEssayBySlug(slug);
  if (!essay) {
    return { title: "Essay Not Found" };
  }

  return {
    title: essay.title,
    description: essay.summary,
    openGraph: {
      title: essay.title,
      description: essay.summary,
      type: "article",
      publishedTime: essay.date,
      tags: essay.tags,
    },
  };
}

export default async function EssayDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const essay = getEssayBySlug(slug);

  if (!essay) {
    notFound();
  }

  return (
    <article className="space-y-10">
      <div>
        <Link
          href="/writing"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to writing</span>
        </Link>
      </div>

      <header className="space-y-4 border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
          <time dateTime={essay.date}>{formatDate(essay.date)}</time>
          <span>&middot;</span>
          <span>{essay.readingTime}</span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {essay.title}
        </h1>

        <p className="text-base leading-7 text-muted">{essay.summary}</p>

        {essay.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {essay.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-foreground/[0.04] px-2.5 py-0.5 font-mono text-xs text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      <MdxContent source={essay.content} />
    </article>
  );
}
