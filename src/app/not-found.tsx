import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="text-center">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
          404 · Not Found
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
          This page does not exist.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-ink-muted">
          The link may be outdated or moved. Head back to the homepage or browse
          our services and projects.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-medium text-navy-contrast transition-colors hover:bg-accent hover:text-accent-contrast"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            View projects
          </Link>
        </div>
      </Container>
    </section>
  );
}
