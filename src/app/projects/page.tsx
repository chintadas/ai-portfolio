import type { Metadata } from "next";
import { ProjectList } from "@/components/project-list";
import { getAllProjects, getUniqueTags } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "AI systems, developer tools, and agentic workflows I have built.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();
  const tags = getUniqueTags(projects);

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          AI Projects
        </h1>
        <p className="max-w-xl text-base leading-7 text-muted">
          Selected systems, open-source tools, and experiments—each with a
          case study covering architecture, trade-offs, and lessons learned.
        </p>
      </header>

      <ProjectList projects={projects} tags={tags} />
    </div>
  );
}
