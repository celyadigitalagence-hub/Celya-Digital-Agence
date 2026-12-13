import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import {
  AGENCY_PACKAGES,
  DIGITAL_PRODUCTS,
  DigitalProduct,
  Lang,
  ServiceId,
} from './data/agencyData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { CampaignSimulator } from './components/CampaignSimulator';
import { DigitalStoreSection } from './components/DigitalStoreSection';
import { PortfolioSection } from './components/PortfolioSection';
import { OrderAndContactSection } from './components/OrderAndContactSection';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { OrdersAdminModal } from './components/OrdersAdminModal';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import {
  fetchDynamicProducts,
  subscribeToProductChanges,
} from './lib/supabase';

export function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [activeServiceId, setActiveServiceId] = useState<ServiceId>('ads-confirmation');
  const [orderService, setOrderService] = useState<ServiceId>('ads-confirmation');
  const [prefilledNotes, setPrefilledNotes] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const [products, setProducts] = useState<DigitalProduct[]>(DIGITAL_PRODUCTS);
  const [catalogSynced, setCatalogSynced] = useState(false);

  const refreshCatalogFromSupabase = useCallback(async () => {
    const prodRes = await fetchDynamicProducts();
    setProducts(prodRes.products);
    setCatalogSynced(prodRes.synced);
    return { synced: prodRes.synced, count: prodRes.products.length };
  }, []);

  const handleUpdateProductPrice = (id: string, newPrice: number) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        return {
          ...p,
          price: newPrice,
          priceRange: {
            ar: `${newPrice.toLocaleString('en-US')} د.م.`,
            fr: `${newPrice.toLocaleString('en-US').replace(/,/g, ' ')} DH`,
          },
        };
      })
    );
  };

  useEffect(() => {
    void refreshCatalogFromSupabase();
    const unsubscribe = subscribeToProductChanges(() => {
      void refreshCatalogFromSupabase();
    });
    return unsubscribe;
  }, [refreshCatalogFromSupabase]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'fr' : 'ar'));
  };

  const handleOrderService = (id: ServiceId) => {
    setOrderService(id);
    document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookWithSimulation = (summary: string) => {
    setOrderService('ads-confirmation');
    setPrefilledNotes(summary);
    document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOrderSimilar = (title: string) => {
    setPrefilledNotes(
      lang === 'ar'
        ? `أرغب في مشروع مشابه لـ: ${title}`
        : `Je souhaite un projet similaire à : ${title}`
    );
    document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddToCart = (product: DigitalProduct) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== id));
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#faf9f6] text-slate-900 selection:bg-indigo-600 selection:text-white">
        <Navbar
          lang={lang}
          onToggleLang={handleToggleLang}
          cartCount={totalCartCount}
          onOpenCart={() => setCartOpen(true)}
        />

        <main>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <HeroSection lang={lang} onSelectService={setActiveServiceId} />

                  <ServicesSection
                    lang={lang}
                    activeServiceId={activeServiceId}
                    onSelectService={setActiveServiceId}
                    onOrderService={handleOrderService}
                  />

                  <CampaignSimulator
                    lang={lang}
                    onBookWithSimulation={handleBookWithSimulation}
                  />

                  <DigitalStoreSection
                    lang={lang}
                    products={products}
                    isSynced={catalogSynced}
                    onAddToCart={handleAddToCart}
                    onOpenAdmin={() => setAdminOpen(true)}
                  />

                  <PortfolioSection lang={lang} onOrderSimilar={handleOrderSimilar} />

                  <OrderAndContactSection
                    lang={lang}
                    packages={AGENCY_PACKAGES}
                    preselectedService={orderService}
                    prefilledNotes={prefilledNotes}
                  />
                </>
              }
            />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage lang={lang} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer lang={lang} />

        <CartDrawer
          lang={lang}
          isOpen={cartOpen}
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemoveFromCart}
          onClearCart={() => setCartItems([])}
        />

        <OrdersAdminModal
          lang={lang}
          isOpen={adminOpen}
          onClose={() => setAdminOpen(false)}
          products={products}
          catalogSynced={catalogSynced}
          onUpdateProductPrice={handleUpdateProductPrice}
          onRefreshCatalog={refreshCatalogFromSupabase}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
