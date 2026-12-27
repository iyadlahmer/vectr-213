import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, Check, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { VectrLogo } from './VectrLogo';
import { formatDzd } from '../data/products';
import { useLocale } from '../context/LocaleContext';
import { useCart } from '../context/CartContext';

export function CartDrawer() {
  const { locale, t } = useLocale();
  const {
    lines,
    totalQuantity,
    subtotalDzd,
    appliedPromoCode,
    promoDiscountDzd,
    discountedSubtotalDzd,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    updateQuantity,
    removeLine,
    clearCart,
    applyPromo,
    removePromo,
  } = useCart();

  const [promoInput, setPromoInput] = useState<string>('');
  const [promoError, setPromoError] = useState<boolean>(false);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const ok = applyPromo(promoInput);
    if (ok) {
      setPromoError(false);
      setPromoInput('');
    } else {
      setPromoError(true);
    }
  };

  const handleQuickApplyDz213 = () => {
    applyPromo('DZ213');
    setPromoError(false);
    setPromoInput('');
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <Dialog.Root open={isCartOpen} onOpenChange={setIsCartOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-xs" />
        <Dialog.Content className="fixed inset-y-0 end-0 z-[65] flex w-full max-w-[100vw] sm:max-w-md flex-col border-s border-white/[0.14] fluted-glass shadow-2xl">
          {/* Drawer Header */}
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.1] px-5 py-4">
            <div className="flex items-center gap-3">
              <VectrLogo className="h-7 w-auto" />
              <Dialog.Title className="font-mono text-xs font-extrabold tracking-wider text-[#94A3B8] uppercase">
                {t.cart.title}{' '}
                <span dir="ltr" className="text-[#C8FF00]">
                  ({totalQuantity})
                </span>
              </Dialog.Title>
              <Dialog.Description className="sr-only">
                Shopping bag items, promo code, and 58-Wilaya COD checkout trigger
              </Dialog.Description>
            </div>

            <div className="flex items-center gap-2">
              {lines.length > 0 ? (
                <button
                  type="button"
                  onClick={clearCart}
                  className="rounded-lg px-2 py-1 font-mono text-[11px] text-[#94A3B8] hover:text-[#F3F5F8] cursor-pointer"
                >
                  {t.cart.clearCart}
                </button>
              ) : null}
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close shopping bag"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#171D27] text-[#F3F5F8] hover:border-[#C8FF00] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </Dialog.Close>
            </div>
          </div>

          {/* Drawer Body */}
          {lines.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/[0.1] bg-[#171D27]">
                <ShoppingBag className="h-7 w-7 text-[#C8FF00]" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-extrabold uppercase text-[#F3F5F8]">
                {t.cart.emptyTitle}
              </h3>
              <p className="mt-1.5 max-w-xs text-xs text-[#94A3B8]">{t.cart.emptyDesc}</p>
              <Dialog.Close asChild>
                <a
                  href="#vault"
                  className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#C8FF00] px-6 font-mono text-xs font-extrabold uppercase text-[#090B0E]"
                >
                  <span>{t.cart.browseVault}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </a>
              </Dialog.Close>
            </div>
          ) : (
            <>
              {/* Scrollable Cart Line List */}
              <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
                {lines.map((line) => (
                  <div
                    key={line.key}
                    className="flex gap-3.5 rounded-xl border border-white/[0.09] bg-[#11151C]/95 p-3 text-start"
                  >
                    <img
                      src={line.image}
                      alt={line.title[locale]}
                      width={72}
                      height={90}
                      className="h-22 w-18 shrink-0 rounded-lg border border-white/10 bg-[#090B0E] object-cover"
                    />

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-[#F3F5F8]">
                            {line.title[locale]}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-[#00E5FF]">
                            {t.cart.sizeLabel}:{' '}
                            <span dir="ltr" className="font-bold text-[#F3F5F8]">
                              {line.sizeSummary}
                            </span>
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeLine(line.key)}
                          aria-label={t.cart.removeAria}
                          className="rounded-md p-1 text-[#94A3B8] hover:bg-white/[0.06] hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        {/* Quantity Stepper */}
                        <div className="inline-flex items-center rounded-lg border border-white/[0.12] bg-[#171D27]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(line.key, -1)}
                            aria-label={t.cart.decreaseAria}
                            className="inline-flex h-7 w-7 items-center justify-center text-[#F3F5F8] hover:text-[#C8FF00] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span
                            dir="ltr"
                            className="min-w-7 text-center font-mono text-xs font-bold tabular-nums text-[#F3F5F8]"
                          >
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(line.key, 1)}
                            aria-label={t.cart.increaseAria}
                            className="inline-flex h-7 w-7 items-center justify-center text-[#F3F5F8] hover:text-[#C8FF00] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>

                        {/* Line Price */}
                        <div className="text-end">
                          {line.compareAtUnitDzd ? (
                            <span
                              dir="ltr"
                              className="block font-mono text-[10px] tabular-nums text-[#94A3B8] line-through"
                            >
                              {formatDzd(line.compareAtUnitDzd * line.quantity)}
                            </span>
                          ) : null}
                          <span
                            dir="ltr"
                            className="font-mono text-sm font-extrabold tabular-nums text-[#C8FF00]"
                          >
                            {formatDzd(line.lineTotalDzd)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code & Totals Footer */}
              <div className="border-t border-white/[0.1] bg-[#090B0E]/90 px-5 py-4 text-start">
                {/* Promo Code DZ213 Box */}
                {appliedPromoCode ? (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#22C55E]/40 bg-[#22C55E]/10 px-3.5 py-2.5">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#22C55E]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>{t.cart.promoApplied}</span>
                    </span>
                    <button
                      type="button"
                      onClick={removePromo}
                      className="font-mono text-xs font-semibold text-[#94A3B8] underline hover:text-[#F3F5F8] cursor-pointer"
                    >
                      {t.cart.promoRemove}
                    </button>
                  </div>
                ) : (
                  <div>
                    <form onSubmit={handlePromoSubmit} className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag
                          className="pointer-events-none absolute top-1/2 start-3 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]"
                          aria-hidden="true"
                        />
                        <input
                          type="text"
                          dir="ltr"
                          value={promoInput}
                          onChange={(e) => {
                            setPromoInput(e.target.value);
                            if (promoError) setPromoError(false);
                          }}
                          placeholder={t.cart.promoPlaceholder}
                          aria-label={t.cart.promoPlaceholder}
                          className="h-10 w-full rounded-xl border border-white/[0.14] bg-[#171D27] ps-9 pe-3 font-mono text-xs text-[#F3F5F8] placeholder:text-[#94A3B8]/70"
                        />
                      </div>
                      <button
                        type="submit"
                        className="h-10 rounded-xl border border-[#C8FF00]/50 bg-[#171D27] px-4 font-mono text-xs font-bold text-[#C8FF00] hover:bg-[#C8FF00] hover:text-[#090B0E] transition-colors cursor-pointer"
                      >
                        {t.cart.promoApply}
                      </button>
                    </form>
                    {promoError ? (
                      <p className="mt-1.5 font-mono text-[11px] text-amber-400">
                        {t.cart.promoInvalid}
                      </p>
                    ) : (
                      <button
                        type="button"
                        onClick={handleQuickApplyDz213}
                        className="mt-1.5 font-mono text-[11px] text-[#00E5FF] hover:underline cursor-pointer"
                      >
                        {t.cart.promoHint}
                      </button>
                    )}
                  </div>
                )}

                {/* Subtotal & Discount Breakdown */}
                <div className="mt-4 space-y-1.5 border-t border-white/[0.08] pt-3 text-xs">
                  <div className="flex items-center justify-between text-[#94A3B8]">
                    <span>{t.cart.subtotal}</span>
                    <span dir="ltr" className="font-mono font-bold tabular-nums text-[#F3F5F8]">
                      {formatDzd(subtotalDzd)}
                    </span>
                  </div>

                  {promoDiscountDzd > 0 ? (
                    <div className="flex items-center justify-between text-[#22C55E]">
                      <span>
                        {t.cart.discount} (<span dir="ltr">{appliedPromoCode}</span>)
                      </span>
                      <span dir="ltr" className="font-mono font-bold tabular-nums">
                        -{formatDzd(promoDiscountDzd)}
                      </span>
                    </div>
                  ) : null}

                  <div className="flex items-baseline justify-between pt-1">
                    <span className="text-sm font-bold text-[#F3F5F8]">{t.cart.subtotal}</span>
                    <span
                      dir="ltr"
                      className="font-mono text-xl font-extrabold tabular-nums text-[#C8FF00]"
                    >
                      {formatDzd(discountedSubtotalDzd)}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#94A3B8]">{t.cart.shippingNote}</p>
                </div>

                {/* Proceed to 58-Wilaya COD Checkout */}
                <button
                  type="button"
                  onClick={handleProceedToCheckout}
                  className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#C8FF00] px-5 font-mono text-xs font-extrabold uppercase tracking-wider text-[#090B0E] shadow-[0_0_25px_rgba(200,255,0,0.28)] hover:bg-[#d7ff38] cursor-pointer"
                >
                  <span>{t.cart.checkoutCta}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}