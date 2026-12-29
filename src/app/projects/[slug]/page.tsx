import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Layers } from "lucide-react";
import { getNextProject, getProjectBySlug, projects } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { CtaBand } from "@/components/ui/CtaBand";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | Metis`,
      description: project.summary,
      images: [{ url: project.thumbnail.src, alt: project.thumbnail.alt }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <>
      {/* Header */}
      <section className="border-b border-line bg-canvas py-12 sm:py-16">
        <Container>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to all projects
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center rounded-md px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.06em] ${
                project.type === "software"
                  ? "bg-accent-soft text-accent"
                  : "bg-surface-subtle text-ink"
              }`}
            >
              {project.type === "software"
                ? "Software Solution"
                : "IT Infrastructure"}
            </span>
            <span className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-muted">
              {project.industry}
            </span>
            <span className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-faint">
              {project.year}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {project.summary}
          </p>

          {project.repoUrl && (
            <div className="mt-7">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-navy-contrast transition-colors hover:bg-accent hover:text-accent-contrast"
              >
                View source on GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}

          <dl className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                Client
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">
                {project.clientPlaceholder}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                Industry
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">
                {project.industry}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                Discipline
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">
                {project.type === "software"
                  ? "Software Engineering"
                  : "IT Infrastructure"}
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      {/* Hero Visual */}
      <section className="py-10 sm:py-14">
        <Container>
          <figure className="overflow-hidden rounded-2xl border border-line bg-surface-subtle">
            <img
              src={project.thumbnail.src}
              alt={project.thumbnail.alt}
              className="aspect-[16/9] w-full object-cover object-top sm:aspect-[16/8.5]"
            />
            <figcaption className="border-t border-line bg-surface px-5 py-3 text-xs text-ink-muted">
              {project.thumbnail.caption}
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* Narrative: Overview, Problem, Solution */}
      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
                Overview
              </p>
              <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.02em] text-ink">
                Context &amp; approach
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-base leading-relaxed text-ink-muted">
                {project.overview}
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface p-7 sm:p-8">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-faint">
                01 · Client Problem
              </p>
              <h3 className="mt-3 text-xl font-semibold text-ink">
                What stood in the way
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {project.problem}
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-7 sm:p-8">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
                02 · Our Solution
              </p>
              <h3 className="mt-3 text-xl font-semibold text-ink">
                How Metis resolved it
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {project.solution}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Key Features & Technologies / Equipment */}
      <section className="border-y border-line bg-surface-subtle/50 py-14 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface p-7 sm:p-8">
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink">
                Key features
              </h2>
              <ul className="mt-5 space-y-3">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-7 sm:p-8">
              <h2 className="flex items-center gap-2 text-xl font-semibold tracking-[-0.02em] text-ink">
                <Layers className="h-5 w-5 text-accent" aria-hidden="true" />
                {project.type === "software"
                  ? "Technologies used"
                  : "Equipment & technologies used"}
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-line bg-canvas px-3.5 py-2.5 font-mono text-xs text-ink-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Gallery */}
      <section className="py-14 sm:py-16">
        <Container>
          <div className="mb-8">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
              Gallery
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
              Visual previews (select any image to enlarge)
            </h2>
          </div>
          <ProjectGallery images={project.gallery} />
        </Container>
      </section>

      {/* Results / Architecture highlights */}
      <section className="border-t border-line bg-surface-subtle/50 py-14 sm:py-16">
        <Container>
          <div className="mb-8">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
              {project.isPlaceholder ? "Results (Placeholders)" : "Highlights"}
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
              {project.isPlaceholder
                ? "Recorded outcomes"
                : "Key project facts"}
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              {project.isPlaceholder
                ? "No statistics are invented here. Replace these placeholders once verified client measurements are available."
                : "Verified technical facts taken directly from the repository documentation."}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {project.results.map((result) => (
              <div
                key={result.label}
                className="rounded-2xl border border-line bg-surface p-6"
              >
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-ink-faint">
                  {result.label}
                </p>
                <p className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-ink">
                  {result.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {result.note}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Next Project Link */}
      {nextProject && (
        <section className="border-t border-line py-14 sm:py-16">
          <Container>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col justify-between gap-6 rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-accent sm:flex-row sm:items-center sm:p-10"
            >
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-faint">
                  Next Project
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink transition-colors group-hover:text-accent sm:text-3xl">
                  {nextProject.title}
                </h2>
                <p className="mt-2 text-sm text-ink-muted">
                  {nextProject.type === "software"
                    ? "Software Solution"
                    : "IT Infrastructure"}{" "}
                  · {nextProject.industry}
                </p>
              </div>
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas text-ink transition-colors group-hover:border-accent group-hover:bg-accent-soft group-hover:text-accent">
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </Link>
          </Container>
        </section>
      )}

      <CtaBand />
    </>
  );
}
