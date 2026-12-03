import { ArrowRight, Compass, Eye, HeartHandshake, Layers, Lightbulb, ShieldCheck } from 'lucide-react';
import { LogoShowcaseCard } from '../components/LogoIntroReveal';
import { Button } from '../components/Button';
import { SeoHead } from '../components/SeoHead';

const CORE_VALUES = [
  {
    icon: Lightbulb,
    title: 'Originality Over Templates',
    description:
      'Every logo, website layout, and campaign visual is designed around the client’s unique positioning rather than recycled cookie-cutter layouts.',
  },
  {
    icon: Layers,
    title: 'Precision & Craft',
    description:
      'From vector geometry and typographic balance to clean semantic code and responsive breakpoints, detail defines the finished product.',
  },
  {
    icon: HeartHandshake,
    title: 'Transparent Partnership',
    description:
      'We communicate clearly, set realistic milestones, and treat every brand’s growth objectives with genuine accountability.',
  },
  {
    icon: ShieldCheck,
    title: 'Built for Longevity',
    description:
      'We create scalable brand systems and maintainable digital experiences that continue serving your business as you grow.',
  },
];

export function AboutPage() {
  return (
    <div className="bg-[#05070B]">
      <SeoHead
        title="About Us | The Graphix Den – Creative Digital Agency"
        description="Creativity meets digital innovation. Learn how The Graphix Den builds strong visual identities and digital experiences worldwide."
        keywords={[
          'Creative Digital Agency',
          'About The Graphix Den',
          'Professional Graphic Design Agency',
          'Brand Identity Studio',
        ]}
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />
      {/* Page Header */}
      <section className="py-20 lg:py-28 border-b border-white/10 bg-studio-grid">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">
              About The Graphix Den
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.08]">
              CREATIVITY MEETS DIGITAL INNOVATION.
            </h1>
            <p className="text-base sm:text-lg text-[#AAB4C3] leading-relaxed max-w-2xl">
              The Graphix Den is a creative digital agency focused on helping businesses build professional visual identities and stronger digital experiences across international markets.
            </p>
          </div>
          <div className="lg:col-span-5">
            <LogoShowcaseCard />
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF] mb-2">01</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Our Story</h2>
            </div>
            <div className="lg:col-span-8 space-y-5 text-base text-[#AAB4C3] leading-relaxed">
              <p>
                Businesses today rarely struggle from a lack of ambition—they struggle because their brand identity, website experience, and marketing visuals feel disconnected. A sharp logo loses impact if the website is slow, and great marketing underperforms without strong visual craft.
              </p>
              <p>
                The Graphix Den was established to bridge that gap: uniting graphic design, branding, responsive web development, motion graphics, digital art, and brand marketing inside one dedicated creative studio serving startups, SMEs, and partner agencies across the USA, UK, Canada, Australia, and Pakistan.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-8 rounded-2xl overflow-hidden border border-white/10 aspect-[16/9] bg-[#071426]">
              <img
                src="/src/assets/images/studio_human_craft_1796197606269.jpg"
                alt="The Graphix Den creative studio table with brand guideline books and UI architecture"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-4 rounded-2xl overflow-hidden border border-white/10 aspect-[4/3] md:aspect-auto bg-[#071426]">
              <img
                src="/src/assets/images/service_digital_marketing_1796197604805.jpg"
                alt="Campaign planning desk and visual material swatches at The Graphix Den"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24 border-b border-white/10 bg-[#071426]/35">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#05070B]/85 border border-white/10 rounded-2xl p-8 space-y-4">
            <div className="w-11 h-11 rounded-lg bg-[#087BFF]/15 border border-[#087BFF]/40 flex items-center justify-center text-[#00A8FF]">
              <Compass className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white">Our Mission</h2>
            <p className="text-sm sm:text-base text-[#AAB4C3] leading-relaxed">
              To empower businesses and creative ventures with thoughtful visual identities, functional digital products, and strategic design solutions that earn audience trust and support measurable growth.
            </p>
          </div>

          <div className="bg-[#05070B]/85 border border-white/10 rounded-2xl p-8 space-y-4">
            <div className="w-11 h-11 rounded-lg bg-[#087BFF]/15 border border-[#087BFF]/40 flex items-center justify-center text-[#00A8FF]">
              <Eye className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white">Our Vision</h2>
            <p className="text-sm sm:text-base text-[#AAB4C3] leading-relaxed">
              To be a trusted international creative partner known for disciplined art direction, modern digital engineering, and long-term client relationships built on quality rather than hype.
            </p>
          </div>
        </div>
      </section>

      {/* Our Creative Approach */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF] mb-2">02</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Our Creative Approach
            </h2>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="border border-white/10 bg-[#071426]/60 rounded-xl p-6 space-y-2">
              <h3 className="font-display text-lg font-semibold text-white">Strategy First</h3>
              <p className="text-sm text-[#AAB4C3] leading-relaxed">
                Before choosing fonts or writing code, we clarify who your audience is, what differentiates your business, and what action visitors need to take.
              </p>
            </div>
            <div className="border border-white/10 bg-[#071426]/60 rounded-xl p-6 space-y-2">
              <h3 className="font-display text-lg font-semibold text-white">Cohesive Systems</h3>
              <p className="text-sm text-[#AAB4C3] leading-relaxed">
                We build repeatable design systems—type scales, color ratios, component libraries, and brand rules—so your brand looks unified everywhere.
              </p>
            </div>
            <div className="border border-white/10 bg-[#071426]/60 rounded-xl p-6 space-y-2">
              <h3 className="font-display text-lg font-semibold text-white">Modern Engineering</h3>
              <p className="text-sm text-[#AAB4C3] leading-relaxed">
                Websites are crafted with responsive layouts, accessible contrast, fast-loading media, and clean SEO structure from day one.
              </p>
            </div>
            <div className="border border-white/10 bg-[#071426]/60 rounded-xl p-6 space-y-2">
              <h3 className="font-display text-lg font-semibold text-white">Iterative Refinement</h3>
              <p className="text-sm text-[#AAB4C3] leading-relaxed">
                Structured review rounds let you evaluate concepts calmly and refine details until every asset feels intentional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-24 border-b border-white/10 bg-[#071426]/30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">03</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Our Core Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-white/10">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="border-b border-white/10 py-8 flex gap-5 items-start"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#087BFF]/15 border border-[#087BFF]/35 flex items-center justify-center shrink-0 text-[#00A8FF]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#00A8FF] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-white">{val.title}</h3>
                    </div>
                    <p className="text-sm text-[#AAB4C3] leading-relaxed">{val.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Businesses Choose Us CTA */}
      <section className="py-20 lg:py-24">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Why Businesses Choose The Graphix Den
          </h2>
          <p className="text-base text-[#AAB4C3] max-w-2xl mx-auto leading-relaxed">
            Clients choose us for focused senior-level attention, clear communication across time zones, and creative execution that aligns brand aesthetics with real business goals.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button to="/contact" size="lg">
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button to="/services" size="lg" variant="secondary">
              <span>Explore Our Services</span>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
