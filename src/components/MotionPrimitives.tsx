import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export const EditorialReveal: React.FC<EditorialRevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 22,
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ParallaxFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  intensity?: number;
  priority?: boolean;
}

export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  intensity = 28,
  priority = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-intensity, intensity]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#221F1C] ${className}`}
    >
      {failed ? (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#24201C] to-[#181614] text-[#D49B38]">
          <svg
            viewBox="0 0 40 40"
            className="w-8 h-8 mb-2 opacity-70"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <polygon points="20,4 36,20 20,36 4,20" />
            <polygon points="20,11 29,20 20,29 11,20" />
          </svg>
          <span className="text-xs uppercase tracking-[0.2em] text-[#E6DDD0]/80">
            Mesopotamia Neuhaus
          </span>
        </div>
      ) : (
        <motion.img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          style={prefersReducedMotion ? undefined : { y, scale: 1.08 }}
          className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
        />
      )}
    </div>
  );
};

interface MesopotamiaDividerProps {
  dark?: boolean;
  className?: string;
}

export const MesopotamiaDivider: React.FC<MesopotamiaDividerProps> = ({
  dark = false,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const lineColor = dark ? 'bg-[#E6DDD0]/20' : 'bg-[#1C1917]/15';
  const accentStroke = dark ? '#D49B38' : '#1D4E7A';

  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <motion.div
        initial={prefersReducedMotion ? undefined : { scaleX: 0 }}
        whileInView={prefersReducedMotion ? undefined : { scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className={`h-px flex-1 origin-right ${lineColor}`}
      />
      <svg
        viewBox="0 0 44 16"
        className="w-11 h-4 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M2 8 L10 3 L18 8 L10 13 Z M26 8 L34 3 L42 8 L34 13 Z"
          stroke={accentStroke}
          strokeWidth="1.1"
          opacity="0.7"
        />
        <path
          d="M17 8 L22 2.5 L27 8 L22 13.5 Z"
          fill={dark ? '#D49B38' : '#B5761F'}
          opacity="0.9"
        />
      </svg>
      <motion.div
        initial={prefersReducedMotion ? undefined : { scaleX: 0 }}
        whileInView={prefersReducedMotion ? undefined : { scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className={`h-px flex-1 origin-left ${lineColor}`}
      />
    </div>
  );
};
