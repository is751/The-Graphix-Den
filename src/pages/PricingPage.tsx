import { ArrowRight, Check } from 'lucide-react';
import { Button } from '../components/Button';
import { SeoHead } from '../components/SeoHead';

interface PricingPackage {
  index: string;
  name: string;
  serviceQuery: string;
  summary: string;
  deliverables: string[];
  featured?: boolean;
}

const PACKAGES: PricingPackage[] = [
  {
    index: '01',
    name: 'Graphic Design Packages',
    serviceQuery: 'Graphic Design & Branding',
    summary:
      'Tailored visual assets for print, digital promotions, marketing collateral, and packaging.',
    deliverables: [
      'Custom Logo or Campaign Graphics',
      'Business Cards, Brochures & Flyers',
      'Packaging & Print-Ready Prepress Files',
      'High-Resolution Source Exports',
    ],
  },
  {
    index: '02',
    name: 'Social Media Design Packages',
    serviceQuery: 'Social Media Design',
    summary:
      'Consistent monthly or campaign-based social media visuals designed for scroll-stopping brand presence.',
    deliverables: [
      'Instagram & Facebook Feed Creatives',
      'Social Media Banners & Story Templates',
      'Paid Advertising Creative Variations',
      'Cohesive Visual Grid Styling',
    ],
  },
  {
    index: '03',
    name: 'Website Development Packages',
    serviceQuery: 'Website Design & Development',
    summary:
      'Responsive corporate, business, landing page, or e-commerce websites engineered for speed and SEO.',
    deliverables: [
      'Custom UI/UX Design & Responsive Layout',
      'Business, Corporate, or E-Commerce Build',
      'Clean HTML/CSS & Modern Front-End Architecture',
      'On-Page SEO Metadata & Mobile Optimization',
    ],
    featured: true,
  },
  {
    index: '04',
    name: 'Branding Packages',
    serviceQuery: 'Graphic Design & Branding',
    summary:
      'Complete brand identity systems built from scratch for startups, rebrands, and growing businesses.',
    deliverables: [
      'Primary Logo, Monogram & Icon Suite',
      'Color Palette & Typography System',
      'Stationery & Brand Collateral Templates',
      'Comprehensive Brand Guidelines Document',
    ],
    featured: true,
  },
  {
    index: '05',
    name: 'Video Editing Packages',
    serviceQuery: 'Video Editing & Motion Graphics',
    summary:
      'Dynamic promotional videos, social reels, brand intros, and animated typography edits.',
    deliverables: [
      'Promotional & Marketing Video Editing',
      'Short-Form Social Media Reels (9:16)',
      'Motion Graphics & Animated Typography',
      'Color Grading & Audio Syncing',
    ],
  },
  {
    index: '06',
    name: 'Custom Digital Solutions',
    serviceQuery: 'Custom Multi-Service Package',
    summary:
      'Multi-disciplinary retainers combining branding, website development, digital marketing, and custom digital art.',
    deliverables: [
      'Dedicated Creative Direction & Strategy',
      'Integrated Web, Brand & Social Deliverables',
      'Digital Marketing & Off-Page SEO Support',
      'Flexible Scope Built Around Your Timeline',
    ],
  },
];

export function PricingPage() {
  return (
    <div className="bg-[#05070B]">
      <SeoHead
        title="Agency Packages & Custom Quotes | The Graphix Den"
        description="Explore graphic design, branding, social media, website development, and video editing packages. Request a custom project quote."
        keywords={[
          'Creative Digital Agency Packages',
          'Professional Graphic Design Quote',
          'Branding Packages',
          'Website Development Packages',
        ]}
        path="/pricing"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Pricing', path: '/pricing' },
        ]}
        structuredData={{
          '@type': 'OfferCatalog',
          name: 'The Graphix Den Creative Service Packages',
          itemListElement: PACKAGES.map((pkg) => ({
            '@type': 'Offer',
            name: pkg.name,
            description: pkg.summary,
          })),
        }}
      />
      <section className="py-20 lg:py-24 border-b border-white/10 bg-studio-grid">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">
            Packages &amp; Quotes
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-3xl leading-[1.08]">
            Tailored Scopes. Transparent Custom Quotes.
          </h1>
          <p className="text-base sm:text-lg text-[#AAB4C3] max-w-2xl leading-relaxed">
            Because every brand and technical build has unique requirements, we provide tailored proposals aligned with your exact deliverables, timeline, and market goals.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.name}
              className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between border transition-colors ${
                pkg.featured
                  ? 'bg-gradient-to-b from-[#0B1D39] to-[#071426] border-[#00A8FF]/45'
                  : 'bg-[#071426]/80 border-white/10 hover:border-white/25'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono text-xs text-[#00A8FF] tabular-nums">
                    {pkg.index}. Package
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold text-white mb-3">{pkg.name}</h2>
                <p className="text-sm text-[#AAB4C3] leading-relaxed mb-6">{pkg.summary}</p>

                <div className="py-4 px-4 rounded-xl bg-[#05070B]/70 border border-white/10 mb-6">
                  <p className="text-xs uppercase tracking-wider text-[#AAB4C3] mb-1">
                    Investment
                  </p>
                  <p className="font-display text-lg font-semibold text-white">
                    Request a Custom Quote
                  </p>
                </div>

                <ul className="space-y-2.5 mb-8">
                  {pkg.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                      <Check className="w-4 h-4 text-[#00A8FF] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                to={`/contact?service=${encodeURIComponent(pkg.serviceQuery)}`}
                variant={pkg.featured ? 'primary' : 'secondary'}
                size="lg"
                className="w-full"
              >
                <span>GET YOUR PROJECT QUOTE</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
