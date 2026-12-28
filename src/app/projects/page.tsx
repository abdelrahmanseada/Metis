import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getProjectIndustries, projects } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { ProjectsBrowser } from "@/components/projects/ProjectsBrowser";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse Metis software engineering and IT infrastructure projects, filterable by type and industry.",
  openGraph: {
    title: "Projects | Metis",
    description:
      "Filterable portfolio of Software Solutions and IT Solutions projects across industries.",
  },
};

export default function ProjectsPage() {
  const industries = getProjectIndustries();

  return (
    <>
      <section className="border-b border-line bg-canvas py-16 sm:py-20">
        <Container>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Portfolio
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
            Selected software and IT work.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Filter projects by discipline or industry to see how Metis approaches
            business problems from architecture through handover.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Includes live GitHub software builds and placeholder IT entries in{" "}
            <code className="text-ink">src/data/projects.ts</code>
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <Suspense
            fallback={
              <div className="rounded-xl border border-line bg-surface p-10 text-center text-sm text-ink-muted">
                Loading project filters…
              </div>
            }
          >
            <ProjectsBrowser projects={projects} industries={industries} />
          </Suspense>
        </Container>
      </section>

      <CtaBand
        eyebrow="Next step"
        title="Planning a similar software or IT project?"
        description="Send us a brief outline of your goals, current setup, and constraints. We will respond with practical options."
      />
    </>
  );
}
