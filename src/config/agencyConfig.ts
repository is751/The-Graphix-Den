export interface AgencyContactConfig {
  brandName: string;
  tagline: string;
  brandMessage: string;
  email: string;
  whatsappNumber: string; // Add real international number (digits only, e.g. "923001234567") to enable direct WhatsApp chat
  instagramHandle: string;
  instagramUrl: string;
  facebookName: string;
  facebookUrl: string;
  linkedinName: string;
  linkedinUrl: string;
  markets: string[];
}

export const DEFAULT_AGENCY_CONFIG: AgencyContactConfig = {
  brandName: 'THE GRAPHIX DEN',
  tagline: 'Your Creative Partner for Powerful Digital Solutions.',
  brandMessage: 'CREATIVE IDEAS. POWERFUL DESIGNS.',
  email: 'hello@thegraphixden.com',
  whatsappNumber: '',
  instagramHandle: '@the_graphix_den',
  instagramUrl: 'https://www.instagram.com/the_graphix_den/',
  facebookName: 'The Graphix Den',
  facebookUrl: 'https://www.facebook.com/search/top?q=The%20Graphix%20Den',
  linkedinName: 'The Graphix Den',
  linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=The%20Graphix%20Den',
  markets: ['USA', 'UK', 'Canada', 'Australia', 'Pakistan'],
};

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/WhatsApp_Image_2026-11-02_at_4.19.38_PM_6464352d.jpeg',
  diagonalBackdrop: '/assets/aistudio/WhatsApp_Image_2026-11-02_at_4.19.38_PM__1__95af0120.jpeg',
} as const;

const CONFIG_STORAGE_KEY = 'graphix_den_contact_config_v1';

export function loadAgencyConfig(): AgencyContactConfig {
  if (typeof window === 'undefined') return DEFAULT_AGENCY_CONFIG;
  try {
    const raw = window.localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_AGENCY_CONFIG;
    const parsed = JSON.parse(raw) as Partial<AgencyContactConfig>;
    return { ...DEFAULT_AGENCY_CONFIG, ...parsed };
  } catch {
    return DEFAULT_AGENCY_CONFIG;
  }
}

export function saveAgencyConfig(next: AgencyContactConfig): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}

export function buildWhatsAppUrl(number: string, message: string): string | null {
  const digits = number.replace(/[^\d]/g, '');
  if (!digits || digits.length < 7) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
