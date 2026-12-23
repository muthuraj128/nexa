import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Search,
  MapPin,
  Briefcase,
  ArrowUpRight,
  X,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import {
  BRAND,
  CAREER_DISCIPLINES,
  FEATURED_CAREERS,
  type CareerItem,
} from '../data/nexa';
import type { RouteKey } from '../components/Header';

interface CareersPageProps {
  onNavigate: (route: RouteKey, sectionId?: string) => void;
}

export function CareersPage({ onNavigate }: CareersPageProps) {
  const [discipline, setDiscipline] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<CareerItem | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applied, setApplied] = useState(false);

  const roles = FEATURED_CAREERS.filter((r) => {
    const matchesDisc = discipline === 'All' || r.discipline === discipline;
    const matchesQuery =
      !query.trim() ||
      r.title.toLowerCase().includes(query.toLowerCase()) ||
      r.location.toLowerCase().includes(query.toLowerCase());
    return matchesDisc && matchesQuery;
  });

  const handleApply = (e: FormEvent) => {
    e.preventDefault();
    setApplied(true);
  };

  return (
    <div className="min-h-screen bg-white pt-20 sm:pt-24">
      <section className="ambient-warm-dark relative overflow-hidden bg-[#0C2925] py-16 text-white sm:py-24">
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-md transition-colors hover:bg-[#E8BA5D] hover:text-[#0C2925]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </button>

          <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E8BA5D]/45 bg-[#E8BA5D]/15 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#E8BA5D] uppercase">
                120 Open Positions &bull; 17 Disciplines
              </span>
              <h1 className="mt-5 font-serif text-5xl leading-[0.98] tracking-[-0.025em] text-white sm:text-7xl">
                Build Your Career{' '}
                <em className="italic text-[#E8BA5D]">With NEXA.</em>
              </h1>
              <div className="accent-bar-gold mt-6" />
            </div>

            <div className="relative w-full max-w-sm">
              <label htmlFor="careers-search" className="sr-only">
                Search open positions
              </label>
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-white/55" />
              <input
                id="careers-search"
                name="search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search role or location..."
                className="w-full rounded-full border border-white/20 bg-white/10 py-3.5 pr-4 pl-11 text-sm text-white placeholder-white/55 backdrop-blur-md outline-none focus:border-[#E8BA5D]"
              />
            </div>
          </div>

          <div className="mt-9 flex flex-wrap gap-2">
            {CAREER_DISCIPLINES.map((disc) => (
              <button
                key={disc}
                type="button"
                onClick={() => setDiscipline(disc)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-[0.08em] transition-all ${
                  discipline === disc
                    ? 'bg-[#D49A3A] text-[#0C2925]'
                    : 'border border-white/20 bg-white/5 text-white/80 hover:border-[#E8BA5D]/50 hover:bg-white/15'
                }`}
              >
                {disc}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-sm text-[#495754]">
            Showing featured opportunities ({roles.length} displayed of{' '}
            <strong className="text-[#0C2925]">120 active roles</strong>{' '}
            across Guyana).
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {roles.map((role) => (
            <div
              key={role.title}
              className="group flex flex-col justify-between rounded-3xl border border-[#0C2925]/10 bg-white p-6 shadow-[0_8px_28px_rgba(12,41,37,0.05)] transition-all hover:-translate-y-1 hover:border-[#D49A3A]/55 hover:shadow-[0_18px_40px_rgba(12,41,37,0.1)]"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-full bg-[#F6F4EE] px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-[#A8721E] uppercase ring-1 ring-[#D49A3A]/20">
                    {role.discipline}
                  </span>
                  <span className="text-xs font-medium text-[#495754]">
                    {role.type}
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-3xl leading-tight text-[#0C2925]">
                  {role.title}
                </h2>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#0C2925]/8 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#495754]">
                  <MapPin className="h-3.5 w-3.5 text-[#D49A3A]" />
                  {role.location}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setApplied(false);
                    setSelectedRole(role);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0C2925] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#D49A3A] hover:text-[#0C2925]"
                >
                  Apply Now
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {roles.length === 0 && (
          <div className="rounded-3xl border border-[#0C2925]/10 bg-[#F6F4EE] py-16 text-center">
            <Briefcase className="mx-auto h-10 w-10 text-[#D49A3A]/75" />
            <p className="mt-3 font-serif text-2xl text-[#0C2925]">
              No matching roles found
            </p>
            <p className="mt-1 text-sm text-[#495754]">
              Try clearing your search or send your CV directly to{' '}
              <a
                href={`mailto:${BRAND.emails[0]}`}
                className="font-semibold text-[#A8721E]"
              >
                {BRAND.emails[0]}
              </a>
              .
            </p>
          </div>
        )}
      </section>

      {/* Apply Modal */}
      {selectedRole && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C2925]/65 p-4 backdrop-blur-sm"
          onClick={() => setSelectedRole(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-white p-7 ring-1 ring-[#D49A3A]/25 shadow-2xl sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedRole(null)}
              aria-label="Close application modal"
              className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F6F4EE] text-[#0C2925] hover:bg-[#0C2925] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="eyebrow">Quick Application</span>
            <h3 className="mt-2 pr-8 font-serif text-3xl text-[#0C2925]">
              {selectedRole.title}
            </h3>
            <p className="mt-1 text-xs text-[#495754]">
              {selectedRole.location} &bull; {selectedRole.type}
            </p>

            {applied ? (
              <div className="mt-6 rounded-2xl bg-[#F6F4EE] p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#D49A3A]" />
                <p className="mt-3 font-serif text-2xl text-[#0C2925]">
                  Ready to Send Your CV
                </p>
                <p className="mt-1 text-xs text-[#495754]">
                  Forward your CV on WhatsApp or email{' '}
                  <strong>{BRAND.emails[0]}</strong> referencing{' '}
                  <strong>{selectedRole.title}</strong>.
                </p>
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                    `Hello NEXA HR, my name is ${applicantName} (${applicantEmail}). I'd like to apply for: ${selectedRole.title}.`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleApply} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="apply-name" className="sr-only">
                    Full name
                  </label>
                  <input
                    id="apply-name"
                    name="applicantName"
                    type="text"
                    autoComplete="name"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="Full name"
                    className="field-input"
                  />
                </div>
                <div>
                  <label htmlFor="apply-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="apply-email"
                    name="applicantEmail"
                    type="email"
                    autoComplete="email"
                    required
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    placeholder="Email address"
                    className="field-input"
                  />
                </div>
                <button
                  type="submit"
                  className="shimmer-bar w-full cursor-pointer rounded-full bg-[#D49A3A] px-6 py-3.5 text-sm font-semibold text-[#0C2925] transition-colors hover:bg-[#E8BA5D]"
                >
                  Continue Application
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
