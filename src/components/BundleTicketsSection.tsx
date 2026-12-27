import { useState } from 'react';
import { Check, Scissors, Sparkles, Ticket } from 'lucide-react';
import { FIT_BUNDLES, formatDzd, type ResolvedFitBundle } from '../data/products';
import { useLocale } from '../context/LocaleContext';
import { useCart } from '../context/CartContext';

function BundleTicketCard({ bundle }: { bundle: ResolvedFitBundle }) {
  const { locale, t } = useLocale();
  const { addBundle } = useCart();

  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const prod of bundle.products) {
      initial[prod.id] = prod.sizes.includes('42')
        ? '42'
        : prod.sizes.includes('L')
          ? 'L'
          : prod.sizes[0] ?? 'STD';
    }
    return initial;
  });

  const [tearing, setTearing] = useState(false);
  const [claimed, setClaimed] = useState(false);

  const handleClaimBundle = () => {
    if (tearing) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      addBundle(bundle.id, selectedSizes, true);
      setClaimed(true);
      window.setTimeout(() => setClaimed(false), 1800);
      return;
    }

    setTearing(true);
    window.setTimeout(() => {
      addBundle(bundle.id, selectedSizes, true);
      setTearing(false);
      setClaimed(true);
      window.setTimeout(() => setClaimed(false), 1800);
    }, 360);
  };

  return (
    <article
      className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-[#11151C] transition-transform ${
        bundle.featured
          ? 'border-[#C8FF00] shadow-[0_0_38px_rgba(200,255,0,0.14)] lg:-translate-y-2'
          : 'border-white/[0.11] hover:border-white/[0.22]'
      }`}
    >
      {/* Featured Volt Ribbon */}
      {bundle.featured ? (
        <div className="flex items-center justify-center gap-1.5 bg-[#C8FF00] px-4 py-1.5 font-mono text-[11px] font-extrabold tracking-widest text-[#090B0E] uppercase">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.bundles.mostClaimed}</span>
        </div>
      ) : null}

      {/* Upper Pass Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 text-start">
        <div>
          {/* Pass Header & Serial */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-2.5 py-1 font-mono text-xs font-bold text-[#00E5FF]">
              <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
              <span dir="ltr">{bundle.passCode}</span>
            </span>
            <span dir="ltr" className="font-mono text-[11px] text-[#94A3B8]">
              {bundle.serialCode}
            </span>
          </div>

          <h3 className="mt-3 max-w-full break-words font-display text-lg sm:text-xl font-extrabold uppercase text-[#F3F5F8]">
            {bundle.title[locale]}
          </h3>
          <p className="mt-1 text-xs text-[#94A3B8]">{bundle.subtitle[locale]}</p>

          {/* Included Pieces & Per-Item Size Selectors */}
          <div className="mt-5">
            <p className="font-mono text-[10px] font-bold tracking-wider text-[#94A3B8] uppercase">
              {t.bundles.includedGear}
            </p>
            <div className="mt-2.5 space-y-3">
              {bundle.products.map((prod) => (
                <div
                  key={prod.id}
                  className="rounded-xl border border-white/[0.08] bg-[#171D27]/85 p-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={prod.images[0]}
                      alt=""
                      aria-hidden="true"
                      width={52}
                      height={65}
                      loading="lazy"
                      className="h-14 w-11 shrink-0 rounded-lg border border-white/10 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-[#F3F5F8]">
                        {prod.nameLocalized[locale]}
                      </p>
                      <p
                        dir="ltr"
                        className="mt-0.5 font-mono text-[11px] tabular-nums text-[#94A3B8]"
                      >
                        {formatDzd(prod.priceDzd)}
                      </p>
                    </div>
                  </div>

                  {/* Compact Size Pills for Each Piece */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-1">
                    <span className="me-1 font-mono text-[10px] text-[#94A3B8]">
                      {t.bundles.sizeForLabel}:
                    </span>
                    {prod.sizes.map((sz) => {
                      const active = selectedSizes[prod.id] === sz;
                      return (
                        <button
                          key={sz}
                          type="button"
                          onClick={() =>
                            setSelectedSizes((prev) => ({ ...prev, [prod.id]: sz }))
                          }
                          dir="ltr"
                          className={`rounded border px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums transition-colors cursor-pointer ${
                            active
                              ? 'border-[#C8FF00] bg-[#C8FF00] text-[#090B0E]'
                              : 'border-white/[0.12] bg-[#090B0E] text-[#F3F5F8] hover:border-[#C8FF00]/60'
                          }`}
                        >
                          {sz}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Retail vs Savings Summary */}
        <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#090B0E]/80 px-3.5 py-2.5">
          <div>
            <span className="block font-mono text-[10px] text-[#94A3B8] uppercase">
              {t.bundles.retailLabel}
            </span>
            <span
              dir="ltr"
              className="font-mono text-xs font-semibold tabular-nums text-[#94A3B8] line-through"
            >
              {formatDzd(bundle.retailTotalDzd)}
            </span>
          </div>

          <span className="rounded-md bg-[#22C55E]/15 border border-[#22C55E]/40 px-2.5 py-1 font-mono text-xs font-extrabold text-[#22C55E]">
            {t.bundles.savePrefix}{' '}
            <span dir="ltr" className="tabular-nums">
              {formatDzd(bundle.savingsDzd)}
            </span>
          </span>
        </div>
      </div>

      {/* Perforated Tear Line with Circular Side Cutout Notches */}
      <div className="relative flex items-center px-4" aria-hidden="true">
        <span className="absolute -start-3.5 h-7 w-7 rounded-full border border-white/[0.12] bg-[#090B0E]" />
        <div className="w-full border-t-2 border-dashed border-white/[0.2]" />
        <Scissors className="mx-2 h-4 w-4 shrink-0 text-[#C8FF00]" />
        <div className="w-full border-t-2 border-dashed border-white/[0.2]" />
        <span className="absolute -end-3.5 h-7 w-7 rounded-full border border-white/[0.12] bg-[#090B0E]" />
      </div>

      {/* Interactive Detachable Ticket Stub */}
      <div
        className={`bg-[#171D27] p-5 sm:p-6 text-start transition-transform ${
          tearing ? 'stub-tearing' : ''
        }`}
      >
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-mono text-[11px] font-bold text-[#94A3B8] uppercase">
            {t.bundles.bundlePriceLabel}
          </span>
          <span
            dir="ltr"
            className="font-mono text-2xl font-extrabold tabular-nums text-[#C8FF00]"
          >
            {formatDzd(bundle.bundlePriceDzd)}
          </span>
        </div>

        {/* Simulated Barcode Telemetry Bars */}
        <div
          aria-hidden="true"
          className="mt-3 flex h-4 w-full items-center justify-between gap-0.5 opacity-35"
        >
          {Array.from({ length: 32 }).map((_, idx) => (
            <span
              key={idx}
              className={`h-full bg-[#F3F5F8] ${
                idx % 3 === 0 ? 'w-1.5' : idx % 2 === 0 ? 'w-0.5' : 'w-1'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleClaimBundle}
          className={`mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl font-mono text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
            claimed
              ? 'bg-[#22C55E] text-[#090B0E]'
              : bundle.featured
                ? 'bg-[#C8FF00] text-[#090B0E] shadow-[0_0_24px_rgba(200,255,0,0.28)] hover:bg-[#d7ff38]'
                : 'border border-[#C8FF00]/60 bg-[#090B0E] text-[#C8FF00] hover:bg-[#C8FF00] hover:text-[#090B0E]'
          }`}
        >
          {claimed ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>{t.bundles.claimedToast}</span>
            </>
          ) : (
            <>
              <Scissors className="h-4 w-4" aria-hidden="true" />
              <span>{t.bundles.claimCta}</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export function BundleTicketsSection() {
  const { locale, t } = useLocale();

  return (
    <section
      id="fit-bundles"
      className="relative w-full max-w-full overflow-x-clip border-b border-white/[0.09] bg-[#090B0E] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-start max-w-2xl">
          <p className="font-mono text-xs font-bold tracking-widest text-[#C8FF00] uppercase">
            {t.bundles.eyebrow}
          </p>
          <h2
            className={`mt-2 max-w-full break-words font-display text-[clamp(1.45rem,5.8vw,2.35rem)] font-extrabold uppercase text-[#F3F5F8] ${
              locale === 'ar' ? 'tracking-normal' : 'tracking-[-0.03em]'
            }`}
          >
            {t.bundles.title}
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8] sm:text-base">{t.bundles.subtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-stretch">
          {FIT_BUNDLES.map((bundle) => (
            <BundleTicketCard key={bundle.id} bundle={bundle} />
          ))}
        </div>
      </div>
    </section>
  );
}