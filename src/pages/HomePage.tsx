import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import { HeroStudio3D } from '../components/HeroStudio3D';
import { HeroVisualShowcase } from '../components/HeroVisualShowcase';
import { Button } from '../components/Button';
import { ServiceCard } from '../components/ServiceCard';
import { PortfolioCard } from '../components/PortfolioCard';
import { SERVICES_DATA } from '../data/servicesData';
import { PORTFOLIO_PROJECTS, loadPortfolioImageOverrides } from '../data/portfolioData';
import { BRAND_ASSETS } from '../config/agencyConfig';
import { useRouter } from '../context/RouterContext';
import { SeoHead } from '../components/SeoHead';
import { buildFaqSchema } from '../utils/seo';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discovery',
    desc: "Understanding the client's business, target audience, and strategic goals before sketching a single concept.",
  },
  {
    num: '02',
    title: 'Strategy',
    desc: 'Planning the right creative architecture, visual hierarchy, messaging, and technical roadmap.',
  },
  {
    num: '03',
    title: 'Creative Development',
    desc: 'Designing and developing brand assets, digital interfaces, motion graphics, and responsive web builds.',
  },
  {
    num: '04',
    title: 'Review & Refinement',
    desc: 'Collaborating closely on feedback rounds to sharpen every typographic, visual, and interactive detail.',
  },
  {
    num: '05',
    title: 'Final Delivery',
    desc: 'Delivering production-ready files, source assets, launch deployment, and brand usage guidance.',
  },
];

const INDUSTRIES = [
  {
    title: 'Startups & Emerging Ventures',
    detail: 'Launch-ready brand identities, pitch decks, and conversion websites built to establish immediate credibility.',
  },
  {
    title: 'Small & Medium Businesses',
    detail: 'Practical, cohesive design and digital marketing systems tailored for sustainable regional and online growth.',
  },
  {
    title: 'E-Commerce Brands',
    detail: 'High-converting online storefronts, packaging systems, and social campaign visuals built for retail scale.',
  },
  {
    title: 'Restaurants & Fashion Labels',
    detail: 'Distinctive visual storytelling, menu & lookbook design, packaging, and editorial social media feeds.',
  },
  {
    title: 'Digital Marketing Agencies',
    detail: 'Reliable creative production partner for campaign graphics, ad creatives, landing pages, and motion reels.',
  },
  {
    title: 'Gaming & Creative Industries',
    detail: 'Custom digital illustrations, character concepts, environment artwork, and 3D kinetic motion assets.',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    num: '01',
    title: 'Unified Multi-Disciplinary Studio',
    desc: 'Branding, graphic design, web development, motion graphics, and digital marketing executed under one consistent creative direction.',
  },
  {
    num: '02',
    title: 'Built for International Markets',
    desc: 'Tailored visual standards and responsive digital solutions crafted for businesses across the USA, UK, Canada, Australia, and Pakistan.',
  },
  {
    num: '03',
    title: 'Purpose-Driven Art Direction',
    desc: 'Every layout, color choice, and typographic hierarchy is structured to communicate clarity and build audience trust—never generic templates.',
  },
  {
    num: '04',
    title: 'Transparent Collaboration & Clean Delivery',
    desc: 'Structured 5-stage workflow with clear milestones, organized source deliverables, and direct communication from kickoff to launch.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'What services does The Graphix Den provide?',
    a: 'We deliver six integrated capabilities: Graphic Design & Branding, Social Media Design, Website Design & Development, Digital Marketing & Brand Marketing, Video Editing & Motion Graphics, and Custom Digital Art & Illustration.',
  },
  {
    q: 'Do you work with international clients outside Pakistan?',
    a: 'Yes. We actively partner with startups, SMEs, and agencies across the USA, United Kingdom, Canada, Australia, and Pakistan with clear asynchronous and live milestone communication.',
  },
  {
    q: 'How is project pricing structured?',
    a: 'Every project is scoped to your exact deliverables, timeline, and complexity. Visit our Pricing page or submit a brief via the Contact form to request a transparent custom quote.',
  },
  {
    q: 'Can you handle both our brand identity and website development together?',
    a: 'Yes. Combining brand identity with website design and development ensures your typography, color system, UI/UX, and SEO foundations launch seamlessly as one cohesive experience.',
  },
  {
    q: 'What files and deliverables do we receive upon completion?',
    a: 'Depending on your project scope, you receive production-ready vector/print files (AI, EPS, PDF, SVG, PNG), web source code or live deployment, brand guidelines, and high-resolution social or video exports.',
  },
];

export function HomePage() {
  const { navigate } = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [imageOverrides] = useState<Record<string, string>>(() => loadPortfolioImageOverrides());

  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featuredOnHome).slice(0, 6);

  return (
    <div>
      <SeoHead
        title="The Graphix Den – Creative Digital Agency & Graphic Design"
        description="Your Creative Partner for Powerful Digital Solutions. Professional graphic design, branding, web development, motion graphics, and digital marketing."
        keywords={[
          'Creative Digital Agency',
          'Professional Graphic Design',
          'Branding Studio',
          'Website Design and Development',
          'Social Media Design',
          'Motion Graphics',
          'Digital Marketing',
        ]}
        path="/"
        structuredData={buildFaqSchema(FAQ_ITEMS)}
      />
      {/* HERO SECTION WITH INTERACTIVE 3D STUDIO & VISUAL SHOWCASE */}
      <section className="relative min-h-[84vh] lg:min-h-[88vh] flex items-center overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <HeroStudio3D className="relative w-full h-full opacity-75" />
        </div>

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Side: Hero Images & Interactive Visual Showcase */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <HeroVisualShowcase />
            </div>

            {/* Right Side: Headline, Subheading, CTAs & Markets */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm font-mono tracking-wider uppercase text-[#00A8FF]"
              >
                The Graphix Den · Creative Digital Agency
              </motion.p>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, x: 32 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-extrabold tracking-tight text-white leading-[1.04]"
                style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.75rem)' }}
              >
                CREATIVE IDEAS.
                <br />
                <span className="bg-gradient-to-r from-white via-[#E0F2FE] to-[#00A8FF] bg-clip-text text-transparent">
                  POWERFUL DIGITAL SOLUTIONS.
                </span>
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, x: 32 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg text-[#AAB4C3] leading-relaxed max-w-xl"
              >
                We help businesses build powerful brands, create engaging digital experiences and grow their online presence through innovative creative solutions.
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Button to="/portfolio" size="lg" variant="primary">
                  <span>Explore Our Work</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button to="/contact" size="lg" variant="secondary">
                  <span>Let&apos;s Work Together</span>
                </Button>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#AAB4C3]"
              >
                <span>USA</span>
                <span aria-hidden="true">·</span>
                <span>UK</span>
                <span aria-hidden="true">·</span>
                <span>Canada</span>
                <span aria-hidden="true">·</span>
                <span>Australia</span>
                <span aria-hidden="true">·</span>
                <span>Pakistan</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: ABOUT THE GRAPHIX DEN */}
      <section className="py-20 lg:py-28 border-b border-white/10 bg-[#05070B]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">
              01. About The Graphix Den
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              Your Creative Partner for Powerful Digital Solutions.
            </h2>
            <p className="text-base text-[#AAB4C3] leading-relaxed">
              The Graphix Den is a creative digital agency dedicated to helping businesses, startups, and partner agencies stand out with sharp visual identities and high-performing digital platforms.
            </p>
            <p className="text-base text-[#AAB4C3] leading-relaxed">
              By bringing graphic design, brand strategy, website development, motion graphics, and digital marketing into one focused studio, we eliminate fragmented execution and deliver cohesive work built for international standards.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Button to="/about" variant="secondary">
                <span>Discover Our Approach</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <span className="text-xs font-mono text-[#AAB4C3]">
                Serving USA · UK · CA · AU · PK
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="space-y-3">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#071426] aspect-[16/10]">
                <img
                  src="/src/assets/images/studio_human_craft_1796197606269.jpg"
                  alt="Designers reviewing printed brand identity guidelines and responsive web layouts at The Graphix Den studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#05070B]/70 via-transparent to-transparent pointer-events-none"
                />
              </div>
              <figcaption className="flex items-center justify-between text-xs text-[#AAB4C3] px-1">
                <span>Crafted by designers, brand strategists &amp; web engineers</span>
                <span className="font-mono text-[#00A8FF]">Brand · Web · Motion</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* SECTION 2: OUR CREATIVE SERVICES */}
      <section className="py-20 lg:py-28 border-b border-white/10 bg-studio-grid">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">
                02. Our Creative Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Six Disciplines. One Cohesive Studio.
              </h2>
            </div>
            <Button to="/services" variant="secondary">
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED PROJECTS */}
      <section className="py-20 lg:py-28 border-b border-white/10 bg-[#05070B]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">
                03. Featured Projects
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Selected Creative &amp; Digital Showcases
              </h2>
              <p className="text-sm sm:text-base text-[#AAB4C3]">
                Curated concept showcases illustrating our visual direction across branding, web, motion, and digital art.
              </p>
            </div>
            <Button to="/portfolio" variant="secondary">
              <span>Full Portfolio Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <PortfolioCard
                key={project.slug}
                project={project}
                customImageUrl={imageOverrides[project.slug]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE US */}
      <section className="py-20 lg:py-28 border-b border-white/10 bg-[#071426]/35">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">
                04. Why Choose Us
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                Art-Directed Precision Without Agency Bloat
              </h2>
              <p className="text-sm sm:text-base text-[#AAB4C3] leading-relaxed">
                Senior-level design thinking and clean technical execution without fragmented freelancer handoffs.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/3] bg-[#05070B]">
              <img
                src="/src/assets/images/hero_creative_workstation_1796188944126.jpg"
                alt="Creative direction workstation showing editorial typography and 3D design craft"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.num} className="py-7 flex gap-6 sm:gap-8 items-start">
                <span className="font-mono text-sm font-medium text-[#00A8FF] tabular-nums pt-1 shrink-0">
                  {item.num}
                </span>
                <div className="space-y-2">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#AAB4C3] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR WORKING PROCESS */}
      <section className="py-20 lg:py-28 border-b border-white/10 bg-[#05070B]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">
                05. Our Working Process
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Structured From Discovery to Launch
              </h2>
            </div>
            <Button to="/process" variant="secondary">
              <span>Explore Full Process</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="border-t border-white/15 pt-6 flex flex-col gap-3"
              >
                <span className="font-mono text-2xl font-medium text-[#00A8FF] tabular-nums">
                  {step.num}
                </span>
                <h3 className="font-display text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-[#AAB4C3] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: INDUSTRIES WE SERVE */}
      <section className="py-20 lg:py-28 border-b border-white/10 bg-[#071426]/25">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">
              06. Industries We Serve
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Tailored Creative Solutions Across Sectors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-white/10">
            {INDUSTRIES.map((ind, idx) => (
              <div
                key={ind.title}
                className="border-b border-white/10 py-6 flex gap-5 items-start"
              >
                <span className="font-mono text-xs text-[#00A8FF] tabular-nums pt-1 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-semibold text-white">{ind.title}</h3>
                  <p className="text-sm text-[#AAB4C3] leading-relaxed">{ind.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 lg:py-28 border-b border-white/10 bg-[#05070B]">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-3 mb-10">
            <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">
              07. Frequently Asked Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Clarity Before We Begin
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer py-1"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-white">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#00A8FF] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm sm:text-base text-[#AAB4C3] leading-relaxed pr-8">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: FINAL CONTACT CTA */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-[#05070B]">
        <img
          src={BRAND_ASSETS.diagonalBackdrop}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/70 to-[#05070B]/90 pointer-events-none"
        />

        <div className="relative z-10 max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">
            Start a Conversation · The Graphix Den
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
            CREATIVE IDEAS. POWERFUL DESIGNS.
          </h2>
          <p className="text-base sm:text-xl text-[#AAB4C3] max-w-2xl mx-auto">
            Let&apos;s Build Something Great Together. Tell us about your brand, website, or campaign goals and request a custom project quote.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Button to="/contact" size="lg" variant="primary">
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/pricing')}
            >
              <span>View Service Packages</span>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
