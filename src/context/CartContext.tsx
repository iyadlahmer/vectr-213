import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  FIT_BUNDLES,
  PROMO_CODES,
  getProductById,
  type Locale,
  type Product,
  type ProductCategory,
  type ResolvedFitBundle,
} from '../data/products';

const CART_STORAGE_KEY = 'vectr213_cart_v1';

export interface StoredCartEntry {
  key: string;
  kind: 'product' | 'bundle';
  targetId: string;
  size?: string;
  bundleSizes?: Record<string, string>;
  quantity: number;
}

export interface ResolvedCartLine {
  key: string;
  kind: 'product' | 'bundle';
  targetId: string;
  title: Record<Locale, string>;
  sku: string;
  image: string;
  unitPriceDzd: number;
  compareAtUnitDzd?: number;
  sizeSummary: string;
  quantity: number;
  lineTotalDzd: number;
}

export type VaultCategoryTab = 'all' | ProductCategory;

interface CartContextValue {
  lines: ResolvedCartLine[];
  totalQuantity: number;
  subtotalDzd: number;
  appliedPromoCode: string | null;
  promoDiscountDzd: number;
  discountedSubtotalDzd: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  activeVaultTab: VaultCategoryTab;
  setActiveVaultTab: (tab: VaultCategoryTab) => void;
  selectedWilayaCode: string;
  setSelectedWilayaCode: (code: string) => void;
  addProduct: (productId: string, size: string, openDrawer?: boolean) => void;
  addBundle: (bundleId: string, bundleSizes: Record<string, string>, openDrawer?: boolean) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  applyPromo: (rawCode: string) => boolean;
  removePromo: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const BUNDLE_BY_ID = new Map<string, ResolvedFitBundle>(FIT_BUNDLES.map((b) => [b.id, b]));

function readInitialCart(): { entries: StoredCartEntry[]; promo: string | null } {
  if (typeof window === 'undefined') return { entries: [], promo: null };
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return { entries: [], promo: null };
    const parsed = JSON.parse(raw) as { entries?: StoredCartEntry[]; promo?: string | null };
    return {
      entries: Array.isArray(parsed.entries) ? parsed.entries : [],
      promo: typeof parsed.promo === 'string' && PROMO_CODES[parsed.promo] ? parsed.promo : null,
    };
  } catch {
    return { entries: [], promo: null };
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(readInitialCart, []);
  const [entries, setEntries] = useState<StoredCartEntry[]>(initial.entries);
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(initial.promo);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeVaultTab, setActiveVaultTab] = useState<VaultCategoryTab>('all');
  const [selectedWilayaCode, setSelectedWilayaCode] = useState<string>('16');

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify({ entries, promo: appliedPromoCode })
      );
    } catch {
      // ignore storage errors
    }
  }, [entries, appliedPromoCode]);

  const lines = useMemo<ResolvedCartLine[]>(() => {
    const resolved: ResolvedCartLine[] = [];
    for (const entry of entries) {
      if (entry.kind === 'product') {
        const product = getProductById(entry.targetId);
        if (!product) continue;
        const sizeLabel = entry.size ?? product.sizes[0] ?? 'STD';
        resolved.push({
          key: entry.key,
          kind: 'product',
          targetId: product.id,
          title: product.nameLocalized,
          sku: product.sku,
          image: product.images[0],
          unitPriceDzd: product.priceDzd,
          compareAtUnitDzd: product.compareAtDzd,
          sizeSummary: sizeLabel,
          quantity: entry.quantity,
          lineTotalDzd: product.priceDzd * entry.quantity,
        });
      } else {
        const bundle = BUNDLE_BY_ID.get(entry.targetId);
        if (!bundle) continue;
        const sizeSummary = bundle.products
          .map((p) => {
            const chosen = entry.bundleSizes?.[p.id] ?? p.sizes[0] ?? 'STD';
            const shortTag = p.category === 'tn' ? `EU ${chosen}` : chosen;
            return shortTag;
          })
          .join(' / ');
        resolved.push({
          key: entry.key,
          kind: 'bundle',
          targetId: bundle.id,
          title: bundle.title,
          sku: bundle.serialCode,
          image: bundle.products[0]?.images[0] ?? '/favicon.svg',
          unitPriceDzd: bundle.bundlePriceDzd,
          compareAtUnitDzd: bundle.retailTotalDzd,
          sizeSummary,
          quantity: entry.quantity,
          lineTotalDzd: bundle.bundlePriceDzd * entry.quantity,
        });
      }
    }
    return resolved;
  }, [entries]);

  const totalQuantity = useMemo(
    () => lines.reduce((acc, item) => acc + item.quantity, 0),
    [lines]
  );

  const subtotalDzd = useMemo(
    () => lines.reduce((acc, item) => acc + item.lineTotalDzd, 0),
    [lines]
  );

  const promoDiscountDzd = useMemo(() => {
    if (!appliedPromoCode || subtotalDzd <= 0) return 0;
    const def = PROMO_CODES[appliedPromoCode];
    if (!def) return 0;
    return Math.min(subtotalDzd, def.discountDzd);
  }, [appliedPromoCode, subtotalDzd]);

  const discountedSubtotalDzd = Math.max(0, subtotalDzd - promoDiscountDzd);

  const addProduct = useCallback((productId: string, size: string, openDrawer = false) => {
    const key = `product:${productId}:${size}`;
    setEntries((prev) => {
      const idx = prev.findIndex((e) => e.key === key);
      if (idx >= 0) {
        return prev.map((e, i) => (i === idx ? { ...e, quantity: e.quantity + 1 } : e));
      }
      return [...prev, { key, kind: 'product', targetId: productId, size, quantity: 1 }];
    });
    if (openDrawer) setIsCartOpen(true);
  }, []);

  const addBundle = useCallback(
    (bundleId: string, bundleSizes: Record<string, string>, openDrawer = true) => {
      const sizeSig = Object.entries(bundleSizes)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => `${k}=${v}`)
        .join('|');
      const key = `bundle:${bundleId}:${sizeSig}`;
      setEntries((prev) => {
        const idx = prev.findIndex((e) => e.key === key);
        if (idx >= 0) {
          return prev.map((e, i) => (i === idx ? { ...e, quantity: e.quantity + 1 } : e));
        }
        return [
          ...prev,
          { key, kind: 'bundle', targetId: bundleId, bundleSizes, quantity: 1 },
        ];
      });
      if (openDrawer) setIsCartOpen(true);
    },
    []
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setEntries((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeLine = useCallback((key: string) => {
    setEntries((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setEntries([]);
    setAppliedPromoCode(null);
  }, []);

  const applyPromo = useCallback((rawCode: string): boolean => {
    const normalized = rawCode.trim().toUpperCase();
    if (PROMO_CODES[normalized]) {
      setAppliedPromoCode(normalized);
      return true;
    }
    return false;
  }, []);

  const removePromo = useCallback(() => {
    setAppliedPromoCode(null);
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      totalQuantity,
      subtotalDzd,
      appliedPromoCode,
      promoDiscountDzd,
      discountedSubtotalDzd,
      isCartOpen,
      setIsCartOpen,
      isCheckoutOpen,
      setIsCheckoutOpen,
      quickViewProduct,
      setQuickViewProduct,
      activeVaultTab,
      setActiveVaultTab,
      selectedWilayaCode,
      setSelectedWilayaCode,
      addProduct,
      addBundle,
      updateQuantity,
      removeLine,
      clearCart,
      applyPromo,
      removePromo,
    }),
    [
      lines,
      totalQuantity,
      subtotalDzd,
      appliedPromoCode,
      promoDiscountDzd,
      discountedSubtotalDzd,
      isCartOpen,
      isCheckoutOpen,
      quickViewProduct,
      activeVaultTab,
      selectedWilayaCode,
      addProduct,
      addBundle,
      updateQuantity,
      removeLine,
      clearCart,
      applyPromo,
      removePromo,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
