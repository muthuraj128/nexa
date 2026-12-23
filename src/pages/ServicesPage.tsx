import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/nexa';
import type { RouteKey } from '../components/Header';

interface ServicesPageProps {
  onNavigate: (route: RouteKey, sectionId?: string) => void;
  onSelectService: (service: ServiceItem) => void;
}

const CATEGORIES = [
  'All',
  'Construction & Property',
  'Industrial & Energy',
  'Workforce & QA/QC',
  'Retail, Agro & Digital',
] as const;

export function ServicesPage({
  onNavigate,
  onSelectService,
}: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [highlightedId, setHighlightedId] = useState<string>('industrial');

  const filtered =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <div className="min-h-screen bg-white pt-20 sm:pt-24">
      {/* Royal Midnight Navy Editorial Hero */}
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

          <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E8BA5D]/45 bg-[#E8BA5D]/15 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#E8BA5D] uppercase">
                12 Specialised Divisions
              </span>
              <h1 className="mt-5 font-serif text-5xl leading-[0.98] tracking-[-0.025em] text-white sm:text-7xl">
                Complete Solutions,{' '}
                <em className="italic text-[#E8BA5D]">One Partner.</em>
              </h1>
              <div className="accent-bar-gold mt-6" />
            </div>

            <p className="max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
              Select any division below to open its full dedicated overview,
              scope of work, execution steps, compliance standards, and FAQs.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase transition-all ${
                    active
                      ? 'bg-[#D49A3A] text-[#0C2925] shadow-[0_10px_24px_rgba(212,154,58,0.28)]'
                      : 'border border-white/20 bg-white/5 text-white/80 hover:border-[#E8BA5D]/50 hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-Column Tall Royal Catalog Grid */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((svc) => {
            const isHighlighted = highlightedId === svc.id;
            return (
              <article
                key={svc.id}
                onMouseEnter={() => setHighlightedId(svc.id)}
                onClick={() => onSelectService(svc)}
                className={`group flex cursor-pointer flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_54px_rgba(12,41,37,0.12)] ${
                  isHighlighted
                    ? 'border-[#D49A3A] shadow-[0_18px_44px_rgba(212,154,58,0.14)]'
                    : 'border-[#0C2925]/10 shadow-[0_8px_28px_rgba(12,41,37,0.05)]'
                }`}
              >
                {/* Solid Royal Color-Coded Top Header Band */}
                <div
                  className="relative h-44 w-full overflow-hidden p-5"
                  style={{ backgroundColor: svc.accentBg }}
                >
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-luminosity transition-transform duration-700 group-hover:scale-110 group-hover:opacity-55"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(135deg, ${svc.accentBg}E6 0%, ${svc.accentBg}88 100%)`,
                    }}
                  />

                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div className="flex items-start justify-between">
                      <span className="font-anton text-6xl leading-none text-white/35 select-none">
                        {svc.number}
                      </span>
                      <span className="rounded-full border border-[#E8BA5D]/40 bg-black/25 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#E8BA5D] uppercase backdrop-blur-md">
                        {svc.categoryTag}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-serif text-3xl leading-[1.08] text-[#0C2925]">
                      {svc.title}
                    </h2>
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isHighlighted
                          ? 'bg-[#D49A3A] text-[#0C2925]'
                          : 'border border-[#0C2925]/15 bg-[#F6F4EE] text-[#0C2925] group-hover:bg-[#D49A3A] group-hover:text-[#0C2925]'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#495754]">
                    {svc.description}
                  </p>

                  {/* 2×2 Soft Feature Chips with Royal Gold Dots */}
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {svc.features.map((feat) => (
                      <span
                        key={feat}
                        className="inline-flex items-center gap-2 rounded-full bg-[#F6F4EE] px-3 py-1.5 text-[11px] font-medium text-[#0C2925] ring-1 ring-[#0C2925]/5"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D49A3A]" />
                        <span className="truncate">{feat}</span>
                      </span>
                    ))}
                  </div>

                  {/* Bottom Hairline Divider */}
                  <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between gap-3 border-t border-[#0C2925]/8 pt-4 text-xs">
                      <span className="truncate text-[#495754]">
                        <strong className="font-semibold text-[#0C2925]">
                          Ideal for:
                        </strong>{' '}
                        {svc.idealFor}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 font-semibold tracking-[0.14em] text-[#A8721E] uppercase">
                        Explore
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
