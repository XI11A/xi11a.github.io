import { useMemo, useState } from 'react';
import { Briefcase, CheckCircle2, ChevronDown, ChevronUp, GraduationCap } from 'lucide-react';
import { EXPERIENCE_ROLES, PROFILE, TECH_DOMAINS, type TechItem } from '../data/portfolio';

export function ExperiencePage() {
  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>({ prodian: true });
  const [activeDomainId, setActiveDomainId] = useState<string>('all');
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);

  const allExpanded = EXPERIENCE_ROLES.every((r) => expandedRoles[r.id]);

  const toggleAll = () => {
    const nextState = !allExpanded;
    const map: Record<string, boolean> = {};
    for (const r of EXPERIENCE_ROLES) {
      map[r.id] = nextState;
    }
    setExpandedRoles(map);
  };

  const toggleRole = (id: string) => {
    setExpandedRoles((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalTechCount = useMemo(
    () => TECH_DOMAINS.reduce((sum, d) => sum + d.items.length, 0),
    []
  );

  const visibleDomains = useMemo(
    () => (activeDomainId === 'all' ? TECH_DOMAINS : TECH_DOMAINS.filter((d) => d.id === activeDomainId)),
    [activeDomainId]
  );

  return (
    <div className="fade-enter mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-16">
      {/* Header */}
      <header className="space-y-4">
        <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          Career &amp; Stack
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Production Experience &amp; Technical Matrix
        </h1>
        <p className="max-w-2xl text-base text-[var(--text-secondary)]">
          Every role, measurable performance improvement, and verified technology across 4+ years of full-stack, distributed systems, and AI-RAG engineering.
        </p>
      </header>

      {/* 01 / Role Dossier & Timeline */}
      <section aria-label="Career role dossier" className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            01 / Role Dossier &amp; Timeline
          </h2>
          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            {allExpanded ? 'Collapse All Roles' : 'Expand All Roles'}
          </button>
        </div>

        {/* Timeline Jump Pills */}
        <div className="flex flex-wrap gap-2">
          {EXPERIENCE_ROLES.map((role) => (
            <a
              key={role.id}
              href={`#role-${role.id}`}
              onClick={() => setExpandedRoles((prev) => ({ ...prev, [role.id]: true }))}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 font-mono-code text-xs text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <span className="font-semibold text-[var(--text-primary)]">{role.shortLabel}</span>
              <span>·</span>
              <span>{role.shortDate}</span>
            </a>
          ))}
        </div>

        {/* Role Cards */}
        <div className="space-y-4">
          {EXPERIENCE_ROLES.map((role) => {
            const isOpen = Boolean(expandedRoles[role.id]);
            const panelId = `role-panel-${role.id}`;
            return (
              <article
                key={role.id}
                id={`role-${role.id}`}
                className="surface-card rounded-2xl p-6 scroll-mt-24"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 font-mono-code text-xs text-[var(--text-muted)]">
                      <span>{role.period}</span>
                      <span>·</span>
                      <span>{role.employmentType}</span>
                      <span>·</span>
                      <span>{role.location}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[var(--text-primary)]">{role.role}</h3>
                    <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)]">
                      <Briefcase className="h-4 w-4" aria-hidden="true" />
                      <span>{role.company}</span>
                    </div>
                    {role.project && (
                      <p className="text-xs font-medium text-[var(--text-secondary)] pt-1">
                        Engagement: {role.project}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleRole(role.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    <span>{isOpen ? 'Hide Details' : 'View Highlights'}</span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {role.summary}
                </p>

                {isOpen && (
                  <div id={panelId} className="mt-6 space-y-5 border-t border-[var(--border-subtle)] pt-5">
                    {role.metrics && (
                      <div className="grid gap-3 sm:grid-cols-3">
                        {role.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
                          >
                            <div className="font-mono-code text-lg font-bold text-[var(--accent-primary)]">
                              {m.value}
                            </div>
                            <div className="text-xs font-semibold text-[var(--text-primary)]">
                              {m.label}
                            </div>
                            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{m.context}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    <ul className="space-y-2.5">
                      {role.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    {role.earlyCareerNote && (
                      <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5 text-xs text-[var(--text-secondary)]">
                        {role.earlyCareerNote}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-1.5">
                      {role.techStack.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--text-secondary)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Education */}
        <div className="surface-card rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[var(--accent-soft)] p-2.5 text-[var(--accent-primary)]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Education
              </div>
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                {PROFILE.education.degree}
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">{PROFILE.education.institution}</p>
            </div>
          </div>
          <span className="font-mono-code text-xs font-medium text-[var(--text-muted)]">
            {PROFILE.education.period}
          </span>
        </div>
      </section>

      {/* 02 / Interactive Capabilities Matrix */}
      <section aria-label="Interactive capabilities matrix" className="space-y-6">
        <div className="space-y-2">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            02 / Interactive Capabilities Matrix
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Full-Stack, AI-RAG &amp; Cloud-Native Arsenal
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Click any of the {totalTechCount} technologies to trace its focus and which production engagements or open-source projects shipped with it.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter technology domains">
          <button
            type="button"
            onClick={() => setActiveDomainId('all')}
            aria-pressed={activeDomainId === 'all'}
            className={`min-h-9 rounded-lg border px-3 text-xs font-semibold ${
              activeDomainId === 'all'
                ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            All Domains ({totalTechCount})
          </button>
          {TECH_DOMAINS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setActiveDomainId(d.id)}
              aria-pressed={activeDomainId === d.id}
              className={`min-h-9 rounded-lg border px-3 text-xs font-semibold ${
                activeDomainId === d.id
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
              }`}
            >
              {d.title} ({d.items.length})
            </button>
          ))}
        </div>

        {selectedTech && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-[var(--accent-primary)] bg-[var(--accent-soft)] p-4 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="font-mono-code text-xs font-bold text-[var(--accent-primary)]">
                TRACE // {selectedTech.name}
              </div>
              <p className="text-sm font-medium text-[var(--text-primary)]">{selectedTech.focus}</p>
              <p className="text-xs text-[var(--text-secondary)]">
                Shipped in: {selectedTech.usedIn.join(' · ')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedTech(null)}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
            >
              Clear
            </button>
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          {visibleDomains.map((domain) => (
            <div key={domain.id} className="surface-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[var(--text-primary)]">{domain.title}</h3>
                <span className="font-mono-code text-xs font-semibold text-[var(--accent-primary)]">
                  {domain.items.length}
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)]">{domain.description}</p>
              <div className="flex flex-wrap gap-2">
                {domain.items.map((item) => {
                  const isSelected = selectedTech?.name === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setSelectedTech(isSelected ? null : item)}
                      aria-pressed={isSelected}
                      className={`min-h-8 rounded-lg border px-2.5 py-1 font-mono-code text-xs transition-colors ${
                        isSelected
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white dark:text-[#061312] font-semibold'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
