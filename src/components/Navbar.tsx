import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { RESTAURANT_INFO } from '../data/menuData';
import { formatEuro } from '../utils/openingStatus';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface NavbarProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'speisekarte', label: 'Speise- & Lieferkarte' },
  { id: 'spezialitaeten', label: 'Beliebteste Gerichte' },
  { id: 'zweistromland', label: 'Über uns' },
  { id: 'liefergebiet', label: 'Lieferung & Anfahrt' },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  cartTotal,
  onOpenCart,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#F6F1E7]/95 text-[#1C1917] border-b border-[#1C1917]/12 backdrop-blur-md shadow-[0_1px_0_rgba(28,25,23,0.06)]'
          : 'bg-gradient-to-b from-[#14110F]/80 via-[#14110F]/45 to-transparent text-[#F6F1E7] border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[70px] flex items-center justify-between gap-4">
        {/* Zone 1: Wordmark */}
        <button
          type="button"
          id="brand-logo-btn"
          onClick={() => handleLinkClick('hero')}
          className="flex items-center gap-3 text-left shrink-0 cursor-pointer group focus:outline-none"
        >
          <svg
            viewBox="0 0 28 28"
            className={`w-6 h-6 shrink-0 transition-colors duration-300 ${
              scrolled ? 'text-[#1D4E7A]' : 'text-[#D49B38]'
            }`}
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M14 2L26 14L14 26L2 14L14 2Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M14 7.5L20.5 14L14 20.5L7.5 14L14 7.5Z"
              fill={scrolled ? '#B5761F' : '#D49B38'}
              opacity="0.9"
            />
          </svg>
          <div className="leading-none">
            <span className="font-display text-lg sm:text-xl font-semibold tracking-[0.06em] uppercase block">
              Mesopotamia
            </span>
            <span
              className={`text-[10px] uppercase tracking-[0.2em] block mt-0.5 transition-colors ${
                scrolled ? 'text-[#57534E]' : 'text-[#E6DDD0]/80'
              }`}
            >
              Neuhaus am Rennweg
            </span>
          </div>
        </button>

        {/* Zone 2: Single-line Primary Navigation */}
        <nav
          aria-label="Hauptnavigation"
          className="hidden lg:flex items-center gap-7 text-[13.5px] font-medium tracking-[0.01em]"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              id={`nav-${link.id}`}
              onClick={() => handleLinkClick(link.id)}
              className={`whitespace-nowrap transition-colors duration-200 cursor-pointer relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 hover:after:w-full after:transition-all after:duration-200 ${
                scrolled
                  ? 'text-[#292524] hover:text-[#1D4E7A] after:bg-[#1D4E7A]'
                  : 'text-[#F6F1E7]/90 hover:text-white after:bg-[#D49B38]'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            id="open-cart-btn"
            onClick={onOpenCart}
            className={`inline-flex items-center gap-2.5 px-4 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer ${
              scrolled
                ? 'bg-[#1C1917] text-[#F6F1E7] hover:bg-[#1D4E7A]'
                : 'bg-[#F6F1E7] text-[#1C1917] hover:bg-[#EBDCC3]'
            }`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>Bestellzettel</span>
            {cartCount > 0 && (
              <span className="tabular-nums pl-2 ml-0.5 border-l border-current/25 font-bold">
                {cartCount} · {formatEuro(cartTotal)}
              </span>
            )}
          </button>

          <button
            type="button"
            id="mobile-menu-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden p-2 transition-colors cursor-pointer ${
              scrolled
                ? 'text-[#1C1917] hover:bg-[#1C1917]/10'
                : 'text-[#F6F1E7] hover:bg-white/10'
            }`}
            aria-label={mobileOpen ? 'Menü schließen' : 'Menü öffnen'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-down Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="lg:hidden bg-[#181614] text-[#F6F1E7] border-t border-white/10 px-6 py-6 shadow-2xl"
          >
            <div className="flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className="py-3.5 text-left text-base font-medium text-[#F6F1E7] hover:text-[#D49B38] transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
            <div className="mt-5 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
              <div className="text-xs text-[#C8BEB0]">
                <div>{RESTAURANT_INFO.street}</div>
                <div>{RESTAURANT_INFO.zip} {RESTAURANT_INFO.city}</div>
              </div>
              <a
                href={`tel:${RESTAURANT_INFO.phoneClean}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#D49B38] text-[#181614] text-xs font-bold uppercase tracking-wider shrink-0"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{RESTAURANT_INFO.phone}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
