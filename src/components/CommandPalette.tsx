import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Briefcase, Code2, Compass, FolderGit2, Mail, Search, User, X } from 'lucide-react';
import { COMMUNITY_REPOS, PROFILE, PROJECTS } from '../data/portfolio';

interface PaletteItem {
  id: string;
  group: 'Pages' | 'OSS & Case Studies' | 'GitHub Repositories' | 'External';
  title: string;
  subtitle: string;
  to?: string;
  href?: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const items = useMemo<PaletteItem[]>(() => {
    const pages: PaletteItem[] = [
      { id: 'page-home', group: 'Pages', title: 'Home', subtitle: 'OSS-first engineering hub & flagship overview', to: '/' },
      { id: 'page-oss', group: 'Pages', title: 'Open Source', subtitle: 'All XI11A open-source tools & repositories', to: '/oss' },
      { id: 'page-exp', group: 'Pages', title: 'Experience & Tech Matrix', subtitle: '5 roles & 51 verified technologies', to: '/experience' },
      { id: 'page-about', group: 'Pages', title: 'About & Story', subtitle: '4 career chapters (2017–2026) & ethos', to: '/about' },
      { id: 'page-contact', group: 'Pages', title: 'Contact & Overlap', subtitle: 'IST / EMEA / EST timezone matrix & direct dispatch', to: '/contact' },
    ];
    const projects: PaletteItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'OSS & Case Studies',
      title: p.name,
      subtitle: `${p.category} · ${p.subtitle}`,
      to: `/oss/${p.slug}`,
    }));
    const repos: PaletteItem[] = COMMUNITY_REPOS.map((r) => ({
      id: `repo-${r.name}`,
      group: 'GitHub Repositories',
      title: `XI11A/${r.name}`,
      subtitle: `${r.language} · ${r.description}`,
      href: r.url,
    }));
    const external: PaletteItem[] = [
      { id: 'ext-portfolio', group: 'External', title: 'Official Portfolio (nivash.eu.org)', subtitle: 'Primary personal engineering site', href: PROFILE.officialPortfolioUrl },
      { id: 'ext-github', group: 'External', title: 'GitHub Profile (@XI11A)', subtitle: '88+ repositories & contributions', href: PROFILE.githubUrl },
      { id: 'ext-linkedin', group: 'External', title: 'LinkedIn (nivash-c)', subtitle: 'Professional profile & career history', href: PROFILE.linkedinUrl },
    ];
    return [...pages, ...projects, ...repos, ...external];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
      window.requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
      setQuery('');
    }
  }, [open]);

  const selectItem = (item: PaletteItem) => {
    onClose();
    if (item.to) {
      navigate(item.to);
    } else if (item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    }
  };

  const renderIcon = (group: PaletteItem['group']) => {
    switch (group) {
      case 'Pages':
        return <Compass className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />;
      case 'OSS & Case Studies':
        return <Code2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />;
      case 'GitHub Repositories':
        return <FolderGit2 className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />;
      case 'External':
        return <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />;
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="command-palette-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto w-[min(92vw,38rem)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0 text-[var(--text-primary)] shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
          <label htmlFor="cmd-search-input" id="command-palette-title" className="sr-only">
            Quick navigation and repository search
          </label>
          <input
            ref={inputRef}
            id="cmd-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to OSS projects, case studies, or pages..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick jump dialog"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="max-h-[60vh] overflow-y-auto p-2" role="region" aria-label="Search results">
        {filtered.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
            No matching projects or pages for &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <ul className="space-y-1">
            {filtered.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => selectItem(item)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {renderIcon(item.group)}
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </div>
                      <div className="truncate text-xs text-[var(--text-muted)]">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-md border border-[var(--border-subtle)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--text-muted)]">
                    {item.group === 'External' ? 'External' : item.group === 'GitHub Repositories' ? 'GitHub' : 'Open'}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2 text-xs text-[var(--text-muted)]">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" aria-hidden="true" /> 5 Roles</span>
          <span className="inline-flex items-center gap-1"><User className="h-3.5 w-3.5" aria-hidden="true" /> 51 Tech</span>
          <span className="inline-flex items-center gap-1"><Mail className="h-3.5 w-3.5" aria-hidden="true" /> IST/EMEA/EST</span>
        </div>
        <span className="font-mono-code">Esc to close</span>
      </div>
    </dialog>
  );
}
