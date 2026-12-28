import React from "react";
import Link from "next/link";
import { ArrowRight, Code2, Server } from "lucide-react";
import { getFeaturedProjects } from "@/data/projects";
import { serviceCategories, getServicesByCategory } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { CtaBand } from "@/components/ui/CtaBand";

export default function HomePage() {
  const featuredProjects = getFeaturedProjects(3);
  const softwareList = getServicesByCategory("software");
  const itList = getServicesByCategory("it");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-canvas">
        <div
          className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_top_right,black_30%,transparent_75%)]"
          aria-hidden="true"
        />
        <Container className="relative py-16 sm:py-24 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Software Engineering &amp; IT Infrastructure
              </p>

              <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.6rem]">
                Intelligent software and dependable IT, built to work as one.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                Metis helps businesses solve complex operational problems with
                precision—designing custom software applications and reliable
                IT infrastructure under a single, accountable partner.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-navy-contrast transition-colors hover:bg-accent hover:text-accent-contrast"
                >
                  View our work
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Contact us
                </Link>
              </div>
            </div>

            {/* Subtle Geometric Brand Diagram */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                    Metis Architecture
                  </span>
                  <span className="font-mono text-[11px] text-accent">
                    Dual-Discipline
                  </span>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="rounded-xl border border-line bg-canvas p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                          <Code2 className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-ink">
                            Software Layer
                          </p>
                          <p className="text-xs text-ink-muted">
                            Web, Mobile, Systems &amp; APIs
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] text-ink-faint">
                        01
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-3 py-1" aria-hidden="true">
                    <span className="h-px flex-1 bg-line" />
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-accent/40 bg-accent-soft">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                    </span>
                    <span className="h-px flex-1 bg-line" />
                  </div>

                  <div className="rounded-xl border border-line bg-canvas p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-surface-subtle text-ink">
                          <Server className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-ink">
                            IT Foundation
                          </p>
                          <p className="text-xs text-ink-muted">
                            Networks, Servers, Security &amp; Cloud
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] text-ink-faint">
                        02
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-ink-muted">
                  One engineering mindset—from structured cabling and server
                  resilience to the applications your team uses every day.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Two Clear Service Paths */}
      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="Two core disciplines, one reliable partner"
              description="Whether you need custom software built around your workflow or stable IT infrastructure across your organization, start with the path that fits your priority."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {/* Software Path */}
            <Reveal delayMs={60}>
              <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-line-strong sm:p-9">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Code2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-ink-faint">
                    {serviceCategories.software.eyebrow}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-ink">
                  {serviceCategories.software.label}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {serviceCategories.software.description}
                </p>

                <ul className="mt-6 grid gap-2.5 border-t border-line pt-6 text-sm text-ink sm:grid-cols-2">
                  {softwareList.map((service) => (
                    <li key={service.slug} className="flex items-center gap-2.5">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{service.title}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-2">
                  <Link
                    href="/services#software"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                  >
                    Explore Software Solutions
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* IT Path */}
            <Reveal delayMs={120}>
              <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-line-strong sm:p-9">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface-subtle text-ink">
                    <Server className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-ink-faint">
                    {serviceCategories.it.eyebrow}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-ink">
                  {serviceCategories.it.label}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {serviceCategories.it.description}
                </p>

                <ul className="mt-6 grid gap-2.5 border-t border-line pt-6 text-sm text-ink sm:grid-cols-2">
                  {itList.map((service) => (
                    <li key={service.slug} className="flex items-center gap-2.5">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-navy"
                        aria-hidden="true"
                      />
                      <span>{service.title}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-2">
                  <Link
                    href="/services#it"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                  >
                    Explore IT Solutions
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Featured Projects */}
      <section className="border-t border-line bg-surface-subtle/50 py-20 sm:py-24">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Selected work"
                title="Featured projects"
                description="Real software builds available on GitHub alongside a clearly marked IT infrastructure placeholder."
              />
              <Link
                href="/projects"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
              >
                View all projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.slug} delayMs={index * 60}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
