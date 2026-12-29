import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Command, Mail, Menu, Terminal, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { CommandPalette } from './CommandPalette';
import { SeoHead } from './SeoHead';
import { ThemeToggle } from './ThemeToggle';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/oss', label: 'Open Source' },
  { to: '/experience', label: 'Experience' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const;

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const menuOpen = menuPath === pathname;

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isCurrent = (to: string) => {
    if (to === '/') return pathname === '/';
    if (to === '/oss') return pathname === '/oss' || pathname.startsWith('/oss/');
    return pathname === to;
  };

  return (
    <div className="min-h-dvh flex flex-col overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <SeoHead pathname={pathname} />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 rounded-lg py-1 pr-2 text-left no-underline"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-primary)] font-mono-code text-sm font-semibold text-white dark:text-[#061312]">
              {PROFILE.monogram}
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
                {PROFILE.name}
              </span>
              <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                @{PROFILE.handle} · OSS Hub
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden md:flex md:items-center md:gap-1">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((item) => {
                const active = isCurrent(item.to);
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      className={`inline-flex min-h-10 items-center rounded-lg px-3.5 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold underline decoration-2 underline-offset-8'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick navigation search"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Command className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden sm:inline rounded border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono-code text-[10px]">
                ⌘K
              </kbd>
            </button>

            <ThemeToggle />

            <a
              href={PROFILE.officialPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <span>nivash.eu.org</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuPath((prev) => (prev === pathname ? null : pathname))}
              aria-expanded={menuOpen}
              aria-controls="mobile-primary-nav"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            id="mobile-primary-nav"
            className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 md:hidden"
          >
            <nav aria-label="Mobile navigation">
              <ul className="space-y-1">
                {NAV_LINKS.map((item) => {
                  const active = isCurrent(item.to);
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        aria-current={active ? 'page' : undefined}
                        className={`flex min-h-11 items-center justify-between rounded-lg px-3 text-sm font-medium ${
                          active
                            ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && <span className="font-mono-code text-xs">Current</span>}
                      </Link>
                    </li>
                  );
                })}
                <li className="pt-2 border-t border-[var(--border-subtle)]">
                  <a
                    href={PROFILE.officialPortfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center justify-between rounded-lg px-3 text-sm font-semibold text-[var(--accent-primary)]"
                  >
                    <span>Official Portfolio (nivash.eu.org)</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>

      <footer className="mt-20 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-6 space-y-3">
              <div className="inline-flex items-center gap-2 font-mono-code text-xs font-medium text-[var(--accent-primary)]">
                <Terminal className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.availability}</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                Let&apos;s build something enduring.
              </h2>
              <p className="max-w-md text-sm text-[var(--text-secondary)]">
                {PROFILE.title} crafting resilient Spring Boot backends, React experiences, open-source developer tools, and grounded AI-RAG systems.
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
                <a
                  href={PROFILE.officialPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-4 text-xs font-semibold text-white dark:text-[#061312] transition-colors hover:bg-[var(--accent-primary-hover)]"
                >
                  <span>Official Portfolio (nivash.eu.org)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>github.com/XI11A</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Pages
              </h3>
              <ul className="space-y-2 text-sm">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Connect
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                  >
                    <GitHubIcon className="h-4 w-4 shrink-0" />
                    <span>github.com/XI11A</span>
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                  >
                    <LinkedInIcon className="h-4 w-4 shrink-0" />
                    <span>linkedin.com/in/nivash-c</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 {PROFILE.name} ({PROFILE.handle}). Built with Vite, React, TypeScript, Tailwind CSS, Lucide Icons &amp; SSG.</p>
            <p>{PROFILE.location}</p>
          </div>
        </div>
      </footer>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
