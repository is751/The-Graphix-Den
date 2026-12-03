import { ArrowRight, Check } from 'lucide-react';
import { Button } from '../components/Button';
import { SeoHead } from '../components/SeoHead';

const WORKFLOW_STAGES = [
  {
    number: '01',
    title: 'Discovery',
    subtitle: "Understanding the client's business and goals.",
    details:
      'Every successful engagement begins by listening carefully. We review your business model, target markets, competitive landscape, existing assets, and core objectives so every creative decision is grounded in reality.',
    outputs: [
      'Project brief alignment & scope confirmation',
      'Audience & target market review',
      'Functional and aesthetic requirements checklist',
    ],
  },
  {
    number: '02',
    title: 'Strategy',
    subtitle: 'Planning the right creative solution.',
    details:
      'With clear goals established, we map out the visual direction, information architecture, content hierarchy, and delivery timeline. This ensures your branding, website, or campaign solves the right problem from the start.',
    outputs: [
      'Creative direction & moodboard alignment',
      'Site map / UI wireframe structure (for web projects)',
      'Milestone schedule & deliverable breakdown',
    ],
  },
  {
    number: '03',
    title: 'Creative Development',
    subtitle: 'Designing and developing the project.',
    details:
      'Our studio executes the core craft—whether crafting bespoke geometric logos, designing responsive UI/UX interfaces, building front-end code, animating motion graphics, or composing custom digital art.',
    outputs: [
      'Primary visual concepts and system exploration',
      'Responsive front-end & interactive motion build',
      'Consistent typography, color, and asset preparation',
    ],
  },
  {
    number: '04',
    title: 'Review & Refinement',
    subtitle: 'Reviewing feedback and improving the work.',
    details:
      'We present work in structured stages so you can evaluate clarity, usability, and visual impact. Your feedback guides focused refinement rounds until every detail meets studio standards.',
    outputs: [
      'Guided concept walkthroughs',
      'Structured revision cycles',
      'Cross-device QA, contrast, and responsiveness testing',
    ],
  },
  {
    number: '05',
    title: 'Final Delivery',
    subtitle: 'Delivering the completed project.',
    details:
      'Upon final approval, we package all organized source files, print-ready exports, web deployments, and usage guidance so your team can launch immediately and scale smoothly.',
    outputs: [
      'Organized master source & export deliverables',
      'Production deployment & SEO metadata verification',
      'Post-delivery support & next-phase planning',
    ],
  },
];

export function ProcessPage() {
  return (
    <div className="bg-[#05070B]">
      <SeoHead
        title="Our Creative Process | The Graphix Den Studio Workflow"
        description="See how The Graphix Den guides branding, web development, and marketing projects from Discovery and Strategy to Final Delivery."
        keywords={[
          'Creative Digital Agency Process',
          'Branding Workflow',
          'Website Development Process',
          'Professional Graphic Design',
        ]}
        path="/process"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Our Process', path: '/process' },
        ]}
        structuredData={{
          '@type': 'HowTo',
          name: 'The Graphix Den 5-Step Creative Agency Process',
          step: WORKFLOW_STAGES.map((stage) => ({
            '@type': 'HowToStep',
            position: Number(stage.number),
            name: stage.title,
            text: `${stage.subtitle} ${stage.details}`,
          })),
        }}
      />
      <section className="py-20 lg:py-24 border-b border-white/10 bg-studio-grid">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">
            Our Working Process
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-3xl leading-[1.08]">
            A Clear, Structured Path From Idea to Launch.
          </h1>
          <p className="text-base sm:text-lg text-[#AAB4C3] max-w-2xl leading-relaxed">
            Great creative work requires disciplined execution. Our five-step studio workflow keeps communication transparent and deliverables predictable across every time zone.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {WORKFLOW_STAGES.map((stage) => (
            <article
              key={stage.number}
              className="bg-[#071426]/75 border border-white/10 rounded-2xl p-7 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
            >
              <div className="md:col-span-4 space-y-2">
                <span className="font-mono text-4xl font-semibold text-[#00A8FF] tabular-nums block">
                  {stage.number}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {stage.title}
                </h2>
                <p className="text-sm font-medium text-white/80">{stage.subtitle}</p>
              </div>

              <div className="md:col-span-8 space-y-5">
                <p className="text-sm sm:text-base text-[#AAB4C3] leading-relaxed">
                  {stage.details}
                </p>
                <div className="pt-4 border-t border-white/10">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
                    Stage Outputs
                  </h3>
                  <ul className="space-y-2">
                    {stage.outputs.map((out) => (
                      <li key={out} className="flex items-center gap-2.5 text-sm text-white/90">
                        <Check className="w-4 h-4 text-[#00A8FF] shrink-0" aria-hidden="true" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-20 border-t border-white/10 bg-[#071426]/40">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Ready to Begin Step 01: Discovery?
          </h2>
          <p className="text-base text-[#AAB4C3] max-w-xl mx-auto">
            Share your goals and project timeline, and we will prepare a clear roadmap and custom quote.
          </p>
          <Button to="/contact" size="lg">
            <span>Start Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}
