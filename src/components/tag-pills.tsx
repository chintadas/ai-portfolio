"use client";

export function TagFilterBar({
  tags,
  activeTag,
  onSelect,
}: {
  tags: string[];
  activeTag: string | null;
  onSelect: (tag: string | null) => void;
}) {
  if (tags.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => onSelect(null)}
        className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
          activeTag === null
            ? "border-foreground bg-foreground text-background"
            : "border-border bg-surface text-muted hover:text-foreground"
        }`}
      >
        All
      </button>
      {tags.map((tag) => {
        const active = activeTag === tag;
        return (
          <button
            key={tag}
            type="button"
            onClick={() => onSelect(active ? null : tag)}
            className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
              active
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-surface text-muted hover:text-foreground"
            }`}
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}
