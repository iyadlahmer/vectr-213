import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useCart } from '../context/CartContext';
import { PRODUCTS, formatDzd } from '../data/products';

gsap.registerPlugin(useGSAP);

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
          y: 26,
          opacity: 0,
          duration: 0.78,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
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
      className="relative overflow-hidden border-b border-white/[0.09] bg-[#090B0E] pt-10 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Tactical Carbon-Grid + Radial Volt/Cyan Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 tactical-grid-bg opacity-85" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-36 start-1/4 h-[460px] w-[460px] rounded-full bg-[#C8FF00]/[0.08] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 end-1/6 h-[420px] w-[420px] rounded-full bg-[#00E5FF]/[0.08] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Primary Typography Column */}
          <div className="lg:col-span-7 text-start">
            {/* Location & Trust Pill */}
            <div
              data-hero-reveal
              className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#C8FF00]/30 bg-[#11151C]/90 px-4 py-1.5 shadow-lg"
            >
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
              </span>
              <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-wider text-[#F3F5F8]">
                {t.hero.trustPill}
              </span>
            </div>

            {/* Oversized Display Headline */}
            <div data-hero-reveal className="mt-6">
              <p className="font-mono text-xs font-semibold tracking-widest text-[#00E5FF] uppercase">
                {t.hero.headlineLine2}
              </p>
              <h1
                className={`mt-2 font-display text-4xl font-extrabold uppercase text-[#F3F5F8] sm:text-6xl lg:text-[3.9rem] ${
                  locale === 'ar'
                    ? 'tracking-normal leading-[1.35]'
                    : 'tracking-[-0.03em] leading-[0.98]'
                }`}
              >
                <span className="block">{t.hero.headlineLine1}</span>
                <span className="mt-1.5 block text-[#C8FF00]">{t.hero.headlineAccent}</span>
              </h1>
            </div>

            {/* Subcopy */}
            <p
              data-hero-reveal
              className="mt-6 max-w-2xl text-base text-[#94A3B8] sm:text-lg leading-relaxed"
            >
              {t.hero.subcopy}
            </p>

            {/* Dual Action CTAs */}
            <div data-hero-reveal className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#vault"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-[#C8FF00] px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-[#090B0E] shadow-[0_0_28px_rgba(200,255,0,0.28)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </a>

              <a
                href="#fit-bundles"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-white/[0.15] fluted-glass px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-[#F3F5F8] transition-colors hover:border-[#00E5FF]/60 hover:text-[#00E5FF]"
              >
                <Layers className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Micro Telemetry Strip */}
            <div
              data-hero-reveal
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-5 text-xs text-[#94A3B8]"
            >
              <span className="inline-flex items-center gap-2 font-mono">
                <ShieldCheck className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                <span>{t.hero.dispatchBadge}</span>
              </span>
              <span className="inline-flex items-center gap-2 font-mono" dir="ltr">
                <Sparkles className="h-4 w-4 text-[#C8FF00]" aria-hidden="true" />
                <span>PROMO: DZ213 (-1,000 DZD)</span>
              </span>
            </div>
          </div>

          {/* Flagship Specimen Spotlight Frame */}
          <div data-hero-reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-2xl border border-white/[0.12] bg-[#11151C] p-3.5 shadow-2xl">
              {/* Angled Corner Sticker */}
              <div
                dir="ltr"
                className="absolute -top-3 -end-2 z-10 -rotate-3 rtl:rotate-3 rounded-md border border-[#090B0E] bg-[#C8FF00] px-3 py-1 font-mono text-xs font-extrabold tracking-wider text-[#090B0E] shadow-lg"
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
                  <p className="font-mono text-[11px] text-[#00E5FF]">{t.hero.featuredCallout}</p>
                  <p className="truncate text-sm font-bold text-[#F3F5F8]">
                    {flagshipDrop.nameLocalized[locale]}
                  </p>
                </div>
                <div className="shrink-0 text-end">
                  <p
                    dir="ltr"
                    className="font-mono text-base font-extrabold tabular-nums text-[#C8FF00]"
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
        className={`pointer-events-none absolute bottom-3 inset-x-0 flex flex-col items-center gap-1.5 transition-opacity duration-300 ${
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
