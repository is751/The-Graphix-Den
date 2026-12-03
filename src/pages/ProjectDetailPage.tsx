import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ImagePlus } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  loadPortfolioImageOverrides,
  savePortfolioImageOverride,
} from '../data/portfolioData';
import { Button } from '../components/Button';
import { useRouter } from '../context/RouterContext';
import { SeoHead } from '../components/SeoHead';
import { buildAbsoluteUrl } from '../utils/seo';

export function ProjectDetailPage({ slug }: { slug: string }) {
  const { navigate } = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [overrides, setOverrides] = useState<Record<string, string>>(() =>
    loadPortfolioImageOverrides()
  );

  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-28 text-center space-y-6">
        <SeoHead
          title="Project Not Found | The Graphix Den"
          description="The requested portfolio showcase could not be found."
          path={`/portfolio/${slug}`}
          robots="noindex, nofollow"
        />
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Project Not Found
        </h1>
        <p className="text-base text-[#AAB4C3]">
          The requested portfolio showcase could not be located.
        </p>
        <Button to="/portfolio">Back to Portfolio</Button>
      </div>
    );
  }

  const activeImage = overrides[project.slug] || project.image;
  const projectPath = `/portfolio/${project.slug}`;

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        savePortfolioImageOverride(project.slug, reader.result);
        setOverrides((prev) => ({ ...prev, [project.slug]: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-[#05070B]">
      <SeoHead
        title={`${project.title} | The Graphix Den`}
        description={project.shortDescription}
        keywords={[project.category, 'Creative Digital Agency', 'Professional Graphic Design']}
        path={projectPath}
        image={project.image || undefined}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
          { name: project.title, path: projectPath },
        ]}
        structuredData={{
          '@type': 'CreativeWork',
          name: project.title,
          genre: project.category,
          description: project.fullDescription,
          url: buildAbsoluteUrl(projectPath),
          creator: {
            '@type': 'Organization',
            name: 'The Graphix Den',
          },
        }}
      />
      <section className="py-14 lg:py-20 border-b border-white/10">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <button
            type="button"
            onClick={() => navigate('/portfolio')}
            className="inline-flex items-center gap-2 text-sm text-[#AAB4C3] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </button>

          <div className="space-y-4">
            <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">
              {project.category}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight max-w-3xl">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-[#AAB4C3] max-w-2xl leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#071426] aspect-[16/10]">
            {activeImage ? (
              <img
                src={activeImage}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-10 text-center">
                <div className="space-y-2">
                  <p className="font-display text-2xl font-bold text-white">{project.title}</p>
                  <p className="text-sm text-[#AAB4C3]">{project.category} Concept Showcase</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[#AAB4C3]">
              Want to preview your own design in this showcase? Upload a custom image below.
            </p>
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="hidden"
              />
              <Button
                variant="secondary"
                size="md"
                onClick={() => fileInputRef.current?.click()}
              >
                <ImagePlus className="w-4 h-4 text-[#00A8FF]" />
                <span>Replace Project Image</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl font-bold text-white">Project Overview</h2>
            <p className="text-base text-[#AAB4C3] leading-relaxed">{project.fullDescription}</p>

            <div className="pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Craft &amp; Methodology
              </h3>
              <ul className="space-y-2.5">
                {project.toolsAndApproach.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-white/90">
                    <Check className="w-4 h-4 text-[#00A8FF] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#071426] border border-white/10 rounded-2xl p-7 space-y-6">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                  Included Scope
                </h3>
                <ul className="space-y-2.5">
                  {project.scope.map((s) => (
                    <li key={s} className="flex items-center gap-2.5 text-sm text-[#AAB4C3]">
                      <Check className="w-4 h-4 text-[#00A8FF] shrink-0" />
                      <span className="text-white/90">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-4">
                <p className="text-sm text-[#AAB4C3]">
                  Interested in a tailored {project.category.toLowerCase()} solution for your business?
                </p>
                <Button
                  to={`/contact?service=${encodeURIComponent(project.category)}`}
                  size="lg"
                  className="w-full"
                >
                  <span>Request a Similar Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
