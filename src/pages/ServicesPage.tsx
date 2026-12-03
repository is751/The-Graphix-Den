import { useState } from 'react';
import { SERVICE_FILTER_CATEGORIES, SERVICES_DATA } from '../data/servicesData';
import { ServiceCard } from '../components/ServiceCard';
import { Button } from '../components/Button';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { buildServiceSchema } from '../utils/seo';

export function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All Services');

  const filteredServices =
    activeCategory === 'All Services'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.category === activeCategory);

  return (
    <div className="bg-[#05070B]">
      <SeoHead
        title="Creative Services & Graphic Design | The Graphix Den"
        description="Explore professional graphic design, branding, social media graphics, website development, motion graphics, and digital marketing."
        keywords={[
          'Creative Digital Agency',
          'Professional Graphic Design',
          'Branding Services',
          'Website Design and Development',
          'Digital Marketing',
          'Video Editing and Motion Graphics',
        ]}
        path="/services"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]}
        structuredData={SERVICES_DATA.map((s) =>
          buildServiceSchema({
            id: s.id,
            name: s.title,
            description: s.seoDescription,
            category: s.category,
            deliverables: s.deliverables,
            path: `/services/${s.id}`,
            image: s.accentImage,
          })
        )}
      />
      {/* Header */}
      <section className="py-20 lg:py-24 border-b border-white/10 bg-studio-grid">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">
            Services &amp; Capabilities
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-3xl leading-[1.08]">
            Creative &amp; Digital Solutions Built to Perform.
          </h1>
          <p className="text-base sm:text-lg text-[#AAB4C3] max-w-2xl leading-relaxed">
            From foundational logo design and brand identity to custom website development, motion graphics, and off-page SEO—explore our six specialized studio disciplines.
          </p>

          {/* Working Service Filters */}
          <div
            role="tablist"
            aria-label="Filter services by discipline"
            className="flex flex-wrap items-center gap-2 pt-4"
          >
            {SERVICE_FILTER_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer border ${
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

      {/* Detailed Service Cards */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} detailed />
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 border-t border-white/10 bg-[#071426]/40">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">
            Need a Custom Combination of Services?
          </h2>
          <p className="text-sm sm:text-base text-[#AAB4C3] max-w-xl mx-auto">
            Many clients combine branding, website development, and launch marketing into a single tailored roadmap.
          </p>
          <div className="pt-2">
            <Button to="/contact" size="lg">
              <span>Request a Custom Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
