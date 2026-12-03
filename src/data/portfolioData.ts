export const PORTFOLIO_CATEGORIES = [
  'All',
  'Logo Design',
  'Branding',
  'Social Media Graphics',
  'Website Design',
  'Digital Marketing',
  'Motion Graphics',
  'Digital Art',
  'Video Editing',
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export interface PortfolioProject {
  slug: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  scope: string[];
  toolsAndApproach: string[];
  image: string | null; // Replace with your own image path in /public/portfolio/... or upload directly in Portfolio Edit Mode
  fallbackGraphic: 'video-reel' | 'marketing-grid';
  isPlaceholder: boolean;
  featuredOnHome: boolean;
}

/**
 * NOTE FOR STUDIO OWNER:
 * To permanently replace any placeholder image with your own design:
 * 1. Place your image inside /public/portfolio/ (e.g., /public/portfolio/my-logo-project.jpg)
 * 2. Update the `image` property below to "/portfolio/my-logo-project.jpg" and set `isPlaceholder: false`.
 * You can also test uploading images live in the browser via "Replace Project Image" on the Portfolio page.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'aeterna-monogram-logo-stationery',
    title: 'Aeterna Bespoke Logo & Identity Suite',
    category: 'Logo Design',
    shortDescription:
      'Geometric monogram mark, silver-foil business cards, and executive stationery system.',
    fullDescription:
      'An architectural logo and print identity showcase demonstrating precision geometric construction, metallic foil stamping, and deep obsidian-navy contrast designed for luxury consultancies.',
    scope: ['Custom Logomark', 'Typography Pairing', 'Business Card Print Specs', 'Wax Seal & Stationery'],
    toolsAndApproach: ['Vector Grid Construction', 'Print Production Prepress', 'Brand Usage Rules'],
    image: '/src/assets/images/portfolio_brand_identity_1796188187134.jpg',
    fallbackGraphic: 'marketing-grid',
    isPlaceholder: false,
    featuredOnHome: true,
  },
  {
    slug: 'aura-luxury-packaging-branding',
    title: 'Aura Matte Packaging & Brand System',
    category: 'Branding',
    shortDescription:
      'Tactile matte black packaging architecture accented with electric cobalt geometric foil lines.',
    fullDescription:
      'A complete brand identity and structural packaging system designed to elevate shelf presence and unboxing experiences for modern retail and lifestyle labels.',
    scope: ['Visual Identity', 'Structural Packaging Dielines', 'Metallic Foil Detailing', 'Brand Guidelines'],
    toolsAndApproach: ['3D Packaging Mockups', 'Color & Foil Specification', 'Brand Book Layout'],
    image: '/src/assets/images/portfolio_packaging_system_1796188189464.jpg',
    fallbackGraphic: 'marketing-grid',
    isPlaceholder: false,
    featuredOnHome: true,
  },
  {
    slug: 'obsdn-streetwear-social-campaign',
    title: 'OBSDN Seasonal Launch Social Campaign',
    category: 'Social Media Graphics',
    shortDescription:
      'Bold Swiss-inspired typographic social posters and paid ad creatives for fashion drops.',
    fullDescription:
      'High-contrast campaign visuals engineered for Instagram feeds, Facebook ads, and story sequences. Structured to command attention without visual clutter.',
    scope: ['Instagram Carousel Templates', 'Paid Ad Creatives', 'Launch Posters', 'Campaign Typography'],
    toolsAndApproach: ['Modular Grid Systems', 'Platform Aspect Ratio Optimization', 'Ad Visual Hierarchy'],
    image: '/src/assets/images/portfolio_social_campaign_1796188187933.jpg',
    fallbackGraphic: 'marketing-grid',
    isPlaceholder: false,
    featuredOnHome: true,
  },
  {
    slug: 'velocity-corporate-web-platform',
    title: 'Velocity Architectural Corporate Website',
    category: 'Website Design',
    shortDescription:
      'Responsive dark-mode corporate platform featuring structured UI/UX and high-contrast grid layouts.',
    fullDescription:
      'A conversion-focused corporate web platform designed with clean semantic structure, responsive desktop-to-mobile breakpoints, and rapid page load performance.',
    scope: ['UI/UX Wireframing', 'Responsive Web Design', 'Front-End Development', 'SEO Metadata Structure'],
    toolsAndApproach: ['Component Design System', 'Accessible Contrast Ratios', 'Performance Optimization'],
    image: '/src/assets/images/portfolio_web_platform_1796188188053.jpg',
    fallbackGraphic: 'marketing-grid',
    isPlaceholder: false,
    featuredOnHome: true,
  },
  {
    slug: 'kinetic-titanium-3d-motion-reel',
    title: 'Kinetic Studio 3D Motion System',
    category: 'Motion Graphics',
    shortDescription:
      '3D sculptural metallic and optical-glass motion graphics crafted for brand intro sequences.',
    fullDescription:
      'Bespoke 3D motion graphics and kinetic visual loops built for brand introductions, product reveals, and digital flagship screens.',
    scope: ['3D Art Direction', 'Procedural Lighting', 'Animated Logo Stings', 'Looping Social Motion'],
    toolsAndApproach: ['PBR Material Shading', 'Camera Choreography', 'Smooth Frame Interpolation'],
    image: '/src/assets/images/portfolio_motion_3d_1796188188726.jpg',
    fallbackGraphic: 'video-reel',
    isPlaceholder: false,
    featuredOnHome: true,
  },
  {
    slug: 'horizon-citadel-gaming-concept-art',
    title: 'Horizon Citadel Environment Concept Art',
    category: 'Digital Art',
    shortDescription:
      'Custom digital illustration and atmospheric world-building artwork for gaming and media.',
    fullDescription:
      'Detailed architectural environment art combining dramatic volumetric cobalt lighting, layered depth composition, and custom painted textures.',
    scope: ['Environment Concept Art', 'Lighting Keyframes', 'Custom Digital Illustration', 'World Composition'],
    toolsAndApproach: ['Digital Painting', 'Perspective Architecture', 'Atmospheric Color Grading'],
    image: '/src/assets/images/portfolio_digital_art_1796188188042.jpg',
    fallbackGraphic: 'marketing-grid',
    isPlaceholder: false,
    featuredOnHome: true,
  },
  {
    slug: 'omnichannel-brand-growth-architecture',
    title: 'Omnichannel Campaign & Brand Promotion',
    category: 'Digital Marketing',
    shortDescription:
      'Coordinated digital marketing creatives, funnel visuals, and off-page SEO visibility system.',
    fullDescription:
      'A multi-channel marketing creative framework connecting brand promotion visuals, search visibility assets, and consistent social campaign messaging across international markets.',
    scope: ['Digital Strategy Blueprint', 'Campaign Creative Suite', 'Off-Page SEO Assets', 'Conversion Visuals'],
    toolsAndApproach: ['Audience Funnel Mapping', 'Cross-Platform Visual Consistency', 'Keyword Alignment'],
    image: '/src/assets/images/service_digital_marketing_1796197604805.jpg',
    fallbackGraphic: 'marketing-grid',
    isPlaceholder: false,
    featuredOnHome: false,
  },
  {
    slug: 'vertical-brand-promo-video-edit',
    title: 'High-Retention Brand Reel & Promo Edit',
    category: 'Video Editing',
    shortDescription:
      'Fast-paced promotional video editing, animated typography overlays, and rhythmic sound-synced cuts.',
    fullDescription:
      'Precision commercial editing designed for Instagram Reels, YouTube promos, and product launch teasers featuring clean kinetic titles and crisp color grading.',
    scope: ['Promotional Video Editing', 'Social Media Reels', 'Animated Typography', 'Color Correction'],
    toolsAndApproach: ['Rhythmic Timeline Pacing', 'Clean Lower-Thirds System', 'Multi-Format Export'],
    image: '/src/assets/images/portfolio_video_editing_1796197605178.jpg',
    fallbackGraphic: 'video-reel',
    isPlaceholder: false,
    featuredOnHome: false,
  },
];

const PORTFOLIO_OVERRIDES_KEY = 'graphix_den_portfolio_overrides_v1';

export function loadPortfolioImageOverrides(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_OVERRIDES_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export function savePortfolioImageOverride(slug: string, dataUrl: string): void {
  if (typeof window === 'undefined') return;
  try {
    const current = loadPortfolioImageOverrides();
    current[slug] = dataUrl;
    window.localStorage.setItem(PORTFOLIO_OVERRIDES_KEY, JSON.stringify(current));
  } catch {
    // Handle storage limits gracefully
  }
}

export function clearPortfolioImageOverride(slug: string): void {
  if (typeof window === 'undefined') return;
  try {
    const current = loadPortfolioImageOverrides();
    delete current[slug];
    window.localStorage.setItem(PORTFOLIO_OVERRIDES_KEY, JSON.stringify(current));
  } catch {
    // Ignore
  }
}
