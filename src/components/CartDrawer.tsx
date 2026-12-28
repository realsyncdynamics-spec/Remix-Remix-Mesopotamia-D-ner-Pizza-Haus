import React, { useState } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  Phone,
  Copy,
  Check,
  ShoppingBag,
  Truck,
  Store,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CartItem, FulfillmentMode, MenuItem } from '../types';
import {
  CART_UPSELL_IDS,
  DELIVERY_ZONES,
  MENU_ITEMS,
  RESTAURANT_INFO,
} from '../data/menuData';
import { formatEuro } from '../utils/openingStatus';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onQuickAddMenuItem: (item: MenuItem) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onQuickAddMenuItem,
}) => {
  const [mode, setMode] = useState<FulfillmentMode>('abholung');
  const [customerName, setCustomerName] = useState('');
  const [deliveryArea, setDeliveryArea] = useState(DELIVERY_ZONES[0].area);
  const [streetAddress, setStreetAddress] = useState('');
  const [desiredTime, setDesiredTime] = useState('sofort');
  const [copied, setCopied] = useState(false);

  const totalSum = items.reduce((sum, item) => sum + item.totalPrice * item.quantity, 0);

  const upsellItems = MENU_ITEMS.filter(
    (m) =>
      (CART_UPSELL_IDS as readonly string[]).includes(m.id) &&
      !items.some((ci) => ci.menuItemId === m.id)
  );

  const buildOrderText = () => {
    const modeLabel = mode === 'lieferung' ? 'LIEFERUNG' : 'ABHOLUNG';
    let text = `Bestellzettel — Ihr Mesopotamia Neuhaus (${modeLabel})\n`;
    text += `----------------------------------------\n`;
    items.forEach((item) => {
      text += `${item.quantity}x [Nr. ${item.number}] ${item.name} — ${formatEuro(
        item.totalPrice * item.quantity
      )}\n`;
      if (item.selectedMeat) text += `   Fleisch: ${item.selectedMeat}\n`;
      if (item.selectedSalads && item.selectedSalads.length > 0) {
        text += `   Salat: ${item.selectedSalads.join(', ')}\n`;
      }
      if (item.selectedSauces.length > 0) {
        text += `   Soßen: ${item.selectedSauces.join(', ')}\n`;
      }
      if (item.selectedExtras.length > 0) {
        text += `   Extras: ${item.selectedExtras.map((e) => e.name).join(', ')}\n`;
      }
      if (item.notes) text += `   Hinweis: ${item.notes}\n`;
    });
    text += `----------------------------------------\n`;
    text += `Gesamtbetrag: ${formatEuro(totalSum)}\n`;
    if (customerName.trim()) text += `Name: ${customerName.trim()}\n`;
    if (mode === 'lieferung') {
      text += `Ortsteil: ${deliveryArea}\n`;
      if (streetAddress.trim()) text += `Adresse: ${streetAddress.trim()}\n`;
    } else {
      text += `Abholort: ${RESTAURANT_INFO.street}, ${RESTAURANT_INFO.zip} ${RESTAURANT_INFO.city}\n`;
    }
    text += `Wunschzeit: ${
      desiredTime === 'sofort'
        ? mode === 'lieferung'
          ? 'Schnellstmöglich (ca. 25–40 Min.)'
          : 'Schnellstmöglich (ca. 10–15 Min.)'
        : desiredTime
    }\n`;
    return text;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard blocked in restricted iframe
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#14110F]/75 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Ihr Bestellzettel"
            className="w-full max-w-md bg-[#F6F1E7] text-[#1C1917] h-full shadow-2xl border-l border-[#1C1917]/20 flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-[#181614] text-[#F6F1E7] flex items-center justify-between border-b border-white/10">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#D49B38] font-semibold">
                  Ihr Mesopotamia &middot; {RESTAURANT_INFO.phone}
                </p>
                <h3 className="font-display text-2xl font-semibold mt-0.5">
                  Ihr Bestellzettel
                </h3>
              </div>

              <div className="flex items-center gap-1.5">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearCart}
                    title="Bestellzettel leeren"
                    className="p-2 text-[#A89F91] hover:text-[#F6F1E7] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  id="close-cart-btn"
                  onClick={onClose}
                  aria-label="Bestellzettel schließen"
                  className="p-2 text-[#C8BEB0] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Fulfillment Mode Toggle */}
            <div className="grid grid-cols-2 border-b border-[#1C1917]/15 bg-[#EFE8DA]">
              <button
                type="button"
                onClick={() => setMode('abholung')}
                className={`py-3 px-4 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  mode === 'abholung'
                    ? 'bg-[#F6F1E7] text-[#1C1917] border-b-2 border-[#1D4E7A]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span>Abholung (10–15 Min.)</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('lieferung')}
                className={`py-3 px-4 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  mode === 'lieferung'
                    ? 'bg-[#F6F1E7] text-[#1C1917] border-b-2 border-[#1D4E7A]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <Truck className="w-3.5 h-3.5" />
                <span>Lieferung</span>
              </button>
            </div>

            {/* Scrollable Slip Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-10 h-10 text-[#A89F91] mb-3" />
                  <h4 className="font-display text-xl font-semibold text-[#1C1917]">
                    Worauf haben Sie heute Appetit?
                  </h4>
                  <p className="text-sm text-[#57534E] max-w-xs mt-1.5 leading-relaxed">
                    Wählen Sie Ihre Lieblingsgerichte aus unserer Karte — wir bereiten
                    alles frisch für Sie zu, sobald Sie kurz durchrufen.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 px-5 py-2.5 bg-[#1C1917] text-[#F6F1E7] text-xs font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    Zur Speisekarte
                  </button>
                </div>
              ) : (
                <>
                  {/* Itemized Kitchen Slip Rows */}
                  <div className="divide-y divide-[#1C1917]/12 border-b border-[#1C1917]/15">
                    {items.map((item) => (
                      <div key={item.id} className="py-3.5 space-y-2">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[#1C1917]">
                              <span className="tabular-nums text-[#1D4E7A] mr-1.5">
                                Nr. {item.number}
                              </span>
                              {item.name}
                            </div>
                            <div className="tabular-nums text-xs font-bold text-[#B5761F] mt-0.5">
                              {formatEuro(item.totalPrice * item.quantity)}
                              {item.quantity > 1 && (
                                <span className="font-normal text-[#78716C] ml-1.5">
                                  ({formatEuro(item.totalPrice)} / Stk.)
                                </span>
                              )}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`${item.name} entfernen`}
                            className="text-[#78716C] hover:text-[#991B1B] p-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {(item.selectedMeat ||
                          item.selectedSauces.length > 0 ||
                          item.selectedExtras.length > 0 ||
                          item.notes) && (
                          <div className="text-[11.5px] text-[#57534E] space-y-0.5 pl-1">
                            {item.selectedMeat && <div>Fleisch: {item.selectedMeat}</div>}
                            {item.selectedSalads && item.selectedSalads.length > 0 && (
                              <div>Salat: {item.selectedSalads.join(', ')}</div>
                            )}
                            {item.selectedSauces.length > 0 && (
                              <div>Soßen: {item.selectedSauces.join(', ')}</div>
                            )}
                            {item.selectedExtras.length > 0 && (
                              <div>
                                Extras: {item.selectedExtras.map((e) => e.name).join(', ')}
                              </div>
                            )}
                            {item.notes && (
                              <div className="italic text-[#1D4E7A]">
                                Hinweis: {item.notes}
                              </div>
                            )}
                          </div>
                        )}

                        <div className="flex items-center justify-end gap-2 pt-1">
                          <div className="inline-flex items-center border border-[#1C1917]/20 bg-white/70">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              aria-label="Menge verringern"
                              className="px-2 py-1 text-[#1C1917] hover:bg-[#EFE8DA] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-bold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              aria-label="Menge erhöhen"
                              className="px-2 py-1 text-[#1C1917] hover:bg-[#EFE8DA] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Friendly Host Recommendation Upsell Strip */}
                  {upsellItems.length > 0 && (
                    <div className="bg-[#EFE8DA]/80 border border-[#1C1917]/12 p-3.5 space-y-2.5">
                      <div className="text-[11px] uppercase tracking-[0.16em] text-[#1D4E7A] font-semibold">
                        Darf&rsquo;s noch etwas dazu sein?
                      </div>
                      <div className="space-y-1.5">
                        {upsellItems.map((suggestion) => (
                          <div
                            key={suggestion.id}
                            className="flex items-center justify-between gap-2 text-xs bg-[#FAF6EE] px-2.5 py-2 border border-[#1C1917]/10"
                          >
                            <div className="min-w-0">
                              <span className="font-semibold text-[#1C1917] truncate block">
                                {suggestion.name}
                              </span>
                              <span className="tabular-nums text-[#B5761F] font-bold">
                                +{formatEuro(suggestion.price)}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => onQuickAddMenuItem(suggestion)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#1C1917] hover:bg-[#1D4E7A] text-[#F6F1E7] text-[11px] font-semibold shrink-0 transition-colors cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                              <span>Dazu</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Guest & Delivery Details */}
                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block uppercase tracking-[0.15em] text-[#57534E] font-semibold mb-1">
                        Ihr Name (optional)
                      </label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="z. B. Familie Müller"
                        className="w-full px-3 py-2 bg-white/80 border border-[#1C1917]/20 text-xs text-[#1C1917] focus:outline-none focus:border-[#1D4E7A]"
                      />
                    </div>

                    {mode === 'lieferung' && (
                      <>
                        <div>
                          <label className="block uppercase tracking-[0.15em] text-[#57534E] font-semibold mb-1">
                            Liefergebiet
                          </label>
                          <select
                            value={deliveryArea}
                            onChange={(e) => setDeliveryArea(e.target.value)}
                            className="w-full px-3 py-2 bg-white/80 border border-[#1C1917]/20 text-xs text-[#1C1917] focus:outline-none focus:border-[#1D4E7A]"
                          >
                            {DELIVERY_ZONES.map((z) => (
                              <option key={z.area} value={z.area}>
                                {z.area} ({z.estimatedTime})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block uppercase tracking-[0.15em] text-[#57534E] font-semibold mb-1">
                            Straße &amp; Hausnummer
                          </label>
                          <input
                            type="text"
                            value={streetAddress}
                            onChange={(e) => setStreetAddress(e.target.value)}
                            placeholder="z. B. Eisfelder Straße 14"
                            className="w-full px-3 py-2 bg-white/80 border border-[#1C1917]/20 text-xs text-[#1C1917] focus:outline-none focus:border-[#1D4E7A]"
                          />
                        </div>
                      </>
                    )}

                    <div>
                      <label className="block uppercase tracking-[0.15em] text-[#57534E] font-semibold mb-1">
                        Wunschzeit
                      </label>
                      <select
                        value={desiredTime}
                        onChange={(e) => setDesiredTime(e.target.value)}
                        className="w-full px-3 py-2 bg-white/80 border border-[#1C1917]/20 text-xs text-[#1C1917] focus:outline-none focus:border-[#1D4E7A]"
                      >
                        <option value="sofort">
                          {mode === 'lieferung'
                            ? 'Schnellstmöglich (ca. 25–40 Min.)'
                            : 'Schnellstmöglich (ca. 10–15 Min.)'}
                        </option>
                        <option value="in 30 Minuten">In ca. 30 Minuten</option>
                        <option value="in 45 Minuten">In ca. 45 Minuten</option>
                        <option value="in 1 Stunde">In ca. 1 Stunde</option>
                      </select>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer Totals & Direct Telephone Order */}
            {items.length > 0 && (
              <div className="px-6 py-5 bg-[#EFE8DA] border-t border-[#1C1917]/15 space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#57534E] font-semibold">
                    Gesamtbetrag
                  </span>
                  <span className="font-display text-2xl font-semibold tabular-nums text-[#1C1917]">
                    {formatEuro(totalSum)}
                  </span>
                </div>
                <p className="text-[11px] text-[#57534E]">
                  Einfach kurz anrufen &amp; durchgeben &middot; {RESTAURANT_INFO.paymentNote}
                </p>

                <a
                  id="drawer-call-order-btn"
                  href={`tel:${RESTAURANT_INFO.phoneClean}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#D49B38] hover:bg-[#E0AA4B] text-[#181614] text-sm font-bold transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span className="tabular-nums">
                    Jetzt anrufen &amp; bestellen: {RESTAURANT_INFO.phone}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-white/75 hover:bg-white text-[#1C1917] border border-[#1C1917]/20 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1D4E7A]" />
                      <span>Bestellzettel kopiert</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Bestellzettel als Text kopieren</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
