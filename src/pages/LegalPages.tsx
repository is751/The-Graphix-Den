import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/Button';
import { SeoHead } from '../components/SeoHead';

export function PrivacyPolicyPage() {
  return (
    <div className="bg-[#05070B] py-20 lg:py-24">
      <SeoHead
        title="Privacy Policy | The Graphix Den Creative Agency"
        description="Read the privacy commitment and inquiry data practices of The Graphix Den creative digital agency."
        path="/privacy-policy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ]}
      />
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-3 border-b border-white/10 pb-8">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">Legal</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#AAB4C3]">The Graphix Den · Digital Privacy Commitment</p>
        </div>

        <section className="space-y-4 text-sm sm:text-base text-[#AAB4C3] leading-relaxed">
          <h2 className="font-display text-xl font-semibold text-white">1. Information We Collect</h2>
          <p>
            When you submit a project inquiry through our website, we collect the contact details you voluntarily provide, including your name, business name, email address, optional WhatsApp number, country, and project brief.
          </p>

          <h2 className="font-display text-xl font-semibold text-white pt-4">2. How We Use Information</h2>
          <p>
            Submitted inquiry details are used solely to review your project requirements, prepare custom proposals, and communicate with you regarding creative or web development services from The Graphix Den. We do not sell or rent client contact data to third parties.
          </p>

          <h2 className="font-display text-xl font-semibold text-white pt-4">3. Browser Preferences &amp; Local Storage</h2>
          <p>
            Optional interface customizations—such as studio portfolio preview overrides or contact settings configured in your browser—are stored locally on your device and can be cleared at any time through your browser settings.
          </p>

          <h2 className="font-display text-xl font-semibold text-white pt-4">4. Contact Regarding Privacy</h2>
          <p>
            For questions regarding your inquiry data or removal requests, please reach out via our Contact page.
          </p>
        </section>

        <div className="pt-4">
          <Button to="/" variant="secondary">
            <ArrowLeft className="w-4 h-4" />
            <span>Return Home</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="bg-[#05070B] py-20 lg:py-24">
      <SeoHead
        title="Terms & Conditions | The Graphix Den Creative Agency"
        description="Review the service engagement, intellectual property, and website terms of The Graphix Den creative digital agency."
        path="/terms"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms' },
        ]}
      />
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-3 border-b border-white/10 pb-8">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">Legal</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-[#AAB4C3]">The Graphix Den · Service &amp; Website Terms</p>
        </div>

        <section className="space-y-4 text-sm sm:text-base text-[#AAB4C3] leading-relaxed">
          <h2 className="font-display text-xl font-semibold text-white">1. Scope of Services</h2>
          <p>
            All creative design, branding, website development, motion graphics, digital art, and digital marketing engagements are governed by an agreed project proposal outlining deliverables, timelines, and custom quote terms prior to kickoff.
          </p>

          <h2 className="font-display text-xl font-semibold text-white pt-4">2. Intellectual Property</h2>
          <p>
            The Graphix Den brand marks, website interface, and studio showcase materials on this site remain the property of The Graphix Den. Client project deliverables transfer according to the agreed project scope upon final completion.
          </p>

          <h2 className="font-display text-xl font-semibold text-white pt-4">3. Concept Showcases</h2>
          <p>
            Portfolio showcases labeled as Studio Showcase Concepts illustrate creative capabilities and visual standards and may be updated with active client work over time.
          </p>

          <h2 className="font-display text-xl font-semibold text-white pt-4">4. Revisions &amp; Approvals</h2>
          <p>
            Projects follow our five-stage workflow—Discovery, Strategy, Creative Development, Review &amp; Refinement, and Final Delivery—to ensure clarity and mutual approval at each milestone.
          </p>
        </section>

        <div className="pt-4">
          <Button to="/" variant="secondary">
            <ArrowLeft className="w-4 h-4" />
            <span>Return Home</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="bg-[#05070B] min-h-[70vh] flex items-center justify-center py-20">
      <SeoHead
        title="404 Page Not Found | The Graphix Den"
        description="The requested page could not be found on The Graphix Den creative digital agency website."
        robots="noindex, nofollow"
      />
      <div className="max-w-lg mx-auto px-4 text-center space-y-6">
        <p className="font-mono text-5xl font-semibold text-[#00A8FF] tabular-nums">404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#AAB4C3] leading-relaxed">
          The page you are looking for may have moved or does not exist. Explore our services, portfolio, or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button to="/" size="lg">
            Back to Home
          </Button>
          <Button to="/contact" variant="secondary" size="lg">
            Contact Us
          </Button>
        </div>
      </div>
    </div>
  );
}
