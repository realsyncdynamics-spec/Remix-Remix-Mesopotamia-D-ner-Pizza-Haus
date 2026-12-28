import React, { useRef } from 'react';
import { Phone, ArrowDownRight, MapPin, Clock, SlidersHorizontal } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { RESTAURANT_INFO } from '../data/menuData';
import { PHOTO_ASSETS } from '../data/assets';
import { CurrentOpenStatus } from '../utils/openingStatus';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface HeroProps {
  status: CurrentOpenStatus;
  onExploreMenu: () => void;
  onOpenConfigurator: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  status,
  onExploreMenu,
  onOpenConfigurator,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[90vh] flex flex-col justify-end bg-[#181614] text-[#F6F1E7] overflow-hidden pt-24"
    >
      {/* Full-bleed Authentic Kitchen & Rotisserie Close-up with Scroll Parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src={PHOTO_ASSETS.heroDrehspiess}
          alt="Frisch heruntergeschnittenes Drehspießfleisch auf warmem Sesam-Fladenbrot vor dem glühenden Steinofen bei Mesopotamia"
          referrerPolicy="no-referrer"
          style={prefersReducedMotion ? undefined : { y: bgY, scale: bgScale }}
          className="w-full h-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14110F]/92 via-[#14110F]/70 to-[#14110F]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14110F] via-[#14110F]/30 to-[#14110F]/45" />
      </div>

      {/* Main Personal & Sales-Driven Editorial Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-16 pb-10 sm:pb-14">
        <div className="max-w-3xl">
          <motion.p
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#D49B38] font-semibold mb-4"
          >
            {RESTAURANT_INFO.street} &middot; {RESTAURANT_INFO.zip} {RESTAURANT_INFO.city}
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08, ease: EDITORIAL_EASE }}
            className="font-display text-[clamp(2.3rem,5vw,4.35rem)] font-semibold leading-[1.07] tracking-[-0.02em] text-[#F6F1E7]"
          >
            Wo türkische Tradition auf deutsche Gastfreundschaft trifft.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: EDITORIAL_EASE }}
            className="font-display italic text-xl sm:text-2xl text-[#EBDCC3] mt-3"
          >
            Ihr Mesopotamia in Neuhaus am Rennweg.
          </motion.p>

          <motion.p
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EDITORIAL_EASE }}
            className="mt-5 text-base sm:text-[17px] text-[#E6DDD0]/92 max-w-xl leading-relaxed"
          >
            Schön, dass Sie da sind! Bei uns bekommen Sie täglich frischen Döner
            Kebab, knusprige Steinofen-Pizza, goldbraune Pide und echte
            hausgemachte Soßen — in 10–15 Minuten heiß zum Abholen, gemütlich bei
            uns am Tisch oder direkt nach Hause geliefert.
          </motion.p>

          {/* Direct Sales & Conversion Actions */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.26, ease: EDITORIAL_EASE }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              id="hero-explore-menu-btn"
              onClick={onExploreMenu}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#D49B38] hover:bg-[#E0AA4B] text-[#181614] text-sm font-bold tracking-[0.02em] transition-colors duration-200 cursor-pointer"
            >
              <span>Jetzt bestellen &amp; Karte ansehen</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <a
              id="hero-call-primary"
              href={`tel:${RESTAURANT_INFO.phoneClean}`}
              className="inline-flex items-center gap-2.5 px-5 py-3.5 bg-[#F6F1E7] hover:bg-[#EBDCC3] text-[#181614] text-sm font-bold tabular-nums transition-colors duration-200"
            >
              <Phone className="w-4 h-4 text-[#1D4E7A]" />
              <span>Anrufen: {RESTAURANT_INFO.phone}</span>
            </a>

            <button
              type="button"
              id="hero-build-doner-btn"
              onClick={onOpenConfigurator}
              className="inline-flex items-center gap-2 px-4 py-3.5 text-[#F6F1E7]/90 hover:text-[#D49B38] text-sm font-medium transition-colors duration-200 cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#D49B38]" />
              <span className="underline underline-offset-4 decoration-white/30">
                Wunsch-Döner bauen
              </span>
            </button>
          </motion.div>
        </div>

        {/* Grounded Bottom Fact Ledger */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34, ease: EDITORIAL_EASE }}
          className="mt-12 sm:mt-14 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm"
        >
          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-[#D49B38] mt-1 shrink-0" />
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-[#C8BEB0]">
                Öffnungszeiten heute
              </div>
              <div className="font-semibold text-[#F6F1E7] mt-0.5">
                {status.statusText}
                <span className="font-normal text-[#C8BEB0]"> — {status.subText}</span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="w-4 h-4 text-[#D49B38] mt-1 shrink-0" />
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-[#C8BEB0]">
                Abholung &amp; Lieferservice
              </div>
              <a
                id="hero-quick-call-cta"
                href={`tel:${RESTAURANT_INFO.phoneClean}`}
                className="font-semibold text-[#F6F1E7] hover:text-[#D49B38] transition-colors tabular-nums mt-0.5 inline-block"
              >
                {RESTAURANT_INFO.phone}
              </a>
              <span className="block text-xs text-[#C8BEB0]">
                Ohne Wartezeit vorbestellen &middot; ab {RESTAURANT_INFO.prepTimeMinutes} Min. fertig
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#D49B38] mt-1 shrink-0" />
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-[#C8BEB0]">
                Mitten in Neuhaus
              </div>
              <div className="font-semibold text-[#F6F1E7] mt-0.5">
                {RESTAURANT_INFO.street}, {RESTAURANT_INFO.zip} Neuhaus
              </div>
              <span className="block text-xs text-[#C8BEB0]">
                {RESTAURANT_INFO.paymentNote}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
