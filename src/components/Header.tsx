import nexaLogo from '../assets/nexa-logo.png';
import { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export type RouteKey = 'home' | 'services' | 'service-detail' | 'about' | 'careers';

interface HeaderProps {
  route: RouteKey;
  onNavigate: (route: RouteKey, sectionId?: string) => void;
}

const NAV_ITEMS: { label: string; route: RouteKey; sectionId?: string }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Services', route: 'services' },
  { label: 'Capabilities', route: 'home', sectionId: 'capabilities' },
  { label: 'Sectors', route: 'home', sectionId: 'sectors' },
  { label: 'About', route: 'about' },
  { label: 'Careers', route: 'careers' },
];

export function Header({ route, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    setHidden(false);
  }, [route, mobileOpen]);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 36);

      if (mobileOpen || currentY < 80) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0);
        lastScrollY.current = currentY;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  const isSolid = scrolled || route !== 'home';

  const handleLink = (targetRoute: RouteKey, sectionId?: string) => {
    setMobileOpen(false);
    setHidden(false);
    onNavigate(targetRoute, sectionId);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 h-20 transition-all duration-300 ease-out sm:h-24 ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      } ${
        isSolid
          ? 'border-b border-[#D49A3A]/20 bg-white/95 shadow-[0_6px_26px_rgba(12,41,37,0.06)] backdrop-blur-md'
          : 'bg-gradient-to-b from-white/92 via-white/55 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        {/* Left Brand */}
        <button
          type="button"
          onClick={() => handleLink('home')}
          className="group flex cursor-pointer items-center gap-3 text-left focus:outline-none"
          aria-label="NEXA Global Group Home"
        >
          <img
            src={nexaLogo}
            alt="NEXA Global Group Inc."
            className="h-12 w-12 shrink-0 object-contain drop-shadow-[0_4px_10px_rgba(12,41,37,0.14)] transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="text-[18px] font-bold tracking-[0.18em] text-[#0C2925] uppercase">
              NEXA
            </span>
            <span className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#A8721E] uppercase">
              Global Group
            </span>
          </div>
        </button>

        {/* Center Nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active =
              !item.sectionId &&
              (route === item.route ||
                (item.route === 'services' && route === 'service-detail')) &&
              item.label !== 'Home'
                ? true
                : item.label === 'Home' && route === 'home';
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLink(item.route, item.sectionId)}
                className={`relative cursor-pointer text-sm font-medium transition-colors duration-200 ${
                  active
                    ? 'text-[#A8721E]'
                    : 'text-[#0C2925]/85 hover:text-[#A8721E]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={() => handleLink('home', 'contact')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0C2925] px-6 py-3 text-sm font-medium text-white ring-1 ring-[#D49A3A]/35 shadow-[0_10px_24px_rgba(12,41,37,0.18)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#071B18]"
          >
            Request a Quote
            <ArrowUpRight className="h-4 w-4 text-[#E8BA5D]" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#0C2925]/14 bg-white text-[#0C2925] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#D49A3A]/20 bg-white px-6 pb-6 pt-3 shadow-[0_24px_48px_rgba(12,41,37,0.14)] lg:hidden">
          <div className="flex flex-col divide-y divide-[#0C2925]/8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLink(item.route, item.sectionId)}
                className="flex cursor-pointer items-center justify-between py-3.5 text-left text-base font-medium text-[#0C2925] transition-colors hover:text-[#A8721E]"
              >
                {item.label}
                <ArrowUpRight className="h-4 w-4 text-[#D49A3A]" />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => handleLink('home', 'contact')}
            className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D49A3A] px-6 py-3.5 text-sm font-semibold text-[#0C2925] transition-colors hover:bg-[#E8BA5D]"
          >
            Request a Quote
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </header>
  );
}
