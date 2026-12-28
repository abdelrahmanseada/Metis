"use client";

import React, { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { RotateCcw } from "lucide-react";
import type { ProjectItem, ProjectType } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

interface ProjectsBrowserProps {
  projects: ProjectItem[];
  industries: string[];
}

const typeOptions: { value: "all" | ProjectType; label: string }[] = [
  { value: "all", label: "All Work" },
  { value: "software", label: "Software" },
  { value: "it", label: "IT Solutions" },
];

export function ProjectsBrowser({
  projects,
  industries,
}: ProjectsBrowserProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawType = searchParams.get("type");
  const selectedType: "all" | ProjectType =
    rawType === "software" || rawType === "it" ? rawType : "all";

  const rawIndustry = searchParams.get("industry");
  const selectedIndustry =
    rawIndustry && industries.includes(rawIndustry) ? rawIndustry : "all";

  const updateFilter = (nextType: "all" | ProjectType, nextIndustry: string) => {
    const params = new URLSearchParams();
    if (nextType !== "all") params.set("type", nextType);
    if (nextIndustry !== "all") params.set("industry", nextIndustry);
    const query = params.toString();
    router.replace(query ? `/projects?${query}` : "/projects", { scroll: false });
  };

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesType =
        selectedType === "all" || project.type === selectedType;
      const matchesIndustry =
        selectedIndustry === "all" || project.industry === selectedIndustry;
      return matchesType && matchesIndustry;
    });
  }, [projects, selectedType, selectedIndustry]);

  const hasActiveFilters =
    selectedType !== "all" || selectedIndustry !== "all";

  return (
    <div>
      {/* Filter Controls */}
      <div className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink-faint">
            Type
          </span>
          <div
            role="group"
            aria-label="Filter projects by type"
            className="flex flex-wrap gap-2"
          >
            {typeOptions.map((option) => {
              const active = selectedType === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateFilter(option.value, selectedIndustry)}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-navy text-navy-contrast"
                      : "border border-line bg-canvas text-ink-muted hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <label
            htmlFor="industry-filter"
            className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink-faint"
          >
            Industry
          </label>
          <select
            id="industry-filter"
            value={selectedIndustry}
            onChange={(event) => updateFilter(selectedType, event.target.value)}
            className="rounded-lg border border-line bg-canvas px-3.5 py-2 text-sm text-ink transition-colors hover:border-line-strong focus:border-accent"
          >
            <option value="all">All industries</option>
            {industries.map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => updateFilter("all", "all")}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent-soft"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Live Result Count */}
      <div className="mt-6 flex items-center justify-between text-sm text-ink-muted">
        <p aria-live="polite">
          Showing{" "}
          <span className="font-medium text-ink">{filteredProjects.length}</span>{" "}
          of {projects.length}{" "}
          {projects.length === 1 ? "project" : "projects"}
        </p>
      </div>

      {/* Project Grid */}
      {filteredProjects.length > 0 ? (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-dashed border-line-strong bg-surface px-6 py-16 text-center">
          <p className="text-lg font-semibold text-ink">
            No projects match that filter combination
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
            Try switching to another industry or resetting the filters to browse
            every placeholder case study.
          </p>
          <button
            type="button"
            onClick={() => updateFilter("all", "all")}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-medium text-navy-contrast transition-colors hover:bg-accent hover:text-accent-contrast"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
