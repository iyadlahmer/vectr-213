import { MapPin, ShieldCheck } from 'lucide-react';
import { VectrLogo } from './VectrLogo';
import { useLocale } from '../context/LocaleContext';

export function Footer() {
  const { t } = useLocale();

  return (
    <footer
      id="footer"
      className="relative bg-[#090B0E] pt-14 pb-10 text-start border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <VectrLogo className="h-9 w-auto" />
            <p className="mt-4 max-w-md text-sm text-[#94A3B8] leading-relaxed">
              {t.footer.tagline}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/[0.09] bg-[#11151C] px-3 py-2 font-mono text-[11px] text-[#00E5FF]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C8FF00]" aria-hidden="true" />
              <span>{t.footer.dispatchHub}</span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-extrabold tracking-widest text-[#C8FF00] uppercase">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#94A3B8]">
              <li>
                <a href="#vault" className="hover:text-[#F3F5F8] transition-colors">
                  {t.nav.drops}
                </a>
              </li>
              <li>
                <a href="#exploded-spec" className="hover:text-[#F3F5F8] transition-colors">
                  {t.nav.explodedSpec}
                </a>
              </li>
              <li>
                <a href="#fit-bundles" className="hover:text-[#F3F5F8] transition-colors">
                  {t.nav.fitBundles}
                </a>
              </li>
              <li>
                <a href="#wilayas" className="hover:text-[#F3F5F8] transition-colors">
                  {t.nav.wilayas}
                </a>
              </li>
            </ul>
          </div>

          {/* COD Verification Protocol Card */}
          <div className="md:col-span-4">
            <div className="rounded-2xl border border-white/[0.1] bg-[#11151C] p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-extrabold text-[#22C55E]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.footer.codPolicyTitle}</span>
              </div>
              <p className="mt-2.5 text-xs text-[#94A3B8] leading-relaxed">
                {t.footer.codPolicyBody}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 font-mono text-[10px] font-bold" dir="ltr">
                <span className="rounded border border-white/[0.1] bg-[#171D27] px-2.5 py-1 text-[#F3F5F8]">
                  YALIDINE EXPRESS
                </span>
                <span className="rounded border border-white/[0.1] bg-[#171D27] px-2.5 py-1 text-[#F3F5F8]">
                  ZR EXPRESS
                </span>
                <span className="rounded border border-[#C8FF00]/40 bg-[#C8FF00]/10 px-2.5 py-1 text-[#C8FF00]">
                  58 WILAYAS DZD
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#94A3B8]">{t.footer.rights}</p>
          <p dir="ltr" className="font-mono text-xs text-[#94A3B8]">
            DZ // +213 550 21 32 13 // COD VAULT
          </p>
        </div>
      </div>
    </footer>
  );
}