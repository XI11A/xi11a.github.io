import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderGit2,
  GitFork,
  Search,
  Star,
} from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import {
  COMMUNITY_REPOS,
  PROFILE,
  PROJECTS,
  type ProjectCategory,
} from '../data/portfolio';

type FilterOption = 'All' | ProjectCategory;

export function OssArchivePage() {
  const [category, setCategory] = useState<FilterOption>('All');
  const [query, setQuery] = useState('');
  const [expandedSlugs, setExpandedSlugs] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const filteredCommunity = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMUNITY_REPOS;
    return COMMUNITY_REPOS.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.language.toLowerCase().includes(q)
    );
  }, [query]);

  const togglePipeline = (slug: string) => {
    setExpandedSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const categories: FilterOption[] = ['All', 'Open Source', 'Enterprise & AI', 'Web & API'];

  return (
    <div className="fade-enter mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-12">
      <header className="space-y-4">
        <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          Archive // Open Source &amp; Production Systems
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Open Source, Tools &amp; Case Studies
        </h1>
        <p className="max-w-2xl text-base text-[var(--text-secondary)]">
          Developer tools, Spring Boot starters, native Kotlin streaming engines, and enterprise AI-RAG architectures built by{' '}
          {PROFILE.name} (<span className="font-mono-code">@{PROFILE.handle}</span>).
        </p>
      </header>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {categories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={active}
                className={`min-h-10 rounded-xl border px-4 text-sm font-medium transition-colors ${
                  active
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <search className="w-full md:w-80">
          <label htmlFor="oss-filter-input" className="sr-only">
            Filter projects and repositories
          </label>
          <div className="relative flex items-center">
            <Search
              className="pointer-events-none absolute left-3.5 h-4 w-4 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              id="oss-filter-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by stack, name, or keyword..."
              className="min-h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
          </div>
        </search>
      </div>

      {/* Case Studies Grid */}
      <section aria-label="Featured projects and case studies" className="space-y-6">
        {filteredProjects.length === 0 ? (
          <div className="surface-card rounded-2xl p-10 text-center text-sm text-[var(--text-muted)]">
            No case studies matched your filter. Try clearing the search box or switching to &ldquo;All&rdquo;.
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {filteredProjects.map((project) => {
              const pipelineOpen = Boolean(expandedSlugs[project.slug]);
              const pipelineId = `pipeline-${project.slug}`;
              return (
                <article key={project.id} className="surface-card flex flex-col justify-between rounded-2xl p-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-mono-code text-xs text-[var(--text-muted)]">
                        <span className="font-bold text-[var(--accent-primary)]">{project.index}</span>
                        <span>·</span>
                        <span>{project.category}</span>
                        <span>·</span>
                        <span>{project.year}</span>
                      </div>
                      {project.license && (
                        <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--text-secondary)]">
                          {project.license}
                        </span>
                      )}
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-[var(--text-primary)]">{project.name}</h2>
                      <p className="text-xs font-medium text-[var(--accent-primary)]">{project.subtitle}</p>
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.description}
                    </p>

                    {project.mavenArtifact && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2">
                        <code className="truncate text-xs text-[var(--text-primary)]">
                          {project.mavenArtifact}
                        </code>
                        <CopyButton value={project.mavenArtifact} label="Copy Artifact" />
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {pipelineOpen && (
                      <div
                        id={pipelineId}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-2"
                      >
                        <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                          System Pipeline
                        </div>
                        <ol className="space-y-2">
                          {project.architectureNodes.map((node) => (
                            <li key={node.stage} className="text-xs">
                              <span className="font-mono-code font-semibold text-[var(--text-primary)]">
                                {node.stage}:{' '}
                              </span>
                              <span className="text-[var(--text-secondary)]">{node.detail}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        to={`/oss/${project.slug}`}
                        className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                      >
                        <span>Open Case Study</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => togglePipeline(project.slug)}
                        aria-expanded={pipelineOpen}
                        aria-controls={pipelineId}
                        className="inline-flex min-h-8 items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-code text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <span>System Flow</span>
                        {pipelineOpen ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Community Repositories */}
      <section aria-label="Additional GitHub open-source repositories" className="space-y-6 pt-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Community &amp; Utility Repositories
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Additional open-source experiments, gateways, proxies, and observability starters on{' '}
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
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCommunity.map((repo) => (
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
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{repo.description}</p>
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
    </div>
  );
}
