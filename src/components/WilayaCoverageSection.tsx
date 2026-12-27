import * as Select from '@radix-ui/react-select';
import { Building2, Check, ChevronDown, Clock, Home, RefreshCw, ShieldCheck, Wallet } from 'lucide-react';
import { WILAYAS_58, getWilayaByCode } from '../data/wilayas';
import { formatDzd } from '../data/products';
import { useLocale } from '../context/LocaleContext';
import { useCart } from '../context/CartContext';

export function WilayaCoverageSection() {
  const { locale, dir, t } = useLocale();
  const { selectedWilayaCode, setSelectedWilayaCode } = useCart();

  const activeWilaya = getWilayaByCode(selectedWilayaCode);

  return (
    <section
      id="wilayas"
      className="relative w-full max-w-full overflow-x-clip border-b border-white/[0.09] bg-[#11151C] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Copy & Trust Guarantees */}
          <div className="min-w-0 max-w-full lg:col-span-6 text-start">
            <p className="font-mono text-xs font-bold tracking-widest text-[#00E5FF] uppercase">
              {t.wilayaSection.eyebrow}
            </p>
            <h2
              className={`mt-2 max-w-full break-words font-display text-[clamp(1.4rem,5.6vw,2.35rem)] font-extrabold uppercase text-[#F3F5F8] ${
                locale === 'ar' ? 'tracking-normal' : 'tracking-[-0.03em]'
              }`}
            >
              {t.wilayaSection.title}
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8] sm:text-base">
              {t.wilayaSection.subtitle}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div className="rounded-xl border border-white/[0.08] bg-[#171D27] p-4">
                <ShieldCheck className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
                <h3 className="mt-2.5 text-xs font-extrabold uppercase text-[#F3F5F8]">
                  {t.wilayaSection.guarantee1Title}
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">{t.wilayaSection.guarantee1Desc}</p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#171D27] p-4">
                <RefreshCw className="h-5 w-5 text-[#00E5FF]" aria-hidden="true" />
                <h3 className="mt-2.5 text-xs font-extrabold uppercase text-[#F3F5F8]">
                  {t.wilayaSection.guarantee2Title}
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">{t.wilayaSection.guarantee2Desc}</p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#171D27] p-4">
                <Wallet className="h-5 w-5 text-[#C8FF00]" aria-hidden="true" />
                <h3 className="mt-2.5 text-xs font-extrabold uppercase text-[#F3F5F8]">
                  {t.wilayaSection.guarantee3Title}
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">{t.wilayaSection.guarantee3Desc}</p>
              </div>
            </div>
          </div>

          {/* Live 58-Wilaya COD Tariff Simulator */}
          <div className="min-w-0 max-w-full lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.12] bg-[#090B0E] p-5 sm:p-7 shadow-2xl text-start">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="font-mono text-xs font-bold text-[#C8FF00] uppercase">
                  {t.wilayaSection.selectWilayaLabel}
                </label>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-3 py-1 font-mono text-[11px] font-bold text-[#00E5FF]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.wilayaSection.etaLabel}:</span>
                  <span dir="ltr">{activeWilaya.etaHours}</span>
                </span>
              </div>

              <div className="mt-3">
                <Select.Root
                  dir={dir}
                  value={selectedWilayaCode}
                  onValueChange={setSelectedWilayaCode}
                >
                  <Select.Trigger
                    aria-label={t.wilayaSection.selectWilayaLabel}
                    className="flex h-12 w-full items-center justify-between rounded-xl border border-white/[0.15] bg-[#171D27] px-4 text-sm font-bold text-[#F3F5F8] hover:border-[#C8FF00] cursor-pointer"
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
                      className="z-[80] max-h-72 w-[var(--radix-select-trigger-width)] overflow-y-auto rounded-xl border border-white/[0.15] fluted-glass p-1.5 shadow-2xl"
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

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="rounded-xl border border-[#C8FF00]/35 bg-[#11151C] p-4">
                  <div className="flex items-center justify-between">
                    <Building2 className="h-5 w-5 text-[#C8FF00]" aria-hidden="true" />
                    <span
                      dir="ltr"
                      className="font-mono text-lg font-extrabold tabular-nums text-[#C8FF00]"
                    >
                      {formatDzd(activeWilaya.stopDeskDzd)}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-[#F3F5F8]">
                    {t.wilayaSection.stopDeskTitle}
                  </h3>
                  <p className="mt-1 text-xs text-[#94A3B8]">{t.wilayaSection.stopDeskDesc}</p>
                </div>

                <div className="rounded-xl border border-[#00E5FF]/35 bg-[#11151C] p-4">
                  <div className="flex items-center justify-between">
                    <Home className="h-5 w-5 text-[#00E5FF]" aria-hidden="true" />
                    <span
                      dir="ltr"
                      className="font-mono text-lg font-extrabold tabular-nums text-[#00E5FF]"
                    >
                      {formatDzd(activeWilaya.homeDeliveryDzd)}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-[#F3F5F8]">
                    {t.wilayaSection.homeDeliveryTitle}
                  </h3>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    {t.wilayaSection.homeDeliveryDesc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}