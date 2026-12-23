import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Target,
  Eye,
  MapPin,
} from 'lucide-react';
import {
  ALL_GUYANA_REGIONS,
  CORE_VALUES,
  MEDIA,
  STATS,
} from '../data/nexa';
import { StampBadge } from '../components/StampBadge';
import type { RouteKey } from '../components/Header';

interface AboutPageProps {
  onNavigate: (route: RouteKey, sectionId?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="min-h-screen bg-white pt-20 sm:pt-24">
      {/* Dark Royal Navy Hero */}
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

          <div className="mt-10 grid items-center gap-14 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E8BA5D]/45 bg-[#E8BA5D]/15 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#E8BA5D] uppercase">
                Who We Are &bull; Guyana &amp; Canada
              </span>
              <h1 className="mt-5 font-serif text-5xl leading-[0.98] tracking-[-0.025em] text-white sm:text-6xl lg:text-7xl">
                A Guyanese Group Built for a{' '}
                <em className="italic text-[#E8BA5D]">World-Class Economy.</em>
              </h1>
              <div className="accent-bar-gold mt-6" />
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75">
                NEXA Global Group Inc. is a diversified holding company
                headquartered in Georgetown, Guyana, with a branch office in
                Delta, BC, Canada. We combine deep industrial capability with
                consumer, property, and digital services delivered to global
                standards by locally empowered teams.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="shimmer-bar inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D49A3A] px-7 py-3.5 text-sm font-semibold text-[#0C2925] transition-all hover:scale-[1.02] hover:bg-[#E8BA5D]"
                >
                  Explore 12 Divisions
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'contact')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#E8BA5D] hover:bg-[#E8BA5D]/15"
                >
                  Partner With Us
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Layered Photography + Floating Dashed Stamp Badge */}
            <div className="relative pb-10 lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#E8BA5D]/30 shadow-[0_28px_70px_rgba(0,0,0,0.45)]">
                <img
                  src={MEDIA.aboutMeeting}
                  alt="NEXA leadership team"
                  className="aspect-[4/4.2] w-full object-cover"
                />
              </div>

              <div className="absolute -bottom-2 -left-4 hidden w-48 overflow-hidden rounded-2xl border-4 border-[#0C2925] shadow-2xl sm:block">
                <img
                  src={MEDIA.aboutTower}
                  alt="Modern commercial development"
                  className="h-32 w-full object-cover"
                />
              </div>

              <StampBadge
                top="100%"
                bottom="GUYANA"
                className="absolute -top-6 -right-3 sm:-right-5"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="border-b border-[#D49A3A]/18 bg-[#F6F4EE] py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="font-serif text-5xl text-[#A8721E]">{s.value}</p>
              <p className="mt-1 text-xs font-semibold tracking-[0.16em] text-[#495754] uppercase">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#D49A3A]/25 bg-white p-8 shadow-[0_14px_40px_rgba(12,41,37,0.06)]">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0C2925] text-[#E8BA5D]">
              <Eye className="h-5 w-5" />
            </span>
            <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-[#A8721E] uppercase">
              Our Vision
            </p>
            <p className="mt-3 font-serif text-2xl leading-snug text-[#0C2925] sm:text-3xl">
              To become the Caribbean&rsquo;s most trusted and diversified
              group, delivering world-class industrial, lifestyle and
              professional services from a Guyanese foundation to a global
              standard.
            </p>
          </div>

          <div className="rounded-3xl border border-[#E8BA5D]/25 bg-[#0C2925] p-8 text-white shadow-[0_14px_40px_rgba(12,41,37,0.16)]">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D49A3A] text-[#0C2925]">
              <Target className="h-5 w-5" />
            </span>
            <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-[#E8BA5D] uppercase">
              Our Mission
            </p>
            <p className="mt-3 font-serif text-2xl leading-snug text-white sm:text-3xl">
              To deploy integrated, multi-sector capabilities that serve
              Guyana&rsquo;s growth, build its workforce, develop its
              infrastructure and enrich daily life &mdash; creating sustainable,
              long-term value for every client and partner.
            </p>
          </div>
        </div>

        {/* 6 Core Values */}
        <div className="mt-20">
          <span className="eyebrow">Guiding Principles</span>
          <h2 className="mt-3 font-serif text-4xl text-[#0C2925] sm:text-5xl">
            Our Core <em className="italic text-[#A8721E]">Values</em>
          </h2>
          <div className="accent-bar mt-5" />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val) => (
              <div
                key={val.num}
                className="rounded-3xl border border-[#0C2925]/8 bg-[#F6F4EE] p-7 transition-all hover:-translate-y-1 hover:border-[#D49A3A]/45 hover:bg-white hover:shadow-[0_16px_38px_rgba(12,41,37,0.08)]"
              >
                <span className="font-anton text-4xl text-[#D49A3A]/35">
                  {val.num}
                </span>
                <h3 className="mt-2 font-serif text-3xl text-[#0C2925]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#495754]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & All 10 Regions */}
      <section className="border-y border-[#D49A3A]/18 bg-[#F6F4EE] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="eyebrow">Compliance &amp; Sectors</span>
              <h2 className="mt-3 font-serif text-4xl text-[#0C2925]">
                Trusted Across{' '}
                <em className="italic text-[#A8721E]">Critical Sectors</em>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#495754]">
                Structured to meet the compliance, safety, and audit demands of
                international operators, public ministries, and private
                investors.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  'Oil & Gas Ecosystem (ExxonMobil, SBM Offshore, Hess)',
                  'NPTAB-Registered Contractor for Public Tenders & RFQs',
                  'AWS & API 570 Certified QA/QC Inspection & NDT',
                  'Local Content Act 2021 Compliant Guyanese Corporation',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-[#0C2925]/8 bg-white px-4 py-3 text-sm font-medium text-[#0C2925]"
                  >
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#D49A3A]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="eyebrow">Geographic Footprint</span>
              <h3 className="mt-3 font-serif text-3xl text-[#0C2925] sm:text-4xl">
                Operating Across All 10 Regions of Guyana
              </h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {ALL_GUYANA_REGIONS.map((reg) => (
                  <div
                    key={reg}
                    className="flex items-center gap-3 rounded-xl border border-[#0C2925]/8 bg-white px-4 py-3.5 text-sm font-medium text-[#0C2925]"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-[#D49A3A]" />
                    {reg}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Careers Banner */}
          <div className="ambient-warm-dark mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0C2925] p-8 text-white ring-1 ring-[#E8BA5D]/20 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#E8BA5D] uppercase">
                Build With Us
              </p>
              <h3 className="mt-2 font-serif text-3xl sm:text-4xl">
                120 Open Positions Across 17 Disciplines
              </h3>
              <p className="mt-1 text-sm text-white/75">
                Join our engineering, QA/QC, industrial trades, construction and
                corporate teams in Guyana.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('careers')}
              className="shimmer-bar inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#D49A3A] px-7 py-3.5 text-sm font-semibold text-[#0C2925] transition-all hover:scale-[1.03] hover:bg-[#E8BA5D]"
            >
              View Careers
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
