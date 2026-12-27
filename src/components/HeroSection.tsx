import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useCart } from '../context/CartContext';
import { PRODUCTS, formatDzd } from '../data/products';

gsap.registerPlugin(useGSAP);

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function HeroSection() {
  const { locale, t } = useLocale();
  const { setQuickViewProduct } = useCart();
  const heroRef = useRef<HTMLElement | null>(null);
  const [scrolledPast80, setScrolledPast80] = useState(false);

  const flagshipDrop = PRODUCTS[0]; // TN Triple Black Caba OG

  useEffect(() => {
    const onScroll = () => {
      setScrolledPast80(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-hero-reveal]', {
          y: 24,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });
      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full max-w-full overflow-hidden border-b border-white/[0.09] bg-[#090B0E] pt-8 pb-18 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Tactical Carbon-Grid + Radial Volt/Cyan Ambient Glow (strictly pointer-events-none) */}
      <div
        className="pointer-events-none select-none absolute inset-0 tactical-grid-bg opacity-85"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none select-none absolute -top-36 start-1/4 h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] rounded-full bg-[#C8FF00]/[0.08] blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none select-none absolute bottom-0 end-1/6 h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] rounded-full bg-[#00E5FF]/[0.08] blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Primary Typography Column (min-w-0 prevents CSS grid expansion on wide display fonts) */}
          <div className="min-w-0 max-w-full lg:col-span-7 text-start">
            {/* Location & Trust Pill */}
            <div
              data-hero-reveal
              className="inline-flex max-w-full items-center gap-2 rounded-2xl sm:rounded-full border border-[#C8FF00]/30 bg-[#11151C]/90 px-3 sm:px-4 py-1.5 shadow-lg"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
              </span>
              <span className="min-w-0 break-words font-mono text-[10px] sm:text-xs font-semibold tracking-wider text-[#F3F5F8]">
                {t.hero.trustPill}
              </span>
            </div>

            {/* Fluid Responsive Display Headline */}
            <div data-hero-reveal className="mt-5 sm:mt-6 max-w-full">
              <p className="font-mono text-[11px] sm:text-xs font-semibold tracking-widest text-[#00E5FF] uppercase">
                {t.hero.headlineLine2}
              </p>
              <h1
                className={`mt-2 max-w-full break-words font-display font-extrabold uppercase text-[#F3F5F8] ${
                  locale === 'ar'
                    ? 'text-[clamp(1.75rem,7.2vw,3.8rem)] tracking-normal leading-[1.35]'
                    : 'text-[clamp(1.6rem,6.8vw,3.9rem)] tracking-[-0.04em] sm:tracking-[-0.03em] leading-[1.04] sm:leading-[0.98]'
                }`}
              >
                <span className="block max-w-full">{t.hero.headlineLine1}</span>
                <span className="mt-1.5 block max-w-full text-[#C8FF00]">
                  {t.hero.headlineAccent}
                </span>
              </h1>
            </div>

            {/* Subcopy */}
            <p
              data-hero-reveal
              className="mt-5 sm:mt-6 max-w-2xl text-sm sm:text-lg text-[#94A3B8] leading-relaxed"
            >
              {t.hero.subcopy}
            </p>

            {/* Dual Action CTAs */}
            <div
              data-hero-reveal
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5"
            >
              <a
                href="#vault"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId('vault');
                }}
                className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-[#C8FF00] px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-[#090B0E] shadow-[0_0_28px_rgba(200,255,0,0.28)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
              </a>

              <a
                href="#fit-bundles"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId('fit-bundles');
                }}
                className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border border-white/[0.15] fluted-glass px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-[#F3F5F8] transition-colors hover:border-[#00E5FF]/60 hover:text-[#00E5FF]"
              >
                <Layers className="h-4 w-4 shrink-0 text-[#00E5FF]" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Micro Telemetry Strip */}
            <div
              data-hero-reveal
              className="mt-7 sm:mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-5 text-[11px] sm:text-xs text-[#94A3B8]"
            >
              <span className="inline-flex items-center gap-2 font-mono">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                <span>{t.hero.dispatchBadge}</span>
              </span>
              <span className="inline-flex items-center gap-2 font-mono" dir="ltr">
                <Sparkles className="h-4 w-4 shrink-0 text-[#C8FF00]" aria-hidden="true" />
                <span>PROMO: DZ213 (-1,000 DZD)</span>
              </span>
            </div>
          </div>

          {/* Flagship Specimen Spotlight Frame */}
          <div data-hero-reveal className="min-w-0 max-w-full lg:col-span-5">
            <div className="relative mx-auto w-full max-w-md rounded-2xl border border-white/[0.12] bg-[#11151C] p-3 sm:p-3.5 shadow-2xl">
              {/* Angled Corner Sticker (kept inside card bounds on mobile so it never overflows) */}
              <div
                dir="ltr"
                className="pointer-events-none absolute -top-3 end-2 sm:-end-2 z-10 -rotate-3 rtl:rotate-3 rounded-md border border-[#090B0E] bg-[#C8FF00] px-2.5 sm:px-3 py-1 font-mono text-[11px] sm:text-xs font-extrabold tracking-wider text-[#090B0E] shadow-lg"
              >
                {flagshipDrop.badge} // -6%
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0D1118]">
                <img
                  src={flagshipDrop.images[0]}
                  alt={flagshipDrop.nameLocalized[locale]}
                  width={800}
                  height={1000}
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-3 px-1">
                <div className="min-w-0 text-start">
                  <p className="truncate font-mono text-[10px] sm:text-[11px] text-[#00E5FF]">
                    {t.hero.featuredCallout}
                  </p>
                  <p className="truncate text-xs sm:text-sm font-bold text-[#F3F5F8]">
                    {flagshipDrop.nameLocalized[locale]}
                  </p>
                </div>
                <div className="shrink-0 text-end">
                  <p
                    dir="ltr"
                    className="font-mono text-sm sm:text-base font-extrabold tabular-nums text-[#C8FF00]"
                  >
                    {formatDzd(flagshipDrop.priceDzd)}
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(flagshipDrop)}
                    className="mt-0.5 font-mono text-[11px] font-semibold text-[#94A3B8] underline decoration-[#C8FF00]/60 underline-offset-4 hover:text-[#F3F5F8] cursor-pointer"
                  >
                    {t.hero.inspectDropCta}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Vertical SCROLL Cue that fades out after 80px scroll */}
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none absolute bottom-3 inset-x-0 flex flex-col items-center gap-1.5 transition-opacity duration-300 ${
          scrolledPast80 ? 'opacity-0' : 'opacity-80'
        }`}
      >
        <span className="font-mono text-[10px] tracking-[0.25em] text-[#94A3B8] uppercase">
          {t.hero.scrollCue}
        </span>
        <span className="h-6 w-[1.5px] bg-gradient-to-b from-[#C8FF00] to-transparent" />
      </div>
    </section>
  );
}
