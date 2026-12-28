import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Plus,
  X,
  Check,
  SlidersHorizontal,
  Leaf,
  Info,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CartItem, MenuCategoryId, MenuItem, MenuSizeOption } from '../types';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  ALLERGEN_LEGEND,
  RESTAURANT_INFO,
} from '../data/menuData';
import { formatEuro } from '../utils/openingStatus';
import {
  EditorialReveal,
  MesopotamiaDivider,
  EDITORIAL_EASE,
} from './MotionPrimitives';

interface MenuSectionProps {
  onAddToCart: (item: CartItem) => void;
  onOpenDonerConfigurator: () => void;
  externalCustomizeItem: MenuItem | null;
  onClearExternalCustomize: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onAddToCart,
  onOpenDonerConfigurator,
  externalCustomizeItem,
  onClearExternalCustomize,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyVegetarian, setOnlyVegetarian] = useState(false);

  // Customization modal state
  const [modalItem, setModalItem] = useState<MenuItem | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedMeat, setSelectedMeat] = useState<string>('');
  const [selectedSauces, setSelectedSauces] = useState<string[]>([]);
  const [selectedExtras, setSelectedExtras] = useState<{ name: string; price: number }[]>([]);
  const [notes, setNotes] = useState('');
  const [showAllergenLegend, setShowAllergenLegend] = useState(false);

  const openModalForItem = (item: MenuItem, preselectedSize?: string) => {
    setModalItem(item);
    setSelectedSize(preselectedSize || (item.sizes ? item.sizes[0].name : ''));
    setSelectedMeat(item.meatOptions ? item.meatOptions[0] : '');
    setSelectedSauces(item.sauceOptions ? [item.sauceOptions[0]] : []);
    setSelectedExtras([]);
    setNotes('');
  };

  useEffect(() => {
    if (externalCustomizeItem) {
      openModalForItem(externalCustomizeItem);
      onClearExternalCustomize();
    }
  }, [externalCustomizeItem, onClearExternalCustomize]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (onlyVegetarian && !item.isVegetarian) return false;
      if (q) {
        const match =
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.number.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [activeCategory, searchQuery, onlyVegetarian]);

  // Group items by category so the Speisekarte reads like a real printed card
  const groupedSections = useMemo(() => {
    const categoriesToRender =
      activeCategory === 'all'
        ? MENU_CATEGORIES.filter((c) => c.id !== 'all')
        : MENU_CATEGORIES.filter((c) => c.id === activeCategory);

    return categoriesToRender
      .map((meta) => ({
        meta,
        items: filteredItems.filter((item) => item.category === meta.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeCategory, filteredItems]);

  const handleQuickAdd = (item: MenuItem, directSize?: MenuSizeOption) => {
    if (directSize) {
      onAddToCart({
        id: `${item.id}-${directSize.name}-${Date.now()}`,
        menuItemId: item.id,
        number: item.number,
        name: `${item.name} (${directSize.shortLabel})`,
        category: item.category,
        basePrice: directSize.price,
        totalPrice: directSize.price,
        quantity: 1,
        selectedSize: directSize.label,
        selectedSauces: [],
        selectedExtras: [],
      });
      return;
    }

    if (item.sizes || item.meatOptions || item.sauceOptions || item.extraOptions) {
      openModalForItem(item);
      return;
    }

    onAddToCart({
      id: `${item.id}-${Date.now()}`,
      menuItemId: item.id,
      number: item.number,
      name: item.name,
      category: item.category,
      basePrice: item.price,
      totalPrice: item.price,
      quantity: 1,
      selectedSauces: [],
      selectedExtras: [],
    });
  };

  const handleConfirmModal = () => {
    if (!modalItem) return;

    let basePrice = modalItem.price;
    let sizeLabel: string | undefined;

    if (modalItem.sizes && selectedSize) {
      const found = modalItem.sizes.find((s) => s.name === selectedSize);
      if (found) {
        basePrice = found.price;
        sizeLabel = found.label;
      }
    }

    const extrasSum = selectedExtras.reduce((sum, e) => sum + e.price, 0);
    const totalPrice = basePrice + extrasSum;

    onAddToCart({
      id: `${modalItem.id}-${Date.now()}`,
      menuItemId: modalItem.id,
      number: modalItem.number,
      name: sizeLabel ? `${modalItem.name} (${sizeLabel})` : modalItem.name,
      category: modalItem.category,
      basePrice,
      totalPrice,
      quantity: 1,
      selectedSize: sizeLabel,
      selectedMeat: selectedMeat || undefined,
      selectedSauces,
      selectedExtras,
      notes: notes.trim() || undefined,
    });
    setModalItem(null);
  };

  const modalTotal = useMemo(() => {
    if (!modalItem) return 0;
    let base = modalItem.price;
    if (modalItem.sizes && selectedSize) {
      const found = modalItem.sizes.find((s) => s.name === selectedSize);
      if (found) base = found.price;
    }
    return base + selectedExtras.reduce((sum, e) => sum + e.price, 0);
  }, [modalItem, selectedSize, selectedExtras]);

  return (
    <section
      id="speisekarte"
      className="bg-[#F6F1E7] paper-grain text-[#1C1917] py-20 sm:py-28 border-b border-[#1C1917]/12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Printed Speise- und Lieferkarte Masthead */}
        <EditorialReveal className="max-w-3xl mx-auto text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#1D4E7A] font-semibold">
            Speise- &amp; Lieferkarte &middot; {RESTAURANT_INFO.city}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#1C1917] mt-2.5">
            Unsere aktuelle Karte
          </h2>
          <p className="text-[#57534E] text-sm sm:text-base mt-3 leading-relaxed">
            Alle Gerichte werden auf Bestellung frisch zubereitet — für den Tisch vor
            Ort, zur schnellen Abholung oder für unseren Lieferservice unter{' '}
            <a
              href={`tel:${RESTAURANT_INFO.phoneClean}`}
              className="font-semibold text-[#1C1917] underline decoration-[#B5761F] underline-offset-4 hover:text-[#1D4E7A] tabular-nums"
            >
              {RESTAURANT_INFO.phone}
            </a>
            .
          </p>
        </EditorialReveal>

        <MesopotamiaDivider className="max-w-xl mx-auto my-8" />

        {/* Editorial Menu Filter & Category Bar */}
        <div className="sticky top-[70px] z-30 -mx-5 sm:-mx-8 px-5 sm:px-8 py-3.5 bg-[#F6F1E7]/95 backdrop-blur-md border-y border-[#1C1917]/12 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Horizontal Category Tabs with Animated Underline */}
            <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
              {MENU_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    id={`cat-btn-${cat.id}`}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`relative py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#1C1917]'
                        : 'text-[#57534E] hover:text-[#1D4E7A]'
                    }`}
                  >
                    {cat.label}
                    {isActive && (
                      <motion.span
                        layoutId="menuTabUnderline"
                        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#1D4E7A]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Search, Vegetarian Toggle & Wunsch-Döner Trigger */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
              <div className="relative flex-1 sm:w-56">
                <Search className="w-3.5 h-3.5 text-[#57534E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="menu-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Nr., Gericht oder Zutat…"
                  className="w-full pl-8 pr-8 py-2 bg-white/80 border border-[#1C1917]/15 text-xs text-[#1C1917] placeholder-[#78716C] focus:outline-none focus:border-[#1D4E7A]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Suche leeren"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setOnlyVegetarian((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 border text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  onlyVegetarian
                    ? 'bg-[#1D4E7A] text-[#F6F1E7] border-[#1D4E7A]'
                    : 'bg-white/70 text-[#292524] border-[#1C1917]/15 hover:border-[#1D4E7A]'
                }`}
              >
                <Leaf className="w-3.5 h-3.5" />
                <span>Vegetarisch</span>
              </button>

              <button
                type="button"
                onClick={onOpenDonerConfigurator}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1C1917] hover:bg-[#B5761F] text-[#F6F1E7] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Wunsch-Döner</span>
              </button>
            </div>
          </div>
        </div>

        {/* Printed Menu Book Frame */}
        <div className="bg-[#FAF6EE] border border-[#1C1917]/15 p-5 sm:p-10 lg:p-12 shadow-[0_14px_45px_rgba(28,25,23,0.06)]">
          {groupedSections.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-2xl text-[#1C1917]">
                Kein Gericht gefunden
              </p>
              <p className="text-sm text-[#57534E] mt-2">
                Bitte ändern Sie den Suchbegriff oder setzen Sie die Filter zurück.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setOnlyVegetarian(false);
                  setActiveCategory('all');
                }}
                className="mt-5 px-5 py-2.5 bg-[#1C1917] text-[#F6F1E7] text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                Alle Gerichte anzeigen
              </button>
            </div>
          ) : (
            <div className="space-y-16">
              {groupedSections.map(({ meta, items }, groupIndex) => (
                <div key={meta.id} className="scroll-mt-36">
                  {/* Category Header with Optional Editorial Photography Banner */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-6 border-b border-[#1C1917]/18">
                    <div className={meta.bannerImage ? 'lg:col-span-8' : 'lg:col-span-12'}>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-[#B5761F] font-semibold tabular-nums">
                        {meta.range}
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] mt-1">
                        {meta.label}
                      </h3>
                      <p className="text-sm text-[#57534E] mt-1.5">{meta.subtitle}</p>
                    </div>

                    {meta.bannerImage && groupIndex < 4 && (
                      <div className="lg:col-span-4">
                        <div className="aspect-[16/7] w-full overflow-hidden bg-[#221F1C] border border-[#1C1917]/15">
                          <img
                            src={meta.bannerImage}
                            alt={meta.bannerAlt || meta.label}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Pizza Size Legend Bar (Just like a real German Lieferkarte) */}
                  {meta.id === 'pizza' && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] bg-[#EFE8DA]/75 px-4 py-2.5 border border-[#1C1917]/10">
                      <span>
                        Alle Steinofen-Pizzen mit hausgemachter Tomatensoße &amp; Käse.
                      </span>
                      <span className="font-semibold text-[#1C1917] tabular-nums">
                        Größen: Normal Ø 26 cm &middot; Groß Ø 30 cm &middot; Familie 45&times;32 cm
                      </span>
                    </div>
                  )}

                  {/* Two-Column Printed Speisekarte Ledger */}
                  <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-1">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        id={`menu-item-${item.id}`}
                        className="group py-4 border-b border-[#1C1917]/10 flex flex-col justify-between gap-2.5 hover:bg-[#F3ECE0]/60 -mx-2.5 px-2.5 transition-colors duration-150"
                      >
                        <div className="flex items-baseline gap-2.5">
                          <span className="tabular-nums text-xs font-bold text-[#1D4E7A] w-6 shrink-0">
                            {item.number}
                          </span>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-baseline gap-2">
                              <h4 className="font-semibold text-[15.5px] text-[#1C1917] group-hover:text-[#1D4E7A] transition-colors">
                                {item.name}
                                {item.allergenCodes && item.allergenCodes.length > 0 && (
                                  <sup className="text-[10px] text-[#78716C] font-normal ml-1">
                                    {item.allergenCodes.join(',')}
                                  </sup>
                                )}
                              </h4>

                              {!item.sizes && (
                                <>
                                  <span
                                    className="hidden sm:block flex-1 h-2 menu-leader"
                                    aria-hidden="true"
                                  />
                                  <span className="tabular-nums font-bold text-[15px] text-[#1C1917] shrink-0 ml-auto sm:ml-0">
                                    {formatEuro(item.price)}
                                  </span>
                                </>
                              )}
                            </div>

                            {/* Quiet Editorial Inline Tag (Zero Pill Badges) */}
                            {item.tag && (
                              <div className="text-[10.5px] uppercase tracking-[0.16em] text-[#B5761F] font-semibold mt-0.5">
                                {item.tag}
                              </div>
                            )}

                            <p className="text-[13px] text-[#57534E] leading-relaxed mt-1">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        {/* Action Row: Pizza 3-Size Quick Select OR Standard Add/Configure */}
                        <div className="pl-8 flex flex-wrap items-center justify-between gap-2 pt-0.5">
                          {item.sizes ? (
                            <div className="flex flex-wrap items-center gap-1.5 w-full justify-between">
                              <div className="flex flex-wrap items-center gap-1.5">
                                {item.sizes.map((size) => (
                                  <button
                                    key={size.name}
                                    type="button"
                                    onClick={() => handleQuickAdd(item, size)}
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#EFE8DA] hover:bg-[#1C1917] hover:text-[#F6F1E7] text-[#1C1917] border border-[#1C1917]/15 text-xs transition-colors cursor-pointer"
                                    title={`${item.name} ${size.label} auf den Bestellzettel`}
                                  >
                                    <span className="font-medium">{size.shortLabel}</span>
                                    <span className="tabular-nums font-bold">
                                      {formatEuro(size.price)}
                                    </span>
                                    <Plus className="w-3 h-3 opacity-70" />
                                  </button>
                                ))}
                              </div>
                              <button
                                type="button"
                                onClick={() => openModalForItem(item)}
                                className="text-xs font-semibold text-[#1D4E7A] hover:underline cursor-pointer"
                              >
                                Sonderwunsch
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between w-full">
                              <span className="text-[11px] text-[#78716C]">
                                {item.meatOptions
                                  ? 'Fleisch, Soßen & Extras wählbar'
                                  : item.sauceOptions
                                  ? 'Soße wählbar'
                                  : 'Direkt bestellbar'}
                              </span>

                              <button
                                type="button"
                                id={`add-btn-${item.id}`}
                                onClick={() => handleQuickAdd(item)}
                                className="inline-flex items-center gap-1 px-3 py-1 bg-transparent hover:bg-[#1C1917] text-[#1C1917] hover:text-[#F6F1E7] border border-[#1C1917]/25 text-xs font-semibold transition-colors cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                <span>
                                  {item.meatOptions || item.sauceOptions
                                    ? 'Wählen'
                                    : 'Hinzufügen'}
                                </span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Print-style Allergen Footnote */}
          <div className="mt-12 pt-6 border-t border-[#1C1917]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#57534E]">
            <div>
              Alle Preise in Euro inkl. gesetzlicher MwSt. Änderungen der Tageskarte vorbehalten.
            </div>
            <button
              type="button"
              onClick={() => setShowAllergenLegend((v) => !v)}
              className="inline-flex items-center gap-1.5 font-semibold text-[#1D4E7A] hover:text-[#1C1917] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <Info className="w-3.5 h-3.5" />
              <span>
                {showAllergenLegend
                  ? 'Allergen-Legende verbergen'
                  : 'Allergen-Legende (A–N) anzeigen'}
              </span>
            </button>
          </div>

          <AnimatePresence>
            {showAllergenLegend && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="mt-4 pt-4 border-t border-[#1C1917]/10 grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-[#57534E]">
                  {ALLERGEN_LEGEND.map((a) => (
                    <div key={a.code}>
                      <strong className="text-[#1C1917]">{a.code}:</strong> {a.label}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Dish Customization Modal */}
      <AnimatePresence>
        {modalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setModalItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#14110F]/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[90vh] bg-[#F6F1E7] text-[#1C1917] border border-[#1C1917]/20 shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Modal Header */}
              <div className="px-6 py-5 bg-[#181614] text-[#F6F1E7] flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#D49B38] font-semibold tabular-nums">
                    Nr. {modalItem.number}
                  </span>
                  <h3 className="font-display text-2xl font-semibold mt-0.5 leading-snug">
                    {modalItem.name}
                  </h3>
                  <p className="text-xs text-[#C8BEB0] mt-1 leading-relaxed">
                    {modalItem.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setModalItem(null)}
                  className="p-1.5 text-[#C8BEB0] hover:text-white cursor-pointer shrink-0"
                  aria-label="Dialog schließen"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-5 flex-1 text-sm">
                {modalItem.sizes && (
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.18em] text-[#1D4E7A] font-semibold mb-2">
                      Größe wählen
                    </div>
                    <div className="space-y-1.5">
                      {modalItem.sizes.map((s) => (
                        <button
                          key={s.name}
                          type="button"
                          onClick={() => setSelectedSize(s.name)}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 border text-xs font-semibold transition-colors cursor-pointer ${
                            selectedSize === s.name
                              ? 'bg-[#1C1917] text-[#F6F1E7] border-[#1C1917]'
                              : 'bg-white/70 text-[#1C1917] border-[#1C1917]/15 hover:border-[#1D4E7A]'
                          }`}
                        >
                          <span>{s.label}</span>
                          <span className="tabular-nums">{formatEuro(s.price)}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {modalItem.meatOptions && (
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.18em] text-[#1D4E7A] font-semibold mb-2">
                      Fleisch / Falafel
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {modalItem.meatOptions.map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setSelectedMeat(m)}
                          className={`px-3 py-2 border text-xs font-medium text-left flex items-center justify-between transition-colors cursor-pointer ${
                            selectedMeat === m
                              ? 'bg-[#1D4E7A] text-[#F6F1E7] border-[#1D4E7A]'
                              : 'bg-white/70 text-[#1C1917] border-[#1C1917]/15 hover:border-[#1D4E7A]'
                          }`}
                        >
                          <span>{m}</span>
                          {selectedMeat === m && <Check className="w-3.5 h-3.5 shrink-0" />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {modalItem.sauceOptions && (
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.18em] text-[#1D4E7A] font-semibold mb-2">
                      Hausgemachte Soßen
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {modalItem.sauceOptions.map((sauce) => {
                        const active = selectedSauces.includes(sauce);
                        return (
                          <button
                            key={sauce}
                            type="button"
                            onClick={() =>
                              setSelectedSauces(
                                active
                                  ? selectedSauces.filter((x) => x !== sauce)
                                  : [...selectedSauces, sauce]
                              )
                            }
                            className={`px-3 py-2 border text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#EFE8DA] border-[#1C1917] text-[#1C1917]'
                                : 'bg-white/60 border-[#1C1917]/12 text-[#57534E]'
                            }`}
                          >
                            <span>{sauce}</span>
                            {active && <Check className="w-3.5 h-3.5 text-[#B5761F]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {modalItem.extraOptions && (
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.18em] text-[#1D4E7A] font-semibold mb-2">
                      Extras (optional)
                    </div>
                    <div className="space-y-1.5">
                      {modalItem.extraOptions.map((extra) => {
                        const active = selectedExtras.some((e) => e.name === extra.name);
                        return (
                          <button
                            key={extra.name}
                            type="button"
                            onClick={() =>
                              setSelectedExtras(
                                active
                                  ? selectedExtras.filter((e) => e.name !== extra.name)
                                  : [...selectedExtras, extra]
                              )
                            }
                            className={`w-full px-3.5 py-2 border text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#1C1917] text-[#F6F1E7] border-[#1C1917]'
                                : 'bg-white/70 text-[#1C1917] border-[#1C1917]/15 hover:border-[#1D4E7A]'
                            }`}
                          >
                            <span>{extra.name}</span>
                            <span className="tabular-nums font-bold">
                              +{formatEuro(extra.price)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#57534E] font-semibold mb-1.5">
                    Sonderwunsch (optional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="z. B. Ohne Zwiebeln, extra knusprig, gut gewürzt"
                    className="w-full px-3 py-2 bg-white/80 border border-[#1C1917]/20 text-xs text-[#1C1917] placeholder-[#78716C] focus:outline-none focus:border-[#1D4E7A]"
                  />
                </div>

                {modalItem.allergens && modalItem.allergens.length > 0 && (
                  <p className="text-[11px] text-[#78716C] pt-2 border-t border-[#1C1917]/10">
                    Allergene: {modalItem.allergens.join(', ')}
                  </p>
                )}
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-4 bg-[#EFE8DA] border-t border-[#1C1917]/15 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.15em] text-[#57534E] block">
                    Preis
                  </span>
                  <span className="font-display text-2xl font-semibold tabular-nums text-[#1C1917]">
                    {formatEuro(modalTotal)}
                  </span>
                </div>

                <button
                  type="button"
                  id="modal-confirm-add-btn"
                  onClick={handleConfirmModal}
                  className="px-6 py-3 bg-[#1C1917] hover:bg-[#1D4E7A] text-[#F6F1E7] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Auf den Bestellzettel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
