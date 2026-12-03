import { BRAND_ASSETS } from '../config/agencyConfig';

interface LogoMarkProps {
  compact?: boolean;
  className?: string;
}

export function LogoMark({ compact = false, className = '' }: LogoMarkProps) {
  if (compact) {
    return (
      <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
        <span className="relative h-9 w-9 rounded-lg overflow-hidden bg-black border border-white/15 shrink-0 flex items-center justify-center">
          <img
            src={BRAND_ASSETS.logo}
            alt="The Graphix Den logo"
            referrerPolicy="no-referrer"
            className="h-11 w-11 object-cover object-top scale-125"
          />
        </span>
        <span className="font-display font-bold tracking-tight text-white text-base sm:text-lg whitespace-nowrap shrink-0">
          THE GRAPHIX DEN
        </span>
      </span>
    );
  }

  return (
    <div className={`inline-flex items-center justify-center rounded-xl overflow-hidden bg-black ${className}`}>
      <img
        src={BRAND_ASSETS.logo}
        alt="The Graphix Den official brand logo"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain"
      />
    </div>
  );
}
