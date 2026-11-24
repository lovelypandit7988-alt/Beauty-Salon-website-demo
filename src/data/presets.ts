import type { SavedPreset, StudioConfig } from '../types/studio';

export const EDITORIAL_IMAGES = {
  hero: '/src/assets/images/hero_eleve_portrait_1795493080714.jpg',
  atelier: '/src/assets/images/about_atelier_studio_1795493124166.jpg',
  bridal: '/src/assets/images/service_bridal_makeup_1795493123661.jpg',
  party: '/src/assets/images/service_party_makeup_1795493141853.jpg',
  hair: '/src/assets/images/service_hair_styling_1795493142126.jpg',
  facial: '/src/assets/images/service_signature_facial_1795493145995.jpg',
  manicure: '/src/assets/images/service_manicure_pedicure_1795493286742.jpg',
  editorial: '/src/assets/images/gallery_editorial_couture_1795493135469.jpg',
} as const;

export const DEFAULT_ELEVE_CONFIG: StudioConfig = {
  brandName: 'ÉLÉVÉ BEAUTY STUDIO',
  shortMark: 'ÉLÉVÉ',
  tagline: 'THE ART OF BEAUTY. THE FEELING OF YOU.',
  heroHeadlineLine1: 'BEAUTY IS AN ART.',
  heroHeadlineLine2: 'MAKE IT YOURS.',
  heroSupportingText:
    'Discover a world of beauty, artistry, and self-expression. Every detail is designed to celebrate your individuality.',
  heroImageUrl: EDITORIAL_IMAGES.hero,
  aboutHeading: "MORE THAN BEAUTY. IT'S AN EXPERIENCE.",
  aboutCopy:
    'At ÉLÉVÉ, beauty is an expression of individuality. We bring artistry, creativity, and thoughtful attention to every experience, helping every guest feel confident in their own beauty.',
  aboutExtendedCopy:
    'Bathed in warm natural light and quiet architectural calm, our studio pairs modern editorial technique with timeless Indian elegance—crafted around your skin, your silhouette, and your occasion.',
  aboutImageUrl: EDITORIAL_IMAGES.atelier,
  aboutDetailImageUrl: EDITORIAL_IMAGES.editorial,
  colors: {
    ivory: '#F7F3ED',
    champagne: '#D7C1A3',
    nude: '#E8D9CB',
    espresso: '#241C19',
    gold: '#AD8B62',
    white: '#FFFFFF',
  },
  stats: [
    { id: 'stat-experiences', value: 2500, suffix: '+', label: 'Beauty Experiences' },
    { id: 'stat-clients', value: 1200, suffix: '+', label: 'Happy Clients' },
    { id: 'stat-years', value: 8, suffix: '+', label: 'Years of Experience' },
    { id: 'stat-services', value: 15, suffix: '+', label: 'Beauty Services' },
  ],
  services: [
    {
      id: 'bridal-makeup',
      name: 'Bridal Makeup',
      category: 'Bridal Couture',
      startingPriceInr: 15000,
      priceDisplay: 'Starting at ₹15,000',
      duration: '3 – 4 hours',
      shortDescription:
        'Luminous, skin-first Indian bridal artistry designed to photograph effortlessly from sunlit pheras to evening receptions.',
      fullDescription:
        'A bespoke bridal session beginning with luxury skin preparation and complexion mapping, followed by weightless HD or airbrush artistry tailored to your bridal lehenga, heritage jewelry, and lighting environment.',
      highlights: [
        'Personalised bridal look consultation & undertone matching',
        'Luxury hydration prep & long-wear luminous finish',
        'Custom eye artistry, lash placement & dupatta setting coordination',
        'Touch-up kit guidance for all-day comfort',
      ],
      imageUrl: EDITORIAL_IMAGES.bridal,
      imageAlt: 'South Asian bride in ivory and antique gold couture in sunlit heritage arches',
    },
    {
      id: 'party-makeup',
      name: 'Party Makeup',
      category: 'Occasion Artistry',
      startingPriceInr: 3500,
      priceDisplay: 'Starting at ₹3,500',
      duration: '75 – 90 mins',
      shortDescription:
        'Refined evening glamour with sculpted radiance, softly gilded lids, and effortless longevity for celebrations and sangeets.',
      fullDescription:
        'Whether attending a cocktail soirée, festive gathering, or family celebration, our artists craft a modern, breathable finish that enhances your natural features without feeling heavy.',
      highlights: [
        'Bespoke soft-glam, dewy editorial, or classic defined finishes',
        'Skin-balancing primer & luminous cheekbone sculpting',
        'Long-wearing lip & eye artistry paired with outfit tones',
      ],
      imageUrl: EDITORIAL_IMAGES.party,
      imageAlt: 'Editorial evening glamour beauty portrait in warm golden sunlight',
    },
    {
      id: 'hair-styling',
      name: 'Hair Styling',
      category: 'Editorial Hair',
      startingPriceInr: 1500,
      priceDisplay: 'Starting at ₹1,500',
      duration: '45 – 75 mins',
      shortDescription:
        'Glossy silk waves, sculptural low chignons, and modern bridal buns finished with weightless movement and mirror shine.',
      fullDescription:
        'Architectural yet touchably soft hairstyling engineered to hold gracefully through humid celebrations and late-night dancing, complete with floral or metallic adornment placement.',
      highlights: [
        'Signature Hollywood silk waves & bouncy blowouts',
        'Sculpted bridal & reception updos with floral pinning',
        'Heat-protective gloss finishing & frizz control',
      ],
      imageUrl: EDITORIAL_IMAGES.hair,
      imageAlt: 'Glossy dark silk waves adorned with a sculptural brushed-gold leaf hairpin',
    },
    {
      id: 'hair-treatments',
      name: 'Hair Treatments',
      category: 'Restorative Care',
      startingPriceInr: 2500,
      priceDisplay: 'Starting at ₹2,500',
      duration: '60 – 90 mins',
      shortDescription:
        'Deep botanical lipid rituals and bond-restoring therapies that revive lustre, softness, and scalp harmony.',
      fullDescription:
        'An unhurried hair sanctuary ritual combining warm scalp massage, intensive hydration masks, and smoothing shine infusions to restore vitality before major occasions or seasonal shifts.',
      highlights: [
        'Scalp wellness diagnostic & tension-relieving ritual',
        'Deep keratin & botanical silk moisture infusion',
        'Mirror-gloss blowout finish for lasting softness',
      ],
      imageUrl: EDITORIAL_IMAGES.atelier,
      imageAlt: 'Sunlit luxury beauty studio sanctuary with travertine vanity and botanical vessels',
    },
    {
      id: 'signature-facial',
      name: 'Signature Facial',
      category: 'Skin Sanctuary',
      startingPriceInr: 1800,
      priceDisplay: 'Starting at ₹1,800',
      duration: '60 – 75 mins',
      shortDescription:
        'Sculpting lymphatic massage and luminous hydration protocols crafted for calm, glass-like radiance.',
      fullDescription:
        'Tailored to your skin’s immediate rhythm, this tranquil ritual pairs gentle enzymatic resurfacing, warm botanical oils, and sculpting facial massage to leave skin visibly dewy and rested.',
      highlights: [
        'Custom skin analysis & gentle pore refinement',
        'Sculpting facial & lymphatic drainage massage',
        'Barrier-replenishing serum veil & sunlit glow finish',
      ],
      imageUrl: EDITORIAL_IMAGES.facial,
      imageAlt: 'Serene skincare facial ritual bathed in warm morning sunlight',
    },
    {
      id: 'manicure-pedicure',
      name: 'Manicure & Pedicure',
      category: 'Hands & Feet Atelier',
      startingPriceInr: 1200,
      priceDisplay: 'Starting at ₹1,200',
      duration: '50 – 75 mins',
      shortDescription:
        'Precision cuticle care, mineral-rich botanical soaks, and minimalist glazed pearl or couture neutral finishes.',
      fullDescription:
        'Elevated hand and foot care inspired by quiet luxury—featuring delicate nail shaping, warm aromatic exfoliation, relaxing massage, and sheer champagne, pearl, or classic gel finishes.',
      highlights: [
        'Refined Russian-inspired cuticle grooming & shaping',
        'Warm botanical scrub & nourishing butter massage',
        'Signature sheer nude, glazed pearl, or custom nail artistry',
      ],
      imageUrl: EDITORIAL_IMAGES.manicure,
      imageAlt: 'Graceful hands with glazed pearl-champagne almond nails resting on warm travertine',
    },
  ],
  bridal: {
    eyebrow: 'Signature Bridal Atelier',
    headline: 'THE BRIDE. THE MOMENT. THE MAGIC.',
    subtitle:
      'Every celebration deserves an unhurried, deeply personal beauty ritual. From intimate morning pheras to candlelit receptions, we craft luminous Indian bridal looks that honour your heritage while feeling unmistakably like you.',
    startingPriceLabel: 'Sample Bridal Package starting at ₹15,000',
    pillars: [
      {
        title: 'Bridal Makeup',
        description:
          'Weightless, camera-ready complexion artistry with soft gilded eyes and enduring comfort.',
      },
      {
        title: 'Hairstyling',
        description:
          'Sculpted heritage buns, fresh floral setting, or fluid waves harmonized with your jewellery.',
      },
      {
        title: 'Personal Consultation',
        description:
          'Dedicated palette, outfit, and skin-prep planning tailored weeks ahead of your celebration.',
      },
      {
        title: 'Occasion Preparation',
        description:
          'Calm, curated dressing support including veil, dupatta draping, and final portrait checks.',
      },
    ],
    imageUrl: EDITORIAL_IMAGES.bridal,
    imageAlt: 'Indian bride in ivory and antique gold bridal lehenga framed by golden sandstone arches',
  },
  gallery: [
    {
      id: 'gal-1',
      title: 'Sunlit Heritage Bridal',
      category: 'Bridal Portraits',
      caption: 'Luminous bridal complexion paired with antique gold embroidery and soft pearl sheen.',
      imageUrl: EDITORIAL_IMAGES.bridal,
      aspect: 'tall',
    },
    {
      id: 'gal-2',
      title: 'Golden Hour Editorial',
      category: 'Editorial',
      caption: 'Sculpted champagne highlight with subtle gold-leaf accents in warm late afternoon sun.',
      imageUrl: EDITORIAL_IMAGES.editorial,
      aspect: 'wide',
    },
    {
      id: 'gal-3',
      title: 'Velvet Soirée Glamour',
      category: 'Party Makeup',
      caption: 'Champagne metallic lids, softly bronzed contours, and rose-nude velvet lips.',
      imageUrl: EDITORIAL_IMAGES.party,
      aspect: 'standard',
    },
    {
      id: 'gal-4',
      title: 'Silk Waves & Gilded Pin',
      category: 'Hair Transformations',
      caption: 'Mirror-gloss dark waves finished with a delicate sculptural brushed-gold ornament.',
      imageUrl: EDITORIAL_IMAGES.hair,
      aspect: 'tall',
    },
    {
      id: 'gal-5',
      title: 'Botanical Dew Ritual',
      category: 'Skincare',
      caption: 'Restorative sunlit facial ceremony focused on hydration and tranquil radiance.',
      imageUrl: EDITORIAL_IMAGES.facial,
      aspect: 'standard',
    },
    {
      id: 'gal-6',
      title: 'Glazed Champagne Almond',
      category: 'Nail Art',
      caption: 'Minimalist pearl-glazed almond finish photographed on warm raw travertine.',
      imageUrl: EDITORIAL_IMAGES.manicure,
      aspect: 'standard',
    },
    {
      id: 'gal-7',
      title: 'The Ivory Sanctuary',
      category: 'Editorial',
      caption: 'Inside the sunlit travertine and linen calm of the ÉLÉVÉ concept atelier.',
      imageUrl: EDITORIAL_IMAGES.atelier,
      aspect: 'tall',
    },
    {
      id: 'gal-8',
      title: 'Campaign Muse in Silk',
      category: 'Editorial',
      caption: 'Draped warm ivory silk and glass-skin minimalism framed in heritage stone.',
      imageUrl: EDITORIAL_IMAGES.hero,
      aspect: 'wide',
    },
  ],
  journey: [
    {
      number: '01',
      title: 'DISCOVER',
      description: 'Explore services and find your desired beauty experience.',
      detail: 'Browse bridal, occasion, hair, skin, and hand rituals curated for every milestone.',
    },
    {
      number: '02',
      title: 'CONSULT',
      description: 'Discuss your preferences and expectations.',
      detail: 'Share inspiration, outfit palettes, and comfort goals directly with our artists.',
    },
    {
      number: '03',
      title: 'EXPERIENCE',
      description: 'Enjoy your selected beauty service.',
      detail: 'Unwind in a serene, sunlit sanctuary where precision meets gentle, unhurried care.',
    },
    {
      number: '04',
      title: 'GLOW',
      description: 'Leave feeling confident and refreshed.',
      detail: 'Step into your moment with enduring radiance that feels unmistakably yours.',
    },
  ],
  testimonials: [
    {
      id: 'test-1',
      quote: 'Absolutely loved the elegant experience and attention to detail.',
      author: 'Ananya Mehta',
      occasion: 'Bridal Couture Concept Guest',
    },
    {
      id: 'test-2',
      quote: 'Beautiful makeup, thoughtful styling, and such a welcoming atmosphere.',
      author: 'Rhea Kapoor',
      occasion: 'Sangeet & Evening Glamour Guest',
    },
    {
      id: 'test-3',
      quote: 'Everything felt carefully planned, from consultation to the final look.',
      author: 'Devika Nair',
      occasion: 'Signature Experience Guest',
    },
    {
      id: 'test-4',
      quote: 'Calm, luminous, and never rushed—my skin and hair felt effortlessly refined.',
      author: 'Meera Deshmukh',
      occasion: 'Skin & Hair Sanctuary Guest',
    },
  ],
  packages: [
    {
      id: 'pkg-everyday',
      name: 'THE EVERYDAY GLOW',
      priceDisplay: '₹2,499',
      tagline: 'Effortless weekly polish & radiance',
      description:
        'A refreshing ritual curated for brunch gatherings, milestone days, or quiet personal renewal.',
      inclusions: [
        'Signature Express Radiance Facial',
        'Luxury Silk Blowout & Finish',
        'Classic Manicure with Sheer Polish',
        'Complimentary Botanical Infusion Tea',
      ],
      recommended: false,
    },
    {
      id: 'pkg-signature',
      name: 'THE SIGNATURE EXPERIENCE',
      priceDisplay: '₹5,999',
      tagline: 'Complete celebration & soirée artistry',
      description:
        'Our most sought-after full-glam ensemble designed for weddings, receptions, and festive evenings.',
      inclusions: [
        'Bespoke Party & Occasion Makeup',
        'Editorial Hair Styling & Pinning',
        'Pre-Makeup Hydrating Skin Prep',
        'Glazed Pearl Manicure Touch',
        'Style & Outfit Palette Consultation',
      ],
      recommended: true,
    },
    {
      id: 'pkg-bridal',
      name: 'THE BRIDAL EXPERIENCE',
      priceDisplay: '₹15,000 onwards',
      tagline: 'Bespoke couture bridal ritual',
      description:
        'An intimate, luxury bridal preparation crafted around your heritage ensemble, lighting, and comfort.',
      inclusions: [
        'Complete Bridal HD / Airbrush Artistry',
        'Custom Bridal Hairstyling & Floral Setting',
        'Pre-Wedding Personal Look Consultation',
        'Dupatta & Jewellery Placement Support',
        'Dedicated Touch-Up Guidance',
      ],
      recommended: false,
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'How can I book an appointment?',
      answer:
        'You can contact the studio through WhatsApp or phone to enquire about your preferred service and available appointment times.',
    },
    {
      id: 'faq-2',
      question: 'Do I need to book in advance?',
      answer:
        "Advance booking is recommended, particularly for bridal makeup and special occasions. Availability depends on the studio's schedule.",
    },
    {
      id: 'faq-3',
      question: 'Do you offer bridal makeup packages?',
      answer:
        'The concept website showcases bridal services and sample packages. Actual inclusions and pricing would be confirmed by the business.',
    },
    {
      id: 'faq-4',
      question: 'Can I request a particular makeup style?',
      answer:
        'Yes. Customers can share their preferred makeup inspiration and discuss their requirements during consultation.',
    },
    {
      id: 'faq-5',
      question: 'How long does a makeup appointment take?',
      answer:
        'Timing depends on the selected service and individual requirements. The studio can confirm the expected duration when booking.',
    },
    {
      id: 'faq-6',
      question: 'Can I enquire about service prices on WhatsApp?',
      answer:
        'Yes. Use the WhatsApp enquiry option to ask about services, prices, and availability.',
    },
    {
      id: 'faq-7',
      question: 'Do you accept walk-in appointments?',
      answer:
        "Walk-in availability depends on the studio's schedule. Contact the business before visiting.",
    },
    {
      id: 'faq-8',
      question: 'Where is the studio located?',
      answer:
        "Use the contact section for the studio's location and directions. Actual business location details must be supplied before publishing a customised version.",
    },
  ],
  contact: {
    whatsappNumber: '919800000000',
    phoneDisplay: '+91 98000 00000 (Demo)',
    email: 'concierge@elevebeauty.concept',
    address: 'Suite 402, Heritage Ivory Pavilion, Linking Road, Bandra West (Demo Location)',
    cityLabel: 'Mumbai · Concept Flagship',
    openingHours: 'Tue – Sun · 10:00 AM – 8:00 PM (By Appointment)',
    instagramUrl: 'https://instagram.com',
    pinterestUrl: 'https://pinterest.com',
    facebookUrl: 'https://facebook.com',
  },
};

export const BUILT_IN_PRESETS: SavedPreset[] = [
  {
    id: 'preset-eleve-default',
    name: 'ÉLÉVÉ Beauty Studio',
    subtitle: 'Warm Ivory & Champagne Flagship (Default)',
    isBuiltIn: true,
    updatedAt: '2026-11-23T00:00:00.000Z',
    config: DEFAULT_ELEVE_CONFIG,
  },
  {
    id: 'preset-noor-bridal',
    name: 'Noor Bridal Atelier',
    subtitle: 'Heritage Jaipur Couture & Antique Brass',
    isBuiltIn: true,
    updatedAt: '2026-11-23T00:00:00.000Z',
    config: {
      ...DEFAULT_ELEVE_CONFIG,
      brandName: 'NOOR BRIDAL ATELIER',
      shortMark: 'NOOR',
      tagline: 'RADIANCE ROOTED IN HERITAGE.',
      heroHeadlineLine1: 'GRACE IN EVERY',
      heroHeadlineLine2: 'GOLDEN DETAIL.',
      heroSupportingText:
        'Intimate Indian bridal artistry, heirloom hairstyling, and luminous occasion rituals crafted for modern celebrations.',
      aboutHeading: 'CRAFTED FOR TIMELESS CELEBRATIONS.',
      aboutCopy:
        'At Noor Bridal Atelier, every look honours luminous natural skin and royal craftsmanship—unhurried, deeply personal, and unforgettable.',
      colors: {
        ivory: '#FAF6F0',
        champagne: '#D6B892',
        nude: '#EFE0D3',
        espresso: '#2A1B16',
        gold: '#B0844D',
        white: '#FFFFFF',
      },
      contact: {
        ...DEFAULT_ELEVE_CONFIG.contact,
        email: 'atelier@noorbridal.concept',
        address: 'Haveli Courtyard 12, C-Scheme, Jaipur (Demo Location)',
        cityLabel: 'Jaipur · Bridal Atelier',
      },
    },
  },
  {
    id: 'preset-maison-lumiere',
    name: 'Maison Lumière Spa',
    subtitle: 'Porcelain Linen & Quiet Botanical Sanctuary',
    isBuiltIn: true,
    updatedAt: '2026-11-23T00:00:00.000Z',
    config: {
      ...DEFAULT_ELEVE_CONFIG,
      brandName: 'MAISON LUMIÈRE',
      shortMark: 'LUMIÈRE',
      tagline: 'QUIET RITUALS. LUMINOUS SKIN.',
      heroHeadlineLine1: 'SERENITY MEETS',
      heroHeadlineLine2: 'MODERN BEAUTY.',
      heroSupportingText:
        'A restorative sanctuary dedicated to glass-skin facials, botanical hair therapy, minimalist nail care, and luminous occasion artistry.',
      aboutHeading: 'A SANCTUARY FOR UNHURRIED CARE.',
      aboutCopy:
        'Maison Lumière pairs quiet architectural calm with skin-first formulations and refined editorial artistry designed for modern serenity.',
      colors: {
        ivory: '#F5F4EF',
        champagne: '#C8BFA8',
        nude: '#E6E1D7',
        espresso: '#1F1E1C',
        gold: '#99815E',
        white: '#FFFFFF',
      },
      contact: {
        ...DEFAULT_ELEVE_CONFIG.contact,
        email: 'bonjour@maisonlumiere.concept',
        address: '14 Lavelle Terrace, Indiranagar, Bengaluru (Demo Location)',
        cityLabel: 'Bengaluru · Skin & Beauty Sanctuary',
      },
    },
  },
];
