import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { CheckCircle2, MapPin, PackageCheck } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface KpiMetric {
  id: string;
  target: number;
  suffix: string;
  srFinal: string;
  initialDisplay: string;
  formatValue: (val: number, suffix: string) => string;
}

const KPI_METRICS: KpiMetric[] = [
  {
    id: 'wilayas',
    target: 58,
    suffix: '',
    srFinal: '58',
    initialDisplay: '58',
    formatValue: (v) => `${Math.round(v)}`,
  },
  {
    id: 'fits',
    target: 1450,
    suffix: '+',
    srFinal: '1,450+',
    initialDisplay: '1,450+',
    formatValue: (v, s) => `${Math.round(v).toLocaleString('en-US')}${s}`,
  },
  {
    id: 'legit',
    target: 100,
    suffix: '%',
    srFinal: '100%',
    initialDisplay: '100%',
    formatValue: (v, s) => `${Math.round(v)}${s}`,
  },
];

export function KpiTelemetryStrip() {
  const { t } = useLocale();
  const stripRef = useRef<HTMLElement | null>(null);
  const numRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        KPI_METRICS.forEach((metric, index) => {
          const el = numRefs.current[index];
          if (!el) return;
          const proxy = { value: 0 };
          el.textContent = metric.formatValue(0, metric.suffix);

          gsap.to(proxy, {
            value: metric.target,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: stripRef.current,
              start: 'top 88%',
              once: true,
            },
            onUpdate: () => {
              if (numRefs.current[index]) {
                numRefs.current[index]!.textContent = metric.formatValue(
                  proxy.value,
                  metric.suffix
                );
              }
            },
          });
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        KPI_METRICS.forEach((metric, index) => {
          const el = numRefs.current[index];
          if (el) el.textContent = metric.srFinal;
        });
      });

      return () => mm.revert();
    },
    { scope: stripRef }
  );

  const meta = [
    {
      label: t.kpi.wilayasLabel,
      sub: t.kpi.wilayasSub,
      icon: MapPin,
      accent: 'text-[#C8FF00]',
    },
    {
      label: t.kpi.fitsLabel,
      sub: t.kpi.fitsSub,
      icon: PackageCheck,
      accent: 'text-[#00E5FF]',
    },
    {
      label: t.kpi.legitLabel,
      sub: t.kpi.legitSub,
      icon: CheckCircle2,
      accent: 'text-[#22C55E]',
    },
  ];

  return (
    <section
      ref={stripRef}
      aria-label="Vault Delivery Telemetry"
      className="border-b border-white/[0.09] bg-[#11151C]"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {KPI_METRICS.map((metric, idx) => {
            const info = meta[idx];
            const Icon = info.icon;
            return (
              <div
                key={metric.id}
                className="flex items-start gap-4 rounded-xl border border-white/[0.08] bg-[#171D27]/65 p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#090B0E]">
                  <Icon className={`h-5 w-5 ${info.accent}`} aria-hidden="true" />
                </div>
                <div className="min-w-0 text-start">
                  <div className="flex items-baseline gap-2">
                    <span className="sr-only">{metric.srFinal}</span>
                    <span
                      ref={(node) => {
                        numRefs.current[idx] = node;
                      }}
                      aria-hidden="true"
                      dir="ltr"
                      className="font-mono text-3xl font-extrabold tabular-nums text-[#F3F5F8] sm:text-4xl"
                    >
                      {metric.initialDisplay}
                    </span>
                    <span className="text-sm font-bold uppercase text-[#C8FF00]">
                      {info.label}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#94A3B8]">{info.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
