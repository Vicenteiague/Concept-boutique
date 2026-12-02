import { useState } from 'react';
import {
  CatalogCategory,
  Product,
  buildWhatsAppUrl,
} from './data/boutiqueData';
import { HeroAndActions } from './components/HeroAndActions';
import { InstagramAndCategories } from './components/InstagramAndCategories';
import { CartItem, CatalogSection } from './components/CatalogSection';
import { OfferAboutMapFooter } from './components/OfferAboutMapFooter';
import { CartDrawer } from './components/CartDrawer';
import { PromoScrollModal } from './components/PromoScrollModal';
import { WhatsAppIcon } from './components/BrandMark';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>('Tudo');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategoryAndScroll = (category: CatalogCategory) => {
    setActiveCategory(category);
    scrollToSection('catalogo');
  };

  const handleAddToCart = (product: Product, size?: string) => {
    const chosenSize = size || product.sizes[0] || 'M';
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.size === chosenSize
      );
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + 1,
        };
        return next;
      }
      return [...prev, { product, size: chosenSize, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (
    productId: string,
    size: string,
    delta: number
  ) => {
    setCart((prev) => {
      const targetIndex = prev.findIndex(
        (item) => item.product.id === productId && item.size === size
      );
      const fallbackIndex =
        targetIndex >= 0
          ? targetIndex
          : prev.findIndex((item) => item.product.id === productId);

      if (fallbackIndex < 0) return prev;

      const updatedQty = prev[fallbackIndex].quantity + delta;
      if (updatedQty <= 0) {
        return prev.filter((_, idx) => idx !== fallbackIndex);
      }

      const next = [...prev];
      next[fallbackIndex] = { ...next[fallbackIndex], quantity: updatedQty };
      return next;
    });
  };

  const handleClearCart = () => {
    setCart([]);
    setCartOpen(false);
  };

  return (
    <div className="min-h-screen w-full bg-[#EFEAE4]">
      <main className="max-w-[460px] mx-auto min-h-screen bg-[#F8F4F0] shadow-2xl relative overflow-x-clip">
        <HeroAndActions
          onNavigateCatalog={() => scrollToSection('catalogo')}
          onNavigateNovidades={() => scrollToSection('instagram')}
        />

        <InstagramAndCategories
          onSelectCategoryFilter={handleSelectCategoryAndScroll}
        />

        <CatalogSection
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
        />

        <OfferAboutMapFooter
          onSelectCategoryTag={handleSelectCategoryAndScroll}
          onAddOfferToCart={(product) => {
            handleAddToCart(product, product.sizes[0]);
            setCartOpen(true);
          }}
        />
      </main>

      {/* Scroll-triggered Premium Promotional Modal */}
      <PromoScrollModal disabled={cartOpen} />

      {/* Floating Bag Bar & Checkout Drawer */}
      <CartDrawer
        cart={cart}
        isOpen={cartOpen}
        onOpen={() => setCartOpen(true)}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
      />

      {/* Floating WhatsApp Quick-Action Button aligned to the mobile container */}
      {!cartOpen && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-full max-w-[460px] px-4 z-40 pointer-events-none flex justify-end">
          <a
            href={buildWhatsAppUrl(
              'Olá! Estou no BioSite da F.Concept Boutique e gostaria de falar com uma consultora.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar no WhatsApp com a F.Concept Boutique"
            className="pointer-events-auto w-[54px] h-[54px] rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] flex items-center justify-center hover:bg-[#1EBE5C] active:scale-95 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
          >
            <WhatsAppIcon className="w-7 h-7 text-white" />
          </a>
        </div>
      )}
    </div>
  );
}
