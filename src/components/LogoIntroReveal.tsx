import { motion, useReducedMotion } from 'motion/react';
import { BRAND_ASSETS } from '../config/agencyConfig';

interface LogoShowcaseCardProps {
  className?: string;
}

export function LogoShowcaseCard({ className = '' }: LogoShowcaseCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-2xl overflow-hidden border border-white/15 bg-black p-6 sm:p-8 flex flex-col items-center justify-center ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(8,123,255,0.22),transparent_70%)] pointer-events-none"
      />
      <motion.img
        src={BRAND_ASSETS.logo}
        alt="The Graphix Den Official Brand Emblem"
        referrerPolicy="no-referrer"
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-52 sm:w-64 h-auto object-contain"
      />
      <div className="relative z-10 mt-4 pt-4 border-t border-white/10 w-full flex items-center justify-between text-xs text-[#AAB4C3]">
        <span>Official Studio Mark</span>
        <span className="text-white font-medium">@the_graphix_den</span>
      </div>
    </motion.div>
  );
}
