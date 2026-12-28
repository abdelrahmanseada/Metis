import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { LogoMark } from "@/components/ui/LogoMark";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" aria-label="Metis home" className="inline-flex">
              <LogoMark />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              Intelligent software engineering and dependable IT infrastructure
              under one roof—built with clarity, precision, and long-term
              accountability.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-md border border-line bg-surface-subtle px-2.5 py-1 font-mono text-[11px] text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Software &amp; IT Solutions
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink-faint">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink-faint">
              Disciplines
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services#software"
                  className="text-ink-muted transition-colors hover:text-ink"
                >
                  Software Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/services#it"
                  className="text-ink-muted transition-colors hover:text-ink"
                >
                  IT Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/projects?type=software"
                  className="text-ink-muted transition-colors hover:text-ink"
                >
                  Software Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/projects?type=it"
                  className="text-ink-muted transition-colors hover:text-ink"
                >
                  IT Projects
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink-faint">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li className="font-medium text-ink">
                {siteConfig.contact.owner}
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="transition-colors hover:text-accent"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors hover:text-accent"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>{siteConfig.contact.address}</li>
              <li className="text-xs text-ink-faint">
                {siteConfig.contact.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-ink-faint sm:flex-row sm:items-center">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <p>
            Software projects link to public GitHub repositories; IT case studies
            remain clearly marked placeholders in{" "}
            <code className="font-mono text-ink-muted">src/data/</code>.
          </p>
        </div>
      </Container>
    </footer>
  );
}
