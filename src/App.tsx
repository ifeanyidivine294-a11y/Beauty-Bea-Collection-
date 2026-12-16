import React, { Suspense, lazy } from 'react';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { HomePage } from './pages/HomePage';

const ShopPage = lazy(() =>
  import('./pages/ShopPage').then((mod) => ({ default: mod.ShopPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((mod) => ({ default: mod.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((mod) => ({ default: mod.ContactPage }))
);

const PageLoader: React.FC = () => (
  <div
    className="min-h-[50vh] flex items-center justify-center px-4"
    role="status"
    aria-live="polite"
  >
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 rounded-full border-2 border-[#F0DCE5] border-t-[#A80050] animate-spin" />
      <span className="text-xs font-medium text-[#786873]">Loading Beauty Bea Collection...</span>
    </div>
  </div>
);

const AppContent: React.FC = () => {
  const { currentPath } = useNavigation();

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF1F6] text-[#29151F] selection:bg-[#F8DDE8] selection:text-[#A80050]">
      <Header />

      <main className="flex-1">
        {currentPath === '/' ? (
          <HomePage />
        ) : (
          <Suspense fallback={<PageLoader />}>
            {currentPath === '/shop' ? (
              <ShopPage />
            ) : currentPath === '/about' ? (
              <AboutPage />
            ) : (
              <ContactPage />
            )}
          </Suspense>
        )}
      </main>

      <CartDrawer />
      <MobileBottomNav />
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <NavigationProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </NavigationProvider>
  );
}
