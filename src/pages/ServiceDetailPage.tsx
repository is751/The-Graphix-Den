import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { Button } from '../components/Button';
import { SeoHead } from '../components/SeoHead';
import { buildServiceSchema } from '../utils/seo';
import { useRouter } from '../context/RouterContext';

export function ServiceDetailPage({ serviceId }: { serviceId: string }) {
  const { navigate } = useRouter();
  const service = SERVICES_DATA.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-28 text-center space-y-6">
        <SeoHead
          title="Service Not Found | The Graphix Den"
          description="The requested creative agency service page could not be found."
          path={`/services/${serviceId}`}
          robots="noindex, nofollow"
        />
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Service Not Found
        </h1>
        <p className="text-base text-[#AAB4C3]">
          Explore all six creative and digital capabilities offered by The Graphix Den.
        </p>
        <Button to="/services">View All Services</Button>
      </div>
    );
  }

  const servicePath = `/services/${service.id}`;
  const relatedServices = SERVICES_DATA.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div className="bg-[#05070B]">
      <SeoHead
        title={service.seoTitle}
        description={service.seoDescription}
        keywords={service.seoKeywords}
        path={servicePath}
        image={service.accentImage}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.title, path: servicePath },
        ]}
        structuredData={buildServiceSchema({
          id: service.id,
          name: service.title,
          description: service.seoDescription,
          category: service.category,
          deliverables: service.deliverables,
          path: servicePath,
          image: service.accentImage,
        })}
      />

      <section className="py-16 lg:py-24 border-b border-white/10 bg-studio-grid">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <button
            type="button"
            onClick={() => navigate('/services')}
            className="inline-flex items-center gap-2 text-sm text-[#AAB4C3] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#00A8FF] tabular-nums">
                {service.index}. {service.category}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight leading-[1.08]">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-[#AAB4C3] leading-relaxed">
                {service.description}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  size="lg"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button to="/pricing" variant="secondary" size="lg">
                  <span>Request Custom Quote</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#071426] aspect-[4/3]">
                {service.accentImage ? (
                  <img
                    src={service.accentImage}
                    alt={`${service.title} by The Graphix Den`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 text-center">
                    <div className="space-y-2">
                      <p className="font-mono text-xs text-[#00A8FF]">{service.index}</p>
                      <p className="font-display text-2xl font-bold text-white">{service.title}</p>
                      <p className="text-sm text-[#AAB4C3]">{service.idealFor.join(' · ')}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 border-b border-white/10">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Included Deliverables
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.deliverables.map((item) => (
                <div
                  key={item}
                  className="bg-[#071426]/75 border border-white/10 rounded-xl p-4 flex items-center gap-3"
                >
                  <Check className="w-4 h-4 text-[#00A8FF] shrink-0" aria-hidden="true" />
                  <span className="text-sm font-medium text-white">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#071426] border border-white/10 rounded-2xl p-7 space-y-5">
              <h2 className="font-display text-xl font-bold text-white">
                Who This Service Is Built For
              </h2>
              <p className="text-sm text-[#AAB4C3] leading-relaxed">
                Designed for international businesses, startups, and partner agencies across the USA, UK, Canada, Australia, and Pakistan.
              </p>
              <div className="pt-2 border-t border-white/10 text-sm text-white">
                {service.idealFor.join(' · ')}
              </div>
              <Button
                to={`/contact?service=${encodeURIComponent(service.title)}`}
                size="lg"
                className="w-full"
              >
                <span>Get a Quote for {service.shortTitle}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="font-display text-2xl font-bold text-white">
            Explore Related Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <a
                key={rel.id}
                href={`/services/${rel.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/services/${rel.id}`);
                }}
                className="group bg-[#071426]/65 border border-white/10 rounded-xl p-6 space-y-3 hover:border-[#00A8FF]/50 transition-colors"
              >
                <p className="font-mono text-xs text-[#00A8FF] tabular-nums">
                  {rel.index}. {rel.category}
                </p>
                <h3 className="font-display text-lg font-bold text-white group-hover:text-[#00A8FF] transition-colors">
                  {rel.title}
                </h3>
                <p className="text-sm text-[#AAB4C3]">{rel.summary}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
