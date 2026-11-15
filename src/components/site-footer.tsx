import Link from "next/link";
import { Rss } from "lucide-react";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border py-10">
      <div className="mx-auto flex max-w-3xl flex-col items-start justify-between gap-4 px-6 text-sm text-muted sm:flex-row sm:items-center">
        <p>
          &copy; 2026 {siteConfig.name}
        </p>
        <div className="flex items-center gap-5">
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={siteConfig.social.x}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            X
          </a>
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <Link
            href="/rss.xml"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            <Rss className="h-3.5 w-3.5" />
            <span>RSS</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
