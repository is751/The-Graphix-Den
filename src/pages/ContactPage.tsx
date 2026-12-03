import { useEffect, useState } from 'react';
import { Check, Globe2, Mail, MessageCircle, Settings2 } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import {
  AgencyContactConfig,
  buildWhatsAppUrl,
  loadAgencyConfig,
  saveAgencyConfig,
} from '../config/agencyConfig';
import { useRouter } from '../context/RouterContext';
import { SeoHead } from '../components/SeoHead';
import { buildAbsoluteUrl } from '../utils/seo';

export function ContactPage() {
  const { search } = useRouter();
  const [config, setConfig] = useState<AgencyContactConfig>(() => loadAgencyConfig());
  const [showEditor, setShowEditor] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const [draftEmail, setDraftEmail] = useState(config.email);
  const [draftWhatsapp, setDraftWhatsapp] = useState(config.whatsappNumber);
  const [draftInstagram, setDraftInstagram] = useState(config.instagramUrl);
  const [draftFacebook, setDraftFacebook] = useState(config.facebookUrl);
  const [draftLinkedin, setDraftLinkedin] = useState(config.linkedinUrl);

  const queryParams = new URLSearchParams(search);
  const preselectedService = queryParams.get('service') || '';

  useEffect(() => {
    setDraftEmail(config.email);
    setDraftWhatsapp(config.whatsappNumber);
    setDraftInstagram(config.instagramUrl);
    setDraftFacebook(config.facebookUrl);
    setDraftLinkedin(config.linkedinUrl);
  }, [config]);

  const handleSaveContactConfig = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: AgencyContactConfig = {
      ...config,
      email: draftEmail.trim() || config.email,
      whatsappNumber: draftWhatsapp.trim(),
      instagramUrl: draftInstagram.trim() || config.instagramUrl,
      facebookUrl: draftFacebook.trim() || config.facebookUrl,
      linkedinUrl: draftLinkedin.trim() || config.linkedinUrl,
    };
    saveAgencyConfig(updated);
    setConfig(updated);
    window.dispatchEvent(new Event('graphix-config-updated'));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappNumber,
    'Hello The Graphix Den, I would like to discuss a creative digital project.'
  );

  return (
    <div className="bg-[#05070B]">
      <SeoHead
        title="Contact Us & Request a Quote | The Graphix Den"
        description="Let’s create something amazing together. Submit your project brief for branding, graphic design, web development, or marketing."
        keywords={[
          'Hire Creative Digital Agency',
          'Graphic Design Quote',
          'Branding Agency Contact',
          'Website Development Inquiry',
        ]}
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]}
        structuredData={{
          '@type': 'ContactPage',
          name: 'Contact The Graphix Den',
          url: buildAbsoluteUrl('/contact'),
          description:
            'Submit a project inquiry for graphic design, branding, website development, motion graphics, or digital marketing.',
        }}
      />
      <section className="py-20 lg:py-24 border-b border-white/10 bg-studio-grid">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A8FF]">
            Contact The Graphix Den
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-3xl leading-[1.08]">
            LET&apos;S CREATE SOMETHING AMAZING TOGETHER.
          </h1>
          <p className="text-base sm:text-lg text-[#AAB4C3] max-w-2xl leading-relaxed">
            Share your project goals, required services, and timeline below. We work with businesses, startups, and partner agencies across the USA, UK, Canada, Australia, and Pakistan.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Project Inquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm initialService={preselectedService} />
          </div>

          {/* Direct Contact Details & Editable Studio Configuration */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#071426]/80 border border-white/10 rounded-2xl p-7 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-white mb-2">
                  Direct Studio Channels
                </h2>
                <p className="text-sm text-[#AAB4C3] leading-relaxed">
                  Reach out by email, connect on social platforms, or submit the project inquiry form to request a tailored quote.
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-white/10">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#00A8FF] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#AAB4C3]">Business Email</p>
                    <a
                      href={`mailto:${config.email}`}
                      className="text-sm font-medium text-white hover:text-[#00A8FF] transition-colors break-all"
                    >
                      {config.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#00A8FF] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#AAB4C3]">WhatsApp Studio Line</p>
                    {whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#00A8FF] transition-colors"
                      >
                        <span>Chat on WhatsApp ({config.whatsappNumber})</span>
                      </a>
                    ) : (
                      <p className="text-sm text-[#AAB4C3]">
                        Available once configured in Studio Contact Settings below.
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe2 className="w-5 h-5 text-[#00A8FF] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#AAB4C3]">Target Markets</p>
                    <p className="text-sm text-white">{config.markets.join(' · ')}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-white">
                  Social Channels
                </p>
                <div className="space-y-2 text-sm">
                  <a
                    href={config.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-2 px-3 rounded-lg bg-[#05070B] border border-white/10 text-white hover:border-[#00A8FF]/50 transition-colors"
                  >
                    <span>Instagram</span>
                    <span className="text-xs text-[#00A8FF]">{config.instagramHandle}</span>
                  </a>
                  <a
                    href={config.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-2 px-3 rounded-lg bg-[#05070B] border border-white/10 text-white hover:border-[#00A8FF]/50 transition-colors"
                  >
                    <span>Facebook</span>
                    <span className="text-xs text-[#AAB4C3]">{config.facebookName}</span>
                  </a>
                  <a
                    href={config.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-2 px-3 rounded-lg bg-[#05070B] border border-white/10 text-white hover:border-[#00A8FF]/50 transition-colors"
                  >
                    <span>LinkedIn</span>
                    <span className="text-xs text-[#AAB4C3]">{config.linkedinName}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Editable Studio Contact Config for Agency Owner */}
            <div className="bg-[#071426]/50 border border-white/10 rounded-2xl p-6 space-y-4">
              <button
                type="button"
                onClick={() => setShowEditor((prev) => !prev)}
                className="w-full flex items-center justify-between text-left cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 text-xs font-medium text-white">
                  <Settings2 className="w-4 h-4 text-[#00A8FF]" />
                  <span>Edit Studio Contact &amp; WhatsApp Details</span>
                </span>
                <span className="text-xs text-[#00A8FF]">{showEditor ? 'Hide' : 'Configure'}</span>
              </button>

              {showEditor && (
                <form onSubmit={handleSaveContactConfig} className="space-y-3 pt-2 border-t border-white/10">
                  <div>
                    <label className="block text-xs text-[#AAB4C3] mb-1">Business Email</label>
                    <input
                      type="email"
                      value={draftEmail}
                      onChange={(e) => setDraftEmail(e.target.value)}
                      className="w-full rounded-lg bg-[#05070B] border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00A8FF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#AAB4C3] mb-1">
                      WhatsApp Number (with country code, e.g. 923001234567)
                    </label>
                    <input
                      type="text"
                      value={draftWhatsapp}
                      onChange={(e) => setDraftWhatsapp(e.target.value)}
                      placeholder="Leave empty to hide direct WhatsApp button"
                      className="w-full rounded-lg bg-[#05070B] border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00A8FF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#AAB4C3] mb-1">Instagram URL</label>
                    <input
                      type="url"
                      value={draftInstagram}
                      onChange={(e) => setDraftInstagram(e.target.value)}
                      className="w-full rounded-lg bg-[#05070B] border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00A8FF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#AAB4C3] mb-1">Facebook URL</label>
                    <input
                      type="url"
                      value={draftFacebook}
                      onChange={(e) => setDraftFacebook(e.target.value)}
                      className="w-full rounded-lg bg-[#05070B] border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00A8FF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#AAB4C3] mb-1">LinkedIn URL</label>
                    <input
                      type="url"
                      value={draftLinkedin}
                      onChange={(e) => setDraftLinkedin(e.target.value)}
                      className="w-full rounded-lg bg-[#05070B] border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00A8FF]"
                    />
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#087BFF] text-white text-xs font-medium hover:brightness-110 cursor-pointer"
                    >
                      Save Contact Settings
                    </button>
                    {savedNotice && (
                      <span className="inline-flex items-center gap-1 text-xs text-[#00A8FF]">
                        <Check className="w-3.5 h-3.5" />
                        <span>Updated</span>
                      </span>
                    )}
                  </div>
                </form>
              )}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
