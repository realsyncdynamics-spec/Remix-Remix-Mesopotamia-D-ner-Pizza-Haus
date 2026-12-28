import React, { useState } from 'react';
import { X, Check, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CartItem } from '../types';
import {
  DEFAULT_MEATS,
  DEFAULT_SALADS,
  DEFAULT_SAUCES,
  DEFAULT_EXTRAS,
} from '../data/menuData';
import { formatEuro } from '../utils/openingStatus';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface DonerConfiguratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

const BREAD_OPTIONS = [
  { id: 'doner-classic', number: '01', label: 'Sesam-Fladenbrot (Klassisch)', price: 6.5 },
  { id: 'doner-big', number: '03', label: 'Big Döner Fladenbrot (XXL)', price: 8.5 },
  { id: 'durum-classic', number: '05', label: 'Dürüm (Gerollte Yufka)', price: 7.5 },
  { id: 'doner-box', number: '04', label: 'Döner-Box mit Pommes', price: 6.5 },
  { id: 'teller-doner-pommes', number: '10', label: 'Großer Döner-Teller', price: 10.5 },
];

export const DonerConfiguratorModal: React.FC<DonerConfiguratorModalProps> = ({
  isOpen,
  onClose,
  onAddToCart,
}) => {
  const [bread, setBread] = useState(BREAD_OPTIONS[0]);
  const [meat, setMeat] = useState(DEFAULT_MEATS[0]);
  const [salads, setSalads] = useState<string[]>([
    'Eisbergsalat',
    'Tomaten',
    'Gurken',
    'Rotkohl',
    'Zwiebeln',
  ]);
  const [sauces, setSauces] = useState<string[]>([DEFAULT_SAUCES[0]]);
  const [extras, setExtras] = useState<{ name: string; price: number }[]>([]);
  const [notes, setNotes] = useState('');

  const toggleItem = (list: string[], value: string, setter: (v: string[]) => void) => {
    setter(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  };

  const toggleExtra = (extra: { name: string; price: number }) => {
    const exists = extras.some((e) => e.name === extra.name);
    setExtras(exists ? extras.filter((e) => e.name !== extra.name) : [...extras, extra]);
  };

  const extrasTotal = extras.reduce((sum, e) => sum + e.price, 0);
  const totalPrice = bread.price + extrasTotal;

  const handleConfirm = () => {
    onAddToCart({
      id: `custom-${bread.id}-${Date.now()}`,
      menuItemId: bread.id,
      number: bread.number,
      name: `Wunsch-${bread.label}`,
      category: 'doner',
      basePrice: bread.price,
      totalPrice,
      quantity: 1,
      selectedMeat: meat,
      selectedSalads: salads,
      selectedSauces: sauces,
      selectedExtras: extras,
      notes: notes.trim() || undefined,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#14110F]/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] bg-[#F6F1E7] text-[#1C1917] border border-[#1C1917]/20 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-[#181614] text-[#F6F1E7] flex items-center justify-between border-b border-white/10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#D49B38]">
                  Individuelle Zubereitung
                </p>
                <h3 className="font-display text-2xl font-semibold mt-0.5">
                  Wunsch-Döner zusammenstellen
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-[#C8BEB0] hover:text-white transition-colors cursor-pointer"
                aria-label="Konfigurator schließen"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm">
              {/* 1. Basis */}
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#1D4E7A] font-semibold mb-2.5">
                  1. Basis wählen
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {BREAD_OPTIONS.map((opt) => {
                    const active = bread.id === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setBread(opt)}
                        className={`flex items-center justify-between px-3.5 py-2.5 border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1C1917] text-[#F6F1E7] border-[#1C1917]'
                            : 'bg-[#EFE8DA]/70 text-[#1C1917] border-[#1C1917]/15 hover:border-[#1D4E7A]'
                        }`}
                      >
                        <span className="font-medium pr-2">
                          <span className="tabular-nums opacity-65 mr-1.5">{opt.number}</span>
                          {opt.label}
                        </span>
                        <span className="tabular-nums font-bold shrink-0">
                          {formatEuro(opt.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Fleisch / Falafel */}
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#1D4E7A] font-semibold mb-2.5">
                  2. Fleisch oder Vegetarisch
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {DEFAULT_MEATS.map((m) => {
                    const active = meat === m;
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMeat(m)}
                        className={`flex items-center justify-between px-3.5 py-2.5 border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1D4E7A] text-[#F6F1E7] border-[#1D4E7A]'
                            : 'bg-white/60 text-[#1C1917] border-[#1C1917]/15 hover:border-[#1D4E7A]'
                        }`}
                      >
                        <span className="font-medium">{m}</span>
                        {active && <Check className="w-4 h-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Frischer Salat */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#1D4E7A] font-semibold">
                    3. Frischer Salat
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSalads(salads.length === DEFAULT_SALADS.length ? [] : [...DEFAULT_SALADS])
                    }
                    className="text-xs text-[#57534E] hover:text-[#1C1917] underline cursor-pointer"
                  >
                    {salads.length === DEFAULT_SALADS.length ? 'Alles abwählen' : 'Mit allem'}
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {DEFAULT_SALADS.map((s) => {
                    const active = salads.includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => toggleItem(salads, s, setSalads)}
                        className={`flex items-center justify-between px-3 py-2 border text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#EFE8DA] border-[#1C1917] text-[#1C1917]'
                            : 'bg-white/50 border-[#1C1917]/12 text-[#57534E]'
                        }`}
                      >
                        <span>{s}</span>
                        {active && <Check className="w-3.5 h-3.5 text-[#1D4E7A]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. Hausgemachte Soßen */}
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#1D4E7A] font-semibold mb-2.5">
                  4. Hausgemachte Soßen
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {DEFAULT_SAUCES.map((sauce) => {
                    const active = sauces.includes(sauce);
                    return (
                      <button
                        key={sauce}
                        type="button"
                        onClick={() => toggleItem(sauces, sauce, setSauces)}
                        className={`flex items-center justify-between px-3 py-2 border text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#EFE8DA] border-[#1C1917] text-[#1C1917]'
                            : 'bg-white/50 border-[#1C1917]/12 text-[#57534E]'
                        }`}
                      >
                        <span>{sauce}</span>
                        {active && <Check className="w-3.5 h-3.5 text-[#B5761F]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 5. Extras */}
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#1D4E7A] font-semibold mb-2.5">
                  5. Extras (optional)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {DEFAULT_EXTRAS.map((extra) => {
                    const active = extras.some((e) => e.name === extra.name);
                    return (
                      <button
                        key={extra.name}
                        type="button"
                        onClick={() => toggleExtra(extra)}
                        className={`flex items-center justify-between px-3 py-2 border text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1C1917] text-[#F6F1E7] border-[#1C1917]'
                            : 'bg-white/50 text-[#1C1917] border-[#1C1917]/15 hover:border-[#1D4E7A]'
                        }`}
                      >
                        <span>{extra.name}</span>
                        <span className="tabular-nums font-bold">+{formatEuro(extra.price)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sonderwunsch */}
              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#57534E] font-semibold mb-1.5">
                  Hinweis für die Küche
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="z. B. Brot extra kross, Soße separat, wenig Zwiebeln"
                  className="w-full px-3.5 py-2.5 bg-white/80 border border-[#1C1917]/20 text-sm text-[#1C1917] placeholder-[#78716C] focus:outline-none focus:border-[#1D4E7A]"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-[#EFE8DA] border-t border-[#1C1917]/15 flex items-center justify-between gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#57534E]">
                  Gesamtpreis
                </div>
                <div className="font-display text-2xl font-semibold tabular-nums text-[#1C1917]">
                  {formatEuro(totalPrice)}
                </div>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#1C1917] hover:bg-[#1D4E7A] text-[#F6F1E7] text-sm font-semibold transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Auf den Bestellzettel</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
