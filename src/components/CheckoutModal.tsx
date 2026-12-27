import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import * as Select from '@radix-ui/react-select';
import {
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Home,
  MessageCircle,
  ShieldCheck,
  Tag,
  X,
} from 'lucide-react';
import { WILAYAS_58, getWilayaByCode } from '../data/wilayas';
import { formatDzd } from '../data/products';
import { useLocale } from '../context/LocaleContext';
import { useCart, type ResolvedCartLine } from '../context/CartContext';

type DeliveryMode = 'stop-desk' | 'home';

interface OrderReceiptSnapshot {
  trackingId: string;
  customerName: string;
  phone: string;
  wilayaCode: string;
  wilayaDisplay: string;
  addressNote: string;
  deliveryMode: DeliveryMode;
  lines: ResolvedCartLine[];
  subtotalDzd: number;
  promoCode: string | null;
  promoDiscountDzd: number;
  shippingDzd: number;
  totalCodDzd: number;
}

const WHATSAPP_DISPATCH_NUMBER = '213550213213';

function normalizeAlgerianPhone(raw: string): string {
  return raw.replace(/[\s\-().]/g, '');
}

function isValidAlgerianMobile(raw: string): boolean {
  return /^(05|06|07)\d{8}$/.test(normalizeAlgerianPhone(raw));
}

function generateTrackingId(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `#V213-${digits}`;
}

export function CheckoutModal() {
  const { locale, dir, t } = useLocale();
  const {
    lines,
    subtotalDzd,
    appliedPromoCode,
    promoDiscountDzd,
    discountedSubtotalDzd,
    isCheckoutOpen,
    setIsCheckoutOpen,
    selectedWilayaCode,
    setSelectedWilayaCode,
    applyPromo,
    removePromo,
    clearCart,
  } = useCart();

  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [addressNote, setAddressNote] = useState<string>('');
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('stop-desk');
  const [promoInput, setPromoInput] = useState<string>('');
  const [promoInvalid, setPromoInvalid] = useState<boolean>(false);

  const [nameError, setNameError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const [receipt, setReceipt] = useState<OrderReceiptSnapshot | null>(null);
  const [copiedId, setCopiedId] = useState<boolean>(false);

  const activeWilaya = getWilayaByCode(selectedWilayaCode);
  const shippingDzd =
    deliveryMode === 'stop-desk' ? activeWilaya.stopDeskDzd : activeWilaya.homeDeliveryDzd;
  const totalCodDzd = lines.length > 0 ? discountedSubtotalDzd + shippingDzd : 0;

  const validateFields = (): boolean => {
    let ok = true;
    if (fullName.trim().length < 2) {
      setNameError(t.checkout.errors.nameRequired);
      ok = false;
    } else {
      setNameError(null);
    }

    if (!isValidAlgerianMobile(phone)) {
      setPhoneError(t.checkout.errors.phoneInvalid);
      ok = false;
    } else {
      setPhoneError(null);
    }

    if (lines.length === 0) ok = false;
    return ok;
  };

  const buildWhatsAppUrl = (params: {
    tracking?: string;
    customerName: string;
    phone: string;
    wilayaLabel: string;
    address: string;
    mode: DeliveryMode;
    orderLines: ResolvedCartLine[];
    sub: number;
    promo: string | null;
    discount: number;
    ship: number;
    total: number;
  }): string => {
    const modeLabel =
      params.mode === 'stop-desk' ? 'Stop-Desk Yalidine / ZR' : 'Home Delivery';
    const itemSummary = params.orderLines
      .map(
        (l) =>
          `• ${l.quantity}x ${l.title.en} [${l.sizeSummary}] — ${formatDzd(l.lineTotalDzd)}`
      )
      .join('\n');

    const linesText = [
      `VECTR // 213 — COD ORDER${params.tracking ? ` (${params.tracking})` : ''}`,
      '-----------------------------',
      `Name: ${params.customerName}`,
      `Phone: ${normalizeAlgerianPhone(params.phone)}`,
      `Wilaya: ${params.wilayaLabel}`,
      params.address ? `Address / Desk: ${params.address}` : null,
      `Delivery: ${modeLabel}`,
      '-----------------------------',
      itemSummary,
      '-----------------------------',
      `Subtotal: ${formatDzd(params.sub)}`,
      params.promo && params.discount > 0
        ? `Promo (${params.promo}): -${formatDzd(params.discount)}`
        : null,
      `Shipping: ${formatDzd(params.ship)}`,
      `TOTAL COD DUE: ${formatDzd(params.total)}`,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${WHATSAPP_DISPATCH_NUMBER}?text=${encodeURIComponent(linesText)}`;
  };

  const handleConfirmCodOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateFields()) return;

    const trackingId = generateTrackingId();
    const wilayaDisplay = `${activeWilaya.code} — ${
      locale === 'ar' ? activeWilaya.nameAr : activeWilaya.nameLat
    }`;

    const snap: OrderReceiptSnapshot = {
      trackingId,
      customerName: fullName.trim(),
      phone: normalizeAlgerianPhone(phone),
      wilayaCode: activeWilaya.code,
      wilayaDisplay,
      addressNote: addressNote.trim(),
      deliveryMode,
      lines: [...lines],
      subtotalDzd,
      promoCode: appliedPromoCode,
      promoDiscountDzd,
      shippingDzd,
      totalCodDzd,
    };

    setReceipt(snap);
    clearCart();
  };

  const handleSendWhatsAppOrder = () => {
    if (!validateFields()) return;
    const wilayaLabel = `${activeWilaya.code} ${activeWilaya.nameLat}`;
    const url = buildWhatsAppUrl({
      customerName: fullName.trim(),
      phone,
      wilayaLabel,
      address: addressNote.trim(),
      mode: deliveryMode,
      orderLines: lines,
      sub: subtotalDzd,
      promo: appliedPromoCode,
      discount: promoDiscountDzd,
      ship: shippingDzd,
      total: totalCodDzd,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyTracking = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 1600);
    } catch {
      // clipboard fallback ignored
    }
  };

  const handleModalOpenChange = (open: boolean) => {
    setIsCheckoutOpen(open);
    if (!open) {
      setReceipt(null);
      setNameError(null);
      setPhoneError(null);
    }
  };
  return (
    <Dialog.Root open={isCheckoutOpen} onOpenChange={handleModalOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/82 backdrop-blur-xs" />
        <Dialog.Content className="fixed inset-x-3 sm:inset-x-4 top-1/2 z-[65] mx-auto max-h-[92vh] max-w-3xl -translate-y-1/2 overflow-y-auto rounded-2xl border border-white/[0.14] fluted-glass p-5 sm:p-7 shadow-2xl">
          {receipt ? (
            <div className="text-start">
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.1] pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/40 bg-[#22C55E]/15 px-3 py-1 font-mono text-[11px] font-bold text-[#22C55E]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.checkout.receipt.badge}</span>
                  </span>
                  <Dialog.Title className="mt-2 font-display text-2xl font-extrabold uppercase text-[#F3F5F8]">
                    {t.checkout.receipt.title}
                  </Dialog.Title>
                  <Dialog.Description className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                    {t.checkout.receipt.subtitle}
                  </Dialog.Description>
                </div>

                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close receipt"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] bg-[#171D27] text-[#F3F5F8] cursor-pointer"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </Dialog.Close>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#C8FF00]/50 bg-[#090B0E] p-4">
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-widest text-[#94A3B8] uppercase">
                    {t.checkout.receipt.trackingLabel}
                  </p>
                  <p
                    dir="ltr"
                    className="mt-0.5 font-mono text-2xl font-extrabold tracking-wider text-[#C8FF00]"
                  >
                    {receipt.trackingId}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopyTracking(receipt.trackingId)}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.15] bg-[#171D27] px-3.5 font-mono text-xs font-bold text-[#F3F5F8] hover:border-[#C8FF00] cursor-pointer"
                >
                  {copiedId ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
                      <span>{t.checkout.receipt.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#C8FF00]" aria-hidden="true" />
                      <span>{t.checkout.receipt.copyId}</span>
                    </>
                  )}
                </button>
              </div>

              <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/[0.08] bg-[#11151C] p-3.5">
                  <dt className="font-mono text-[10px] text-[#94A3B8]">
                    {t.checkout.receipt.customerLabel}
                  </dt>
                  <dd className="mt-1 text-xs font-bold text-[#F3F5F8]">
                    {receipt.customerName}
                  </dd>
                  <dd dir="ltr" className="mt-0.5 font-mono text-xs text-[#00E5FF]">
                    {receipt.phone}
                  </dd>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#11151C] p-3.5">
                  <dt className="font-mono text-[10px] text-[#94A3B8]">
                    {t.checkout.receipt.destinationLabel}
                  </dt>
                  <dd className="mt-1 text-xs font-bold text-[#F3F5F8]">
                    {receipt.wilayaDisplay}
                  </dd>
                  {receipt.addressNote ? (
                    <dd className="mt-0.5 truncate text-[11px] text-[#94A3B8]">
                      {receipt.addressNote}
                    </dd>
                  ) : null}
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#11151C] p-3.5">
                  <dt className="font-mono text-[10px] text-[#94A3B8]">
                    {t.checkout.receipt.deliveryModeLabel}
                  </dt>
                  <dd className="mt-1 text-xs font-bold text-[#F3F5F8]">
                    {receipt.deliveryMode === 'stop-desk'
                      ? t.checkout.stopDeskOption
                      : t.checkout.homeOption}
                  </dd>
                  <dd dir="ltr" className="mt-0.5 font-mono text-xs text-[#94A3B8]">
                    {formatDzd(receipt.shippingDzd)}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 space-y-2 rounded-xl border border-white/[0.08] bg-[#090B0E]/80 p-4">
                {receipt.lines.map((line) => (
                  <div
                    key={line.key}
                    className="flex items-center justify-between gap-2 text-xs text-[#F3F5F8]"
                  >
                    <span className="truncate">
                      <span dir="ltr" className="font-mono text-[#C8FF00]">
                        {line.quantity}x
                      </span>{' '}
                      {line.title[locale]}{' '}
                      <span dir="ltr" className="font-mono text-[#94A3B8]">
                        ({line.sizeSummary})
                      </span>
                    </span>
                    <span dir="ltr" className="shrink-0 font-mono font-bold tabular-nums">
                      {formatDzd(line.lineTotalDzd)}
                    </span>
                  </div>
                ))}

                <div className="mt-3 flex items-baseline justify-between border-t border-white/[0.1] pt-3">
                  <span className="font-mono text-xs font-bold text-[#94A3B8] uppercase">
                    {t.checkout.receipt.amountDueLabel}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono text-2xl font-extrabold tabular-nums text-[#C8FF00]"
                  >
                    {formatDzd(receipt.totalCodDzd)}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={buildWhatsAppUrl({
                    tracking: receipt.trackingId,
                    customerName: receipt.customerName,
                    phone: receipt.phone,
                    wilayaLabel: receipt.wilayaDisplay,
                    address: receipt.addressNote,
                    mode: receipt.deliveryMode,
                    orderLines: receipt.lines,
                    sub: receipt.subtotalDzd,
                    promo: receipt.promoCode,
                    discount: receipt.promoDiscountDzd,
                    ship: receipt.shippingDzd,
                    total: receipt.totalCodDzd,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#22C55E]/50 bg-[#22C55E]/15 px-4 font-mono text-xs font-extrabold uppercase text-[#22C55E] hover:bg-[#22C55E] hover:text-[#090B0E] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.checkout.receipt.whatsappFollowup}</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleModalOpenChange(false)}
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-[#C8FF00] px-4 font-mono text-xs font-extrabold uppercase text-[#090B0E] hover:bg-[#d7ff38] cursor-pointer"
                >
                  {t.checkout.receipt.doneCta}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConfirmCodOrder} noValidate className="text-start">
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.1] pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#C8FF00] uppercase">
                    <ShieldCheck className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                    <span>COD // 58 WILAYAS</span>
                  </span>
                  <Dialog.Title className="mt-1 font-display text-xl font-extrabold uppercase text-[#F3F5F8] sm:text-2xl">
                    {t.checkout.title}
                  </Dialog.Title>
                  <Dialog.Description className="mt-1 text-xs text-[#94A3B8]">
                    {t.checkout.subtitle}
                  </Dialog.Description>
                </div>

                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close checkout"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] bg-[#171D27] text-[#F3F5F8] hover:border-[#C8FF00] cursor-pointer"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </Dialog.Close>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  <div>
                    <label
                      htmlFor="cod-fullname"
                      className="block text-xs font-bold text-[#F3F5F8]"
                    >
                      {t.checkout.fullNameLabel} *
                    </label>
                    <input
                      id="cod-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (nameError) setNameError(null);
                      }}
                      placeholder={t.checkout.fullNamePlaceholder}
                      aria-invalid={Boolean(nameError)}
                      className={`mt-1.5 h-11 w-full rounded-xl border bg-[#171D27] px-3.5 text-sm text-[#F3F5F8] placeholder:text-[#94A3B8]/60 ${
                        nameError ? 'border-red-400' : 'border-white/[0.14]'
                      }`}
                    />
                    {nameError ? (
                      <p className="mt-1 text-xs font-medium text-red-400">{nameError}</p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="cod-phone"
                      className="block text-xs font-bold text-[#F3F5F8]"
                    >
                      {t.checkout.phoneLabel} *
                    </label>
                    <input
                      id="cod-phone"
                      type="tel"
                      inputMode="numeric"
                      dir="ltr"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (phoneError) setPhoneError(null);
                      }}
                      placeholder={t.checkout.phonePlaceholder}
                      aria-invalid={Boolean(phoneError)}
                      className={`mt-1.5 h-11 w-full rounded-xl border bg-[#171D27] px-3.5 font-mono text-sm tabular-nums text-[#F3F5F8] text-start placeholder:text-[#94A3B8]/60 ${
                        phoneError ? 'border-red-400' : 'border-white/[0.14]'
                      }`}
                    />
                    {phoneError ? (
                      <p className="mt-1 text-xs font-medium text-red-400">{phoneError}</p>
                    ) : null}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#F3F5F8]">
                      {t.checkout.wilayaLabel} *
                    </label>
                    <div className="mt-1.5">
                      <Select.Root
                        dir={dir}
                        value={selectedWilayaCode}
                        onValueChange={setSelectedWilayaCode}
                      >
                        <Select.Trigger
                          aria-label={t.checkout.wilayaLabel}
                          className="flex h-11 w-full items-center justify-between rounded-xl border border-white/[0.14] bg-[#171D27] px-3.5 text-sm font-bold text-[#F3F5F8] hover:border-[#C8FF00]/60 cursor-pointer"
                        >
                          <Select.Value />
                          <Select.Icon>
                            <ChevronDown className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                          </Select.Icon>
                        </Select.Trigger>
                        <Select.Portal>
                          <Select.Content
                            position="popper"
                            sideOffset={6}
                            className="z-[80] max-h-68 w-[var(--radix-select-trigger-width)] overflow-y-auto rounded-xl border border-white/[0.15] fluted-glass p-1.5 shadow-2xl"
                          >
                            <Select.Viewport>
                              {WILAYAS_58.map((w) => (
                                <Select.Item
                                  key={w.code}
                                  value={w.code}
                                  className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold text-[#F3F5F8] outline-none data-[highlighted]:bg-white/[0.08] data-[state=checked]:bg-[#C8FF00] data-[state=checked]:text-[#090B0E] data-[state=checked]:font-bold cursor-pointer"
                                >
                                  <Select.ItemText>
                                    <span dir="ltr" className="font-mono">
                                      {w.code}
                                    </span>{' '}
                                    — {locale === 'ar' ? w.nameAr : w.nameLat}
                                  </Select.ItemText>
                                  <Select.ItemIndicator>
                                    <Check className="h-4 w-4" aria-hidden="true" />
                                  </Select.ItemIndicator>
                                </Select.Item>
                              ))}
                            </Select.Viewport>
                          </Select.Content>
                        </Select.Portal>
                      </Select.Root>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cod-address"
                      className="block text-xs font-bold text-[#F3F5F8]"
                    >
                      {t.checkout.addressLabel}
                    </label>
                    <input
                      id="cod-address"
                      type="text"
                      value={addressNote}
                      onChange={(e) => setAddressNote(e.target.value)}
                      placeholder={t.checkout.addressPlaceholder}
                      className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.14] bg-[#171D27] px-3.5 text-sm text-[#F3F5F8] placeholder:text-[#94A3B8]/60"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-[#F3F5F8]">
                      {t.checkout.deliveryMethodLabel}
                    </span>
                    <div
                      role="radiogroup"
                      aria-label={t.checkout.deliveryMethodLabel}
                      className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                    >
                      <button
                        type="button"
                        role="radio"
                        aria-checked={deliveryMode === 'stop-desk'}
                        onClick={() => setDeliveryMode('stop-desk')}
                        className={`flex flex-col justify-between rounded-xl border p-3.5 text-start transition-colors cursor-pointer ${
                          deliveryMode === 'stop-desk'
                            ? 'border-[#C8FF00] bg-[#C8FF00]/10'
                            : 'border-white/[0.12] bg-[#11151C] hover:border-white/[0.25]'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <Building2 className="h-4 w-4 text-[#C8FF00]" aria-hidden="true" />
                          <span
                            dir="ltr"
                            className="font-mono text-sm font-extrabold tabular-nums text-[#C8FF00]"
                          >
                            {formatDzd(activeWilaya.stopDeskDzd)}
                          </span>
                        </div>
                        <p className="mt-2 text-xs font-bold text-[#F3F5F8]">
                          {t.checkout.stopDeskOption}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#94A3B8]">
                          {t.checkout.stopDeskSub}
                        </p>
                      </button>

                      <button
                        type="button"
                        role="radio"
                        aria-checked={deliveryMode === 'home'}
                        onClick={() => setDeliveryMode('home')}
                        className={`flex flex-col justify-between rounded-xl border p-3.5 text-start transition-colors cursor-pointer ${
                          deliveryMode === 'home'
                            ? 'border-[#00E5FF] bg-[#00E5FF]/10'
                            : 'border-white/[0.12] bg-[#11151C] hover:border-white/[0.25]'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <Home className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                          <span
                            dir="ltr"
                            className="font-mono text-sm font-extrabold tabular-nums text-[#00E5FF]"
                          >
                            {formatDzd(activeWilaya.homeDeliveryDzd)}
                          </span>
                        </div>
                        <p className="mt-2 text-xs font-bold text-[#F3F5F8]">
                          {t.checkout.homeOption}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#94A3B8]">{t.checkout.homeSub}</p>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-white/[0.1] bg-[#090B0E]/90 p-4 sm:p-5 lg:col-span-5">
                  <div>
                    <h3 className="font-mono text-xs font-extrabold tracking-wider text-[#00E5FF] uppercase">
                      {t.checkout.summaryTitle}
                    </h3>

                    <div className="mt-3 max-h-44 space-y-2 overflow-y-auto pe-1">
                      {lines.map((line) => (
                        <div
                          key={line.key}
                          className="flex items-start justify-between gap-2 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#F3F5F8]">
                              <span dir="ltr" className="font-mono text-[#C8FF00]">
                                {line.quantity}x
                              </span>{' '}
                              {line.title[locale]}
                            </p>
                            <p dir="ltr" className="font-mono text-[10px] text-[#94A3B8]">
                              {line.sizeSummary}
                            </p>
                          </div>
                          <span
                            dir="ltr"
                            className="shrink-0 font-mono font-bold tabular-nums text-[#F3F5F8]"
                          >
                            {formatDzd(line.lineTotalDzd)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 border-t border-white/[0.08] pt-3">
                      {appliedPromoCode ? (
                        <div className="flex items-center justify-between rounded-lg border border-[#22C55E]/35 bg-[#22C55E]/10 px-3 py-1.5 text-[11px]">
                          <span className="font-mono font-bold text-[#22C55E]">
                            {t.cart.promoApplied}
                          </span>
                          <button
                            type="button"
                            onClick={removePromo}
                            className="font-mono text-[#94A3B8] underline hover:text-[#F3F5F8] cursor-pointer"
                          >
                            {t.cart.promoRemove}
                          </button>
                        </div>
                      ) : (
                        <div className="flex gap-1.5">
                          <div className="relative flex-1">
                            <Tag
                              className="pointer-events-none absolute top-1/2 start-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]"
                              aria-hidden="true"
                            />
                            <input
                              type="text"
                              dir="ltr"
                              value={promoInput}
                              onChange={(e) => {
                                setPromoInput(e.target.value);
                                if (promoInvalid) setPromoInvalid(false);
                              }}
                              placeholder="DZ213"
                              aria-label={t.cart.promoPlaceholder}
                              className="h-9 w-full rounded-lg border border-white/[0.12] bg-[#171D27] ps-8 pe-2 font-mono text-xs text-[#F3F5F8]"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const ok = applyPromo(promoInput || 'DZ213');
                              setPromoInvalid(!ok);
                              if (ok) setPromoInput('');
                            }}
                            className="h-9 rounded-lg border border-[#C8FF00]/40 bg-[#171D27] px-3 font-mono text-[11px] font-bold text-[#C8FF00] hover:bg-[#C8FF00] hover:text-[#090B0E] cursor-pointer"
                          >
                            {t.cart.promoApply}
                          </button>
                        </div>
                      )}
                      {promoInvalid ? (
                        <p className="mt-1 font-mono text-[10px] text-amber-400">
                          {t.cart.promoInvalid}
                        </p>
                      ) : null}
                    </div>

                    <div className="mt-4 space-y-2 border-t border-white/[0.08] pt-3 text-xs">
                      <div className="flex items-center justify-between text-[#94A3B8]">
                        <span>{t.cart.subtotal}</span>
                        <span
                          dir="ltr"
                          className="font-mono font-bold tabular-nums text-[#F3F5F8]"
                        >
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

                      <div className="flex items-center justify-between text-[#94A3B8]">
                        <span>
                          {t.checkout.shippingLabel} (
                          <span dir="ltr">{activeWilaya.code}</span>)
                        </span>
                        <span
                          dir="ltr"
                          className="font-mono font-bold tabular-nums text-[#F3F5F8]"
                        >
                          +{formatDzd(shippingDzd)}
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between border-t border-white/[0.12] pt-2.5">
                        <span className="text-sm font-extrabold text-[#F3F5F8]">
                          {t.checkout.totalCodLabel}
                        </span>
                        <span
                          dir="ltr"
                          className="font-mono text-2xl font-extrabold tabular-nums text-[#C8FF00]"
                        >
                          {formatDzd(totalCodDzd)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    <button
                      type="submit"
                      disabled={lines.length === 0}
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#C8FF00] px-4 font-mono text-xs font-extrabold uppercase tracking-wider text-[#090B0E] shadow-[0_0_24px_rgba(200,255,0,0.28)] hover:bg-[#d7ff38] disabled:opacity-40 cursor-pointer"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>{t.checkout.confirmCodCta}</span>
                    </button>

                    <button
                      type="button"
                      disabled={lines.length === 0}
                      onClick={handleSendWhatsAppOrder}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#22C55E]/50 bg-[#22C55E]/12 px-4 font-mono text-xs font-extrabold uppercase tracking-wider text-[#22C55E] hover:bg-[#22C55E] hover:text-[#090B0E] transition-colors disabled:opacity-40 cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{t.checkout.whatsappOrderCta}</span>
                    </button>
                  </div>
                </div>
              </div>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}