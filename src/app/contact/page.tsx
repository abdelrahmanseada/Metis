import React from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, User } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch directly with Abdelrahman Seada at Metis to discuss custom software development or IT solutions.",
  openGraph: {
    title: "Contact | Metis",
    description:
      "Reach Abdelrahman Seada directly in Mansoura, Egypt for Software & IT Solutions.",
  },
};

const contactDetails = [
  {
    icon: User,
    label: "Direct contact",
    value: siteConfig.contact.owner,
    href: undefined,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.contact.email,
    href: siteConfig.contact.emailHref,
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.contact.phone,
    href: siteConfig.contact.phoneHref,
  },
  {
    icon: MapPin,
    label: "Office",
    value: siteConfig.contact.address,
    href: undefined,
  },
  {
    icon: Clock,
    label: "Working hours",
    value: siteConfig.contact.hours,
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-line bg-canvas py-16 sm:py-20">
        <Container>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Contact
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
            Let’s talk about what needs solving.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Share a concise summary of your software project, IT challenge, or
            support needs. You will hear back directly from{" "}
            {siteConfig.contact.owner}.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Details column */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-faint">
                  Contact details
                </p>
                <ul className="mt-6 space-y-5">
                  {contactDetails.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.label} className="flex items-start gap-3.5">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-accent">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-ink-faint">
                            {item.label}
                          </p>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="mt-0.5 block break-words text-sm font-medium text-ink transition-colors hover:text-accent"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="mt-0.5 text-sm font-medium text-ink">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-surface-subtle/60 p-6">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent">
                  Availability
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {siteConfig.contact.responseWindow}
                </p>
              </div>
            </aside>

            {/* Form column */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
                <h2 className="text-2xl font-semibold text-ink">Send us a message</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Tell us about your project or IT problem on WhatsApp or by email.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={`https://wa.me/${siteConfig.contact.phoneHref.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex justify-center rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-navy-contrast transition-colors hover:bg-accent hover:text-accent-contrast"
                  >
                    Chat on WhatsApp
                  </a>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="inline-flex justify-center rounded-lg border border-line px-5 py-3 text-sm font-semibold text-ink transition-colors hover:text-accent"
                  >
                    Send an email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
