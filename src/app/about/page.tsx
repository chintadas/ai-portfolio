import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name} — ${siteConfig.role}.`,
};

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <header className="space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          About
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          {siteConfig.name}
        </h1>
        <p className="max-w-2xl text-base leading-7 text-muted">
          {siteConfig.bio}
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          Engineering Philosophy
        </h2>
        <ul className="space-y-3 border-l-2 border-border pl-5 text-sm leading-7 text-foreground/90">
          {siteConfig.about.philosophy.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          Current Focus
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {siteConfig.about.focusAreas.map((area) => (
            <div
              key={area}
              className="rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground/90"
            >
              {area}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          Connect
        </h2>
        <p className="text-sm leading-7 text-muted">
          Based in {siteConfig.location}. Feel free to reach out at{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
          >
            {siteConfig.email}
          </a>{" "}
          or find me on{" "}
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
          >
            GitHub
          </a>
          ,{" "}
          <a
            href={siteConfig.social.x}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
          >
            X
          </a>
          , and{" "}
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
          >
            LinkedIn
          </a>
          .
        </p>
      </section>
    </div>
  );
}
