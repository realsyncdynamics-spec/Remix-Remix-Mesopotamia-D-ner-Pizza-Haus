import React from 'react';
import { Plus, ArrowRight, SlidersHorizontal, Phone } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { CartItem, MenuItem } from '../types';
import { PHOTO_ASSETS } from '../data/assets';
import {
  SIGNATURE_HIGHLIGHTS,
  HOST_BUNDLES,
  HostBundle,
  RESTAURANT_INFO,
} from '../data/menuData';
import { formatEuro } from '../utils/openingStatus';
import {
  EditorialReveal,
  ParallaxFrame,
  MesopotamiaDivider,
  EDITORIAL_EASE,
} from './MotionPrimitives';

interface HeritageShowcaseProps {
  onQuickConfigure: (item: MenuItem) => void;
  onAddDirect: (item: CartItem) => void;
  onAddBundle: (bundle: HostBundle) => void;
  onExploreMenu: () => void;
}

export const HeritageShowcase: React.FC<HeritageShowcaseProps> = ({
  onQuickConfigure,
  onAddDirect,
  onAddBundle,
  onExploreMenu,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const handleInstantAddHighlight = (entry: (typeof SIGNATURE_HIGHLIGHTS)[number]) => {
    const item = entry.menuItem;
    const quick = entry.defaultQuickConfig;
    const chosenSize = 'size' in quick ? quick.size : undefined;
    const chosenMeat = 'meat' in quick ? quick.meat : undefined;
    const chosenSauces = 'sauces' in quick && quick.sauces ? quick.sauces : [];
    const price = chosenSize ? chosenSize.price : item.price;

    onAddDirect({
      id: `${item.id}-quick-${Date.now()}`,
      menuItemId: item.id,
      number: item.number,
      name: chosenSize ? `${item.name} (${chosenSize.shortLabel})` : item.name,
      category: item.category,
      basePrice: price,
      totalPrice: price,
      quantity: 1,
      selectedSize: chosenSize?.label,
      selectedMeat: chosenMeat,
      selectedSauces: chosenSauces,
      selectedExtras: [],
    });
  };

  return (
    <>
      {/* SECTION 1: Bestsellers — Direct 1-Click Sales Cards */}
      <section
        id="spezialitaeten"
        className="bg-[#F6F1E7] text-[#1C1917] py-20 sm:py-24 border-b border-[#1C1917]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#1D4E7A] font-semibold">
                Am häufigsten bestellt in Neuhaus
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.02em] text-[#1C1917] mt-2">
                Unsere Lieblinge — direkt auf Ihren Zettel
              </h2>
            </div>
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4E7A] hover:text-[#B5761F] transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>Komplette Speise- &amp; Lieferkarte</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </EditorialReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {SIGNATURE_HIGHLIGHTS.map((entry, idx) => {
              const displayPrice =
                'size' in entry.defaultQuickConfig && entry.defaultQuickConfig.size
                  ? entry.defaultQuickConfig.size.price
                  : entry.menuItem.price;

              return (
                <motion.article
                  key={entry.id}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: EDITORIAL_EASE }}
                  className="group flex flex-col bg-[#FAF6EE] border border-[#1C1917]/12 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#221F1C]">
                    <img
                      src={entry.image}
                      alt={entry.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.18em] text-[#B5761F] font-semibold">
                        {entry.kicker}
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[#1C1917] mt-1.5 leading-snug">
                        {entry.title}
                      </h3>
                      <p className="text-sm text-[#57534E] leading-relaxed mt-2.5">
                        {entry.caption}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#1C1917]/10 space-y-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="tabular-nums text-base font-bold text-[#1C1917]">
                          {formatEuro(displayPrice)}
                          {'size' in entry.defaultQuickConfig && entry.defaultQuickConfig.size && (
                            <span className="text-xs font-normal text-[#57534E] ml-1.5">
                              ({entry.defaultQuickConfig.size.shortLabel})
                            </span>
                          )}
                        </span>
                        <button
                          type="button"
                          onClick={() => onQuickConfigure(entry.menuItem)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4E7A] hover:underline cursor-pointer"
                        >
                          <SlidersHorizontal className="w-3 h-3" />
                          <span>Anpassen</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleInstantAddHighlight(entry)}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1C1917] hover:bg-[#1D4E7A] text-[#F6F1E7] text-xs font-bold uppercase tracking-[0.08em] transition-colors duration-200 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Direkt auf den Bestellzettel</span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: Personal Host Story + Ready-to-Order Bundles */}
      <section
        id="zweistromland"
        className="bg-[#181614] text-[#F6F1E7] py-20 sm:py-28 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Personal Host Message Left */}
            <EditorialReveal className="lg:col-span-5 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D49B38] font-semibold">
                Persönlich für Sie in Neuhaus da
              </p>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.55rem] font-semibold leading-[1.12] text-[#F6F1E7]">
                Wo türkische Tradition auf deutsche Kultur trifft —{' '}
                <span className="italic font-normal text-[#EBDCC3]">
                  Ihr Mesopotamia Neuhaus am Rennweg.
                </span>
              </h2>

              <p className="text-[#E6DDD0]/90 text-base leading-relaxed">
                Liebe Nachbarn, liebe Stammgäste und Gäste am Rennsteig — gutes Essen
                verbindet Menschen. Bei uns treffen alte Rezepte aus dem Zweistromland
                und der Türkei auf echte Thüringer Herzlichkeit: knuspriges
                Fladenbrot, fein gewürztes Fleisch, duftende Kräuter und ofenfrische
                Pizza, die satt und glücklich macht.
              </p>

              <p className="text-[#C8BEB0] text-sm sm:text-[15px] leading-relaxed">
                Ob Sie in der Mittagspause schnell einen heißen Dürüm holen, abends
                mit der Familie Pizza bestellen oder gemütlich bei uns an der{' '}
                {RESTAURANT_INFO.street} essen: Wir bereiten jede Bestellung frisch
                und mit derselben Sorgfalt zu wie für unsere eigene Familie.
              </p>

              <div className="pt-2">
                <p className="font-display italic text-lg text-[#D49B38]">
                  &bdquo;Kommen Sie vorbei oder rufen Sie uns an — wir freuen uns auf Sie!&ldquo;
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-[#A89F91] mt-1">
                  Ihr Team vom Mesopotamia &middot; Neuhaus am Rennweg
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={`tel:${RESTAURANT_INFO.phoneClean}`}
                  className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#D49B38] hover:bg-[#E0AA4B] text-[#181614] text-sm font-bold tabular-nums transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Jetzt direkt vorbestellen: {RESTAURANT_INFO.phone}</span>
                </a>
              </div>
            </EditorialReveal>

            {/* Authentic Culinary Table & Baklava Photography Right (ZERO fake town images) */}
            <div className="lg:col-span-7 space-y-6">
              <EditorialReveal delay={0.1}>
                <figure>
                  <ParallaxFrame
                    src={PHOTO_ASSETS.traditionTisch}
                    alt="Reich gedeckter Tisch mit frischem Döner Kebab, gerolltem Dürüm, Lahmacun, hausgemachten Soßen und heißem türkischem Tee bei Mesopotamia"
                    className="aspect-[16/10] w-full border border-white/10"
                    intensity={20}
                  />
                  <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#A89F91]">
                    <span>
                      Frisch belegt, warm serviert — Döner, Dürüm, Lahmacun &amp; Çay
                    </span>
                    <span className="uppercase tracking-[0.16em] text-[#D49B38]">
                      Hausgemachte Soßen täglich frisch
                    </span>
                  </figcaption>
                </figure>
              </EditorialReveal>

              <EditorialReveal
                delay={0.16}
                className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-[#221F1C] border border-white/10 p-4 sm:p-5"
              >
                <div className="sm:col-span-5 aspect-[4/3] overflow-hidden bg-[#181614]">
                  <img
                    src={PHOTO_ASSETS.baklavaAyran}
                    alt="Hausgemachte Pistazien-Baklava, eiskalter Ayran und heißer türkischer Tee"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 space-y-2">
                  <div className="text-[11px] uppercase tracking-[0.18em] text-[#D49B38] font-semibold">
                    Unser persönlicher Tipp &middot; Nr. 35 &amp; Nr. 38
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#F6F1E7]">
                    Süßer Abschluss mit Pistazien-Baklava &amp; Ayran
                  </h3>
                  <p className="text-sm text-[#C8BEB0] leading-relaxed">
                    Probieren Sie zu Ihrem Döner unseren gekühlten Ayran (2,00 €)
                    oder nehmen Sie eine Portion frische Pistazien-Baklava (4,50 €)
                    mit nach Hause.
                  </p>
                </div>
              </EditorialReveal>
            </div>
          </div>

          {/* Ready-to-Order Host Recommendations (Conversion-focused Meal Sets) */}
          <MesopotamiaDivider dark className="my-14" />

          <EditorialReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D49B38] font-semibold">
                  Schnell bestellt für heute
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F6F1E7] mt-1">
                  Beliebte Zusammenstellungen unserer Gäste
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#B8AFA2] max-w-md">
                Mit einem Klick komplett auf Ihrem Bestellzettel — alle Bestandteile
                lassen sich dort jederzeit anpassen.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HOST_BUNDLES.map((bundle) => (
                <div
                  key={bundle.id}
                  className="bg-[#221F1C] border border-white/12 p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.18em] text-[#D49B38] font-semibold">
                      {bundle.occasion}
                    </div>
                    <h4 className="font-display text-xl font-semibold text-[#F6F1E7] mt-1.5 leading-snug">
                      {bundle.title}
                    </h4>
                    <p className="text-sm text-[#C8BEB0] leading-relaxed mt-2">
                      {bundle.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="font-display text-xl font-semibold tabular-nums text-[#F6F1E7]">
                      {formatEuro(bundle.totalPrice)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAddBundle(bundle)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#D49B38] hover:bg-[#E0AA4B] text-[#181614] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Auf den Zettel</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </EditorialReveal>
        </div>
      </section>
    </>
  );
};
