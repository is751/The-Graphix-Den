import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Send, AlertCircle } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { Button } from './Button';
import { AgencyContactConfig, buildWhatsAppUrl, loadAgencyConfig } from '../config/agencyConfig';

interface ContactFormProps {
  initialService?: string;
}

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  country: string;
  service: string;
  budget: string;
  details: string;
}

const COUNTRIES = ['USA', 'United Kingdom', 'Canada', 'Australia', 'Pakistan', 'Other International'];
const BUDGET_TIERS = [
  'Request Custom Quote (Scope Review)',
  'Starter Brand / Design Project',
  'Growth Website & Brand System',
  'Full Agency Retainer / Multi-Service',
];

export function ContactForm({ initialService = '' }: ContactFormProps) {
  const [config, setConfig] = useState<AgencyContactConfig>(() => loadAgencyConfig());
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const [form, setForm] = useState<FormState>({
    fullName: '',
    businessName: '',
    email: '',
    whatsapp: '',
    country: 'USA',
    service: initialService || SERVICES_DATA[0].title,
    budget: BUDGET_TIERS[0],
    details: '',
  });

  useEffect(() => {
    if (initialService) {
      setForm((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  useEffect(() => {
    const sync = () => setConfig(loadAgencyConfig());
    window.addEventListener('graphix-config-updated', sync);
    return () => window.removeEventListener('graphix-config-updated', sync);
  }, []);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.businessName.trim()) {
      nextErrors.businessName = 'Please enter your business or brand name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.details.trim() || form.details.trim().length < 15) {
      nextErrors.details = 'Please describe your project goals (at least 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const whatsAppSummary = `Hello The Graphix Den!%0AName: ${form.fullName}%0ABusiness: ${form.businessName}%0ACountry: ${form.country}%0AService: ${form.service}%0ADetails: ${form.details}`;
  const realWhatsAppLink = buildWhatsAppUrl(config.whatsappNumber, decodeURIComponent(whatsAppSummary));

  if (submitted) {
    return (
      <div className="bg-[#071426] border border-[#00A8FF]/40 rounded-2xl p-8 sm:p-10 text-left space-y-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#087BFF]/20 border border-[#00A8FF]/40 text-[#00A8FF]">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Thank You, {form.fullName}. Inquiry Received.
          </h3>
          <p className="text-sm sm:text-base text-[#AAB4C3] leading-relaxed">
            Your project brief for <span className="text-white font-medium">{form.service}</span> ({form.businessName}) has been prepared. Our creative team reviews every inquiry carefully and responds with tailored next steps.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={`mailto:${config.email}?subject=${encodeURIComponent(
              `Project Inquiry: ${form.service} — ${form.businessName}`
            )}&body=${encodeURIComponent(
              `Full Name: ${form.fullName}\nBusiness Name: ${form.businessName}\nEmail: ${form.email}\nWhatsApp: ${form.whatsapp || 'Not provided'}\nCountry: ${form.country}\nRequired Service: ${form.service}\nProject Budget: ${form.budget}\n\nProject Details:\n${form.details}`
            )}`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-[#087BFF] to-[#00A8FF] text-white text-sm font-medium hover:brightness-110 transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Open in Email Client</span>
          </a>

          {realWhatsAppLink && (
            <a
              href={realWhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#05070B] border border-white/15 text-white text-sm font-medium hover:border-[#00A8FF]/60 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#00A8FF]" />
              <span>Send via WhatsApp</span>
            </a>
          )}

          <Button
            variant="ghost"
            onClick={() => {
              setSubmitted(false);
              setForm((prev) => ({ ...prev, details: '' }));
            }}
          >
            Submit Another Inquiry
          </Button>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full rounded-lg bg-[#05070B] border border-white/15 px-4 py-3 text-sm text-white placeholder-[#AAB4C3]/50 focus:outline-none focus:border-[#00A8FF] transition-colors';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#071426]/80 border border-white/10 rounded-2xl p-6 sm:p-8 lg:p-10 space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className="block text-xs font-medium text-white mb-2">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className={inputBase}
          />
          {errors.fullName && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="businessName" className="block text-xs font-medium text-white mb-2">
            Business Name *
          </label>
          <input
            id="businessName"
            type="text"
            required
            value={form.businessName}
            onChange={(e) => setForm({ ...form, businessName: e.target.value })}
            placeholder="Company or brand name"
            className={inputBase}
          />
          {errors.businessName && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.businessName}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block text-xs font-medium text-white mb-2">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com"
            className={inputBase}
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="whatsapp" className="block text-xs font-medium text-white mb-2">
            WhatsApp Number (Optional)
          </label>
          <input
            id="whatsapp"
            type="tel"
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            placeholder="+1 / +44 / +92 ..."
            className={inputBase}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="country" className="block text-xs font-medium text-white mb-2">
            Country
          </label>
          <select
            id="country"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            className={inputBase}
          >
            {COUNTRIES.map((c) => (
              <option key={c} value={c} className="bg-[#071426] text-white">
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="service" className="block text-xs font-medium text-white mb-2">
            Required Service
          </label>
          <select
            id="service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className={inputBase}
          >
            {SERVICES_DATA.map((s) => (
              <option key={s.id} value={s.title} className="bg-[#071426] text-white">
                {s.title}
              </option>
            ))}
            <option value="Custom Multi-Service Package" className="bg-[#071426] text-white">
              Custom Multi-Service Package
            </option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="budget" className="block text-xs font-medium text-white mb-2">
          Project Budget / Scope
        </label>
        <select
          id="budget"
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
          className={inputBase}
        >
          {BUDGET_TIERS.map((b) => (
            <option key={b} value={b} className="bg-[#071426] text-white">
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="details" className="block text-xs font-medium text-white mb-2">
          Project Details *
        </label>
        <textarea
          id="details"
          rows={5}
          required
          value={form.details}
          onChange={(e) => setForm({ ...form, details: e.target.value })}
          placeholder="Tell us about your business, deliverables needed, timeline, and goals..."
          className={inputBase}
        />
        {errors.details && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.details}</span>
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Button type="submit" size="lg">
          <span>Submit Project Inquiry</span>
          <Send className="w-4 h-4" />
        </Button>
        <p className="text-xs text-[#AAB4C3]">
          No obligation. We review scope before sending a custom quote.
        </p>
      </div>
    </form>
  );
}
