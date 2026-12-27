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
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { QuickViewModal } from './components/QuickViewModal';
import { FloatingWhatsAppFab } from './components/FloatingWhatsAppFab';
import { Footer } from './components/Footer';

export function App() {
  return (
    <LocaleProvider>
      <CartProvider>
        <div className="relative min-h-screen w-full max-w-full bg-[#090B0E] text-[#F3F5F8] vault-grain">
          <Header />
          <main className="w-full max-w-full overflow-x-clip">
            <HeroSection />
            <KpiTelemetryStrip />
            <InfiniteMarquee />
            <VaultCatalog />
            <ExplodedViewSection />
            <BundleTicketsSection />
            <WilayaCoverageSection />
          </main>
          <Footer />

          <CartDrawer />
          <CheckoutModal />
          <QuickViewModal />
          <FloatingWhatsAppFab />
        </div>
      </CartProvider>
    </LocaleProvider>
  );
}

export default App;
