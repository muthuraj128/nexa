import { useState, useEffect, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Layers,
  Award,
  Users,
  Globe2,
  Flame,
  Home,
  Building2,
  Landmark,
  Sprout,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  CheckCircle2,
  Send,
  Compass,
} from 'lucide-react';
import heroVideo from '../vid/landingpage.mp4';
import {
  BRAND,
  MEDIA,
  HERO_PROOF_POINTS,
  SERVICES,
  WHY_CHOOSE_ITEMS,
  CAPABILITY_CARDS,
  CAPABILITY_SPECS,
  SECTORS,
  GUYANA_REGIONS,
  STATS,
  type ServiceItem,
} from '../data/nexa';
import { ShowcaseCarousel } from '../components/ShowcaseCarousel';
import { StampBadge } from '../components/StampBadge';
import { NexaMark } from '../components/NexaMark';
import type { RouteKey } from '../components/Header';

interface HomePageProps {
  onNavigate: (route: RouteKey, sectionId?: string) => void;
  onSelectService: (service: ServiceItem) => void;
  prefilledService: string;
}

const WHY_ICONS = {
  shield: ShieldCheck,
  layers: Layers,
  award: Award,
  users: Users,
  globe: Globe2,
};

const SECTOR_ICONS = {
  flame: Flame,
  home: Home,
  building: Building2,
  landmark: Landmark,
  sprout: Sprout,
  shield: ShieldCheck,
};

export function HomePage({
  onNavigate,
  onSelectService,
  prefilledService,
}: HomePageProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState(
    prefilledService || SERVICES[1].title,
  );
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledService) {
      setSelectedService(prefilledService);
    }
  }, [prefilledService]);

  const handleEnquireSector = (serviceRef: string) => {
    setSelectedService(serviceRef);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappComposedUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `Hello NEXA Global Group!\nName: ${name || 'Prospective Client'}\nCompany: ${company || 'N/A'}\nService: ${selectedService}\nEmail: ${email || 'N/A'}\nPhone: ${phone || 'N/A'}\nDetails: ${message || 'I would like to request a quote.'}`,
  )}`;

  return (
    <div className="w-full">
      {/* 1. HERO — Live Full-Bleed Background Video with 50% Half-Screen Fade */}
      <section className="relative flex min-h-[88vh] w-full items-center justify-center overflow-hidden bg-white pt-24 pb-12 sm:min-h-[90vh] sm:pt-28 sm:pb-16">
        {/* Background Video Layer */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <video
            src={heroVideo}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="h-full w-full scale-[1.02] object-cover"
          />

          {/* 50% Fade Effect from Half-Screen (crisp white top -> 50% opacity at mid-screen -> clear video bottom) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(246,244,238,0.82) 32%, rgba(255,255,255,0.50) 50%, rgba(255,255,255,0.28) 72%, rgba(12,41,37,0.42) 100%)',
            }}
          />

          {/* Soft Centered Halo so Royal Navy Headline Stays Razor-Sharp Over Video */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 48% at 50% 42%, rgba(255,255,255,0.68) 0%, rgba(246,244,238,0.28) 62%, transparent 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
          {/* Frosted Pill Badge */}
          <div className="animate-fade-rise inline-flex items-center gap-2.5 rounded-full border border-[#D49A3A]/35 bg-white/85 px-4 py-2 text-[11px] font-semibold tracking-[0.2em] text-[#0C2925] uppercase shadow-[0_8px_28px_rgba(12,41,37,0.08)] backdrop-blur-md">
            <NexaMark className="h-4 w-4 shrink-0" />
            {BRAND.eyebrow}
          </div>

          {/* Monumental Instrument Serif H1 */}
          <h1 className="animate-fade-rise-delay-1 mt-6 font-serif text-[clamp(44px,7.5vw,88px)] leading-[0.95] tracking-[-0.026em] text-[#0C2925] drop-shadow-[0_2px_18px_rgba(255,255,255,0.55)]">
            Building the World&rsquo;s
            <br />
            <em className="italic text-[#A8721E]">Future,</em> Across Every
            Sector.
          </h1>

          {/* Concise Inter Subheadline */}
          <p className="animate-fade-rise-delay-2 mt-7 max-w-2xl text-base leading-relaxed font-medium text-[#0C2925]/85 sm:text-lg">
            From homes and highways to industrial facilities, real estate,
            retail, farming, manpower and AWS/API 570 quality inspection &mdash;{' '}
            <strong className="font-semibold text-[#0C2925]">
              NEXA Global Group
            </strong>{' '}
            delivers world-class services under one trusted name.
          </p>

          {/* Dual Pill CTAs */}
          <div className="animate-fade-rise-delay-3 mt-8 flex flex-col items-center gap-3.5 sm:flex-row">
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#0C2925] px-8 py-4 text-sm font-medium text-white ring-1 ring-[#E8BA5D]/35 shadow-[0_14px_32px_rgba(12,41,37,0.28)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#071B18] sm:text-base"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4 text-[#E8BA5D]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'contact')}
              className="shimmer-bar inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-[#B87E22] via-[#D49A3A] to-[#E8BA5D] px-8 py-4 text-sm font-semibold text-[#0C2925] shadow-[0_14px_32px_rgba(212,154,58,0.34)] transition-all duration-200 hover:scale-[1.03] sm:text-base"
            >
              Request a Free Quote
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Frosted Proof Strip */}
          <div className="animate-fade-rise-delay-3 mt-9 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-full border border-[#E8BA5D]/35 bg-white/85 px-6 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#0C2925] uppercase shadow-[0_10px_28px_rgba(12,41,37,0.1)] backdrop-blur-md">
            {HERO_PROOF_POINTS.map((point, idx) => (
              <span key={point} className="inline-flex items-center gap-5">
                {idx > 0 && (
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#D49A3A]"
                    aria-hidden="true"
                  />
                )}
                {point}
              </span>
            ))}
          </div>

          <p className="mt-5 rounded-full bg-[#0C2925]/45 px-4 py-1.5 text-xs font-medium tracking-wide text-white/95 backdrop-blur-xs">
            Serving Georgetown, Diamond, Providence, Eccles, West Bank Demerara
            &amp; Linden &bull; Branch Office in Delta, BC, Canada
          </p>
        </div>
      </section>

      {/* 2. FULL-BLEED ROYAL 3s SLIDING 12-DIVISION SHOWCASE */}
      <ShowcaseCarousel
        onDiscoverAll={() => onNavigate('services')}
        onSelectService={onSelectService}
      />

      {/* 3. WHY CHOOSE NEXA? & OUR CAPABILITIES */}
      <section id="capabilities" className="w-full bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          {/* Block A: Why Choose NEXA */}
          <div className="grid items-center gap-14 lg:grid-cols-12">
            {/* Left Stacked Icon Rows */}
            <div className="lg:col-span-6">
              <span className="eyebrow">Our Promise</span>
              <h2 className="mt-3 font-serif text-4xl leading-[1.02] tracking-[-0.025em] text-[#0C2925] sm:text-5xl">
                Why Choose <em className="italic text-[#A8721E]">NEXA?</em>
              </h2>
              <div className="accent-bar mt-5" />
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#495754]">
                Built in Georgetown to serve one of the world&rsquo;s
                fastest-growing economies with disciplined execution, Local
                Content compliance, and international standards.
              </p>

              <div className="mt-8 space-y-3.5">
                {WHY_CHOOSE_ITEMS.map((item) => {
                  const Icon = WHY_ICONS[item.iconKey];
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-2xl border border-[#0C2925]/8 bg-[#F6F4EE] p-4 transition-all duration-200 hover:border-[#D49A3A]/45 hover:bg-white hover:shadow-[0_12px_30px_rgba(12,41,37,0.06)]"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0C2925] text-[#E8BA5D] ring-1 ring-[#D49A3A]/35 shadow-[0_8px_18px_rgba(12,41,37,0.16)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <p className="pt-0.5 text-sm leading-relaxed text-[#495754]">
                        <strong className="font-semibold text-[#0C2925]">
                          {item.title}
                        </strong>{' '}
                        &mdash; {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Editorial Photo + Dashed-Ring Stamp Badge */}
            <div className="relative lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl ring-1 ring-[#D49A3A]/25 shadow-[0_24px_60px_rgba(12,41,37,0.16)]">
                <img
                  src={MEDIA.aboutMeeting}
                  alt="NEXA Global Group leadership and project team"
                  className="aspect-[4/4.3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C2925]/90 via-[#0C2925]/15 to-transparent" />
                <div className="absolute right-6 bottom-6 left-6">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8BA5D] uppercase">
                    Head Office &bull; Georgetown
                  </p>
                  <p className="mt-1 font-serif text-3xl leading-tight text-white">
                    Built in Guyana. Delivered globally.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E8BA5D]/40 bg-white/12 px-4 py-2 text-xs font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-md transition-colors hover:bg-[#D49A3A] hover:text-[#0C2925]"
                  >
                    More About Us
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <StampBadge
                top="12"
                bottom="DIVISIONS"
                className="absolute -top-6 -right-3 sm:-right-6"
              />
            </div>
          </div>

          {/* Block B: Our Capabilities */}
          <div className="mt-24 border-t border-[#0C2925]/8 pt-20 sm:mt-28">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="eyebrow">Multi-Sector Strength</span>
                <h2 className="mt-3 font-serif text-4xl leading-[1.02] tracking-[-0.025em] text-[#0C2925] sm:text-5xl">
                  Our <em className="italic text-[#A8721E]">Capabilities</em>
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[#D49A3A] px-4 py-2 text-xs font-semibold tracking-[0.1em] text-[#0C2925] uppercase shadow-[0_8px_18px_rgba(212,154,58,0.24)]">
                  NPTAB Registered
                </span>
                <span className="rounded-full border border-[#0C2925]/15 bg-white px-4 py-2 text-xs font-semibold tracking-[0.1em] text-[#0C2925] uppercase">
                  Local Content Act 2021
                </span>
              </div>
            </div>

            {/* 3 Dark-Scrim Photo Cards */}
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {CAPABILITY_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="group relative h-72 overflow-hidden rounded-2xl ring-1 ring-[#D49A3A]/20 shadow-[0_14px_34px_rgba(12,41,37,0.1)]"
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C2925]/92 via-[#0C2925]/35 to-transparent" />
                  <div className="absolute right-5 bottom-5 left-5">
                    <h3 className="font-sans text-lg font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-sm text-white/75">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Sleek 2-Col x 3-Row Specification Table */}
            <div className="mt-8 grid overflow-hidden rounded-2xl border border-[#0C2925]/10 bg-white md:grid-cols-2">
              {CAPABILITY_SPECS.map((spec, idx) => (
                <div
                  key={spec.label}
                  className={`flex items-center justify-between gap-4 px-6 py-5 ${
                    idx < CAPABILITY_SPECS.length - 1
                      ? 'border-b border-[#0C2925]/8'
                      : ''
                  } ${
                    idx === CAPABILITY_SPECS.length - 2 ? 'md:border-b-0' : ''
                  } ${idx % 2 === 0 ? 'md:border-r md:border-[#0C2925]/8' : ''}`}
                >
                  <span className="text-xs font-semibold tracking-[0.14em] text-[#495754] uppercase">
                    {spec.label}
                  </span>
                  <span className="text-right text-sm font-semibold text-[#0C2925]">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Compact Metrics Strip */}
            <div className="ambient-royal-center mt-10 grid grid-cols-2 gap-6 rounded-3xl bg-[#0C2925] px-6 py-8 text-white ring-1 ring-[#E8BA5D]/20 sm:px-10 lg:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <p className="font-serif text-4xl text-[#E8BA5D] sm:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs font-medium tracking-[0.14em] text-white/75 uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES WE SERVE — Champagne Ivory Band with 3×2 Split Cards */}
      <section
        id="sectors"
        className="relative overflow-hidden border-y border-[#D49A3A]/18 bg-[#F6F4EE] py-20 sm:py-24"
      >
        <div
          className="ambient-warm-tr pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">Key Sectors</span>
              <h2 className="mt-3 font-serif text-4xl leading-[1.02] tracking-[-0.025em] text-[#0C2925] sm:text-5xl">
                Industries <em className="italic text-[#A8721E]">We Serve</em>
              </h2>
              <div className="accent-bar mt-5" />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#495754]">
              Click any sector below to jump straight to our quote form with
              that division pre-selected.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((sector) => {
              const Icon = SECTOR_ICONS[sector.iconKey];
              return (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => handleEnquireSector(sector.serviceRef)}
                  className="group flex h-44 cursor-pointer overflow-hidden rounded-3xl border border-[#0C2925]/8 bg-white text-left shadow-[0_8px_28px_rgba(12,41,37,0.05)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#D49A3A]/55 hover:shadow-[0_22px_48px_rgba(12,41,37,0.12)]"
                >
                  {/* Flush Left Photo (~36%) */}
                  <div
                    className="relative w-[36%] shrink-0 overflow-hidden"
                    style={{ backgroundColor: sector.tint }}
                  >
                    <img
                      src={sector.image}
                      alt={sector.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div
                      className="absolute inset-0 opacity-25 mix-blend-multiply"
                      style={{ backgroundColor: sector.tint }}
                    />
                  </div>

                  {/* Right Content */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div className="flex items-start justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EDE8DC] text-[#0C2925] transition-colors group-hover:bg-[#0C2925] group-hover:text-[#E8BA5D]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#0C2925]/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A8721E]" />
                    </div>

                    <div>
                      <h3 className="font-sans text-base font-bold text-[#0C2925]">
                        {sector.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-snug text-[#495754]">
                        {sector.subtitle}
                      </p>
                      <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] text-[#A8721E] uppercase">
                        Enquire Now
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. REGIONAL COVERAGE ACROSS GUYANA + ARCHITECT SPOTLIGHT */}
      <section className="w-full bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* 6 Regional Cards */}
            <div className="lg:col-span-8">
              <span className="eyebrow">National Coverage</span>
              <h2 className="mt-3 font-serif text-4xl leading-[1.04] tracking-[-0.025em] text-[#0C2925] sm:text-5xl">
                Serving Georgetown &amp;{' '}
                <em className="italic text-[#A8721E]">All of Guyana</em>
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {GUYANA_REGIONS.map((region) => (
                  <div
                    key={region.name}
                    className="rounded-2xl border border-[#0C2925]/8 bg-[#F6F4EE] p-5 transition-colors hover:border-[#D49A3A]/40 hover:bg-white"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#A8721E] uppercase">
                      <MapPin className="h-3.5 w-3.5 text-[#D49A3A]" />
                      {region.zone}
                    </span>
                    <h3 className="mt-2 font-sans text-base font-semibold text-[#0C2925]">
                      {region.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#495754]">
                      {region.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Dark Royal Spotlight Card — Architectural Design */}
            <div className="ambient-warm-dark relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#0C2925] p-8 text-white ring-1 ring-[#E8BA5D]/25 shadow-[0_24px_60px_rgba(12,41,37,0.2)] lg:col-span-4">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D49A3A]/20 text-[#E8BA5D] ring-1 ring-[#E8BA5D]/40">
                  <Compass className="h-6 w-6" />
                </div>
                <p className="mt-6 text-[11px] font-semibold tracking-[0.2em] text-[#E8BA5D] uppercase">
                  Featured Studio
                </p>
                <h3 className="mt-2 font-serif text-3xl leading-tight text-white">
                  2D &amp; 3D Architectural{' '}
                  <em className="italic text-[#E8BA5D]">Design</em> Services
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/75">
                  Permit-ready floor plans, structural elevations, BOQ estimates
                  and photorealistic 3D renders tailored for builds across
                  Guyana &mdash; ideal for local and diaspora homeowners.
                </p>
              </div>

              <div className="mt-8">
                <div className="overflow-hidden rounded-2xl border border-[#E8BA5D]/25">
                  <img
                    src={SERVICES[0].image}
                    alt="2D and 3D architectural design visualization"
                    className="h-36 w-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onSelectService(SERVICES[0])}
                  className="shimmer-bar mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D49A3A] px-6 py-3.5 text-sm font-semibold text-[#0C2925] transition-all hover:scale-[1.02] hover:bg-[#E8BA5D]"
                >
                  Explore Design Studio
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. GET IN TOUCH & ELEVATED QUOTE FORM */}
      <section
        id="contact"
        className="w-full border-t border-[#0C2925]/8 bg-white pt-20 pb-24 sm:pt-28"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <span className="eyebrow">Start a Conversation</span>
                <h2 className="mt-3 font-serif text-4xl leading-[1.02] tracking-[-0.025em] text-[#0C2925] sm:text-5xl">
                  Get <em className="italic text-[#A8721E]">in Touch</em>
                </h2>
                <div className="accent-bar mt-5" />
                <p className="mt-5 text-sm leading-relaxed text-[#495754]">
                  Tell us what you need &mdash; construction, industrial supply,
                  manpower, QA/QC inspection, or property investment &mdash; and
                  our team responds quickly with a clear, competitive proposal.
                </p>

                <div className="mt-8 space-y-5">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EDE8DC] text-[#A8721E]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.14em] text-[#0C2925] uppercase">
                        Head Office &mdash; Georgetown, Guyana
                      </p>
                      <p className="mt-1 text-sm text-[#495754]">
                        {BRAND.offices.guyana.address}
                      </p>
                      <a
                        href={BRAND.offices.guyana.tel}
                        className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0C2925] hover:text-[#A8721E]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#D49A3A]" />
                        {BRAND.offices.guyana.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EDE8DC] text-[#A8721E]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.14em] text-[#0C2925] uppercase">
                        Branch Office &mdash; Delta BC, Canada
                      </p>
                      <p className="mt-1 text-sm text-[#495754]">
                        {BRAND.offices.canada.address}
                      </p>
                      <a
                        href={BRAND.offices.canada.tel}
                        className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0C2925] hover:text-[#A8721E]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#D49A3A]" />
                        {BRAND.offices.canada.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EDE8DC] text-[#A8721E]">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div className="flex flex-col gap-0.5 pt-1 text-sm font-semibold text-[#0C2925]">
                      {BRAND.emails.map((addr) => (
                        <a
                          key={addr}
                          href={`mailto:${addr}`}
                          className="hover:text-[#A8721E]"
                        >
                          {addr}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Dark Royal Promo Card */}
              <div className="relative mt-10 overflow-hidden rounded-3xl bg-[#0C2925] p-6 text-white ring-1 ring-[#E8BA5D]/25 shadow-[0_20px_50px_rgba(12,41,37,0.18)]">
                <div className="flex items-center gap-5">
                  <div className="flex-1">
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-[#E8BA5D] uppercase">
                      Tenders &amp; RFQs
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl leading-snug text-white">
                      NPTAB &amp; Oil &amp; Gas Bid Proposals
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/70">
                      Fast BOQ estimates, method statements &amp; Local Content
                      packs ready for evaluation.
                    </p>
                    <a
                      href={BRAND.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8BA5D] hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp Desk &rarr;
                    </a>
                  </div>
                  <div className="hidden h-28 w-28 shrink-0 rotate-3 overflow-hidden rounded-2xl border-2 border-[#E8BA5D]/30 shadow-lg sm:block">
                    <img
                      src={MEDIA.ctaBanner}
                      alt="Industrial proposal desk"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Elevated Quote Form Card */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border border-[#D49A3A]/25 bg-white p-7 shadow-[0_22px_60px_rgba(12,41,37,0.08)] sm:p-10">
                <div
                  className="ambient-warm-tr pointer-events-none absolute inset-0"
                  aria-hidden="true"
                />
                <div className="relative z-10">
                  <h3 className="font-serif text-3xl text-[#0C2925] sm:text-4xl">
                    Request a{' '}
                    <em className="italic text-[#A8721E]">Free Quote</em>
                  </h3>
                  <p className="mt-2 text-sm text-[#495754]">
                    Share your scope and location. We&rsquo;ll respond with a
                    tailored proposal or connect directly on WhatsApp.
                  </p>

                  {submitted ? (
                    <div className="mt-8 rounded-2xl border border-[#D49A3A]/35 bg-[#F6F4EE] p-7 text-center">
                      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#D49A3A]/20 text-[#A8721E]">
                        <CheckCircle2 className="h-7 w-7" />
                      </span>
                      <h4 className="mt-4 font-serif text-3xl text-[#0C2925]">
                        Proposal Request Ready
                      </h4>
                      <p className="mx-auto mt-2 max-w-md text-sm text-[#495754]">
                        Thank you, <strong>{name || 'there'}</strong>. Your
                        inquiry for <strong>{selectedService}</strong> has been
                        prepared. Send it instantly via WhatsApp or email{' '}
                        <a
                          href={`mailto:${BRAND.emails[0]}`}
                          className="font-semibold text-[#A8721E]"
                        >
                          {BRAND.emails[0]}
                        </a>
                        .
                      </p>
                      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                        <a
                          href={whatsappComposedUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          Send via WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="cursor-pointer rounded-full border border-[#0C2925]/15 bg-white px-6 py-3.5 text-sm font-semibold text-[#0C2925] hover:bg-[#F6F4EE]"
                        >
                          Edit Request
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="quote-name"
                            className="mb-1.5 block text-xs font-semibold tracking-[0.12em] text-[#0C2925] uppercase"
                          >
                            Full Name *
                          </label>
                          <input
                            id="quote-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your full name"
                            className="field-input"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="quote-company"
                            className="mb-1.5 block text-xs font-semibold tracking-[0.12em] text-[#0C2925] uppercase"
                          >
                            Company / Organization
                          </label>
                          <input
                            id="quote-company"
                            name="company"
                            type="text"
                            autoComplete="organization"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Optional"
                            className="field-input"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="quote-email"
                            className="mb-1.5 block text-xs font-semibold tracking-[0.12em] text-[#0C2925] uppercase"
                          >
                            Email Address *
                          </label>
                          <input
                            id="quote-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@company.com"
                            className="field-input"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="quote-phone"
                            className="mb-1.5 block text-xs font-semibold tracking-[0.12em] text-[#0C2925] uppercase"
                          >
                            Phone / WhatsApp *
                          </label>
                          <input
                            id="quote-phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+592 ..."
                            className="field-input"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="quote-service"
                          className="mb-1.5 block text-xs font-semibold tracking-[0.12em] text-[#0C2925] uppercase"
                        >
                          Service Division
                        </label>
                        <select
                          id="quote-service"
                          name="service"
                          value={selectedService}
                          onChange={(e) => setSelectedService(e.target.value)}
                          className="field-input cursor-pointer"
                        >
                          {SERVICES.map((svc) => (
                            <option key={svc.id} value={svc.title}>
                              {svc.number} — {svc.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="quote-message"
                          className="mb-1.5 block text-xs font-semibold tracking-[0.12em] text-[#0C2925] uppercase"
                        >
                          Project Scope &amp; Location *
                        </label>
                        <textarea
                          id="quote-message"
                          name="message"
                          rows={4}
                          required
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us about your project timeline, region in Guyana (or Canada), headcount or deliverables..."
                          className="field-input resize-none"
                        />
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="shimmer-bar inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#0C2925] via-[#133C36] to-[#0C2925] px-8 py-4 text-sm font-semibold text-[#E8BA5D] ring-1 ring-[#D49A3A]/45 shadow-[0_14px_28px_rgba(12,41,37,0.24)] transition-all duration-200 hover:scale-[1.02]"
                        >
                          <Send className="h-4 w-4" />
                          Submit Quote Request
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
