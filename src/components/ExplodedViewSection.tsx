import { useEffect, useRef, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import * as Accordion from '@radix-ui/react-accordion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ChevronDown, Cpu, Eye, Sliders } from 'lucide-react';
import { getProductById, formatDzd, type ExplodedLayerSpec } from '../data/products';
import { useLocale } from '../context/LocaleContext';
import { useCart } from '../context/CartContext';

gsap.registerPlugin(ScrollTrigger, useGSAP);

type SpecimenKey = 'tn' | 'shell';

function renderCadPlaneSvg(specimen: SpecimenKey, layerIndex: number) {
  if (specimen === 'tn') {
    switch (layerIndex) {
      case 0:
        // 01. TPU Wave Cage
        return (
          <svg viewBox="0 0 360 110" className="h-24 w-64 sm:w-72" aria-hidden="true">
            <path
              d="M36 86 L46 38 Q95 20 162 42 L208 16 Q236 14 274 52 L324 76 L320 90 Q200 96 36 86 Z"
              fill="#111722"
              fillOpacity="0.82"
              stroke="#C8FF00"
              strokeWidth="2"
            />
            <g stroke="#00E5FF" strokeWidth="4" strokeLinecap="round">
              <path d="M74 78 Q70 48 86 32" />
              <path d="M114 80 Q112 46 130 34" />
              <path d="M156 82 Q158 42 180 24" />
              <path d="M198 84 Q204 42 226 26" />
              <path d="M242 84 Q250 52 268 42" />
            </g>
          </svg>
        );
      case 1:
        // 02. Breathable Gradient Mesh
        return (
          <svg viewBox="0 0 360 110" className="h-24 w-64 sm:w-72" aria-hidden="true">
            <defs>
              <pattern id="cadMesh" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M10 0 L0 10 M0 0 L10 10" stroke="#00E5FF" strokeOpacity="0.28" strokeWidth="1" />
              </pattern>
            </defs>
            <path
              d="M40 84 L52 44 Q112 30 170 46 L212 24 L318 76 L314 88 Q186 94 40 84 Z"
              fill="url(#cadMesh)"
              stroke="#F3F5F8"
              strokeOpacity="0.55"
              strokeWidth="1.8"
            />
            <line x1="214" y1="30" x2="278" y2="62" stroke="#C8FF00" strokeWidth="3" strokeDasharray="6 4" />
          </svg>
        );
      case 2:
        // 03. Tuned Air Heel Pods
        return (
          <svg viewBox="0 0 360 110" className="h-24 w-64 sm:w-72" aria-hidden="true">
            <path
              d="M32 52 Q125 60 202 50 Q272 58 328 50 L332 78 Q254 90 198 78 L166 78 Q94 88 28 76 Z"
              fill="#151C28"
              stroke="#00E5FF"
              strokeWidth="2"
            />
            <rect x="52" y="58" width="66" height="16" rx="8" fill="#090B0E" stroke="#C8FF00" strokeWidth="2" />
            <circle cx="68" cy="66" r="5" fill="#C8FF00" />
            <circle cx="85" cy="66" r="5" fill="#00E5FF" />
            <circle cx="102" cy="66" r="5" fill="#C8FF00" />
            <rect x="234" y="60" width="70" height="14" rx="7" fill="#090B0E" stroke="#00E5FF" strokeWidth="2" />
            <circle cx="252" cy="67" r="4.5" fill="#00E5FF" />
            <circle cx="269" cy="67" r="4.5" fill="#C8FF00" />
            <circle cx="286" cy="67" r="4.5" fill="#00E5FF" />
          </svg>
        );
      default:
        // 04. Whale-Tail Torsion Shank
        return (
          <svg viewBox="0 0 360 110" className="h-24 w-64 sm:w-72" aria-hidden="true">
            <path
              d="M28 66 Q116 74 166 64 L188 52 L212 64 Q276 74 332 62 L334 78 Q272 90 208 78 L188 68 L164 78 Q106 88 26 76 Z"
              fill="#0B0F16"
              stroke="#F3F5F8"
              strokeOpacity="0.45"
              strokeWidth="1.8"
            />
            <path
              d="M162 76 Q188 38 214 76 L198 80 Q188 58 178 80 Z"
              fill="#C8FF00"
              stroke="#00E5FF"
              strokeWidth="1.5"
            />
          </svg>
        );
    }
  }

  // VECTR 3L Stormproof Shell CAD planes
  switch (layerIndex) {
    case 0:
      // 01. 3-Layer Ripstop Membrane
      return (
        <svg viewBox="0 0 360 110" className="h-24 w-64 sm:w-72" aria-hidden="true">
          <defs>
            <pattern id="ripGrid" width="12" height="12" patternUnits="userSpaceOnUse">
              <path d="M12 0 H0 V12" fill="none" stroke="#00E5FF" strokeOpacity="0.32" strokeWidth="1" />
            </pattern>
          </defs>
          <polygon
            points="66,24 294,24 326,84 34,84"
            fill="url(#ripGrid)"
            stroke="#00E5FF"
            strokeWidth="2"
          />
          <path d="M96 42 H264 M84 62 H276" stroke="#C8FF00" strokeOpacity="0.55" strokeDasharray="8 6" />
        </svg>
      );
    case 1:
      // 02. Aquaguard Zipper Array
      return (
        <svg viewBox="0 0 360 110" className="h-24 w-64 sm:w-72" aria-hidden="true">
          <rect x="52" y="28" width="256" height="54" rx="10" fill="#121822" stroke="#F3F5F8" strokeOpacity="0.35" strokeWidth="1.8" />
          <line x1="74" y1="55" x2="286" y2="55" stroke="#090B0E" strokeWidth="8" />
          <line x1="74" y1="55" x2="286" y2="55" stroke="#00E5FF" strokeWidth="2" strokeDasharray="4 4" />
          <rect x="144" y="47" width="24" height="16" rx="3" fill="#C8FF00" />
        </svg>
      );
    case 2:
      // 03. Internal Carry Sling Strap
      return (
        <svg viewBox="0 0 360 110" className="h-24 w-64 sm:w-72" aria-hidden="true">
          <path d="M58 82 L286 26" stroke="#1B2432" strokeWidth="22" strokeLinecap="round" />
          <path d="M58 82 L286 26" stroke="#C8FF00" strokeWidth="2.5" strokeDasharray="10 6" />
          <rect x="156" y="42" width="42" height="24" rx="4" transform="rotate(-14 177 54)" fill="#090B0E" stroke="#00E5FF" strokeWidth="2" />
        </svg>
      );
    default:
      // 04. Die-Cut Storm Cuffs
      return (
        <svg viewBox="0 0 360 110" className="h-24 w-64 sm:w-72" aria-hidden="true">
          <rect x="56" y="36" width="112" height="38" rx="8" fill="#121822" stroke="#C8FF00" strokeWidth="2" />
          <rect x="122" y="45" width="36" height="20" rx="4" fill="#C8FF00" />
          <rect x="192" y="36" width="112" height="38" rx="8" fill="#121822" stroke="#00E5FF" strokeWidth="2" />
          <rect x="202" y="45" width="36" height="20" rx="4" fill="#00E5FF" />
        </svg>
      );
  }
}

export function ExplodedViewSection() {
  const { locale, dir, t } = useLocale();
  const { setQuickViewProduct } = useCart();

  const [specimen, setSpecimen] = useState<SpecimenKey>('tn');
  const [explodePct, setExplodePct] = useState<number>(65);
  const manualOverrideRef = useRef<boolean>(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const product =
    specimen === 'tn'
      ? getProductById('tn-triple-black')!
      : getProductById('vectr-3l-hardshell')!;

  const layers: ExplodedLayerSpec[] = product.explodedLayers ?? [];

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        setExplodePct(100);
      }
    }
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const proxy = { pct: 15 };
        ScrollTrigger.create({
          trigger: stageRef.current,
          start: 'top 78%',
          end: 'bottom 45%',
          scrub: 0.5,
          onUpdate: (self) => {
            if (manualOverrideRef.current) return;
            proxy.pct = Math.round(15 + self.progress * 85);
            setExplodePct(proxy.pct);
          },
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        setExplodePct(100);
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [specimen] }
  );

  const progress = explodePct / 100;

  return (
    <section
      id="exploded-spec"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-white/[0.09] bg-[#0B0F15] py-16 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 blueprint-grid-bg opacity-80" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Specimen Tabs */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="text-start">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#00E5FF] uppercase">
              <Cpu className="h-4 w-4" aria-hidden="true" />
              <span>{t.exploded.eyebrow}</span>
            </p>
            <h2
              className={`mt-2 max-w-full break-words font-display text-[clamp(1.45rem,5.8vw,2.35rem)] font-extrabold uppercase text-[#F3F5F8] ${
                locale === 'ar' ? 'tracking-normal' : 'tracking-[-0.03em]'
              }`}
            >
              {t.exploded.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#94A3B8] sm:text-base">
              {t.exploded.subtitle}
            </p>
          </div>

          <Tabs.Root
            dir={dir}
            value={specimen}
            onValueChange={(val) => {
              manualOverrideRef.current = false;
              setSpecimen(val as SpecimenKey);
            }}
          >
            <Tabs.List
              aria-label="Choose specimen to deconstruct"
              className="inline-flex flex-wrap gap-1.5 rounded-xl border border-white/[0.12] bg-[#11151C] p-1.5"
            >
              <Tabs.Trigger
                value="tn"
                className="rounded-lg px-4 py-2.5 text-xs sm:text-sm font-bold text-[#94A3B8] transition-colors data-[state=active]:bg-[#00E5FF] data-[state=active]:text-[#090B0E] hover:text-[#F3F5F8] data-[state=active]:hover:text-[#090B0E] cursor-pointer"
              >
                {t.exploded.specimenTn}
              </Tabs.Trigger>
              <Tabs.Trigger
                value="shell"
                className="rounded-lg px-4 py-2.5 text-xs sm:text-sm font-bold text-[#94A3B8] transition-colors data-[state=active]:bg-[#00E5FF] data-[state=active]:text-[#090B0E] hover:text-[#F3F5F8] data-[state=active]:hover:text-[#090B0E] cursor-pointer"
              >
                {t.exploded.specimenShell}
              </Tabs.Trigger>
            </Tabs.List>
          </Tabs.Root>
        </div>

        {/* Interactive Scrub Control Console (Visible on md+ Blueprint) */}
        <div className="mt-8 hidden md:flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-white/[0.1] fluted-glass px-6 py-4">
          <div className="flex flex-1 items-center gap-4 min-w-[280px]">
            <label
              htmlFor="explode-range"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#00E5FF] whitespace-nowrap"
            >
              <Sliders className="h-4 w-4 text-[#C8FF00]" aria-hidden="true" />
              <span>{t.exploded.sliderLabel}</span>
            </label>

            <span dir="ltr" className="font-mono text-[11px] text-[#94A3B8]">
              {t.exploded.assembled}
            </span>

            <input
              id="explode-range"
              type="range"
              min={0}
              max={100}
              step={1}
              value={explodePct}
              onChange={(e) => {
                manualOverrideRef.current = true;
                setExplodePct(Number(e.target.value));
              }}
              className="vectr-range flex-1"
            />

            <span
              dir="ltr"
              className="min-w-14 text-end font-mono text-sm font-extrabold tabular-nums text-[#C8FF00]"
            >
              {explodePct}%
            </span>
          </div>

          <div className="flex items-center gap-2">
            {(
              [
                { pct: 0, label: t.exploded.presetAssembled },
                { pct: 50, label: t.exploded.presetHalf },
                { pct: 100, label: t.exploded.presetFull },
              ] as const
            ).map((preset) => (
              <button
                key={preset.pct}
                type="button"
                onClick={() => {
                  manualOverrideRef.current = true;
                  setExplodePct(preset.pct);
                }}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-bold transition-colors cursor-pointer ${
                  Math.abs(explodePct - preset.pct) <= 5
                    ? 'border-[#C8FF00] bg-[#C8FF00] text-[#090B0E]'
                    : 'border-white/[0.12] bg-[#171D27] text-[#94A3B8] hover:text-[#F3F5F8]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* ================= DESKTOP / TABLET INTERACTIVE CAD STAGE (md+) ================= */}
        <div
          ref={stageRef}
          className="mt-6 hidden md:block rounded-2xl border border-[#00E5FF]/25 bg-[#090C12]/90 p-8 shadow-[0_0_50px_rgba(0,229,255,0.06)]"
        >
          {/* Specimen Meta Bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <div className="flex items-center gap-3">
              <span
                dir="ltr"
                className="rounded border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-2.5 py-1 font-mono text-xs font-bold text-[#00E5FF]"
              >
                {product.sku}
              </span>
              <span className="font-bold text-sm text-[#F3F5F8]">
                {product.nameLocalized[locale]}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span dir="ltr" className="font-mono text-base font-extrabold tabular-nums text-[#C8FF00]">
                {formatDzd(product.priceDzd)}
              </span>
              <button
                type="button"
                onClick={() => setQuickViewProduct(product)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8FF00]/50 bg-[#171D27] px-3.5 py-1.5 font-mono text-xs font-bold text-[#C8FF00] hover:bg-[#C8FF00] hover:text-[#090B0E] transition-colors cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.exploded.shopSpecimen}</span>
              </button>
            </div>
          </div>

          {/* 3-Column Logical Blueprint Arena: Start Callouts | Center Exploding Stack | End Callouts */}
          <div className="relative mt-6 grid min-h-[450px] grid-cols-12 items-center gap-4">
            {/* Start Side Callout Cards (Layers 01 & 03) */}
            <div className="col-span-4 flex flex-col justify-around gap-8 py-4">
              {layers
                .filter((l) => l.pinSide === 'start')
                .map((layer) => (
                  <div
                    key={layer.code}
                    style={{
                      opacity: 0.4 + progress * 0.6,
                      transform: `translate3d(0, ${(layer.spreadY - layer.baseY) * progress * 0.18}px, 0)`,
                    }}
                    className="relative rounded-xl border border-[#00E5FF]/35 bg-[#11151C]/95 p-4 text-start shadow-lg transition-opacity"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        dir="ltr"
                        className="font-mono text-[11px] font-bold tracking-wider text-[#00E5FF]"
                      >
                        {layer.telemetry}
                      </span>
                      <span className="h-2.5 w-2.5 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-1.5 text-sm font-extrabold text-[#F3F5F8]">
                      {layer.title[locale]}
                    </h3>
                    <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
                      {layer.description[locale]}
                    </p>
                  </div>
                ))}
            </div>

            {/* Center Vertical CAD Alignment Axis & 4 Floating Vector Planes */}
            <div className="relative col-span-4 flex h-[430px] items-center justify-center">
              {/* Vertical Cyan Telemetry Spine */}
              <div
                aria-hidden="true"
                style={{ opacity: 0.2 + progress * 0.7 }}
                className="pointer-events-none absolute inset-y-6 w-[2px] bg-gradient-to-b from-transparent via-[#00E5FF] to-transparent"
              />

              {layers.map((layer, index) => {
                const currentY =
                  layer.baseY * 0.22 + (layer.spreadY - layer.baseY * 0.22) * progress;
                return (
                  <div
                    key={layer.code}
                    style={{
                      transform: `translate3d(0, ${currentY}px, 0)`,
                      zIndex: 40 - index * 5,
                    }}
                    className="absolute flex items-center justify-center will-change-transform"
                  >
                    {/* Cyan Callout Leader Pin */}
                    <div
                      aria-hidden="true"
                      style={{ opacity: 0.15 + progress * 0.85 }}
                      className={`pointer-events-none absolute top-1/2 hidden lg:flex items-center ${
                        layer.pinSide === 'start'
                          ? 'end-full me-1'
                          : 'start-full ms-1'
                      }`}
                    >
                      <span className="h-2 w-2 rounded-full bg-[#00E5FF]" />
                      <span className="h-[1.5px] w-10 bg-[#00E5FF]/75" />
                    </div>

                    {/* CAD Layer Plate */}
                    <div className="rounded-xl border border-[#00E5FF]/30 bg-[#11151C]/88 px-3 py-1.5 shadow-[0_14px_30px_rgba(0,0,0,0.65)] backdrop-blur-xs">
                      <div className="flex items-center justify-between gap-3 px-1">
                        <span dir="ltr" className="font-mono text-[10px] font-extrabold text-[#C8FF00]">
                          LAYER // {layer.code}
                        </span>
                        <span dir="ltr" className="font-mono text-[9px] text-[#00E5FF]">
                          ΔY {Math.round(currentY)}px
                        </span>
                      </div>
                      {renderCadPlaneSvg(specimen, index)}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* End Side Callout Cards (Layers 02 & 04) */}
            <div className="col-span-4 flex flex-col justify-around gap-8 py-4">
              {layers
                .filter((l) => l.pinSide === 'end')
                .map((layer) => (
                  <div
                    key={layer.code}
                    style={{
                      opacity: 0.4 + progress * 0.6,
                      transform: `translate3d(0, ${(layer.spreadY - layer.baseY) * progress * 0.18}px, 0)`,
                    }}
                    className="relative rounded-xl border border-[#00E5FF]/35 bg-[#11151C]/95 p-4 text-start shadow-lg transition-opacity"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" aria-hidden="true" />
                      <span
                        dir="ltr"
                        className="font-mono text-[11px] font-bold tracking-wider text-[#00E5FF]"
                      >
                        {layer.telemetry}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-extrabold text-[#F3F5F8]">
                      {layer.title[locale]}
                    </h3>
                    <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
                      {layer.description[locale]}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* ================= MOBILE STACKED ACCORDION FALLBACK (< 768px) ================= */}
        <div className="mt-6 md:hidden rounded-2xl border border-[#00E5FF]/30 bg-[#11151C] p-4">
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
            <div className="text-start">
              <p dir="ltr" className="font-mono text-[11px] text-[#00E5FF]">
                {product.sku}
              </p>
              <p className="text-sm font-bold text-[#F3F5F8]">{product.nameLocalized[locale]}</p>
            </div>
            <button
              type="button"
              onClick={() => setQuickViewProduct(product)}
              className="rounded-lg bg-[#C8FF00] px-3 py-1.5 font-mono text-xs font-extrabold text-[#090B0E] cursor-pointer"
            >
              {formatDzd(product.priceDzd)}
            </button>
          </div>

          <p className="mt-3 text-start text-xs text-[#94A3B8]">
            {t.exploded.mobileAccordionHint}
          </p>

          <Accordion.Root
            type="multiple"
            defaultValue={['01', '02']}
            className="mt-3 space-y-2.5"
          >
            {layers.map((layer, index) => (
              <Accordion.Item
                key={layer.code}
                value={layer.code}
                className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#171D27]"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center justify-between gap-3 px-4 py-3.5 text-start text-sm font-bold text-[#F3F5F8] cursor-pointer">
                    <span className="inline-flex items-center gap-2.5">
                      <span className="h-2 w-2 rounded-full bg-[#00E5FF]" aria-hidden="true" />
                      <span>{layer.title[locale]}</span>
                    </span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-[#00E5FF] transition-transform duration-200 group-data-[state=open]:rotate-180"
                      aria-hidden="true"
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="border-t border-white/[0.08] bg-[#090B0E]/65 px-4 py-3 text-start">
                  <div className="flex justify-center py-1">
                    {renderCadPlaneSvg(specimen, index)}
                  </div>
                  <p dir="ltr" className="mt-1 font-mono text-[11px] font-bold text-[#00E5FF]">
                    {layer.telemetry}
                  </p>
                  <p className="mt-1 text-xs text-[#94A3B8]">{layer.description[locale]}</p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  );
}