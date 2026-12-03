import { useRef, useState } from 'react';
import { ArrowUpRight, ImagePlus, RotateCcw } from 'lucide-react';
import { PortfolioProject } from '../data/portfolioData';
import { useRouter } from '../context/RouterContext';

interface PortfolioCardProps {
  project: PortfolioProject;
  customImageUrl?: string;
  editMode?: boolean;
  onReplaceImage?: (slug: string, dataUrl: string) => void;
  onResetImage?: (slug: string) => void;
}

function CustomGraphicBackdrop({ project }: { project: PortfolioProject }) {
  if (project.fallbackGraphic === 'video-reel') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#071426] via-[#0B1D39] to-[#05070B] p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs font-mono text-[#AAB4C3]">
          <span>16:9 / 9:16 TIMELINE</span>
          <span>60 FPS MOTION</span>
        </div>
        <div className="space-y-3 my-auto">
          <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div className="h-full w-3/4 bg-gradient-to-r from-[#087BFF] to-[#00A8FF]" />
          </div>
          <div className="grid grid-cols-4 gap-2">
            <div className="h-12 rounded bg-[#087BFF]/20 border border-[#087BFF]/40" />
            <div className="h-12 rounded bg-white/5 border border-white/10 col-span-2" />
            <div className="h-12 rounded bg-[#00A8FF]/20 border border-[#00A8FF]/40" />
          </div>
          <div className="h-2 w-2/3 bg-white/10 rounded-full" />
        </div>
        <div className="text-xs text-[#AAB4C3]/80">Kinetic Brand Film &amp; Reels Suite</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#071426] via-[#091830] to-[#05070B] p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs font-mono text-[#AAB4C3]">
        <span>CAMPAIGN MATRIX</span>
        <span>GLOBAL REACH</span>
      </div>
      <svg viewBox="0 0 280 120" className="w-full h-28 my-auto" fill="none" aria-hidden="true">
        <path
          d="M12 102 C60 96, 86 62, 134 64 C178 66, 208 26, 268 18"
          stroke="#00A8FF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M12 102 C60 96, 86 62, 134 64 C178 66, 208 26, 268 18 L268 110 L12 110 Z"
          fill="#087BFF"
          fillOpacity="0.16"
        />
        <circle cx="134" cy="64" r="4" fill="#FFFFFF" />
        <circle cx="268" cy="18" r="5" fill="#00A8FF" />
      </svg>
      <div className="text-xs text-[#AAB4C3]/80">Multi-Channel Creative &amp; Off-Page SEO</div>
    </div>
  );
}

export function PortfolioCard({
  project,
  customImageUrl,
  editMode = false,
  onReplaceImage,
  onResetImage,
}: PortfolioCardProps) {
  const { navigate } = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [imgError, setImgError] = useState(false);

  const activeImage = customImageUrl || project.image;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onReplaceImage) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImgError(false);
        onReplaceImage(project.slug, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <article className="group bg-[#071426]/80 border border-white/10 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:border-[#00A8FF]/55 hover:-translate-y-1">
      <div
        onClick={() => navigate(`/portfolio/${project.slug}`)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navigate(`/portfolio/${project.slug}`);
          }
        }}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#05070B] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00A8FF]"
      >
        {activeImage && !imgError ? (
          <img
            src={activeImage}
            alt={`${project.title} — ${project.category}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <CustomGraphicBackdrop project={project} />
        )}

        {/* Measured scrim for crisp overlay legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#05070B]/85 via-[#05070B]/20 to-transparent pointer-events-none"
        />

        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs text-[#AAB4C3]">
          <span>{project.category}</span>
          <ArrowUpRight className="w-4 h-4 text-white opacity-80 group-hover:text-[#00A8FF] transition-colors shrink-0" />
        </div>
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="font-display text-lg sm:text-xl font-semibold text-white tracking-tight mb-2">
            <a
              href={`/portfolio/${project.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/portfolio/${project.slug}`);
              }}
              className="hover:text-[#00A8FF] transition-colors"
            >
              {project.title}
            </a>
          </h3>
          <p className="text-sm text-[#AAB4C3] leading-relaxed">{project.shortDescription}</p>
        </div>

        {editMode && onReplaceImage && (
          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              aria-label={`Upload image for ${project.title}`}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#087BFF]/15 border border-[#087BFF]/40 text-xs font-medium text-white hover:bg-[#087BFF]/25 transition-colors cursor-pointer"
            >
              <ImagePlus className="w-3.5 h-3.5 text-[#00A8FF]" />
              <span>Replace Image</span>
            </button>
            {customImageUrl && onResetImage && (
              <button
                type="button"
                onClick={() => onResetImage(project.slug)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-xs font-medium text-[#AAB4C3] hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Default</span>
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
