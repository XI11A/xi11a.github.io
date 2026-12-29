import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, MapPin, MessageSquare } from 'lucide-react';
import { CAREER_CHAPTERS, ENGINEERING_PRINCIPLES, PROFILE } from '../data/portfolio';

export function AboutPage() {
  const [chapterIdx, setChapterIdx] = useState(CAREER_CHAPTERS.length - 1);
  const [showNote, setShowNote] = useState(true);
  const current = CAREER_CHAPTERS[chapterIdx];

  return (
    <div className="fade-enter mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-14">
      {/* Intro */}
      <header className="space-y-5">
        <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          About // Story &amp; Ethos
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          From operations discipline to architecting cloud-native AI systems.
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
          {PROFILE.bioLong}
        </p>
        <div className="flex flex-wrap items-center gap-4 font-mono-code text-xs text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            {PROFILE.location}
          </span>
          <span>·</span>
          <span>{PROFILE.availability}</span>
        </div>
      </header>

      {/* Interactive Chronological Scrubber */}
      <section aria-label="Chronological career chapters" className="surface-card rounded-2xl p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              01 / Chronological Scrubber (2017 → 2026)
            </p>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Scrub Through Four Chapters of Growth
            </h2>
          </div>
          <span className="font-mono-code text-xs font-semibold text-[var(--text-muted)]">
            Chapter 0{chapterIdx + 1} / 0{CAREER_CHAPTERS.length}
          </span>
        </div>

        <div className="grid gap-2 sm:grid-cols-4" role="tablist" aria-label="Career chapters">
          {CAREER_CHAPTERS.map((ch, idx) => {
            const active = idx === chapterIdx;
            return (
              <button
                key={ch.era}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setChapterIdx(idx)}
                className={`rounded-xl border p-3 text-left transition-colors ${
                  active
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="font-mono-code text-xs font-bold text-[var(--accent-primary)]">
                  {ch.era}
                </div>
                <div className="mt-1 truncate text-xs font-semibold text-[var(--text-primary)]">
                  {ch.location}
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-mono-code text-xs text-[var(--text-muted)]">
              {current.era} · {current.location}
            </div>
            <button
              type="button"
              onClick={() => setShowNote((v) => !v)}
              aria-expanded={showNote}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-code text-[11px] font-medium text-[var(--text-secondary)]"
            >
              {showNote ? 'Hide Author Note' : 'Show Author Note'}
            </button>
          </div>

          <h3 className="text-xl font-bold text-[var(--text-primary)]">{current.title}</h3>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{current.narrative}</p>

          <div className="flex flex-wrap gap-1.5">
            {current.stacks.map((stack) => (
              <span
                key={stack}
                className="rounded-md bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono-code text-xs text-[var(--text-secondary)]"
              >
                {stack}
              </span>
            ))}
          </div>

          {showNote && (
            <blockquote className="rounded-lg border-l-4 border-[var(--accent-primary)] bg-[var(--bg-surface)] px-4 py-3 text-xs italic text-[var(--text-primary)]">
              &ldquo;{current.insight}&rdquo;
            </blockquote>
          )}
        </div>
      </section>

      {/* Engineering Principles */}
      <section aria-label="Engineering principles" className="space-y-5">
        <div className="space-y-1">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            02 / Engineering Principles
          </p>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">What I Optimize For</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {ENGINEERING_PRINCIPLES.map((p) => (
            <div key={p.index} className="surface-card rounded-2xl p-5 space-y-3">
              <div className="font-mono-code text-xs font-bold text-[var(--accent-primary)]">
                {p.index} · {p.proofLabel}
              </div>
              <h3 className="text-base font-bold text-[var(--text-primary)]">{p.title}</h3>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{p.description}</p>
              <p className="border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-primary)]">
                ↳ {p.proofDetail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Academic Foundation & Actions */}
      <section className="surface-card rounded-2xl p-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-[var(--accent-soft)] p-2.5 text-[var(--accent-primary)]">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-0.5">
            <div className="font-mono-code text-xs text-[var(--text-muted)]">Academic Foundation</div>
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              {PROFILE.education.degree}
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              {PROFILE.education.institution} · {PROFILE.education.period}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/experience"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            <span>Inspect Experience &amp; Stack</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 text-xs font-semibold text-white dark:text-[#061312] hover:bg-[var(--accent-primary-hover)]"
          >
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Start a Conversation</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
