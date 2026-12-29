import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import {
  ALL_ROWGUARD_RULE_LIST,
  NISTV_SUBSYSTEMS,
  PROJECTS,
  ROWGUARD_RULES,
} from '../data/portfolio';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? PROJECTS[idx] : undefined;

  const [sqlMode, setSqlMode] = useState<'nplus1' | 'optimized'>('nplus1');
  const [ruleId, setRuleId] = useState<string>(ROWGUARD_RULES[0].id);
  const [nistvId, setNistvId] = useState<string>(NISTV_SUBSYSTEMS[0].id);

  if (!project) {
    return <NotFoundPage />;
  }

  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];
  const activeRule = ROWGUARD_RULES.find((r) => r.id === ruleId) ?? ROWGUARD_RULES[0];
  const activeSub = NISTV_SUBSYSTEMS.find((s) => s.id === nistvId) ?? NISTV_SUBSYSTEMS[0];

  return (
    <article className="fade-enter mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-12">
      <div>
        <Link
          to="/oss"
          className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Open Source &amp; Archive</span>
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-6 border-b border-[var(--border-subtle)] pb-10">
        <div className="flex flex-wrap items-center gap-2 font-mono-code text-xs text-[var(--text-muted)]">
          <span className="font-bold text-[var(--accent-primary)]">{project.index}</span>
          <span>/</span>
          <span>{project.category}</span>
          <span>·</span>
          <span>{project.year}</span>
          {project.license && (
            <>
              <span>·</span>
              <span>{project.license}</span>
            </>
          )}
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {project.name}
          </h1>
          <p className="text-lg font-medium text-[var(--accent-primary)]">{project.subtitle}</p>
          <p className="max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>
        </div>

        <div className="grid gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:grid-cols-3">
          <div>
            <div className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              Organization
            </div>
            <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
              {project.clientOrOrg}
            </div>
          </div>
          <div>
            <div className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              Role
            </div>
            <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
              {project.roleInProject}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:justify-end">
            {project.docsUrl && (
              <a
                href={project.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                <span>Docs</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-4 text-xs font-semibold text-white dark:text-[#061312] hover:bg-[var(--accent-primary-hover)]"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                <span>View Repository</span>
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono-code text-xs text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      {/* Install / Quickstart Snippet if OSS */}
      {project.installSnippet && (
        <section aria-label="Quickstart installation" className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              <Terminal className="h-4 w-4" aria-hidden="true" />
              <span>Quickstart / Dependency</span>
            </h2>
            <CopyButton value={project.installSnippet} label="Copy Snippet" />
          </div>
          <pre
            tabIndex={0}
            role="region"
            aria-label={`${project.name} installation snippet`}
            className="w-full max-w-full overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-code)] p-4 font-mono-code text-xs leading-relaxed text-emerald-300"
          >
            <code>{project.installSnippet}</code>
          </pre>
        </section>
      )}

      {/* Challenge & Approach */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="surface-card min-w-0 rounded-2xl p-6 space-y-3">
          <h2 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            01 / The Challenge
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{project.challenge}</p>
        </div>
        <div className="surface-card min-w-0 rounded-2xl p-6 space-y-3">
          <h2 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            02 / Architectural Approach
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{project.approach}</p>
        </div>
      </section>

      {/* Interactive Inspectors for Flagship OSS */}
      {project.slug === 'sql-insight' && (
        <section className="surface-card min-w-0 rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                Interactive Trace Preview
              </p>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                @QueryTrace(&quot;academy.batches&quot;) Span Comparison
              </h2>
            </div>
            <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1">
              <button
                type="button"
                onClick={() => setSqlMode('nplus1')}
                aria-pressed={sqlMode === 'nplus1'}
                className={`rounded-md px-3 py-1.5 font-mono-code text-xs font-semibold ${
                  sqlMode === 'nplus1'
                    ? 'bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                N+1 Raw
              </button>
              <button
                type="button"
                onClick={() => setSqlMode('optimized')}
                aria-pressed={sqlMode === 'optimized'}
                className={`rounded-md px-3 py-1.5 font-mono-code text-xs font-semibold ${
                  sqlMode === 'optimized'
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                Optimized
              </button>
            </div>
          </div>

          <div className="min-w-0 max-w-full rounded-xl bg-[var(--bg-code)] p-4 text-slate-100">
            {sqlMode === 'nplus1' ? (
              <div className="min-w-0 space-y-2">
                <div className="flex items-center gap-2 font-mono-code text-xs text-amber-300">
                  <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>N+1 Regression Flagged · @SlowQueryAlert(thresholdMs = 50) · 142ms total</span>
                </div>
                <pre tabIndex={0} className="w-full max-w-full overflow-x-auto font-mono-code text-xs text-amber-200 leading-relaxed">
                  <code>{`SELECT * FROM batches WHERE academy_id = ? [MASKED ***] (8ms)
SELECT * FROM players WHERE batch_id = 101 (26ms)
SELECT * FROM players WHERE batch_id = 102 (27ms)
SELECT * FROM players WHERE batch_id = 103 (28ms)
... (+2 repeated queries inside @QueryTrace span)`}</code>
                </pre>
              </div>
            ) : (
              <div className="min-w-0 space-y-2">
                <div className="flex items-center gap-2 font-mono-code text-xs text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>11ms · CLEAN · @QueryLabel(&quot;batch-join&quot;) · Single Fetch Join</span>
                </div>
                <pre tabIndex={0} className="w-full max-w-full overflow-x-auto font-mono-code text-xs text-emerald-300 leading-relaxed">
                  <code>{`SELECT b.*, p.name FROM batches b JOIN players p ON p.batch_id = b.id WHERE b.academy_id = ? [MASKED ***] (11ms)`}</code>
                </pre>
              </div>
            )}
          </div>
        </section>
      )}

      {project.slug === 'rowguard-jpa' && (
        <section className="surface-card min-w-0 rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                Interactive Rule &amp; SqlGuard Inspector
              </p>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                Read-Only Integrity Checks (RG001 – RG010)
              </h2>
            </div>
            <span className="font-mono-code text-xs text-[var(--text-muted)]">
              EXIT 1 ON FINDINGS · ZERO WRITES
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {ROWGUARD_RULES.map((rule) => (
              <button
                key={rule.id}
                type="button"
                onClick={() => setRuleId(rule.id)}
                aria-pressed={rule.id === activeRule.id}
                className={`min-h-9 rounded-lg border px-3 font-mono-code text-xs font-semibold ${
                  rule.id === activeRule.id
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                }`}
              >
                {rule.id}
              </button>
            ))}
          </div>

          <div className="min-w-0 max-w-full rounded-xl bg-[var(--bg-code)] p-4 text-slate-100 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-xs">
              <span className="break-all text-teal-300">{activeRule.id} // {activeRule.code}</span>
              <span className="text-amber-300">{activeRule.severity}</span>
            </div>
            <p className="text-xs text-slate-300">{activeRule.summary}</p>
            <pre tabIndex={0} className="w-full max-w-full overflow-x-auto rounded-lg bg-black/40 p-3 font-mono-code text-xs text-emerald-300">
              <code>{activeRule.sql}</code>
            </pre>
            <p className="font-mono-code text-[11px] text-slate-400">{activeRule.footer}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <caption className="sr-only">Complete list of RowGuard JPA rules RG001 through RG010</caption>
              <thead>
                <tr className="border-b border-[var(--border-subtle)] font-mono-code text-[var(--text-muted)]">
                  <th scope="col" className="py-2 pr-3">Rule</th>
                  <th scope="col" className="py-2 pr-3">Identifier</th>
                  <th scope="col" className="py-2 pr-3">Severity</th>
                  <th scope="col" className="py-2">Check Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {ALL_ROWGUARD_RULE_LIST.map((r) => (
                  <tr key={r.id}>
                    <td className="py-2 pr-3 font-mono-code font-semibold text-[var(--accent-primary)]">{r.id}</td>
                    <td className="py-2 pr-3 font-mono-code text-[var(--text-primary)]">{r.code}</td>
                    <td className="py-2 pr-3 font-mono-code text-[var(--text-secondary)]">{r.severity}</td>
                    <td className="py-2 text-[var(--text-secondary)]">{r.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {project.slug === 'nistv' && (
        <section className="surface-card rounded-2xl p-6 space-y-4">
          <div>
            <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Interactive Subsystem Inspector
            </p>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              NisTV Mobile &amp; Android TV Core Engines
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {NISTV_SUBSYSTEMS.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => setNistvId(sub.id)}
                aria-pressed={sub.id === activeSub.id}
                className={`min-h-9 rounded-lg border px-3 font-mono-code text-xs font-semibold ${
                  sub.id === activeSub.id
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>
          <div className="rounded-xl bg-[var(--bg-code)] p-4 text-slate-100 space-y-1.5">
            <div className="font-mono-code text-xs text-teal-300">{activeSub.stack}</div>
            <h3 className="text-base font-bold text-white">{activeSub.title}</h3>
            <p className="text-sm text-slate-300">{activeSub.summary}</p>
          </div>
        </section>
      )}

      {/* System Pipeline Breakdown */}
      <section className="space-y-4">
        <h2 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          03 / System Pipeline Breakdown
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {project.architectureNodes.map((node) => (
            <div key={node.stage} className="surface-card rounded-xl p-4 space-y-1.5">
              <div className="font-mono-code text-xs font-bold text-[var(--accent-primary)]">
                {node.stage}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{node.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering Highlights */}
      <section className="surface-card rounded-2xl p-6 space-y-4">
        <h2 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          04 / Engineering Highlights &amp; Outcomes
        </h2>
        <ul className="space-y-2.5">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Previous / Next Navigation */}
      <nav aria-label="Case study pagination" className="grid gap-4 pt-4 sm:grid-cols-2">
        <Link
          to={`/oss/${prevProject.slug}`}
          className="surface-card flex items-center justify-between rounded-2xl p-5 hover:border-[var(--accent-primary)]"
        >
          <div className="space-y-1">
            <div className="font-mono-code text-xs text-[var(--text-muted)]">Previous Case Study</div>
            <div className="font-bold text-[var(--text-primary)]">{prevProject.name}</div>
          </div>
          <ArrowLeft className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
        </Link>

        <Link
          to={`/oss/${nextProject.slug}`}
          className="surface-card flex items-center justify-between rounded-2xl p-5 hover:border-[var(--accent-primary)]"
        >
          <div className="space-y-1">
            <div className="font-mono-code text-xs text-[var(--text-muted)]">Next Case Study</div>
            <div className="font-bold text-[var(--text-primary)]">{nextProject.name}</div>
          </div>
          <ArrowRight className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
        </Link>
      </nav>
    </article>
  );
}
