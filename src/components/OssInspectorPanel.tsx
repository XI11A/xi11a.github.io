import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Database, ExternalLink, ShieldAlert, ShieldCheck, Smartphone, Terminal } from 'lucide-react';
import { NISTV_SUBSYSTEMS, ROWGUARD_RULES } from '../data/portfolio';
import { CopyButton } from './CopyButton';

type TabKey = 'rowguard' | 'sqlinsight' | 'nistv';

export function OssInspectorPanel() {
  const [activeTab, setActiveTab] = useState<TabKey>('rowguard');
  const [selectedRuleId, setSelectedRuleId] = useState<string>(ROWGUARD_RULES[0].id);
  const [sqlMode, setSqlMode] = useState<'nplus1' | 'optimized'>('nplus1');
  const [nistvId, setNistvId] = useState<string>(NISTV_SUBSYSTEMS[0].id);

  const selectedRule = ROWGUARD_RULES.find((r) => r.id === selectedRuleId) ?? ROWGUARD_RULES[0];
  const selectedSubsystem = NISTV_SUBSYSTEMS.find((s) => s.id === nistvId) ?? NISTV_SUBSYSTEMS[0];

  return (
    <section
      aria-label="Flagship OSS interactive architecture preview"
      className="surface-card w-full min-w-0 max-w-full rounded-2xl overflow-hidden shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
          <span className="font-mono-code text-xs font-semibold text-[var(--text-primary)]">
            XI11A // OSS WORKBENCH
          </span>
        </div>
        <div role="tablist" aria-label="Flagship open-source projects" className="flex flex-wrap gap-1">
          {[
            { key: 'rowguard' as const, label: 'RowGuard JPA', icon: ShieldCheck },
            { key: 'sqlinsight' as const, label: 'SQL Insight', icon: Database },
            { key: 'nistv' as const, label: 'NisTV', icon: Smartphone },
          ].map(({ key, label, icon: Icon }) => {
            const selected = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(key)}
                className={`inline-flex min-h-8 items-center gap-1.5 rounded-md px-2.5 py-1 font-mono-code text-xs font-medium transition-colors ${
                  selected
                    ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs border border-[var(--border-subtle)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="min-w-0 p-4 sm:p-5 space-y-4">
        {activeTab === 'rowguard' && (
          <div className="min-w-0 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                  Java 21+ · Apache 2.0 · Read-Only Scanner
                </p>
                <h2 className="text-base font-bold text-[var(--text-primary)]">
                  RowGuard JPA — Integrity Rules (RG001–RG010)
                </h2>
              </div>
              <CopyButton
                value="io.github.xi11a:rowguard-core:2.0.0"
                label="Maven Coord"
              />
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select RowGuard rule">
              {ROWGUARD_RULES.map((rule) => {
                const active = rule.id === selectedRule.id;
                return (
                  <button
                    key={rule.id}
                    type="button"
                    onClick={() => setSelectedRuleId(rule.id)}
                    aria-pressed={active}
                    className={`min-h-8 rounded-md border px-2.5 py-1 font-mono-code text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {rule.id}
                  </button>
                );
              })}
            </div>

            <div className="min-w-0 max-w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)] p-3.5 text-slate-100">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px]">
                <span className="break-all text-teal-300">
                  {selectedRule.id} // {selectedRule.code}
                </span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                    selectedRule.severity === 'ERROR'
                      ? 'bg-rose-500/20 text-rose-300'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}
                >
                  {selectedRule.severity}
                </span>
              </div>
              <p className="mb-2 text-xs text-slate-300">{selectedRule.summary}</p>
              <pre
                tabIndex={0}
                role="region"
                aria-label={`${selectedRule.id} SQL query`}
                className="w-full max-w-full overflow-x-auto rounded-lg bg-black/40 p-2.5 font-mono-code text-xs leading-relaxed text-emerald-300"
              >
                <code>{selectedRule.sql}</code>
              </pre>
              <p className="mt-2 font-mono-code text-[11px] text-slate-400">
                {selectedRule.footer}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
              <Link
                to="/oss/rowguard-jpa"
                className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)] hover:underline"
              >
                <span>Open RowGuard Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href="https://github.com/XI11A/rowguard-jpa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <span>XI11A/rowguard-jpa</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {activeTab === 'sqlinsight' && (
          <div className="min-w-0 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                  Spring Boot Starter · MIT · /sql-insight
                </p>
                <h2 className="text-base font-bold text-[var(--text-primary)]">
                  SQL Insight — @QueryTrace(&quot;academy.batches&quot;)
                </h2>
              </div>
              <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5">
                <button
                  type="button"
                  onClick={() => setSqlMode('nplus1')}
                  aria-pressed={sqlMode === 'nplus1'}
                  className={`rounded-md px-2.5 py-1 font-mono-code text-xs font-medium transition-colors ${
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
                  className={`rounded-md px-2.5 py-1 font-mono-code text-xs font-medium transition-colors ${
                    sqlMode === 'optimized'
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  Optimized
                </button>
              </div>
            </div>

            <div className="min-w-0 max-w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)] p-3.5 text-slate-100">
              {sqlMode === 'nplus1' ? (
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px]">
                    <span className="inline-flex items-center gap-1.5 text-amber-300">
                      <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>N+1 DETECTED · 142ms · @SlowQueryAlert(thresholdMs = 50)</span>
                    </span>
                    <span className="text-slate-400">6 queries</span>
                  </div>
                  <pre
                    tabIndex={0}
                    role="region"
                    aria-label="N+1 SQL trace example"
                    className="w-full max-w-full overflow-x-auto rounded-lg bg-black/40 p-2.5 font-mono-code text-xs leading-relaxed text-amber-200"
                  >
                    <code>{`SELECT * FROM batches WHERE academy_id = ? [MASKED ***] (8ms)
SELECT * FROM players WHERE batch_id = 101 (26ms)
SELECT * FROM players WHERE batch_id = 102 (27ms)
SELECT * FROM players WHERE batch_id = 103 (28ms)
... (+2 repeated queries flagged in span)`}</code>
                  </pre>
                  <p className="font-mono-code text-[11px] text-slate-400">
                    Sensitive bind values masked automatically before log &amp; React UI emission
                  </p>
                </div>
              ) : (
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px]">
                    <span className="inline-flex items-center gap-1.5 text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>11ms · CLEAN · @QueryLabel(&quot;batch-join&quot;)</span>
                    </span>
                    <span className="text-slate-400">1 query</span>
                  </div>
                  <pre
                    tabIndex={0}
                    role="region"
                    aria-label="Optimized SQL trace example"
                    className="w-full max-w-full overflow-x-auto rounded-lg bg-black/40 p-2.5 font-mono-code text-xs leading-relaxed text-emerald-300"
                  >
                    <code>{`SELECT b.*, p.name
FROM batches b
JOIN players p ON p.batch_id = b.id
WHERE b.academy_id = ? [MASKED ***] (11ms)`}</code>
                  </pre>
                  <p className="font-mono-code text-[11px] text-slate-400">
                    Zero N+1 repetitions · @DisableQueryTracking supported for healthchecks
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
              <Link
                to="/oss/sql-insight"
                className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)] hover:underline"
              >
                <span>Open SQL Insight Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href="https://github.com/XI11A/sql-insight"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <span>XI11A/sql-insight</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {activeTab === 'nistv' && (
          <div className="min-w-0 space-y-3.5">
            <div className="min-w-0">
              <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                Kotlin 2.0 · Jetpack Compose · Media3 · Android TV
              </p>
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                NisTV — Mobile &amp; TV Streaming Subsystems
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select NisTV subsystem">
              {NISTV_SUBSYSTEMS.map((sub) => {
                const active = sub.id === selectedSubsystem.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setNistvId(sub.id)}
                    aria-pressed={active}
                    className={`min-h-8 rounded-md border px-2.5 py-1 font-mono-code text-xs font-medium transition-colors ${
                      active
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>

            <div className="min-w-0 max-w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)] p-4 text-slate-100 space-y-2">
              <div className="font-mono-code text-[11px] text-teal-300">
                SUBSYSTEM // {selectedSubsystem.label.toUpperCase()}
              </div>
              <h3 className="text-sm font-bold text-white">{selectedSubsystem.title}</h3>
              <p className="text-xs leading-relaxed text-slate-300">{selectedSubsystem.summary}</p>
              <div className="pt-1 font-mono-code text-[11px] text-slate-400">
                Stack: {selectedSubsystem.stack}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
              <Link
                to="/oss/nistv"
                className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)] hover:underline"
              >
                <span>Open NisTV Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href="https://github.com/XI11A/NisTV"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <span>XI11A/NisTV</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
