import React from 'react';
import { Phone, MapPin } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#14110F] text-[#C8BEB0] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-3">
          <div className="font-display text-2xl font-semibold tracking-[0.06em] uppercase text-[#F6F1E7]">
            Mesopotamia
          </div>
          <p className="text-sm text-[#A89F91] leading-relaxed max-w-sm">
            Wo türkische Tradition auf deutsche Gastfreundschaft trifft — Ihr{' '}
            {RESTAURANT_INFO.fullName} in {RESTAURANT_INFO.city}. Täglich frisch vom
            Drehspieß und aus dem Steinofen.
          </p>
        </div>

        <div className="md:col-span-3 space-y-2.5 text-sm">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#D49B38] font-semibold">
            Navigation
          </div>
          <ul className="space-y-2">
            {[
              { id: 'speisekarte', label: 'Speise- & Lieferkarte' },
              { id: 'spezialitaeten', label: 'Beliebteste Gerichte' },
              { id: 'zweistromland', label: 'Über uns' },
              { id: 'liefergebiet', label: 'Liefergebiet & Anfahrt' },
            ].map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="hover:text-[#F6F1E7] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4 space-y-2.5 text-sm">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#D49B38] font-semibold">
            Kontakt &amp; Bestellung
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#D49B38] mt-0.5 shrink-0" />
            <span>
              {RESTAURANT_INFO.street}, {RESTAURANT_INFO.zip} {RESTAURANT_INFO.city}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-[#D49B38] shrink-0" />
            <a
              href={`tel:${RESTAURANT_INFO.phoneClean}`}
              className="text-[#F6F1E7] hover:text-[#D49B38] font-semibold tabular-nums transition-colors"
            >
              {RESTAURANT_INFO.phone}
            </a>
          </div>
          <p className="text-xs text-[#8C8276] pt-1">{RESTAURANT_INFO.paymentNote}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8C8276]">
          <span>
            &copy; {new Date().getFullYear()} {RESTAURANT_INFO.fullName}, Neuhaus am Rennweg
          </span>
          <span>Alle Preise inkl. gesetzl. MwSt. &middot; Änderungen vorbehalten</span>
        </div>
      </div>
    </footer>
  );
};
