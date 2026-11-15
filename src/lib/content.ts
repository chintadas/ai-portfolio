import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

const CONTENT_ROOT = path.join(process.cwd(), "content");

export interface ProjectMeta {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  featured: boolean;
  status?: string;
  githubUrl?: string;
  demoUrl?: string;
  writeupUrl?: string;
}

export interface Project extends ProjectMeta {
  content: string;
  readingTime: string;
}

export interface EssayMeta {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  published: boolean;
  readingTime: string;
}

export interface Essay extends EssayMeta {
  content: string;
}

function readMdxDirectory(subdir: string): Array<{ slug: string; raw: string }> {
  const dirPath = path.join(CONTENT_ROOT, subdir);
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  return fs
    .readdirSync(dirPath)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((file) => ({
      slug: file.replace(/\.mdx?$/, ""),
      raw: fs.readFileSync(path.join(dirPath, file), "utf8"),
    }));
}

function sortByDateDesc<T extends { date: string }>(items: T[]): T[] {
  return [...items].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getAllProjects(): ProjectMeta[] {
  const entries = readMdxDirectory("projects");
  const projects = entries.map(({ slug, raw }) => {
    const { data } = matter(raw);
    return {
      slug,
      title: String(data.title ?? slug),
      summary: String(data.summary ?? ""),
      date: String(data.date ?? "2026-01-01"),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      featured: Boolean(data.featured),
      status: data.status ? String(data.status) : undefined,
      githubUrl: data.githubUrl ? String(data.githubUrl) : undefined,
      demoUrl: data.demoUrl ? String(data.demoUrl) : undefined,
      writeupUrl: data.writeupUrl ? String(data.writeupUrl) : undefined,
    };
  });

  return sortByDateDesc(projects);
}

export function getProjectBySlug(slug: string): Project | null {
  const dirPath = path.join(CONTENT_ROOT, "projects");
  const mdxPath = path.join(dirPath, `${slug}.mdx`);
  const mdPath = path.join(dirPath, `${slug}.md`);
  const filePath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;

  if (!filePath) {
    return null;
  }

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const stats = readingTime(content);

  return {
    slug,
    title: String(data.title ?? slug),
    summary: String(data.summary ?? ""),
    date: String(data.date ?? "2026-01-01"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    featured: Boolean(data.featured),
    status: data.status ? String(data.status) : undefined,
    githubUrl: data.githubUrl ? String(data.githubUrl) : undefined,
    demoUrl: data.demoUrl ? String(data.demoUrl) : undefined,
    writeupUrl: data.writeupUrl ? String(data.writeupUrl) : undefined,
    content,
    readingTime: stats.text,
  };
}

export function getAllEssays(): EssayMeta[] {
  const entries = readMdxDirectory("writing");
  const essays = entries
    .map(({ slug, raw }) => {
      const { data, content } = matter(raw);
      const stats = readingTime(content);
      return {
        slug,
        title: String(data.title ?? slug),
        summary: String(data.summary ?? ""),
        date: String(data.date ?? "2026-01-01"),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        published: data.published !== false,
        readingTime: stats.text,
      };
    })
    .filter((essay) => essay.published);

  return sortByDateDesc(essays);
}

export function getEssayBySlug(slug: string): Essay | null {
  const dirPath = path.join(CONTENT_ROOT, "writing");
  const mdxPath = path.join(dirPath, `${slug}.mdx`);
  const mdPath = path.join(dirPath, `${slug}.md`);
  const filePath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;

  if (!filePath) {
    return null;
  }

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  if (data.published === false) {
    return null;
  }

  const stats = readingTime(content);

  return {
    slug,
    title: String(data.title ?? slug),
    summary: String(data.summary ?? ""),
    date: String(data.date ?? "2026-01-01"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    published: true,
    readingTime: stats.text,
    content,
  };
}

export function getUniqueTags<T extends { tags: string[] }>(items: T[]): string[] {
  const set = new Set<string>();
  for (const item of items) {
    for (const tag of item.tags) {
      set.add(tag);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
