import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  clearPortfolioImageOverride,
  loadPortfolioImageOverrides,
  savePortfolioImageOverride,
} from '../data/portfolioData';
import { PortfolioCard } from '../components/PortfolioCard';
import { Button } from '../components/Button';
import { SeoHead } from '../components/SeoHead';
import { buildAbsoluteUrl } from '../utils/seo';

export function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [editMode, setEditMode] = useState(false);
  const [overrides, setOverrides] = useState<Record<string, string>>(() =>
    loadPortfolioImageOverrides()
  );

  const filteredProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  const handleReplaceImage = (slug: string, dataUrl: string) => {
    savePortfolioImageOverride(slug, dataUrl);
    setOverrides((prev) => ({ ...prev, [slug]: dataUrl }));
  };

  const handleResetImage = (slug: string) => {
    clearPortfolioImageOverride(slug);
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[slug];
      return next;
    });
  };

  return (
    <div className="bg-[#05070B]">
      <SeoHead
        title="Creative Portfolio & Design Showcase | The Graphix Den"
        description="Browse logo design, brand identity, website design, social media graphics, motion graphics, and digital art by The Graphix Den."
        keywords={[
          'Creative Digital Agency Portfolio',
          'Professional Graphic Design',
          'Logo Design Showcase',
          'Website Design Portfolio',
          'Motion Graphics',
        ]}
        path="/portfolio"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
        ]}
        structuredData={{
          '@type': 'CollectionPage',
          name: 'The Graphix Den Portfolio Gallery',
          url: buildAbsoluteUrl('/portfolio'),
          description:
            'Curated creative showcases across branding, web design, social media graphics, motion graphics, video editing, and digital art.',
        }}
      />
      {/* Header */}
      <section className="py-20 lg:py-24 border-b border-white/10 bg-studio-grid">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">
                Portfolio Gallery
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.08]">
                Visual Craft Across Every Medium.
              </h1>
              <p className="text-base text-[#AAB4C3] leading-relaxed">
                Explore curated showcases across branding, web platforms, social media graphics, motion, video editing, and digital art. You can also preview your own design files on any card using Manage Portfolio Images.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setEditMode((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium border transition-colors self-start lg:self-auto cursor-pointer whitespace-nowrap shrink-0 ${
                editMode
                  ? 'bg-[#087BFF]/20 border-[#00A8FF] text-white'
                  : 'bg-[#071426] border-white/15 text-[#AAB4C3] hover:text-white'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4 text-[#00A8FF]" />
              <span>{editMode ? 'Done Replacing Images' : 'Manage Portfolio Images'}</span>
            </button>
          </div>

          {editMode && (
            <div className="bg-[#071426] border border-[#00A8FF]/35 rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-[#AAB4C3]">
              <span className="text-white font-medium">Studio Image Replacement Active: </span>
              Click &ldquo;Replace Image&rdquo; on any project card below to preview your own design files directly in the gallery (saved locally in this browser). For permanent deployment, place files in{' '}
              <code className="font-mono text-[#00A8FF]">public/portfolio/</code> and update{' '}
              <code className="font-mono text-[#00A8FF]">src/data/portfolioData.ts</code>.
            </div>
          )}

          {/* 8 Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="flex flex-wrap items-center gap-2 pt-2"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'bg-[#087BFF] border-[#00A8FF] text-white'
                      : 'bg-[#071426] border-white/10 text-[#AAB4C3] hover:text-white hover:border-white/25'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <PortfolioCard
                key={project.slug}
                project={project}
                customImageUrl={overrides[project.slug]}
                editMode={editMode}
                onReplaceImage={handleReplaceImage}
                onResetImage={handleResetImage}
              />
            ))}
          </div>

          <div className="mt-16 pt-12 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold text-white">
                Have a Similar Project in Mind?
              </h2>
              <p className="text-sm text-[#AAB4C3]">
                Tell us about your requirements and request a tailored proposal.
              </p>
            </div>
            <Button to="/contact" size="lg">
              Request a Project Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
