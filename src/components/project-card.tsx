import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import type { ProjectMeta } from "@/lib/content";

export function ProjectCard({ project }: { project: ProjectMeta }) {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-5 transition-colors hover:border-foreground/25">
      <div>
        <div className="flex items-start justify-between gap-4">
          <Link
            href={`/projects/${project.slug}`}
            className="text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent"
          >
            {project.title}
          </Link>
          {project.status && (
            <span className="shrink-0 rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-muted">
              {project.status}
            </span>
          )}
        </div>

        <p className="mt-2 text-sm leading-6 text-muted">{project.summary}</p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-foreground/[0.04] px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs font-medium text-muted">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Code</span>
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 transition-colors hover:text-foreground"
            >
              <span>Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          <Link
            href={`/projects/${project.slug}`}
            className="text-foreground transition-colors hover:text-accent"
          >
            Case study &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
