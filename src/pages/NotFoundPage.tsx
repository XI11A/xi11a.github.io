import { Link } from 'react-router-dom';
import { ArrowLeft, Code2 } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="fade-enter mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 space-y-6">
      <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
        404 // Route Not Found
      </p>
      <h1 className="text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
        Page not found
      </h1>
      <p className="mx-auto max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
        The route you requested does not exist on <span className="font-mono-code">xi11a.github.io</span>. Return home or browse the open-source project archive.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 text-sm font-semibold text-white dark:text-[#061312]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back Home</span>
        </Link>
        <Link
          to="/oss"
          className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-sm font-semibold text-[var(--text-primary)]"
        >
          <Code2 className="h-4 w-4" aria-hidden="true" />
          <span>Explore Open Source</span>
        </Link>
      </div>
    </section>
  );
}
