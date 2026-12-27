import { useState } from 'react';
import { Check, Eye, Layers, Repeat2, ShieldCheck, ShoppingBag, SlidersHorizontal, Truck } from 'lucide-react';
import { formatDzd, type Product } from '../data/products';
import { useLocale } from '../context/LocaleContext';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { locale, t } = useLocale();
  const { addProduct, setQuickViewProduct } = useCart();

  const defaultSize =
    product.sizes.includes('42')
      ? '42'
      : product.sizes.includes('L')
        ? 'L'
        : product.sizes[0] ?? 'STD';

  const [selectedSize, setSelectedSize] = useState<string>(defaultSize);
  const [pocketOpen, setPocketOpen] = useState<boolean>(false);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  const discountPct =
    product.compareAtDzd && product.compareAtDzd > product.priceDzd
      ? Math.round(((product.compareAtDzd - product.priceDzd) / product.compareAtDzd) * 100)
      : null;

  const isVoltSticker =
    product.badge === 'CABA OG' || product.badge === 'BESTSELLER' || discountPct !== null;

  const statusColor =
    product.status === 'in-stock'
      ? 'bg-[#22C55E]'
      : product.status === 'limited'
        ? 'bg-[#F59E0B]'
        : 'bg-[#00E5FF]';

  const handleQuickAdd = () => {
    addProduct(product.id, selectedSize, false);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="flip-scene relative flex flex-col">
      {/* Overlapping Die-Cut Sticker Button (Top-End Corner) */}
      <button
        type="button"
        onClick={() => setQuickViewProduct(product)}
        aria-label={`${product.nameLocalized[locale]} — ${t.vault.card.quickView}`}
        className={`absolute -top-2.5 end-2 sm:-end-2 z-20 max-w-[calc(100%-1rem)] truncate inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider shadow-xl transition-transform -rotate-3 rtl:rotate-3 hover:scale-105 cursor-pointer ${
          isVoltSticker
            ? 'border-[#090B0E] bg-[#C8FF00] text-[#090B0E]'
            : 'border-[#00E5FF]/60 bg-[#090B0E] text-[#00E5FF]'
        }`}
      >
        <span>{product.badgeLocalized[locale]}</span>
        {discountPct ? (
          <span
            dir="ltr"
            className={`rounded px-1 py-0.5 text-[10px] ${
              isVoltSticker ? 'bg-[#090B0E] text-[#C8FF00]' : 'bg-[#00E5FF] text-[#090B0E]'
            }`}
          >
            -{discountPct}%
          </span>
        ) : null}
      </button>

      {/* 3D Preserved Flip Container */}
      <div
        data-flipped={isFlipped ? 'true' : 'false'}
        className="flip-inner relative grid h-full w-full"
      >
        {/* ================= FRONT FACE ================= */}
        <div
          aria-hidden={isFlipped}
          inert={isFlipped ? true : undefined}
          className="flip-face flip-front col-start-1 row-start-1 flex h-full flex-col rounded-2xl border border-white/[0.09] bg-[#11151C] p-3 transition-colors hover:border-white/[0.18]"
        >
          {/* Studio Image Frame (aspect-[4/5] + border-white/10) with Tactical Pocket Reveal */}
          <div className="group/frame relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0B0F16]">
            <img
              src={product.images[0]}
              alt={product.nameLocalized[locale]}
              width={800}
              height={1000}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover/frame:scale-[1.03]"
            />

            {/* Top-Start Status Pill */}
            <div className="absolute top-2.5 start-2.5 z-10 flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.12] bg-[#090B0E]/85 px-2 py-1 font-mono text-[10px] font-bold text-[#F3F5F8] backdrop-blur-sm">
                <span className={`h-1.5 w-1.5 rounded-full ${statusColor}`} aria-hidden="true" />
                <span>{t.vault.status[product.status]}</span>
              </span>
            </div>

            {/* 3D Spec Flip & Quick View Floating Triggers */}
            <div className="absolute top-11 start-2.5 z-10 flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => setIsFlipped(true)}
                aria-label={`${t.vault.card.specFlip}: ${product.nameLocalized[locale]}`}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/[0.14] bg-[#090B0E]/85 px-2.5 font-mono text-[10px] font-bold text-[#F3F5F8] backdrop-blur-sm transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF] cursor-pointer"
              >
                <Repeat2 className="h-3.5 w-3.5 text-[#00E5FF]" aria-hidden="true" />
                <span>{t.vault.card.specFlip}</span>
              </button>

              <button
                type="button"
                onClick={() => setQuickViewProduct(product)}
                aria-label={`${t.vault.card.quickView}: ${product.nameLocalized[locale]}`}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/[0.14] bg-[#090B0E]/85 px-2.5 font-mono text-[10px] font-bold text-[#94A3B8] backdrop-blur-sm transition-colors hover:border-[#C8FF00] hover:text-[#F3F5F8] cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5 text-[#C8FF00]" aria-hidden="true" />
                <span>{t.vault.card.quickView}</span>
              </button>
            </div>

            {/* Stitched Matte-Dark Ripstop Tactical Pocket Flap */}
            <div
              className={`ripstop-flap absolute inset-x-0 bottom-0 z-10 border-t-2 border-dashed border-[#C8FF00]/50 p-3 shadow-2xl transition-transform duration-300 ease-out ${
                pocketOpen
                  ? 'translate-y-0'
                  : 'translate-y-[calc(100%-36px)] lg:translate-y-full lg:group-hover/frame:translate-y-0 lg:group-focus-within/frame:translate-y-0'
              }`}
            >
              <button
                type="button"
                onClick={() => setPocketOpen((prev) => !prev)}
                aria-expanded={pocketOpen}
                className="flex w-full items-center justify-between gap-2 pb-2 text-start font-mono text-[10px] font-bold uppercase tracking-wider text-[#C8FF00] cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5">
                  <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
                  <span>{pocketOpen ? t.vault.card.pocketClose : t.vault.card.pocketToggle}</span>
                </span>
                <span className="h-1 w-8 rounded-full bg-[#C8FF00]/50" aria-hidden="true" />
              </button>

              <div className="mt-1">
                <p className="font-mono text-[10px] font-semibold text-[#94A3B8]">
                  {t.vault.card.selectSize} {product.category === 'tn' ? '(EU)' : ''}
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {product.sizes.map((sz) => {
                    const active = selectedSize === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        dir="ltr"
                        className={`min-w-9 rounded-md border px-2 py-1 font-mono text-[11px] font-bold tabular-nums transition-colors cursor-pointer ${
                          active
                            ? 'border-[#C8FF00] bg-[#C8FF00] text-[#090B0E]'
                            : 'border-white/[0.14] bg-[#171D27] text-[#F3F5F8] hover:border-[#C8FF00]/60'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={handleQuickAdd}
                className={`mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-lg font-mono text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                  justAdded
                    ? 'bg-[#22C55E] text-[#090B0E]'
                    : 'bg-[#C8FF00] text-[#090B0E] hover:bg-[#d7ff38]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>{t.vault.card.added}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.vault.card.addToBag}</span>
                    <span dir="ltr" className="opacity-80">
                      ({selectedSize})
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Card Footer Telemetry */}
          <div className="mt-3.5 flex flex-1 flex-col justify-between gap-2.5 px-1 text-start">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span dir="ltr" className="font-mono text-[11px] text-[#94A3B8]">
                  {product.sku}
                </span>
                <button
                  type="button"
                  onClick={() => setPocketOpen((p) => !p)}
                  className="font-mono text-[11px] font-semibold text-[#00E5FF] hover:underline lg:hidden cursor-pointer"
                >
                  {t.vault.card.pocketToggle}
                </button>
              </div>

              <h3 className="mt-1 text-base font-bold text-[#F3F5F8] leading-snug">
                <button
                  type="button"
                  onClick={() => setQuickViewProduct(product)}
                  className="text-start hover:text-[#C8FF00] transition-colors cursor-pointer"
                >
                  {product.nameLocalized[locale]}
                </button>
              </h3>

              <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Key specifications">
                {product.specsLocalized[locale].slice(0, 2).map((spec) => (
                  <li
                    key={spec}
                    className="rounded border border-white/[0.08] bg-[#171D27] px-2 py-0.5 text-[11px] text-[#94A3B8]"
                  >
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-2 flex items-end justify-between gap-2 border-t border-white/[0.08] pt-2.5">
              <div className="flex flex-col">
                {product.compareAtDzd ? (
                  <span
                    dir="ltr"
                    className="font-mono text-xs tabular-nums text-[#94A3B8] line-through"
                  >
                    {formatDzd(product.compareAtDzd)}
                  </span>
                ) : null}
                <span
                  dir="ltr"
                  className="font-mono text-lg font-extrabold tabular-nums text-[#C8FF00]"
                >
                  {formatDzd(product.priceDzd)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleQuickAdd}
                aria-label={`${t.vault.card.addToBag} (${selectedSize})`}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#C8FF00]/40 bg-[#171D27] px-3 font-mono text-xs font-bold text-[#F3F5F8] transition-colors hover:border-[#C8FF00] hover:bg-[#C8FF00] hover:text-[#090B0E] cursor-pointer"
              >
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span dir="ltr">{selectedSize}</span>
              </button>
            </div>
          </div>
        </div>

        {/* ================= BACK FACE (3D TECHNICAL PASSPORT) ================= */}
        <div
          aria-hidden={!isFlipped}
          inert={!isFlipped ? true : undefined}
          className="flip-face flip-back col-start-1 row-start-1 flex h-full flex-col justify-between rounded-2xl border border-[#00E5FF]/40 bg-[#11151C] p-4 text-start shadow-[0_0_30px_rgba(0,229,255,0.08)]"
        >
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-white/[0.1] pb-3">
              <div>
                <p className="font-mono text-[10px] font-bold tracking-widest text-[#00E5FF] uppercase">
                  {t.vault.card.passportTitle}
                </p>
                <p dir="ltr" className="font-mono text-xs font-semibold text-[#94A3B8]">
                  {product.sku}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsFlipped(false)}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/[0.15] bg-[#171D27] px-2.5 font-mono text-[11px] font-bold text-[#F3F5F8] hover:border-[#C8FF00] hover:text-[#C8FF00] cursor-pointer"
              >
                <Repeat2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.vault.card.flipBack}</span>
              </button>
            </div>

            <h3 className="mt-3 text-base font-extrabold text-[#F3F5F8]">
              {product.nameLocalized[locale]}
            </h3>

            <ul className="mt-3 space-y-2 rounded-xl border border-white/[0.08] bg-[#090B0E]/75 p-3">
              {product.specsLocalized[locale].map((sp, i) => (
                <li key={sp} className="flex items-start gap-2 text-xs text-[#F3F5F8]">
                  <span
                    dir="ltr"
                    className="mt-0.5 font-mono text-[10px] font-bold text-[#C8FF00]"
                  >
                    0{i + 1}
                  </span>
                  <span>{sp}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-3.5 space-y-2.5 text-xs">
              <div className="rounded-lg border border-white/[0.07] bg-[#171D27]/70 p-2.5">
                <dt className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#94A3B8] uppercase">
                  <Layers className="h-3.5 w-3.5 text-[#00E5FF]" aria-hidden="true" />
                  <span>{t.vault.card.fitGuideLabel}</span>
                </dt>
                <dd className="mt-1 text-[#F3F5F8]">{product.fitGuide[locale]}</dd>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-white/[0.07] bg-[#171D27]/70 p-2.5">
                  <dt className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-[#94A3B8] uppercase">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
                    <span>{t.vault.card.legitCodeLabel}</span>
                  </dt>
                  <dd dir="ltr" className="mt-1 font-mono text-[11px] font-bold text-[#22C55E]">
                    {product.legitCheckCode}
                  </dd>
                </div>

                <div className="rounded-lg border border-white/[0.07] bg-[#171D27]/70 p-2.5">
                  <dt className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-[#94A3B8] uppercase">
                    <Truck className="h-3.5 w-3.5 text-[#C8FF00]" aria-hidden="true" />
                    <span>{t.vault.card.codEstLabel}</span>
                  </dt>
                  <dd className="mt-1 text-[11px] font-semibold text-[#F3F5F8]">
                    {product.deliveryEstimate[locale]}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="mt-4 space-y-2 border-t border-white/[0.1] pt-3">
            <div className="flex flex-wrap gap-1">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  dir="ltr"
                  className={`rounded border px-2 py-1 font-mono text-[11px] font-bold cursor-pointer ${
                    selectedSize === sz
                      ? 'border-[#C8FF00] bg-[#C8FF00] text-[#090B0E]'
                      : 'border-white/[0.12] bg-[#171D27] text-[#F3F5F8]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleQuickAdd}
                className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#C8FF00] px-3 font-mono text-xs font-extrabold text-[#090B0E] hover:bg-[#d7ff38] cursor-pointer"
              >
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{justAdded ? t.vault.card.added : t.vault.card.addToBag}</span>
              </button>
              <button
                type="button"
                onClick={() => setQuickViewProduct(product)}
                aria-label={t.vault.card.quickView}
                className="inline-flex h-10 items-center justify-center rounded-lg border border-white/[0.15] bg-[#171D27] px-3 font-mono text-xs font-bold text-[#F3F5F8] hover:border-[#00E5FF] hover:text-[#00E5FF] cursor-pointer"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}