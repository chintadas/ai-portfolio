import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { siteConfig } from "@/config/site";
import { formatDate, getAllEssays, getAllProjects } from "@/lib/content";

export default function HomePage() {
  const allProjects = getAllProjects();
  const featuredProjects = allProjects.filter((p) => p.featured).slice(0, 4);
  const displayProjects =
    featuredProjects.length > 0 ? featuredProjects : allProjects.slice(0, 4);

  const latestEssays = getAllEssays().slice(0, 4);

  return (
    <div className="space-y-20">
      {/* Intro */}
      <section className="space-y-5">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          {siteConfig.role}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {siteConfig.tagline}
        </h1>
        <p className="max-w-2xl text-base leading-7 text-muted">
          {siteConfig.bio}
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-1 text-sm font-medium">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2 text-background transition-opacity hover:opacity-90"
          >
            <span>Explore projects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/writing"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-4 py-2 text-foreground transition-colors hover:border-foreground/30"
          >
            <span>Read essays</span>
          </Link>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="space-y-6">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Featured AI Projects
          </h2>
          <Link
            href="/projects"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            All projects &rarr;
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {displayProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Latest Writing */}
      <section className="space-y-6">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Latest Writing
          </h2>
          <Link
            href="/writing"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            All essays &rarr;
          </Link>
        </div>
        <ul className="divide-y divide-border">
          {latestEssays.map((essay) => (
            <li key={essay.slug} className="py-4 first:pt-0">
              <Link
                href={`/writing/${essay.slug}`}
                className="group flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline"
              >
                <span className="font-medium text-foreground transition-colors group-hover:text-accent">
                  {essay.title}
                </span>
                <span className="shrink-0 font-mono text-xs text-muted">
                  {formatDate(essay.date)} &middot; {essay.readingTime}
                </span>
              </Link>
              <p className="mt-1 text-sm text-muted">{essay.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
