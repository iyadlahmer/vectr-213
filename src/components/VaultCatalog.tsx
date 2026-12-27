import { useMemo, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import * as Select from '@radix-ui/react-select';
import { ArrowUpDown, Check, ChevronDown } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/products';
import { useLocale } from '../context/LocaleContext';
import { useCart, type VaultCategoryTab } from '../context/CartContext';
import { ProductCard } from './ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export function VaultCatalog() {
  const { locale, dir, t } = useLocale();
  const { activeVaultTab, setActiveVaultTab } = useCart();
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const tabs: { value: VaultCategoryTab; label: string }[] = [
    { value: 'all', label: t.vault.tabs.all },
    { value: 'tn', label: t.vault.tabs.tn },
    { value: 'nike-tech', label: t.vault.tabs.nikeTech },
    { value: 'techwear', label: t.vault.tabs.techwear },
    { value: 'accessories', label: t.vault.tabs.gear },
  ];

  const filteredAndSorted = useMemo<Product[]>(() => {
    const base =
      activeVaultTab === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeVaultTab);

    return [...base].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceDzd - b.priceDzd;
      if (sortBy === 'price-desc') return b.priceDzd - a.priceDzd;
      return a.featuredRank - b.featuredRank;
    });
  }, [activeVaultTab, sortBy]);

  return (
    <section
      id="vault"
      className="relative w-full max-w-full overflow-x-clip border-b border-white/[0.09] bg-[#090B0E] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="text-start">
            <p className="font-mono text-xs font-bold tracking-widest text-[#C8FF00] uppercase">
              {t.vault.eyebrow}
            </p>
            <h2
              className={`mt-2 max-w-full break-words font-display text-[clamp(1.45rem,5.8vw,2.35rem)] font-extrabold uppercase text-[#F3F5F8] ${
                locale === 'ar' ? 'tracking-normal' : 'tracking-[-0.03em]'
              }`}
            >
              {t.vault.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#94A3B8] sm:text-base">
              {t.vault.subtitle}
            </p>
          </div>

          <div
            dir="ltr"
            className="inline-flex self-start md:self-auto items-center gap-2 rounded-lg border border-white/[0.1] bg-[#11151C] px-3.5 py-2 font-mono text-xs text-[#94A3B8]"
          >
            <span className="h-2 w-2 rounded-full bg-[#C8FF00]" aria-hidden="true" />
            <span className="font-bold tabular-nums text-[#F3F5F8]">
              {filteredAndSorted.length.toString().padStart(2, '0')}
            </span>
            <span>{t.vault.showingCount}</span>
          </div>
        </div>

        <Tabs.Root
          dir={dir}
          value={activeVaultTab}
          onValueChange={(v) => setActiveVaultTab(v as VaultCategoryTab)}
          className="mt-8"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <Tabs.List
              aria-label="Filter products by category"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.09] bg-[#11151C] p-1.5"
            >
              {tabs.map((tab) => (
                <Tabs.Trigger
                  key={tab.value}
                  value={tab.value}
                  className="rounded-lg px-4 py-2 text-xs sm:text-sm font-bold text-[#94A3B8] transition-all data-[state=active]:bg-[#C8FF00] data-[state=active]:text-[#090B0E] hover:text-[#F3F5F8] data-[state=active]:hover:text-[#090B0E] cursor-pointer"
                >
                  {tab.label}
                </Tabs.Trigger>
              ))}
            </Tabs.List>

            <div className="flex w-full sm:w-auto items-center gap-2.5 self-start lg:self-auto">
              <span className="font-mono text-xs text-[#94A3B8]">{t.vault.sortLabel}:</span>
              <Select.Root
                dir={dir}
                value={sortBy}
                onValueChange={(val) => setSortBy(val as SortOption)}
              >
                <Select.Trigger
                  aria-label={t.vault.sortLabel}
                  className="inline-flex h-10 min-w-0 flex-1 sm:flex-initial sm:min-w-[205px] items-center justify-between gap-2 rounded-xl border border-white/[0.12] bg-[#11151C] px-3.5 text-xs font-bold text-[#F3F5F8] hover:border-[#C8FF00]/60 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <ArrowUpDown className="h-3.5 w-3.5 text-[#00E5FF]" aria-hidden="true" />
                    <Select.Value />
                  </span>
                  <Select.Icon>
                    <ChevronDown className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                  </Select.Icon>
                </Select.Trigger>

                <Select.Portal>
                  <Select.Content
                    position="popper"
                    sideOffset={6}
                    className="z-[80] min-w-[205px] overflow-hidden rounded-xl border border-white/[0.14] fluted-glass p-1.5 shadow-2xl"
                  >
                    <Select.Viewport>
                      {(
                        [
                          { value: 'featured', label: t.vault.sortOptions.featured },
                          { value: 'price-asc', label: t.vault.sortOptions.priceAsc },
                          { value: 'price-desc', label: t.vault.sortOptions.priceDesc },
                        ] as const
                      ).map((opt) => (
                        <Select.Item
                          key={opt.value}
                          value={opt.value}
                          className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-xs font-semibold text-[#F3F5F8] outline-none data-[highlighted]:bg-white/[0.08] data-[state=checked]:bg-[#C8FF00] data-[state=checked]:text-[#090B0E] data-[state=checked]:font-bold cursor-pointer"
                        >
                          <Select.ItemText>{opt.label}</Select.ItemText>
                          <Select.ItemIndicator>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </Select.ItemIndicator>
                        </Select.Item>
                      ))}
                    </Select.Viewport>
                  </Select.Content>
                </Select.Portal>
              </Select.Root>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredAndSorted.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Tabs.Root>
      </div>
    </section>
  );
}