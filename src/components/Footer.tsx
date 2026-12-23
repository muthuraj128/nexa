import nexaLogo from '../assets/nexa-logo.png';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ArrowUpRight,
  Facebook,
  Instagram,
  Youtube,
} from 'lucide-react';
import { BRAND, SERVICES } from '../data/nexa';
import type { RouteKey } from './Header';

interface FooterProps {
  onNavigate: (route: RouteKey, sectionId?: string) => void;
  onSelectService?: (slug: string) => void;
}

export function Footer({ onNavigate, onSelectService }: FooterProps) {
  return (
    <footer className="relative bg-white pt-10">
      {/* Royal Gold Crest Wave Transition into Midnight Royal Navy */}
      <div className="relative -mb-px w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-16 w-full sm:h-24"
          aria-hidden="true"
        >
          <path
            d="M0,74 C240,12 520,118 820,66 C1080,20 1290,78 1440,36 L1440,120 L0,120 Z"
            fill="#D49A3A"
          />
          <path
            d="M0,84 C240,22 520,126 820,76 C1080,30 1290,88 1440,46 L1440,120 L0,120 Z"
            fill="#0C2925"
          />
        </svg>
      </div>

      {/* Main Midnight Royal Navy Footer */}
      <div className="bg-[#0C2925] text-white">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-14 sm:pt-16">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Col 1: Brand + Socials */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 ring-2 ring-[#E8BA5D]/45 shadow-[0_10px_28px_rgba(0,0,0,0.28)]">
                  <img
                    src={nexaLogo}
                    alt="NEXA Global Group Inc."
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-col leading-none">
                  <p className="text-xl font-bold tracking-[0.18em] text-white uppercase">
                    NEXA
                  </p>
                  <p className="mt-1 text-[11px] font-semibold tracking-[0.22em] text-[#E8BA5D] uppercase">
                    Global Group Inc.
                  </p>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
                Diversified Guyanese holding group operating across 12
                specialised divisions — delivering world-class construction,
                industrial manpower, QA/QC inspection, property, retail,
                agriculture, and digital services.
              </p>
              <p className="mt-4 font-serif text-xl italic text-[#E8BA5D]">
                Building the future, together.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href={BRAND.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all hover:border-[#E8BA5D] hover:bg-[#D49A3A] hover:text-[#0C2925]"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href={BRAND.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all hover:border-[#E8BA5D] hover:bg-[#D49A3A] hover:text-[#0C2925]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={BRAND.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all hover:border-[#E8BA5D] hover:bg-[#D49A3A] hover:text-[#0C2925]"
                >
                  <Youtube className="h-4 w-4" />
                </a>
                <a
                  href={BRAND.energyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-2 inline-flex items-center gap-1 rounded-full border border-[#E8BA5D]/30 bg-white/5 px-3.5 py-2 text-xs font-medium text-white/85 transition-all hover:border-[#E8BA5D] hover:text-[#E8BA5D]"
                >
                  Energy Division
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="text-xs font-semibold tracking-[0.2em] text-[#E8BA5D] uppercase">
                Quick Links
              </h4>
              <ul className="mt-5 space-y-3 text-sm text-white/75">
                {[
                  { label: 'Home', route: 'home' as RouteKey },
                  { label: 'All 12 Services', route: 'services' as RouteKey },
                  {
                    label: 'Capabilities',
                    route: 'home' as RouteKey,
                    section: 'capabilities',
                  },
                  {
                    label: 'Sectors Served',
                    route: 'home' as RouteKey,
                    section: 'sectors',
                  },
                  { label: 'About Us', route: 'about' as RouteKey },
                  { label: 'Careers (120+ Roles)', route: 'careers' as RouteKey },
                  {
                    label: 'Request a Quote',
                    route: 'home' as RouteKey,
                    section: 'contact',
                  },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.route, link.section)}
                      className="cursor-pointer transition-colors hover:text-[#E8BA5D]"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: 12 Service Divisions */}
            <div className="lg:col-span-3">
              <h4 className="text-xs font-semibold tracking-[0.2em] text-[#E8BA5D] uppercase">
                Our Services
              </h4>
              <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-white/75 sm:grid-cols-2 lg:grid-cols-1">
                {SERVICES.map((svc) => (
                  <li key={svc.id}>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectService
                          ? onSelectService(svc.slug)
                          : onNavigate('services')
                      }
                      className="group flex cursor-pointer items-center gap-2 text-left transition-colors hover:text-[#E8BA5D]"
                    >
                      <span className="text-[11px] font-semibold text-white/35 transition-colors group-hover:text-[#E8BA5D]">
                        {svc.number}
                      </span>
                      <span className="truncate">{svc.shortTitle}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Get in Touch */}
            <div className="lg:col-span-3">
              <h4 className="text-xs font-semibold tracking-[0.2em] text-[#E8BA5D] uppercase">
                Get in Touch
              </h4>
              <div className="mt-5 space-y-5 text-sm text-white/75">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E8BA5D]" />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.12em] text-white uppercase">
                      Head Office — Guyana
                    </p>
                    <p className="mt-1 leading-relaxed text-white/70">
                      {BRAND.offices.guyana.address}
                    </p>
                    <a
                      href={BRAND.offices.guyana.tel}
                      className="mt-1 inline-flex items-center gap-1.5 text-white hover:text-[#E8BA5D]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#E8BA5D]" />
                      {BRAND.offices.guyana.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E8BA5D]" />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.12em] text-white uppercase">
                      Branch Office — Canada
                    </p>
                    <p className="mt-1 leading-relaxed text-white/70">
                      {BRAND.offices.canada.address}
                    </p>
                    <a
                      href={BRAND.offices.canada.tel}
                      className="mt-1 inline-flex items-center gap-1.5 text-white hover:text-[#E8BA5D]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#E8BA5D]" />
                      {BRAND.offices.canada.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E8BA5D]" />
                  <div className="flex flex-col gap-1">
                    {BRAND.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="hover:text-[#E8BA5D]"
                      >
                        {email}
                      </a>
                    ))}
                  </div>
                </div>

                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D49A3A] px-5 py-3 text-sm font-semibold text-[#0C2925] transition-all hover:scale-[1.02] hover:bg-[#E8BA5D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Divider */}
          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#E8BA5D]/15 pt-8 text-xs text-white/55 sm:flex-row">
            <p>© 2026 {BRAND.name} All rights reserved.</p>
            <p>{BRAND.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
