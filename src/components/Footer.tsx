import { useEffect, useState } from 'react';
import { Mail, MessageCircle, ArrowUpRight } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { LogoMark } from './LogoMark';
import {
  AgencyContactConfig,
  buildWhatsAppUrl,
  loadAgencyConfig,
} from '../config/agencyConfig';

export function Footer() {
  const { navigate } = useRouter();
  const [config, setConfig] = useState<AgencyContactConfig>(() => loadAgencyConfig());

  useEffect(() => {
    const sync = () => setConfig(loadAgencyConfig());
    window.addEventListener('graphix-config-updated', sync);
    return () => window.removeEventListener('graphix-config-updated', sync);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappNumber,
    'Hello The Graphix Den, I would like to discuss a creative project.'
  );

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-[#05070B] border-t border-white/10 text-[#AAB4C3]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a href="/" onClick={(e) => go(e, '/')} className="inline-block">
              <LogoMark compact />
            </a>
            <p className="text-sm leading-relaxed text-[#AAB4C3] max-w-sm">
              {config.tagline} Graphic design, branding, website development, motion graphics, and digital marketing for ambitious brands worldwide.
            </p>
            <div className="text-xs text-[#AAB4C3]/80">
              <span>Serving Clients Across: </span>
              <span className="text-white">{config.markets.join(' · ')}</span>
            </div>
          </div>

          {/* Studio Links */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Studio</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Our Process', path: '/process' },
                { label: 'Pricing & Quotes', path: '/pricing' },
                { label: 'Blog & Insights', path: '/blog' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => go(e, link.path)}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Capabilities</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                'Graphic Design & Branding',
                'Social Media Design',
                'Website Design & Development',
                'Digital & Brand Marketing',
                'Video Editing & Motion Graphics',
                'Digital Art & Creative Design',
              ].map((service) => (
                <li key={service}>
                  <a
                    href="/services"
                    onClick={(e) => go(e, '/services')}
                    className="hover:text-white transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Social */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Connect</h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${config.email}`}
                className="flex items-center gap-2 text-white hover:text-[#00A8FF] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#00A8FF] shrink-0" />
                <span>{config.email}</span>
              </a>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white hover:text-[#00A8FF] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#00A8FF] shrink-0" />
                  <span>WhatsApp Studio Chat</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <a
                  href="/contact"
                  onClick={(e) => go(e, '/contact')}
                  className="inline-flex items-center gap-2 text-[#AAB4C3] hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#087BFF] shrink-0" />
                  <span>Start a Project Inquiry</span>
                </a>
              )}
            </div>

            <div className="pt-2 space-y-2">
              <p className="text-xs font-medium text-white">Follow The Graphix Den</p>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram The Graphix Den"
                  className="inline-flex items-center gap-1.5 text-[#AAB4C3] hover:text-[#00A8FF] transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </a>
                <a
                  href={config.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook The Graphix Den"
                  className="inline-flex items-center gap-1.5 text-[#AAB4C3] hover:text-[#00A8FF] transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  <span>Facebook</span>
                </a>
                <a
                  href={config.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn The Graphix Den"
                  className="inline-flex items-center gap-1.5 text-[#AAB4C3] hover:text-[#00A8FF] transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </div>
              <p className="text-xs text-[#AAB4C3]/75">Instagram: {config.instagramHandle}</p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#AAB4C3]/80">
          <p>
            &copy; {new Date().getFullYear()} The Graphix Den. All rights reserved. Creative Ideas. Powerful Designs.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="/privacy-policy"
              onClick={(e) => go(e, '/privacy-policy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => go(e, '/terms')}
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </a>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
