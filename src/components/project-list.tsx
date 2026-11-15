"use client";

import { useState } from "react";
import type { ProjectMeta } from "@/lib/content";
import { ProjectCard } from "./project-card";
import { TagFilterBar } from "./tag-pills";

export function ProjectList({
  projects,
  tags,
}: {
  projects: ProjectMeta[];
  tags: string[];
}) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = activeTag
    ? projects.filter((p) => p.tags.includes(activeTag))
    : projects;

  return (
    <div className="space-y-8">
      <TagFilterBar tags={tags} activeTag={activeTag} onSelect={setActiveTag} />
      {filtered.length === 0 ? (
        <p className="text-sm text-muted">No projects match this tag yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
