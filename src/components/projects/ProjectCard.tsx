import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-all duration-200 hover:border-line-strong hover:shadow-sm"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-surface-subtle">
        <img
          src={project.thumbnail.src}
          alt={project.thumbnail.alt}
          className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex items-center rounded-md px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] ${
              project.type === "software"
                ? "bg-accent-soft text-accent"
                : "bg-surface-subtle text-ink"
            }`}
          >
            {project.type === "software" ? "Software" : "IT Infrastructure"}
          </span>
          <span className="font-mono text-xs text-ink-faint">
            {project.industry}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-semibold leading-snug tracking-[-0.015em] text-ink transition-colors group-hover:text-accent">
          {project.title}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
          {project.summary}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-muted"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-ink-muted transition-colors group-hover:border-accent group-hover:bg-accent-soft group-hover:text-accent">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
