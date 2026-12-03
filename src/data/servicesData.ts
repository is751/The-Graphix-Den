export interface AgencyService {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  summary: string;
  description: string;
  deliverables: string[];
  idealFor: string[];
  ctaLabel: string;
  visualType: 'branding' | 'social' | 'web' | 'marketing' | 'motion' | 'art';
  accentImage?: string;
}

export const SERVICES_DATA: AgencyService[] = [
  {
    id: 'graphic-design-branding',
    index: '01',
    title: 'Graphic Design & Branding',
    shortTitle: 'Graphic Design & Branding',
    category: 'Branding',
    seoTitle: 'Professional Graphic Design & Branding | The Graphix Den',
    seoDescription:
      'Hire The Graphix Den for professional graphic design, custom logo systems, brand identity, packaging, and print collateral worldwide.',
    seoKeywords: [
      'Professional Graphic Design',
      'Logo Design Studio',
      'Brand Identity Design',
      'Packaging Design',
      'Brand Guidelines',
      'Creative Digital Agency',
    ],
    summary:
      'Distinctive visual identities, logo systems, print collateral, and packaging engineered for lasting brand recognition.',
    description:
      'We craft cohesive visual identities that give businesses an unmistakable presence across digital and physical touchpoints. From bespoke geometric monograms to full brand guideline manuals and tactile print packaging, every asset is designed for clarity and scalability.',
    deliverables: [
      'Logo Design',
      'Brand Identity',
      'Business Cards',
      'Brochures and Flyers',
      'Marketing Materials',
      'Packaging Design',
      'Brand Guidelines',
    ],
    idealFor: ['Startups', 'E-commerce Brands', 'Restaurants & Fashion'],
    ctaLabel: 'Start a Branding Project',
    visualType: 'branding',
    accentImage: '/src/assets/images/portfolio_brand_identity_1796188187134.jpg',
  },
  {
    id: 'social-media-design',
    index: '02',
    title: 'Social Media Design',
    shortTitle: 'Social Media Design',
    category: 'Social Media',
    seoTitle: 'Social Media Design & Ad Creatives | The Graphix Den',
    seoDescription:
      'Engage your audience with custom Instagram posts, Facebook banners, promotional graphics, and paid ad creatives by The Graphix Den.',
    seoKeywords: [
      'Social Media Design',
      'Instagram Post Design',
      'Advertising Creatives',
      'Campaign Visuals',
      'Creative Digital Agency',
    ],
    summary:
      'Scroll-stopping campaign visuals, ad creatives, and structured social content systems tailored for audience engagement.',
    description:
      'Your social channels are your brand’s daily storefront. We design unified Instagram, Facebook, and LinkedIn visual grids, promotional campaign creatives, and high-converting paid ad graphics that maintain strict visual discipline across every post.',
    deliverables: [
      'Instagram Posts',
      'Facebook Posts',
      'Social Media Banners',
      'Promotional Graphics',
      'Advertising Creatives',
      'Social Media Content Design',
      'Campaign Visuals',
    ],
    idealFor: ['Fashion & Retail', 'Marketing Agencies', 'Growing Businesses'],
    ctaLabel: 'Request Social Design',
    visualType: 'social',
    accentImage: '/src/assets/images/portfolio_social_campaign_1796188187933.jpg',
  },
  {
    id: 'website-design-development',
    index: '03',
    title: 'Website Design & Development',
    shortTitle: 'Web Design & Development',
    category: 'Web Development',
    seoTitle: 'Website Design & Development Studio | The Graphix Den',
    seoDescription:
      'Responsive corporate websites, landing pages, e-commerce stores, UI/UX design, and AI-assisted web solutions by The Graphix Den.',
    seoKeywords: [
      'Website Design and Development',
      'Corporate Websites',
      'E-commerce Websites',
      'UI/UX Design',
      'AI-Assisted Website Solutions',
      'Creative Digital Agency',
    ],
    summary:
      'Fast, responsive corporate websites, landing pages, e-commerce storefronts, and modern UI/UX built to convert.',
    description:
      'We design and build custom digital platforms combining crisp UI/UX architecture with clean, semantic front-end engineering. Whether you need a corporate showcase, an e-commerce store, or an AI-assisted web experience, we build for speed, accessibility, and search visibility.',
    deliverables: [
      'Business Websites',
      'Corporate Websites',
      'Landing Pages',
      'E-commerce Websites',
      'HTML and CSS Development',
      'Responsive Website Design',
      'UI/UX Design',
      'AI-Assisted Website Solutions',
    ],
    idealFor: ['International Businesses', 'SaaS & Tech Startups', 'SMEs'],
    ctaLabel: 'Build Your Website',
    visualType: 'web',
    accentImage: '/src/assets/images/portfolio_web_platform_1796188188053.jpg',
  },
  {
    id: 'digital-marketing-brand-marketing',
    index: '04',
    title: 'Digital Marketing & Brand Marketing',
    shortTitle: 'Digital & Brand Marketing',
    category: 'Digital Marketing',
    seoTitle: 'Digital Marketing & Off-Page SEO | The Graphix Den',
    seoDescription:
      'Grow your online brand presence with strategic digital marketing, social promotion, campaign creatives, and off-page SEO services.',
    seoKeywords: [
      'Digital Marketing Agency',
      'Brand Marketing',
      'Off-Page SEO',
      'Online Brand Presence',
      'Social Media Marketing',
    ],
    summary:
      'Strategic online brand positioning, campaign creatives, social promotion, and off-page SEO built for measurable reach.',
    description:
      'Great design achieves its full potential when paired with strategic distribution. We align creative campaign assets with structured digital marketing strategies, brand promotion, and off-page SEO to strengthen visibility across target markets.',
    deliverables: [
      'Social Media Marketing',
      'Brand Promotion',
      'Digital Marketing Strategies',
      'Online Brand Presence',
      'Marketing Campaign Creatives',
      'Off-Page SEO',
    ],
    idealFor: ['B2B Companies', 'E-commerce Brands', 'Regional & Global Startups'],
    ctaLabel: 'Plan Your Marketing Strategy',
    visualType: 'marketing',
    accentImage: '/src/assets/images/service_digital_marketing_1796197604805.jpg',
  },
  {
    id: 'video-editing-motion-graphics',
    index: '05',
    title: 'Video Editing & Motion Graphics',
    shortTitle: 'Video & Motion Graphics',
    category: 'Motion & Video',
    seoTitle: 'Video Editing & Motion Graphics Agency | The Graphix Den',
    seoDescription:
      'Transform raw footage into high-retention promotional videos, social reels, brand intro films, and kinetic motion graphics.',
    seoKeywords: [
      'Video Editing Agency',
      'Motion Graphics Studio',
      'Promotional Videos',
      'Social Media Reels',
      'Animated Typography',
    ],
    summary:
      'Dynamic brand introduction films, promotional reels, kinetic typography, and broadcast-grade motion graphics.',
    description:
      'Movement captures attention faster than static imagery. Our motion and video editing studio transforms raw footage, product renders, and brand typography into sharp promotional videos, social reels, and studio-grade animated explainers.',
    deliverables: [
      'Promotional Videos',
      'Social Media Reels',
      'Brand Introduction Videos',
      'Motion Graphics',
      'Animated Typography',
      'Marketing Videos',
    ],
    idealFor: ['Product Launches', 'Creative Agencies', 'Media & Lifestyle Brands'],
    ctaLabel: 'Book Motion & Video',
    visualType: 'motion',
    accentImage: '/src/assets/images/portfolio_motion_3d_1796188188726.jpg',
  },
  {
    id: 'digital-art-creative-design',
    index: '06',
    title: 'Digital Art & Creative Design',
    shortTitle: 'Digital Art & Illustration',
    category: 'Digital Art',
    seoTitle: 'Custom Digital Art & Gaming Illustration | The Graphix Den',
    seoDescription:
      'Commission bespoke digital illustrations, gaming artwork, character design, and creative visual compositions from The Graphix Den.',
    seoKeywords: [
      'Digital Art Agency',
      'Gaming Artwork',
      'Character Design',
      'Custom Digital Illustrations',
      'Creative Design Studio',
    ],
    summary:
      'Bespoke digital illustrations, character concepts, gaming artwork, and atmospheric visual compositions.',
    description:
      'When off-the-shelf stock imagery falls short, our illustration team builds original visual worlds from the ground up. From detailed gaming key art and custom character design to editorial compositions, every piece is crafted to stand apart.',
    deliverables: [
      'Digital Illustrations',
      'Gaming Artwork',
      'Character Design',
      'Background Artwork',
      'Creative Visual Compositions',
      'Custom Digital Art',
    ],
    idealFor: ['Gaming Studios', 'Entertainment & Creators', 'Editorial Campaigns'],
    ctaLabel: 'Commission Custom Art',
    visualType: 'art',
    accentImage: '/src/assets/images/portfolio_digital_art_1796188188042.jpg',
  },
];

export const SERVICE_FILTER_CATEGORIES = [
  'All Services',
  'Branding',
  'Social Media',
  'Web Development',
  'Digital Marketing',
  'Motion & Video',
  'Digital Art',
] as const;
