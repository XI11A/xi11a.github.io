import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { CopyButton } from '../components/CopyButton';
import { CONTACT_PRESETS, PROFILE, TIMEZONE_WINDOWS } from '../data/portfolio';

function formatZoneTime(timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

export function ContactPage() {
  const [times, setTimes] = useState<Record<string, string>>({});
  const [presetId, setPresetId] = useState<string>(CONTACT_PRESETS[0].id);
  const [senderName, setSenderName] = useState('');
  const [companyContext, setCompanyContext] = useState('');
  const [brief, setBrief] = useState(CONTACT_PRESETS[0].body);

  useEffect(() => {
    const update = () => {
      const next: Record<string, string> = {};
      for (const tz of TIMEZONE_WINDOWS) {
        next[tz.id] = formatZoneTime(tz.timeZone);
      }
      setTimes(next);
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  const selectPreset = (id: string) => {
    setPresetId(id);
    const found = CONTACT_PRESETS.find((p) => p.id === id);
    if (found) setBrief(found.body);
  };

  const activePreset = CONTACT_PRESETS.find((p) => p.id === presetId) ?? CONTACT_PRESETS[0];

  const handleDispatch = (e: FormEvent) => {
    e.preventDefault();
    const subject = companyContext
      ? `${activePreset.subject} (${companyContext})`
      : activePreset.subject;
    const prefix = senderName ? `From: ${senderName}${companyContext ? ` (${companyContext})` : ''}\n\n` : '';
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `${prefix}${brief}`
    )}`;
    window.location.href = mailto;
  };

  return (
    <div className="fade-enter mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-12">
      <header className="space-y-4">
        <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          Contact &amp; Availability
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Let&apos;s collaborate across timezones.
        </h1>
        <p className="max-w-2xl text-base text-[var(--text-secondary)]">
          Open to global remote Senior Full Stack (Java / Spring Boot / React), AI-RAG engineering opportunities, and open-source collaboration with live overlap for IST, EMEA, and EST teams.
        </p>
      </header>

      {/* Live Remote Overlap Matrix */}
      <section aria-label="Live timezone overlap matrix" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[var(--text-primary)]">Live Remote Overlap Matrix</h2>
            <p className="text-xs text-[var(--text-muted)]">
              Structured daily overlap for agile standups, design reviews, and async handoffs.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono-code text-xs text-[var(--accent-primary)]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Real-Time Clocks</span>
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {TIMEZONE_WINDOWS.map((tz) => (
            <div key={tz.id} className="surface-card rounded-2xl p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[var(--text-primary)]">{tz.label}</span>
                <span className="font-mono-code text-xs text-[var(--text-muted)]">{tz.offset}</span>
              </div>
              <div className="font-mono-code text-3xl font-bold text-[var(--accent-primary)]">
                {times[tz.id] ?? '--:--'}
              </div>
              <div className="text-xs font-medium text-[var(--text-primary)]">{tz.overlapWindow}</div>
              <p className="text-xs text-[var(--text-muted)]">{tz.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Channels + Dispatch Form */}
      <div className="grid gap-8 lg:grid-cols-12">
        <aside className="lg:col-span-5 space-y-4">
          <div className="surface-card rounded-2xl p-6 space-y-5">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">Direct Channels</h2>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 truncate text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <CopyButton value={PROFILE.email} label="Email" />
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
                <a
                  href="tel:+917871742448"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
                <CopyButton value={PROFILE.phone} label="Phone" />
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-secondary)]">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.officialPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <span>nivash.eu.org</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>

        <section className="lg:col-span-7 surface-card rounded-2xl p-6 space-y-5">
          <div className="space-y-1">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Initiate Communication Protocol
            </p>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">Send a Direct Dispatch</h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Pick an intent preset below or write a custom brief to {PROFILE.email}.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Message intent presets">
            {CONTACT_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => selectPreset(preset.id)}
                aria-pressed={preset.id === presetId}
                className={`min-h-9 rounded-lg border px-3 text-xs font-medium transition-colors ${
                  preset.id === presetId
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleDispatch} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="dispatch-name" className="block text-xs font-semibold text-[var(--text-primary)]">
                  Your Name
                </label>
                <input
                  id="dispatch-name"
                  type="text"
                  autoComplete="name"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="min-h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="dispatch-context" className="block text-xs font-semibold text-[var(--text-primary)]">
                  Company / Role Context
                </label>
                <input
                  id="dispatch-context"
                  type="text"
                  autoComplete="organization"
                  value={companyContext}
                  onChange={(e) => setCompanyContext(e.target.value)}
                  placeholder="Acme Platform Team"
                  className="min-h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="dispatch-brief" className="block text-xs font-semibold text-[var(--text-primary)]">
                Project or Opportunity Brief
              </label>
              <textarea
                id="dispatch-brief"
                rows={4}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-sm text-[var(--text-primary)]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 text-sm font-semibold text-white dark:text-[#061312] transition-colors hover:bg-[var(--accent-primary-hover)]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Open Email Client</span>
              </button>
              <span className="text-xs text-[var(--text-muted)]">
                Typically replies within a few hours across IST, EMEA, and EST overlap hours.
              </span>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
