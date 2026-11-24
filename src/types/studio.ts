export interface StudioColors {
  ivory: string;
  champagne: string;
  nude: string;
  espresso: string;
  gold: string;
  white: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: string;
  startingPriceInr: number;
  priceDisplay: string;
  duration: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface BridalSectionConfig {
  eyebrow: string;
  headline: string;
  subtitle: string;
  startingPriceLabel: string;
  pillars: {
    title: string;
    description: string;
  }[];
  imageUrl: string;
  imageAlt: string;
}

export type GalleryCategory =
  | 'All'
  | 'Bridal Portraits'
  | 'Party Makeup'
  | 'Hair Transformations'
  | 'Skincare'
  | 'Nail Art'
  | 'Editorial';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  imageUrl: string;
  aspect: 'wide' | 'tall' | 'standard';
}

export interface JourneyStage {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  occasion: string;
}

export interface PackageItem {
  id: string;
  name: string;
  priceDisplay: string;
  tagline: string;
  description: string;
  inclusions: string[];
  recommended?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactConfig {
  whatsappNumber: string;
  phoneDisplay: string;
  email: string;
  address: string;
  cityLabel: string;
  openingHours: string;
  instagramUrl: string;
  pinterestUrl: string;
  facebookUrl: string;
}

export interface StudioConfig {
  brandName: string;
  shortMark: string;
  tagline: string;
  heroHeadlineLine1: string;
  heroHeadlineLine2: string;
  heroSupportingText: string;
  heroImageUrl: string;
  aboutHeading: string;
  aboutCopy: string;
  aboutExtendedCopy: string;
  aboutImageUrl: string;
  aboutDetailImageUrl: string;
  colors: StudioColors;
  stats: StatItem[];
  services: ServiceItem[];
  bridal: BridalSectionConfig;
  gallery: GalleryItem[];
  journey: JourneyStage[];
  testimonials: TestimonialItem[];
  packages: PackageItem[];
  faqs: FaqItem[];
  contact: ContactConfig;
}

export interface SavedPreset {
  id: string;
  name: string;
  subtitle: string;
  isBuiltIn?: boolean;
  updatedAt: string;
  config: StudioConfig;
}
