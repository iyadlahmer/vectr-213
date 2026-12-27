import { useState } from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import * as Dialog from '@radix-ui/react-dialog';
import { Check, ChevronDown, Globe, Menu, ShoppingBag, X } from 'lucide-react';
import { VectrLogo } from './VectrLogo';
import { useLocale } from '../context/LocaleContext';
import { useCart } from '../context/CartContext';
import type { Locale } from '../data/products';

const LOCALE_OPTIONS: { code: Locale; label: string; tag: string }[] = [
  { code: 'en', label: 'English', tag: 'EN' },
  { code: 'fr', label: 'Français', tag: 'FR' },
  { code: 'ar', label: 'العربية', tag: 'AR' },
];

function scrollSectionIntoView(sectionId: string, delayMs = 0) {
  const run = () => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  if (delayMs > 0) {
    window.setTimeout(run, delayMs);
  } else {
    run();
  }
}

export function Header() {
  const { locale, setLocale, t } = useLocale();
  const { totalQuantity, setIsCartOpen, setActiveVaultTab } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleDesktopVaultJump = (tab: 'all' | 'techwear') => {
    setActiveVaultTab(tab);
    scrollSectionIntoView('vault');
  };

  const handleMobileNav = (sectionId: string, tab?: 'all' | 'techwear') => {
    if (tab) setActiveVaultTab(tab);
    setMobileMenuOpen(false);
    // Allow Radix Dialog scroll-lock cleanup before scrolling in mobile WebViews
    scrollSectionIntoView(sectionId, 90);
  };

  return (
    <header className="sticky top-0 z-40 h-16 w-full max-w-full border-b border-white/[0.09] bg-[#090B0E]/88 backdrop-blur-md">
      <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollSectionIntoView('hero');
          }}
          className="min-w-0 shrink-0 rounded-md py-1 focus-visible:ring-2 focus-visible:ring-[#C8FF00]"
        >
          <VectrLogo className="h-6.5 sm:h-8 w-auto shrink-0" />
        </a>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          <button
            type="button"
            onClick={() => handleDesktopVaultJump('all')}
            className="rounded-md px-3.5 py-2 text-sm font-semibold text-[#F3F5F8]/85 transition-colors hover:bg-white/[0.05] hover:text-[#C8FF00] cursor-pointer"
          >
            {t.nav.drops}
          </button>
          <button
            type="button"
            onClick={() => handleDesktopVaultJump('techwear')}
            className="rounded-md px-3.5 py-2 text-sm font-semibold text-[#F3F5F8]/85 transition-colors hover:bg-white/[0.05] hover:text-[#C8FF00] cursor-pointer"
          >
            {t.nav.techwear}
          </button>
          <a
            href="#exploded-spec"
            onClick={(e) => {
              e.preventDefault();
              scrollSectionIntoView('exploded-spec');
            }}
            className="rounded-md px-3.5 py-2 text-sm font-semibold text-[#F3F5F8]/85 transition-colors hover:bg-white/[0.05] hover:text-[#00E5FF]"
          >
            {t.nav.explodedSpec}
          </a>
          <a
            href="#fit-bundles"
            onClick={(e) => {
              e.preventDefault();
              scrollSectionIntoView('fit-bundles');
            }}
            className="rounded-md px-3.5 py-2 text-sm font-semibold text-[#F3F5F8]/85 transition-colors hover:bg-white/[0.05] hover:text-[#C8FF00]"
          >
            {t.nav.fitBundles}
          </a>
          <a
            href="#wilayas"
            onClick={(e) => {
              e.preventDefault();
              scrollSectionIntoView('wilayas');
            }}
            className="rounded-md px-3.5 py-2 text-sm font-semibold text-[#F3F5F8]/85 transition-colors hover:bg-white/[0.05] hover:text-[#C8FF00]"
          >
            {t.nav.wilayas}
          </a>
        </nav>

        {/* Actions: Locale Switcher + Cart Trigger + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2.5">
          {/* Radix Dropdown Locale Switcher (modal={false} avoids WebView body scroll-lock glitches) */}
          <DropdownMenu.Root modal={false}>
            <DropdownMenu.Trigger asChild>
              <button
                type="button"
                aria-label={t.nav.switchLocaleAria}
                className="inline-flex h-9 sm:h-10 items-center gap-0.5 sm:gap-1.5 rounded-lg border border-white/[0.12] bg-[#11151C] px-2 sm:px-3 text-xs font-semibold text-[#F3F5F8] transition-colors hover:border-[#C8FF00]/60 hover:bg-[#171D27] cursor-pointer"
              >
                <Globe className="hidden sm:inline-block h-3.5 w-3.5 text-[#00E5FF]" aria-hidden="true" />
                <span className="font-mono tracking-wider" dir="ltr">
                  {t.localeShort}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
              </button>
            </DropdownMenu.Trigger>

            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="end"
                sideOffset={8}
                collisionPadding={12}
                className="z-[70] min-w-[160px] rounded-xl border border-white/[0.14] fluted-glass p-1.5 shadow-2xl"
              >
                {LOCALE_OPTIONS.map((opt) => {
                  const active = locale === opt.code;
                  return (
                    <DropdownMenu.Item
                      key={opt.code}
                      onSelect={() => setLocale(opt.code)}
                      className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium outline-none transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#C8FF00] text-[#090B0E] font-bold'
                          : 'text-[#F3F5F8] hover:bg-white/[0.08]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <span
                          dir="ltr"
                          className={`font-mono text-xs ${
                            active ? 'text-[#090B0E]' : 'text-[#94A3B8]'
                          }`}
                        >
                          {opt.tag}
                        </span>
                        <span>{opt.label}</span>
                      </span>
                      {active ? <Check className="h-4 w-4" aria-hidden="true" /> : null}
                    </DropdownMenu.Item>
                  );
                })}
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>

          {/* Cart Trigger Button with Live Badge Count */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`${t.nav.cartAria} (${totalQuantity})`}
            className="relative inline-flex h-9 sm:h-10 items-center gap-1 sm:gap-2 rounded-lg border border-[#C8FF00]/40 bg-[#171D27] px-2 sm:px-3.5 text-xs font-bold text-[#F3F5F8] transition-all hover:border-[#C8FF00] hover:bg-[#C8FF00] hover:text-[#090B0E] group cursor-pointer"
          >
            <ShoppingBag
              className="h-4 w-4 shrink-0 text-[#C8FF00] transition-colors group-hover:text-[#090B0E]"
              aria-hidden="true"
            />
            <span
              dir="ltr"
              className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C8FF00] px-1.5 font-mono text-[11px] font-extrabold tabular-nums text-[#090B0E] transition-colors group-hover:bg-[#090B0E] group-hover:text-[#C8FF00]"
            >
              {totalQuantity}
            </span>
          </button>

          {/* Mobile Hamburger Menu Trigger */}
          <Dialog.Root open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label={t.nav.openMenuAria}
                className="inline-flex lg:hidden h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.12] bg-[#11151C] text-[#F3F5F8] hover:border-[#C8FF00]/50 cursor-pointer"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-xs" />
              <Dialog.Content className="fixed inset-y-0 end-0 z-[65] flex w-72 max-w-[84vw] flex-col justify-between border-s border-white/[0.14] fluted-glass p-5 shadow-2xl">
                <div>
                  <div className="flex items-center justify-between border-b border-white/[0.09] pb-4">
                    <Dialog.Title className="sr-only">VECTR // 213 Navigation</Dialog.Title>
                    <Dialog.Description className="sr-only">
                      Section navigation links and language switcher for VECTR // 213 storefront
                    </Dialog.Description>
                    <VectrLogo className="h-7 w-auto" />
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label={t.nav.closeMenuAria}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#171D27] text-[#F3F5F8] cursor-pointer"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </Dialog.Close>
                  </div>

                  <nav aria-label="Mobile" className="mt-5 flex flex-col gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleMobileNav('vault', 'all')}
                      className="rounded-lg border border-transparent px-3.5 py-3 text-start text-base font-bold text-[#F3F5F8] hover:border-white/[0.1] hover:bg-white/[0.05] cursor-pointer"
                    >
                      {t.nav.drops}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMobileNav('vault', 'techwear')}
                      className="rounded-lg border border-transparent px-3.5 py-3 text-start text-base font-bold text-[#F3F5F8] hover:border-white/[0.1] hover:bg-white/[0.05] cursor-pointer"
                    >
                      {t.nav.techwear}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMobileNav('exploded-spec')}
                      className="rounded-lg border border-transparent px-3.5 py-3 text-start text-base font-bold text-[#F3F5F8] hover:border-white/[0.1] hover:bg-white/[0.05] cursor-pointer"
                    >
                      {t.nav.explodedSpec}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMobileNav('fit-bundles')}
                      className="rounded-lg border border-transparent px-3.5 py-3 text-start text-base font-bold text-[#F3F5F8] hover:border-white/[0.1] hover:bg-white/[0.05] cursor-pointer"
                    >
                      {t.nav.fitBundles}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMobileNav('wilayas')}
                      className="rounded-lg border border-transparent px-3.5 py-3 text-start text-base font-bold text-[#F3F5F8] hover:border-white/[0.1] hover:bg-white/[0.05] cursor-pointer"
                    >
                      {t.nav.wilayas}
                    </button>
                  </nav>
                </div>

                {/* Direct 1-Tap Language Switcher inside Mobile Drawer */}
                <div className="border-t border-white/[0.09] pt-4">
                  <p className="font-mono text-[10px] font-bold tracking-widest text-[#94A3B8] uppercase">
                    {t.nav.switchLocaleAria}
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {LOCALE_OPTIONS.map((opt) => {
                      const active = locale === opt.code;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => setLocale(opt.code)}
                          className={`rounded-lg border py-2 font-mono text-xs font-bold transition-colors cursor-pointer ${
                            active
                              ? 'border-[#C8FF00] bg-[#C8FF00] text-[#090B0E]'
                              : 'border-white/[0.12] bg-[#171D27] text-[#F3F5F8]'
                          }`}
                        >
                          {opt.tag}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
