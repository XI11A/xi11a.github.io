import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  FolderGit2,
  GitFork,
  Globe,
  Layers,
  Star,
  Terminal,
} from 'lucide-react';
import { OssInspectorPanel } from '../components/OssInspectorPanel';
import {
  COMMUNITY_REPOS,
  ENGINEERING_PRINCIPLES,
  IMPACT_METRICS,
  PROFILE,
  PROJECTS,
} from '../data/portfolio';

export function HomePage() {
  const [openProofs, setOpenProofs] = useState<Record<string, boolean>>({ '01': true });

  const ossProjects = PROJECTS.filter((p) => p.category === 'Open Source');
  const enterpriseProjects = PROJECTS.filter((p) => p.category !== 'Open Source');

  const toggleProof = (idx: string) => {
    setOpenProofs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="fade-enter">
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 lg:pt-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-6 space-y-6">
            <div className="inline-flex max-w-full items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono-code text-xs text-[var(--text-secondary)]">
              <Globe className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
              <span className="min-w-0">{PROFILE.availability}</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl sm:leading-[1.08]">
                Open-source tools &amp; resilient full-stack engineering.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {PROFILE.bioShort}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/oss"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 text-sm font-semibold text-white dark:text-[#061312] transition-colors hover:bg-[var(--accent-primary-hover)]"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>Explore OSS Projects</span>
              </Link>
              <Link
                to="/experience"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
              >
                <span>Experience &amp; 51-Tech Matrix</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={PROFILE.officialPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
              >
                <span>Official Portfolio: nivash.eu.org</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <OssInspectorPanel />
          </div>
        </div>
      </section>

      {/* Impact Metrics Strip */}
      <section aria-label="Production impact metrics" className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <div className="font-mono-code text-2xl font-bold text-[var(--accent-primary)] sm:text-3xl">
                  {metric.value}
                </div>
                <div className="text-sm font-semibold text-[var(--text-primary)]">{metric.label}</div>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">{metric.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Open-Source Spotlight */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              01 // Open-Source Spotlight (XI11A)
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Flagship Developer Tools &amp; Engines
            </h2>
            <p className="max-w-2xl text-sm text-[var(--text-secondary)]">
              Production-hardened open-source libraries, Spring Boot starters, and native streaming systems maintained at{' '}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--accent-primary)] underline underline-offset-4"
              >
                github.com/XI11A
              </a>
              .
            </p>
          </div>
          <Link
            to="/oss"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            <span>View Full OSS Archive</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {ossProjects.map((project) => (
            <article
              key={project.id}
              className="surface-card flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono-code text-xs text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--accent-primary)]">{project.index}</span>
                    <span>·</span>
                    <span>{project.year}</span>
                    {project.license && (
                      <>
                        <span>·</span>
                        <span>{project.license}</span>
                      </>
                    )}
                  </div>
                  {project.badgeText && (
                    <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono-code text-[11px] font-medium text-[var(--text-secondary)]">
                      {project.badgeText}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[var(--text-primary)]">{project.name}</h3>
                  <p className="text-xs font-medium text-[var(--accent-primary)]">{project.subtitle}</p>
                </div>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.tagline}
                </p>

                {/* Architecture Flow Micro-Ledger */}
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
                  <div className="mb-2 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Architecture Flow
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {project.architectureNodes.map((node) => (
                      <div key={node.stage} className="rounded-lg bg-[var(--bg-surface)] px-2.5 py-2 border border-[var(--border-subtle)]">
                        <div className="font-mono-code text-[11px] font-semibold text-[var(--text-primary)]">
                          {node.stage}
                        </div>
                        <div className="text-[11px] leading-snug text-[var(--text-muted)]">
                          {node.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                <Link
                  to={`/oss/${project.slug}`}
                  className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Read Case Study</span>
                </Link>
                <div className="flex items-center gap-3">
                  {project.docsUrl && (
                    <a
                      href={project.docsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-code text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <span>Docs</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-code text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Community & Utility OSS Shelf */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              02 // Community &amp; Infrastructure Repositories
            </p>
            <h2 className="text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              More Open Source on GitHub (88+ Public Repos)
            </h2>
          </div>
          <a
            href={`${PROFILE.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold text-[var(--accent-primary)] hover:underline"
          >
            <span>Browse all repositories</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {COMMUNITY_REPOS.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card group flex flex-col justify-between rounded-xl p-4 transition-colors hover:border-[var(--accent-primary)]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono-code text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                    {repo.name}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {repo.description}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between font-mono-code text-[11px] text-[var(--text-muted)]">
                <span>{repo.language}</span>
                <div className="flex items-center gap-2.5">
                  {repo.stars > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3" aria-hidden="true" />
                      {repo.stars}
                    </span>
                  )}
                  {repo.forks > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3 w-3" aria-hidden="true" />
                      {repo.forks}
                    </span>
                  )}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Enterprise & AI Production Systems */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="mb-8 space-y-2">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            03 // Enterprise &amp; AI-RAG Delivery
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Production Systems from Official Portfolio
          </h2>
          <p className="max-w-2xl text-sm text-[var(--text-secondary)]">
            Enterprise platforms and AI-RAG integrations detailed on{' '}
            <a
              href={PROFILE.officialPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--accent-primary)] underline underline-offset-4"
            >
              nivash.eu.org
            </a>
            .
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {enterpriseProjects.map((project) => (
            <article key={project.id} className="surface-card flex flex-col justify-between rounded-2xl p-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono-code text-xs text-[var(--text-muted)]">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">{project.name}</h3>
                <p className="text-xs font-medium text-[var(--accent-primary)]">{project.clientOrOrg}</p>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{project.tagline}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
                <Link
                  to={`/oss/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  <span>Inspect Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Engineering Ethos */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="mb-8 space-y-2">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            04 // Engineering Ethos
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            How I design software that lasts.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {ENGINEERING_PRINCIPLES.map((item) => {
            const expanded = Boolean(openProofs[item.index]);
            const proofId = `proof-panel-${item.index}`;
            return (
              <div key={item.index} className="surface-card flex flex-col justify-between rounded-2xl p-6 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-xs font-bold text-[var(--accent-primary)]">
                      {item.index}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleProof(item.index)}
                      aria-expanded={expanded}
                      aria-controls={proofId}
                      className="inline-flex min-h-8 items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-code text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <span>{expanded ? 'Hide Proof' : 'Show Proof'}</span>
                      {expanded ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{item.description}</p>
                </div>

                {expanded && (
                  <div
                    id={proofId}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5 space-y-1"
                  >
                    <div className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      {item.proofLabel}
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--text-primary)]">
                      {item.proofDetail}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Career & Contact Cross-Links */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="surface-card rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 font-mono-code text-xs text-[var(--accent-primary)]">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>01 · Career Ledger</span>
              </div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                Experience &amp; 51 Technologies
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Walk through 5 roles across Prodian Infotech, Russell Tobin, GK Technologies, Cloud Destinations, and Cognizant.
              </p>
            </div>
            <div>
              <Link
                to="/experience"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[var(--bg-subtle)] px-4 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
              >
                <span>Open Experience Page</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="surface-card rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 font-mono-code text-xs text-[var(--accent-primary)]">
                <Terminal className="h-4 w-4" aria-hidden="true" />
                <span>02 · Global Remote Overlap</span>
              </div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                Collaborate Across IST / EMEA / EST
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Check live timezone overlap windows, copy direct contact coordinates, or dispatch a role or OSS collaboration brief.
              </p>
            </div>
            <div>
              <Link
                to="/contact"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[var(--bg-subtle)] px-4 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
              >
                <span>Go to Contact Page</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
