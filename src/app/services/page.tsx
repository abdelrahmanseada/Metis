import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  getServicesByCategory,
  serviceCategories,
  type ServiceItem,
} from "@/data/services";
import { Container } from "@/components/ui/Container";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Metis Software Solutions and IT Solutions—clear breakdown of the problems we solve and the deliverables you receive.",
  openGraph: {
    title: "Services | Metis",
    description:
      "Software engineering (web, mobile, business systems, integrations) and IT infrastructure (networks, servers, security, cloud, support, maintenance).",
  },
};

function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <article
      id={service.slug}
      className="flex h-full scroll-mt-24 flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${
            service.category === "software"
              ? "bg-accent-soft text-accent"
              : "bg-surface-subtle text-ink"
          }`}
        >
          <ServiceIcon name={service.icon} />
        </span>
        <span className="font-mono text-xs text-ink-faint">
          {service.number}
        </span>
      </div>

      <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-ink">
        {service.title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
        {service.summary}
      </p>

      <div className="mt-6 space-y-5 border-t border-line pt-6">
        <div>
          <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
            Problem it solves
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {service.problemSolved}
          </p>
        </div>

        <div>
          <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-faint">
            What you receive
          </h4>
          <ul className="mt-2.5 space-y-2">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-snug text-ink"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-auto pt-6">
        <Link
          href={`/contact?service=${service.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
        >
          Discuss this service
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default function ServicesPage() {
  const softwareServices = getServicesByCategory("software");
  const itServices = getServicesByCategory("it");

  return (
    <>
      {/* Page Header */}
      <section className="border-b border-line bg-canvas py-16 sm:py-20">
        <Container>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Capabilities
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
            Services built for clarity, stability, and measurable fit.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Every engagement states clearly what problem it solves and what your
            team receives—whether we are shipping custom software or stabilizing
            your core IT environment.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#software"
              className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-medium text-navy-contrast transition-colors hover:bg-accent hover:text-accent-contrast"
            >
              Software Solutions
              <span className="font-mono text-xs opacity-75">
                ({softwareServices.length})
              </span>
            </a>
            <a
              href="#it"
              className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              IT Solutions
              <span className="font-mono text-xs text-ink-faint">
                ({itServices.length})
              </span>
            </a>
          </div>
        </Container>
      </section>

      {/* Software Solutions */}
      <section id="software" className="scroll-mt-20 py-20 sm:py-24">
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
                {serviceCategories.software.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
                {serviceCategories.software.label}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {serviceCategories.software.description}
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {softwareServices.map((service, index) => (
              <Reveal key={service.slug} delayMs={index * 50}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* IT Solutions */}
      <section
        id="it"
        className="scroll-mt-20 border-t border-line bg-surface-subtle/50 py-20 sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
                {serviceCategories.it.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
                {serviceCategories.it.label}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {serviceCategories.it.description}
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {itServices.map((service, index) => (
              <Reveal key={service.slug} delayMs={index * 50}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Need both disciplines?"
        title="Software and IT work better when planned together."
        description="Tell us which bottlenecks or infrastructure gaps you want to address first, and we will outline a focused starting scope."
      />
    </>
  );
}
