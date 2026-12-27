import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Bolt, Check, ShieldCheck, ShoppingBag, Truck, X } from 'lucide-react';
import { formatDzd } from '../data/products';
import { useLocale } from '../context/LocaleContext';
import { useCart } from '../context/CartContext';

export function QuickViewModal() {
  const { locale, t } = useLocale();
  const { quickViewProduct, setQuickViewProduct, addProduct, setIsCheckoutOpen } = useCart();

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [imageIndex, setImageIndex] = useState<number>(0);
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);

  useEffect(() => {
    if (quickViewProduct) {
      const preferred =
        quickViewProduct.sizes.includes('42')
          ? '42'
          : quickViewProduct.sizes.includes('L')
            ? 'L'
            : quickViewProduct.sizes[0] ?? 'STD';
      setSelectedSize(preferred);
      setImageIndex(0);
      setAddedFeedback(false);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const activeSize = selectedSize || quickViewProduct.sizes[0] || 'STD';

  const handleAddToBag = () => {
    addProduct(quickViewProduct.id, activeSize, false);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  const handleInstantCod = () => {
    addProduct(quickViewProduct.id, activeSize, false);
    setQuickViewProduct(null);
    setIsCheckoutOpen(true);
  };

  return (
    <Dialog.Root
      open={Boolean(quickViewProduct)}
      onOpenChange={(open) => {
        if (!open) setQuickViewProduct(null);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-xs" />
        <Dialog.Content className="fixed inset-x-3 sm:inset-x-4 top-1/2 z-[65] mx-auto max-h-[90vh] max-w-4xl -translate-y-1/2 overflow-y-auto rounded-2xl border border-white/[0.14] fluted-glass p-5 sm:p-7 shadow-2xl">
          <div className="flex items-start justify-between gap-4 border-b border-white/[0.09] pb-4">
            <div className="text-start">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-[#C8FF00] px-2 py-0.5 font-mono text-[11px] font-extrabold text-[#090B0E]">
                  {quickViewProduct.badgeLocalized[locale]}
                </span>
                <span dir="ltr" className="font-mono text-xs text-[#94A3B8]">
                  {quickViewProduct.sku}
                </span>
              </div>
              <Dialog.Title className="mt-1.5 font-display text-xl font-extrabold text-[#F3F5F8] sm:text-2xl">
                {quickViewProduct.nameLocalized[locale]}
              </Dialog.Title>
              <Dialog.Description className="sr-only">
                {quickViewProduct.fitGuide[locale]}
              </Dialog.Description>
            </div>

            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close quick view"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.12] bg-[#171D27] text-[#F3F5F8] hover:border-[#C8FF00] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-6">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0B0F16]">
                <img
                  src={quickViewProduct.images[imageIndex] ?? quickViewProduct.images[0]}
                  alt={quickViewProduct.nameLocalized[locale]}
                  width={800}
                  height={1000}
                  className="h-full w-full object-cover"
                />
              </div>

              {quickViewProduct.images.length > 1 ? (
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setImageIndex(0)}
                    className={`rounded-lg border px-3 py-2 font-mono text-xs font-bold transition-colors cursor-pointer ${
                      imageIndex === 0
                        ? 'border-[#C8FF00] bg-[#C8FF00]/15 text-[#C8FF00]'
                        : 'border-white/[0.1] bg-[#171D27] text-[#94A3B8]'
                    }`}
                  >
                    {t.quickView.angleStudio}
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageIndex(1)}
                    className={`rounded-lg border px-3 py-2 font-mono text-xs font-bold transition-colors cursor-pointer ${
                      imageIndex === 1
                        ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                        : 'border-white/[0.1] bg-[#171D27] text-[#94A3B8]'
                    }`}
                  >
                    {t.quickView.angleMacro}
                  </button>
                </div>
              ) : null}
            </div>

            <div className="md:col-span-6 flex flex-col justify-between text-start">
              <div>
                <div className="flex items-baseline gap-3">
                  <span
                    dir="ltr"
                    className="font-mono text-3xl font-extrabold tabular-nums text-[#C8FF00]"
                  >
                    {formatDzd(quickViewProduct.priceDzd)}
                  </span>
                  {quickViewProduct.compareAtDzd ? (
                    <span
                      dir="ltr"
                      className="font-mono text-base tabular-nums text-[#94A3B8] line-through"
                    >
                      {formatDzd(quickViewProduct.compareAtDzd)}
                    </span>
                  ) : null}
                </div>

                <div className="mt-5">
                  <p className="font-mono text-xs font-bold text-[#94A3B8] uppercase">
                    {t.quickView.colorwayHeading}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {quickViewProduct.colorways.map((cw) => (
                      <span
                        key={cw.hex}
                        className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#171D27] px-3 py-1.5 text-xs font-semibold text-[#F3F5F8]"
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-white/30"
                          style={{ backgroundColor: cw.hex }}
                          aria-hidden="true"
                        />
                        <span>{cw.name[locale]}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <p className="font-mono text-xs font-bold text-[#94A3B8] uppercase">
                    {t.quickView.sizeHeading} {quickViewProduct.category === 'tn' ? '(EU)' : ''}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {quickViewProduct.sizes.map((sz) => {
                      const active = activeSize === sz;
                      return (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          dir="ltr"
                          className={`min-w-12 rounded-lg border px-3.5 py-2 font-mono text-xs font-extrabold tabular-nums transition-colors cursor-pointer ${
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
                  <p className="mt-2 text-xs text-[#94A3B8]">
                    {quickViewProduct.fitGuide[locale]}
                  </p>
                </div>

                <div className="mt-5">
                  <p className="font-mono text-xs font-bold text-[#00E5FF] uppercase">
                    {t.quickView.specsHeading}
                  </p>
                  <ul className="mt-2 space-y-1.5 rounded-xl border border-white/[0.08] bg-[#090B0E]/70 p-3.5">
                    {quickViewProduct.specsLocalized[locale].map((spec, idx) => (
                      <li key={spec} className="flex items-center gap-2.5 text-xs text-[#F3F5F8]">
                        <span dir="ltr" className="font-mono text-[11px] font-bold text-[#C8FF00]">
                          0{idx + 1}
                        </span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#94A3B8]">
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <ShieldCheck className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                    <span dir="ltr">{quickViewProduct.legitCheckCode}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="h-4 w-4 text-[#C8FF00]" aria-hidden="true" />
                    <span>{quickViewProduct.deliveryEstimate[locale]}</span>
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl font-mono text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                    addedFeedback
                      ? 'bg-[#22C55E] text-[#090B0E]'
                      : 'bg-[#C8FF00] text-[#090B0E] hover:bg-[#d7ff38]'
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>{t.vault.card.added}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      <span>{t.vault.card.addToBag}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleInstantCod}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#00E5FF]/50 bg-[#171D27] font-mono text-xs font-extrabold uppercase tracking-wider text-[#00E5FF] transition-colors hover:bg-[#00E5FF] hover:text-[#090B0E] cursor-pointer"
                >
                  <Bolt className="h-4 w-4" aria-hidden="true" />
                  <span>{t.quickView.buyNowCod}</span>
                </button>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}