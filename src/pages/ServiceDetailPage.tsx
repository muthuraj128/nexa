import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  MessageCircle,
  ShieldCheck,
  Phone,
  Mail,
} from 'lucide-react';
import { BRAND, SERVICES, type ServiceItem } from '../data/nexa';
import { StampBadge } from '../components/StampBadge';
import type { RouteKey } from '../components/Header';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigate: (route: RouteKey, sectionId?: string) => void;
  onSelectService: (service: ServiceItem) => void;
  onRequestQuote: (serviceTitle: string) => void;
}

export function ServiceDetailPage({
  service,
  onNavigate,
  onSelectService,
  onRequestQuote,
}: ServiceDetailPageProps) {
  const [openFaq, setOpenFaq] = useState<number>(0);

  const currentIdx = SERVICES.findIndex((s) => s.id === service.id);
  const prevService = SERVICES[(currentIdx - 1 + SERVICES.length) % SERVICES.length];
  const nextService = SERVICES[(currentIdx + 1) % SERVICES.length];
  const related = service.relatedIds
    .map((id) => SERVICES.find((s) => s.id === id))
    .filter((s): s is ServiceItem => Boolean(s));

  const whatsappServiceUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `Hello NEXA Global Group, I would like a proposal/consultation regarding ${service.title}.`,
  )}`;

  return (
    <div className="min-h-screen bg-white pt-20 sm:pt-24">
      {/* 1. ROYAL NAVY DYNAMIC HERO */}
      <section className="ambient-warm-dark relative overflow-hidden bg-[#0C2925] py-10 text-white sm:py-14">
        {/* Giant Subtle Pure White Number Watermark */}
        <span
          className="font-anton pointer-events-none absolute right-6 -bottom-10 text-[clamp(140px,22vw,290px)] leading-none text-white/[0.04] select-none"
          aria-hidden="true"
        >
          {service.number}
        </span>

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/60">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer transition-colors hover:text-[#E8BA5D]"
            >
              Home
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="cursor-pointer transition-colors hover:text-[#E8BA5D]"
            >
              Services
            </button>
            <span>/</span>
            <span className="font-semibold text-[#E8BA5D]">
              {service.shortTitle}
            </span>
          </div>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E8BA5D]/45 bg-[#E8BA5D]/12 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#E8BA5D] uppercase">
                  Division {service.number} / 12
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-white/80 uppercase">
                  {service.categoryTag}
                </span>
              </div>

              <h1 className="mt-4 font-serif text-4xl leading-[0.98] tracking-[-0.025em] text-white sm:text-5xl lg:text-6xl">
                {service.title}
              </h1>
              <p className="mt-3 font-serif text-xl italic text-[#E8BA5D] sm:text-2xl">
                {service.tagline}
              </p>

              <div className="accent-bar-gold mt-5" />

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                {service.longDescription}
              </p>

              {/* 3 Highlight Metrics */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {service.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-2xl border border-[#E8BA5D]/25 bg-white/[0.04] px-4 py-3.5 backdrop-blur-sm"
                  >
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-[#E8BA5D] uppercase">
                      {h.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {h.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Dual CTAs */}
              <div className="mt-7 flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={() => onRequestQuote(service.title)}
                  className="shimmer-bar inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D49A3A] px-7 py-4 text-sm font-semibold text-[#0C2925] shadow-[0_14px_30px_rgba(212,154,58,0.28)] transition-all hover:scale-[1.03] hover:bg-[#E8BA5D]"
                >
                  Request a Proposal
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={whatsappServiceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/8 px-7 py-4 text-sm font-semibold text-white transition-colors hover:border-[#E8BA5D] hover:bg-[#E8BA5D]/15"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  WhatsApp Desk
                </a>
                {service.externalUrl && (
                  <a
                    href={service.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#E8BA5D]/40 bg-transparent px-6 py-4 text-sm font-semibold text-[#E8BA5D] transition-colors hover:bg-[#E8BA5D] hover:text-[#0C2925]"
                  >
                    Energy Portal
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Right Framed Photography */}
            <div className="relative lg:col-span-5">
              <div
                className="relative overflow-hidden rounded-[28px] border border-[#E8BA5D]/40 shadow-[0_32px_75px_rgba(0,0,0,0.48)]"
                style={{ backgroundColor: service.accentBg }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="aspect-[4/4.2] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C2925]/70 via-transparent to-transparent" />
                <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-[#E8BA5D] uppercase">
                      Ideal For
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {service.idealFor}
                    </p>
                  </div>
                  <span className="font-anton text-4xl leading-none text-white/45">
                    {service.number}
                  </span>
                </div>
              </div>

              <StampBadge
                top={service.number}
                bottom="DIVISION"
                className="absolute -top-6 -right-3 hidden sm:flex sm:-right-5"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW & STRATEGIC VALUE */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="eyebrow">Division Overview</span>
            <h2 className="mt-3 font-serif text-4xl leading-[1.04] text-[#0C2925] sm:text-5xl">
              Executive <em className="italic text-[#A8721E]">Precision</em>
            </h2>
            <div className="accent-bar mt-5" />
            <div className="mt-6 rounded-2xl border border-[#D49A3A]/25 bg-[#F6F4EE] p-5">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#A8721E] uppercase">
                Quick Highlights
              </p>
              <ul className="mt-3.5 space-y-2.5">
                {service.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#0C2925]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D49A3A]/20 text-[#A8721E]">
                      <Check className="h-3 w-3" />
                    </span>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-8 lg:pl-6">
            {service.overview.map((paragraph, i) => (
              <p
                key={i}
                className="text-base leading-[1.85] text-[#495754] sm:text-lg"
              >
                {paragraph}
              </p>
            ))}

            {/* Direct Contact Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-6 rounded-2xl border border-[#0C2925]/10 bg-white px-6 py-5 shadow-[0_8px_24px_rgba(12,41,37,0.04)]">
              <a
                href={BRAND.offices.guyana.tel}
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#0C2925] hover:text-[#A8721E]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EDE8DC] text-[#A8721E]">
                  <Phone className="h-4 w-4" />
                </span>
                {BRAND.offices.guyana.phone}
              </a>
              <a
                href={`mailto:${BRAND.emails[0]}`}
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#0C2925] hover:text-[#A8721E]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EDE8DC] text-[#A8721E]">
                  <Mail className="h-4 w-4" />
                </span>
                {BRAND.emails[0]}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPANDED SCOPE OF WORK (6 CARDS) */}
      <section className="relative overflow-hidden border-y border-[#0C2925]/8 bg-[#F6F4EE] py-20 sm:py-24">
        <div
          className="ambient-warm-tr pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">Scope of Work</span>
              <h2 className="mt-3 font-serif text-4xl leading-[1.02] text-[#0C2925] sm:text-5xl">
                What We <em className="italic text-[#A8721E]">Deliver</em>
              </h2>
              <div className="accent-bar mt-5" />
            </div>
            <p className="max-w-sm text-sm text-[#495754]">
              Comprehensive, accountable capabilities tailored to Guyana and
              international operator expectations.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.scopeItems.map((item, idx) => (
              <div
                key={item.title}
                className="group flex flex-col rounded-3xl border border-[#0C2925]/8 bg-white p-7 shadow-[0_8px_28px_rgba(12,41,37,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D49A3A]/45 hover:shadow-[0_18px_42px_rgba(12,41,37,0.09)]"
              >
                <span className="font-anton text-4xl text-[#D49A3A]/35 transition-colors group-hover:text-[#D49A3A]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-serif text-3xl leading-tight text-[#0C2925]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#495754]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 4-STEP DELIVERY PROCESS */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
        <div className="text-center">
          <span className="eyebrow">Execution Framework</span>
          <h2 className="mt-3 font-serif text-4xl text-[#0C2925] sm:text-5xl">
            How We <em className="italic text-[#A8721E]">Deliver</em>
          </h2>
          <div className="accent-bar mx-auto mt-5" />
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {service.process.map((p) => (
            <div
              key={p.step}
              className="relative rounded-3xl border border-[#0C2925]/10 bg-white p-6 shadow-[0_10px_28px_rgba(12,41,37,0.05)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0C2925] font-anton text-lg text-[#E8BA5D] shadow-md">
                {p.step}
              </div>
              <h3 className="mt-5 font-serif text-2xl text-[#0C2925]">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#495754]">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. STANDARDS TABLE + FAQS ACCORDION */}
      <section className="border-t border-[#0C2925]/8 bg-[#F6F4EE] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12">
          {/* Technical Standards */}
          <div className="lg:col-span-5">
            <span className="eyebrow">Governance &amp; Specs</span>
            <h2 className="mt-3 font-serif text-4xl text-[#0C2925]">
              Standards &amp;{' '}
              <em className="italic text-[#A8721E]">Compliance</em>
            </h2>
            <div className="mt-7 overflow-hidden rounded-3xl border border-[#0C2925]/10 bg-white shadow-[0_10px_30px_rgba(12,41,37,0.05)]">
              {service.standards.map((std, idx) => (
                <div
                  key={std.label}
                  className={`flex items-start justify-between gap-4 px-6 py-4.5 ${
                    idx < service.standards.length - 1
                      ? 'border-b border-[#0C2925]/8'
                      : ''
                  }`}
                >
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#495754] uppercase">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#D49A3A]" />
                    {std.label}
                  </span>
                  <span className="text-right text-sm font-semibold text-[#0C2925]">
                    {std.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs Accordion */}
          <div className="lg:col-span-7">
            <span className="eyebrow">Common Questions</span>
            <h2 className="mt-3 font-serif text-4xl text-[#0C2925]">
              Frequently Asked{' '}
              <em className="italic text-[#A8721E]">Questions</em>
            </h2>

            <div className="mt-7 space-y-3.5">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                      isOpen ? 'border-[#D49A3A]' : 'border-[#0C2925]/10'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-sans text-sm font-semibold text-[#0C2925] sm:text-base">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#D49A3A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#0C2925]/8 px-6 pt-3 pb-5 text-sm leading-relaxed text-[#495754]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. RELATED DIVISIONS + PREV / NEXT NAVIGATION */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">Integrated Group</span>
            <h2 className="mt-2 font-serif text-4xl text-[#0C2925]">
              Related <em className="italic text-[#A8721E]">Divisions</em>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#A8721E] uppercase hover:text-[#0C2925]"
          >
            View All 12 Divisions
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-3">
          {related.map((rel) => (
            <button
              key={rel.id}
              type="button"
              onClick={() => onSelectService(rel)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#0C2925]/10 bg-white text-left shadow-[0_8px_28px_rgba(12,41,37,0.05)] transition-all hover:-translate-y-1 hover:border-[#D49A3A]/60 hover:shadow-[0_18px_42px_rgba(12,41,37,0.1)]"
            >
              <div
                className="relative h-40 w-full overflow-hidden"
                style={{ backgroundColor: rel.accentBg }}
              >
                <img
                  src={rel.image}
                  alt={rel.title}
                  className="h-full w-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C2925]/80 via-transparent to-transparent" />
                <span className="font-anton absolute right-4 bottom-2 text-5xl text-white/35">
                  {rel.number}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#A8721E] uppercase">
                  {rel.categoryTag}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl text-[#0C2925]">
                  {rel.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#495754]">
                  {rel.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold tracking-[0.14em] text-[#A8721E] uppercase">
                  Explore Division
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Prev / Next Division Bar */}
        <div className="mt-14 grid gap-4 border-t border-[#0C2925]/10 pt-10 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onSelectService(prevService)}
            className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-[#0C2925]/10 bg-[#F6F4EE] p-5 text-left transition-all hover:border-[#D49A3A] hover:bg-white"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#0C2925]/15 bg-white text-[#0C2925] transition-colors group-hover:border-[#D49A3A] group-hover:bg-[#D49A3A] group-hover:text-white">
              <ArrowLeft className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#A8721E] uppercase">
                Previous Division &bull; {prevService.number}
              </p>
              <p className="mt-0.5 font-serif text-2xl text-[#0C2925]">
                {prevService.shortTitle}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectService(nextService)}
            className="group flex cursor-pointer items-center justify-end gap-4 rounded-2xl border border-[#0C2925]/10 bg-[#F6F4EE] p-5 text-right transition-all hover:border-[#D49A3A] hover:bg-white"
          >
            <div>
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#A8721E] uppercase">
                Next Division &bull; {nextService.number}
              </p>
              <p className="mt-0.5 font-serif text-2xl text-[#0C2925]">
                {nextService.shortTitle}
              </p>
            </div>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#0C2925]/15 bg-white text-[#0C2925] transition-colors group-hover:border-[#D49A3A] group-hover:bg-[#D49A3A] group-hover:text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>

        {/* Bottom Royal CTA Card */}
        <div className="ambient-warm-dark mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0C2925] p-8 text-white shadow-[0_24px_60px_rgba(12,41,37,0.2)] sm:flex-row sm:items-center sm:p-12">
          <div>
            <span className="eyebrow-light">Ready To Proceed?</span>
            <h3 className="mt-3 font-serif text-4xl text-white sm:text-5xl">
              Commission{' '}
              <em className="italic text-[#E8BA5D]">{service.shortTitle}</em>
            </h3>
            <p className="mt-2 max-w-lg text-sm text-white/75">
              Speak directly with our Georgetown or Delta BC desk for a clear,
              itemised proposal aligned with your schedule.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRequestQuote(service.title)}
            className="shimmer-bar inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#D49A3A] px-8 py-4 text-sm font-semibold text-[#0C2925] transition-all hover:scale-[1.03] hover:bg-[#E8BA5D]"
          >
            Request a Proposal
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
