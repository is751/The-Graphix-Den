import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useRouter } from '../context/RouterContext';

interface HeroSlide {
  id: string;
  label: string;
  title: string;
  image: string;
  alt: string;
  to: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'studio-showcase',
    label: 'Creative Studio',
    title: 'Branding, UI/UX & 3D Digital Production',
    image: '/src/assets/images/hero_agency_showcase_1796188944618.jpg',
    alt: 'The Graphix Den creative studio showcasing branding, UI mockups, and 3D sculpture',
    to: '/services',
  },
  {
    id: 'workstation',
    label: 'Graphic Design',
    title: 'Editorial Typography & 3D Art Direction',
    image: '/src/assets/images/hero_creative_workstation_1796188944126.jpg',
    alt: 'Creative director studio workstation with graphic design typography and 3D modeling',
    to: '/services/graphic-design-branding',
  },
  {
    id: 'motion-3d',
    label: 'Motion & 3D',
    title: 'Kinetic 3D Motion & Visual Systems',
    image: '/src/assets/images/portfolio_motion_3d_1796188188726.jpg',
    alt: 'Abstract 3D brushed titanium and electric blue optical glass rings',
    to: '/services/video-editing-motion-graphics',
  },
  {
    id: 'web-platform',
    label: 'Web Design',
    title: 'Responsive Websites & Digital Platforms',
    image: '/src/assets/images/portfolio_web_platform_1796188188053.jpg',
    alt: 'Modern dark-mode corporate website displayed in a design studio',
    to: '/services/website-design-development',
  },
];

const SECONDARY_TILES = [
  {
    title: 'Brand Identity & Print',
    image: '/src/assets/images/portfolio_brand_identity_1796188187134.jpg',
    alt: 'Luxury brand identity stationery and business cards',
    to: '/services/graphic-design-branding',
  },
  {
    title: 'Social Media Campaigns',
    image: '/src/assets/images/portfolio_social_campaign_1796188187933.jpg',
    alt: 'Art-directed social media advertising campaign posters',
    to: '/services/social-media-design',
  },
  {
    title: 'Digital Art & Gaming',
    image: '/src/assets/images/portfolio_digital_art_1796188188042.jpg',
    alt: 'Custom futuristic digital illustration and gaming environment artwork',
    to: '/services/digital-art-creative-design',
  },
];

export function HeroVisualShowcase() {
  const { navigate } = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, x: -36 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-3"
    >
      {/* Primary Showcase Frame */}
      <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#071426] aspect-[16/10] group">
        <a
          href={activeSlide.to}
          onClick={(e) => {
            e.preventDefault();
            navigate(activeSlide.to);
          }}
          className="block w-full h-full focus-visible:outline-2 focus-visible:outline-[#00A8FF]"
        >
          <img
            key={activeSlide.id}
            src={activeSlide.image}
            alt={activeSlide.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#05070B]/90 via-[#05070B]/20 to-transparent pointer-events-none"
          />
          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-xs text-[#00A8FF]">{activeSlide.label}</p>
              <p className="font-display text-base sm:text-lg font-semibold text-white">
                {activeSlide.title}
              </p>
            </div>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#087BFF]/25 border border-[#00A8FF]/50 text-white shrink-0 group-hover:bg-[#087BFF] transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
        </a>
      </div>

      {/* Interactive Slide Switcher */}
      <div className="grid grid-cols-4 gap-2" role="tablist" aria-label="Hero showcase highlights">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`px-2.5 py-2 rounded-lg text-xs font-medium text-left transition-all cursor-pointer border truncate ${
                isActive
                  ? 'bg-[#087BFF]/20 border-[#00A8FF] text-white'
                  : 'bg-[#071426]/80 border-white/10 text-[#AAB4C3] hover:text-white hover:border-white/25'
              }`}
            >
              {slide.label}
            </button>
          );
        })}
      </div>

      {/* Three-Image Studio Discipline Strip */}
      <div className="grid grid-cols-3 gap-3">
        {SECONDARY_TILES.map((tile) => (
          <a
            key={tile.title}
            href={tile.to}
            onClick={(e) => {
              e.preventDefault();
              navigate(tile.to);
            }}
            className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#071426] aspect-[4/3] focus-visible:outline-2 focus-visible:outline-[#00A8FF]"
          >
            <img
              src={tile.image}
              alt={tile.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#05070B]/90 via-[#05070B]/20 to-transparent pointer-events-none"
            />
            <span className="absolute bottom-2.5 left-3 right-3 text-[11px] sm:text-xs font-medium text-white truncate">
              {tile.title}
            </span>
          </a>
        ))}
      </div>
    </motion.div>
  );
}
