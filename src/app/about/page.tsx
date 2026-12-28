import React from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { teamMembers } from "@/data/team";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Metis, its mission, five-step delivery process (Assess, Design, Implement, Test, Support), and founder Abdelrahman Seada.",
  openGraph: {
    title: "About | Metis",
    description:
      "The philosophy, mission, engineering process, and founder behind Metis Software & IT Solutions in Mansoura, Egypt.",
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="border-b border-line bg-canvas py-16 sm:py-20">
        <Container>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            About Metis
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
            Named for foresight. Built for practical engineering.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            We bring custom software development and core IT infrastructure
            together so your systems are designed thoughtfully, documented
            clearly, and supported reliably.
          </p>
        </Container>
      </section>

      {/* Story & Mission */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
                Our Story
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink">
                Clarity before complexity
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-muted">
                {siteConfig.about.story.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-5">
              <div className="rounded-2xl border border-line bg-surface p-8 sm:p-9">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
                  Mission
                </p>
                <p className="mt-4 font-display text-xl font-medium leading-relaxed tracking-[-0.015em] text-ink sm:text-2xl">
                  “{siteConfig.about.mission}”
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6 text-xs text-ink-muted">
                  <div>
                    <p className="font-mono uppercase tracking-[0.1em] text-ink-faint">
                      Principle 01
                    </p>
                    <p className="mt-1 font-medium text-ink">
                      Understand before building
                    </p>
                  </div>
                  <div>
                    <p className="font-mono uppercase tracking-[0.1em] text-ink-faint">
                      Principle 02
                    </p>
                    <p className="mt-1 font-medium text-ink">
                      Document what we deliver
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* How We Work */}
      <section className="border-y border-line bg-surface-subtle/50 py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title="A disciplined five-step process"
              description="Every software build and IT deployment follows the same calm, repeatable rhythm so stakeholders always know what happens next."
            />
          </Reveal>

          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {siteConfig.process.map((step, index) => (
              <Reveal key={step.number} delayMs={index * 50}>
                <li className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-accent">
                      {step.number}
                    </span>
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-accent/60"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.015em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                    {step.summary}
                  </p>
                  <p className="mt-5 border-t border-line pt-4 font-mono text-[11px] text-ink-faint">
                    {step.deliverable}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Team */}
      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={teamMembers.length === 1 ? "Founder" : "Team"}
              title={
                teamMembers.length === 1
                  ? "The person behind Metis"
                  : "The people behind the work"
              }
              description={
                teamMembers.length === 1
                  ? "Metis is currently a solo practice—every inquiry, build, and support follow-up is handled directly by the founder."
                  : "Meet the team behind Metis Software & IT Solutions."
              }
            />
          </Reveal>

          {teamMembers.length === 1 ? (
            <div className="mt-12">
              <Reveal>
                {teamMembers.map((member) => (
                  <article
                    key={member.id}
                    className="grid gap-8 rounded-2xl border border-line bg-surface p-8 sm:p-10 md:grid-cols-12 md:items-center"
                  >
                    <div className="flex items-center gap-5 md:col-span-5">
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-line bg-canvas font-display text-2xl font-semibold text-accent">
                        {member.initials}
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                          {member.discipline}
                        </p>
                        <h3 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-ink">
                          {member.name}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-accent">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-7">
                      <p className="text-base leading-relaxed text-ink-muted">
                        {member.bio}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        {member.email && (
                          <a
                            href={`mailto:${member.email}`}
                            className="inline-flex items-center gap-2 rounded-lg border border-line bg-canvas px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                          >
                            <Mail className="h-4 w-4" aria-hidden="true" />
                            {member.email}
                          </a>
                        )}
                        {member.phone && (
                          <a
                            href={`tel:+20${member.phone.replace(/^0/, "")}`}
                            className="inline-flex items-center gap-2 rounded-lg border border-line bg-canvas px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                          >
                            <Phone className="h-4 w-4" aria-hidden="true" />
                            {member.phone}
                          </a>
                        )}
                        {member.githubUrl && (
                          <a
                            href={member.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                          >
                            GitHub
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </Reveal>
            </div>
          ) : (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member, index) => (
                <Reveal key={member.id} delayMs={index * 50}>
                  <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-line bg-canvas font-display text-lg font-semibold text-accent">
                      {member.initials}
                    </div>
                    <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-faint">
                      {member.discipline}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold text-ink">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-accent">
                      {member.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {member.bio}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </section>

      <CtaBand
        eyebrow="Work with Metis"
        title="Ready to discuss your next project?"
        description="Start a conversation about your software roadmap, network reliability, security posture, or ongoing support needs."
      />
    </>
  );
}
