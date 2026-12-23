import { useEffect, useState, useCallback, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/nexa';

interface ShowcaseCarouselProps {
  onDiscoverAll: () => void;
  onSelectService: (service: ServiceItem) => void;
}

const SLIDE_INTERVAL_MS = 3000;

export function ShowcaseCarousel({
  onDiscoverAll,
  onSelectService,
}: ShowcaseCarouselProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = SERVICES.length;
  const active = SERVICES[index];
  const prev = SERVICES[(index - 1 + total) % total];
  const next = SERVICES[(index + 1) % total];

  const goPrev = useCallback(() => {
    setDirection('prev');
    setIndex((i) => (i - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setDirection('next');
    setIndex((i) => (i + 1) % total);
  }, [total]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(goNext, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, goNext, index]);

  const cardAnim =
    direction === 'next' ? 'slide-card-next' : 'slide-card-prev';
  const wordAnim =
    direction === 'next' ? 'slide-word-next' : 'slide-word-prev';
  const captionAnim =
    direction === 'next' ? 'slide-caption-next' : 'slide-caption-prev';

  return (
    <section
      id="services"
      className="showcase-bg relative flex min-h-[680px] w-full flex-col justify-between overflow-hidden text-white sm:h-[760px]"
      style={{ backgroundColor: active.accentBg }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (dx > 50) goPrev();
        if (dx < -50) goNext();
        touchStartX.current = null;
      }}
      aria-label="Our 12 service divisions"
    >
      {/* Subtle Royal Depth Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 38%, rgba(232,186,93,0.16) 0%, rgba(0,0,0,0.28) 100%)',
        }}
      />

      {/* Top Row: Eyebrow & Counter Pill */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-6 pt-8 sm:pt-10">
        <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-white uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E8BA5D] ring-2 ring-[#E8BA5D]/35" />
          Our Services
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E8BA5D]/40 bg-black/20 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-white backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E8BA5D]" />
          {active.number} / {String(total).padStart(2, '0')}
        </div>
      </div>

      {/* Center Stage: Pure White Giant Anton Word Cleanly Behind Upper Edge of Photo */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pt-2 pb-4">
        {/* Giant Pure White Display Text Behind Photo */}
        <div className="pointer-events-none absolute inset-x-0 top-[4%] z-0 flex justify-center overflow-hidden sm:top-[2%]">
          <span
            key={`word-${active.id}`}
            className={`font-anton block whitespace-nowrap text-center text-[clamp(58px,12.8vw,182px)] leading-[0.9] text-white select-none drop-shadow-[0_10px_28px_rgba(0,0,0,0.22)] ${wordAnim}`}
            aria-hidden="true"
          >
            {active.displayWord}
          </span>
        </div>

        {/* Sliding 3-Card Stage sitting slightly lower so white letters frame top edge */}
        <div className="relative z-10 mt-12 flex w-full max-w-7xl items-center justify-center sm:mt-20">
          {/* Previous Flanking Card */}
          <button
            type="button"
            onClick={goPrev}
            aria-label={`Previous: ${prev.title}`}
            className="group relative hidden h-60 w-48 shrink-0 -translate-x-5 cursor-pointer overflow-hidden rounded-3xl border border-white/25 bg-black/25 opacity-55 shadow-2xl transition-all duration-500 hover:opacity-85 lg:block xl:h-68 xl:w-60 xl:-translate-x-10"
          >
            <img
              key={`prev-${prev.id}`}
              src={prev.image}
              alt={prev.title}
              className="h-full w-full object-cover blur-[1.2px] transition-transform duration-500 group-hover:scale-105 group-hover:blur-0"
            />
            <div className="absolute inset-0 bg-[#0C2925]/35" />
          </button>

          {/* Active Center Hero Card */}
          <button
            type="button"
            onClick={() => onSelectService(active)}
            className="group relative z-20 mx-auto h-[270px] w-full max-w-[440px] cursor-pointer overflow-hidden rounded-[28px] border border-[#E8BA5D]/55 bg-[#0C2925] text-left shadow-[0_32px_75px_rgba(0,0,0,0.48)] transition-transform duration-300 hover:scale-[1.02] sm:h-[340px] sm:max-w-[540px]"
          >
            <div
              key={`card-${active.id}`}
              className={`relative h-full w-full ${cardAnim}`}
            >
              <img
                src={active.image}
                alt={active.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C2925]/75 via-transparent to-black/10" />

              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="rounded-full border border-[#E8BA5D]/45 bg-[#0C2925]/65 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#E8BA5D] uppercase backdrop-blur-md">
                  {active.number} &bull; {active.categoryTag}
                </span>
              </div>

              <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between">
                <span className="rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold text-[#0C2925] shadow-lg transition-all duration-300 group-hover:bg-[#E8BA5D]">
                  Explore Full Division &rarr;
                </span>
              </div>
            </div>
          </button>

          {/* Next Flanking Card */}
          <button
            type="button"
            onClick={goNext}
            aria-label={`Next: ${next.title}`}
            className="group relative hidden h-60 w-48 shrink-0 translate-x-5 cursor-pointer overflow-hidden rounded-3xl border border-white/25 bg-black/25 opacity-55 shadow-2xl transition-all duration-500 hover:opacity-85 lg:block xl:h-68 xl:w-60 xl:translate-x-10"
          >
            <img
              key={`next-${next.id}`}
              src={next.image}
              alt={next.title}
              className="h-full w-full object-cover blur-[1.2px] transition-transform duration-500 group-hover:scale-105 group-hover:blur-0"
            />
            <div className="absolute inset-0 bg-[#0C2925]/35" />
          </button>
        </div>
      </div>

      {/* Bottom Caption + Controls + Discover All Anton Button */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 pb-8 sm:flex-row sm:items-end sm:justify-between sm:pb-10">
        <div key={`cap-${active.id}`} className={`max-w-lg ${captionAnim}`}>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E8BA5D] uppercase">
            {active.category}
          </p>
          <h2 className="mt-1.5 font-sans text-2xl font-bold tracking-tight text-white uppercase sm:text-3xl">
            {active.title}
          </h2>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/85">
            {active.description}
          </p>

          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous service division"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur-sm transition-all hover:border-[#E8BA5D] hover:bg-[#E8BA5D] hover:text-[#0C2925]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next service division"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur-sm transition-all hover:border-[#E8BA5D] hover:bg-[#E8BA5D] hover:text-[#0C2925]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectService(active)}
              className="ml-2 cursor-pointer rounded-full border border-[#E8BA5D]/50 bg-[#E8BA5D]/15 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm transition-colors hover:bg-[#E8BA5D] hover:text-[#0C2925]"
            >
              View Details
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onDiscoverAll}
          className="font-anton group inline-flex cursor-pointer items-center gap-3 self-start text-[clamp(26px,3.8vw,50px)] leading-none text-white transition-transform duration-200 hover:translate-x-1 sm:self-end"
        >
          DISCOVER ALL
          <ArrowRight className="h-8 w-8 text-[#E8BA5D] transition-transform duration-200 group-hover:translate-x-1.5 sm:h-11 sm:w-11" />
        </button>
      </div>

      {/* Bottom Thin Synced 3-Second Royal Gold Progress Bar */}
      <div className="relative h-1.5 w-full bg-black/25">
        <div
          key={`bar-${index}-${paused}`}
          className={`h-full w-full bg-gradient-to-r from-[#D49A3A] via-[#E8BA5D] to-[#D49A3A] ${
            paused ? 'scale-x-100 opacity-60' : 'progress-fill-3s'
          }`}
        />
      </div>
    </section>
  );
}
