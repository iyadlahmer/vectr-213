import { Suspense, lazy } from 'react';
import { LocaleProvider } from './context/LocaleContext';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { KpiTelemetryStrip } from './components/KpiTelemetryStrip';
import { InfiniteMarquee } from './components/InfiniteMarquee';
import { VaultCatalog } from './components/VaultCatalog';
import { ExplodedViewSection } from './components/ExplodedViewSection';
import { BundleTicketsSection } from './components/BundleTicketsSection';
import { WilayaCoverageSection } from './components/WilayaCoverageSection';
import { FloatingWhatsAppFab } from './components/FloatingWhatsAppFab';
import { Footer } from './components/Footer';

const CartDrawer = lazy(() =>
  import('./components/CartDrawer').then((m) => ({ default: m.CartDrawer }))
);
const CheckoutModal = lazy(() =>
  import('./components/CheckoutModal').then((m) => ({ default: m.CheckoutModal }))
);
const QuickViewModal = lazy(() =>
  import('./components/QuickViewModal').then((m) => ({ default: m.QuickViewModal }))
);

export function App() {
  return (
    <LocaleProvider>
      <CartProvider>
        <div className="relative min-h-screen bg-[#090B0E] text-[#F3F5F8] vault-grain">
          <Header />
          <main>
            <HeroSection />
            <KpiTelemetryStrip />
            <InfiniteMarquee />
            <VaultCatalog />
            <ExplodedViewSection />
            <BundleTicketsSection />
            <WilayaCoverageSection />
          </main>
          <Footer />

          <Suspense fallback={null}>
            <CartDrawer />
            <CheckoutModal />
            <QuickViewModal />
          </Suspense>

          <FloatingWhatsAppFab />
        </div>
      </CartProvider>
    </LocaleProvider>
  );
}

export default App;