import React, { useState, useEffect, useCallback } from 'react';
import { Phone, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { CartItem, MenuItem } from './types';
import { HostBundle, MENU_ITEMS, RESTAURANT_INFO } from './data/menuData';
import { getRestaurantCurrentStatus, formatEuro } from './utils/openingStatus';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HeritageShowcase } from './components/HeritageShowcase';
import { MenuSection } from './components/MenuSection';
import { LocationAndDelivery } from './components/LocationAndDelivery';
import { CartDrawer } from './components/CartDrawer';
import { DonerConfiguratorModal } from './components/DonerConfiguratorModal';
import { Footer } from './components/Footer';
import { EDITORIAL_EASE } from './components/MotionPrimitives';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('mesopotamia_cart_v2');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isConfiguratorOpen, setIsConfiguratorOpen] = useState(false);
  const [externalCustomizeItem, setExternalCustomizeItem] = useState<MenuItem | null>(null);
  const [status, setStatus] = useState(getRestaurantCurrentStatus());
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('mesopotamia_cart_v2', JSON.stringify(cartItems));
    } catch {
      // Storage unavailable
    }
  }, [cartItems]);

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(getRestaurantCurrentStatus());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3000);
  }, []);

  const mergeCartItem = (prev: CartItem[], item: CartItem): CartItem[] => {
    const existingIndex = prev.findIndex(
      (i) =>
        i.menuItemId === item.menuItemId &&
        i.name === item.name &&
        i.selectedMeat === item.selectedMeat &&
        i.selectedSize === item.selectedSize &&
        JSON.stringify(i.selectedSauces) === JSON.stringify(item.selectedSauces) &&
        JSON.stringify(i.selectedSalads) === JSON.stringify(item.selectedSalads) &&
        JSON.stringify(i.selectedExtras) === JSON.stringify(item.selectedExtras) &&
        i.notes === item.notes
    );

    if (existingIndex > -1) {
      const next = [...prev];
      next[existingIndex] = {
        ...next[existingIndex],
        quantity: next[existingIndex].quantity + item.quantity,
      };
      return next;
    }
    return [...prev, item];
  };

  const handleAddToCart = useCallback(
    (item: CartItem) => {
      setCartItems((prev) => mergeCartItem(prev, item));
      showToast(`Nr. ${item.number} ${item.name} notiert`);
    },
    [showToast]
  );

  const handleQuickAddMenuItem = useCallback(
    (menuItem: MenuItem) => {
      handleAddToCart({
        id: `${menuItem.id}-upsell-${Date.now()}`,
        menuItemId: menuItem.id,
        number: menuItem.number,
        name: menuItem.name,
        category: menuItem.category,
        basePrice: menuItem.price,
        totalPrice: menuItem.price,
        quantity: 1,
        selectedSauces: [],
        selectedExtras: [],
      });
    },
    [handleAddToCart]
  );

  const handleAddBundle = useCallback(
    (bundle: HostBundle) => {
      setCartItems((prev) => {
        let next = [...prev];
        bundle.items.forEach((entry, idx) => {
          const menuItem = MENU_ITEMS.find((m) => m.id === entry.menuItemId);
          if (!menuItem) return;

          const sizeOption = entry.sizeName
            ? menuItem.sizes?.find((s) => s.name === entry.sizeName)
            : undefined;
          const unitPrice = sizeOption ? sizeOption.price : menuItem.price;

          const cartItem: CartItem = {
            id: `${bundle.id}-${menuItem.id}-${Date.now()}-${idx}`,
            menuItemId: menuItem.id,
            number: menuItem.number,
            name: sizeOption ? `${menuItem.name} (${sizeOption.shortLabel})` : menuItem.name,
            category: menuItem.category,
            basePrice: unitPrice,
            totalPrice: unitPrice,
            quantity: entry.quantity,
            selectedSize: sizeOption?.label,
            selectedMeat: entry.meat,
            selectedSauces: entry.sauces || [],
            selectedExtras: [],
          };
          next = mergeCartItem(next, cartItem);
        });
        return next;
      });

      setIsCartOpen(true);
      showToast(`„${bundle.title}“ auf Ihren Bestellzettel gelegt`);
    },
    [showToast]
  );

  const handleUpdateQuantity = useCallback((id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const totalItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.totalPrice * item.quantity,
    0
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F1E7] text-[#1C1917] flex flex-col font-sans-body pb-16 md:pb-0">
        {/* Crisp Editorial Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              className="fixed bottom-20 md:bottom-6 right-5 z-50 bg-[#181614] text-[#F6F1E7] border border-[#D49B38]/40 px-4 py-3 shadow-2xl flex items-center gap-4 text-xs sm:text-sm"
            >
              <span>{toastMessage}</span>
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="text-[#D49B38] font-semibold underline underline-offset-4 hover:text-white cursor-pointer"
              >
                Bestellzettel öffnen
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <Navbar
          cartCount={totalItemCount}
          cartTotal={totalAmount}
          onOpenCart={() => setIsCartOpen(true)}
          onNavigate={scrollToSection}
        />

        <main className="flex-1">
          <Hero
            status={status}
            onExploreMenu={() => scrollToSection('speisekarte')}
            onOpenConfigurator={() => setIsConfiguratorOpen(true)}
          />

          <HeritageShowcase
            onQuickConfigure={(item) => setExternalCustomizeItem(item)}
            onAddDirect={handleAddToCart}
            onAddBundle={handleAddBundle}
            onExploreMenu={() => scrollToSection('speisekarte')}
          />

          <MenuSection
            onAddToCart={handleAddToCart}
            onOpenDonerConfigurator={() => setIsConfiguratorOpen(true)}
            externalCustomizeItem={externalCustomizeItem}
            onClearExternalCustomize={() => setExternalCustomizeItem(null)}
          />

          <LocationAndDelivery status={status} />
        </main>

        <Footer onNavigate={scrollToSection} />

        {/* Slide-over Bestellzettel */}
        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onQuickAddMenuItem={handleQuickAddMenuItem}
        />

        {/* Custom Döner Builder Modal */}
        <DonerConfiguratorModal
          isOpen={isConfiguratorOpen}
          onClose={() => setIsConfiguratorOpen(false)}
          onAddToCart={handleAddToCart}
        />

        {/* Compact Mobile Bottom Action Bar */}
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#181614] border-t border-white/15 grid grid-cols-2">
          <a
            href={`tel:${RESTAURANT_INFO.phoneClean}`}
            className="flex items-center justify-center gap-2 text-[#F6F1E7] text-xs font-semibold border-r border-white/15"
          >
            <Phone className="w-4 h-4 text-[#D49B38]" />
            <span className="tabular-nums">{RESTAURANT_INFO.phone}</span>
          </a>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="flex items-center justify-center gap-2 bg-[#D49B38] text-[#181614] text-xs font-bold cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="tabular-nums">
              {totalItemCount > 0
                ? `Zettel (${totalItemCount}) · ${formatEuro(totalAmount)}`
                : 'Bestellzettel'}
            </span>
          </button>
        </div>
      </div>
    </MotionConfig>
  );
}
