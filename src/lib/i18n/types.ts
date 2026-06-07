export type Locale = "en" | "vi";

export interface NavLink {
  label: string;
  href: string;
}

export interface TextItem {
  title: string;
  description: string;
}

export interface UseCaseItem {
  title: string;
  subtitle: string;
  features: string[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  focus: string;
  quote: string;
}

export interface FAQTranslation {
  question: string;
  answer: string;
}

export interface ComparisonItem {
  feature: string;
  roxlab: string;
  typical: string;
}

export interface VoiceDescription {
  description: string;
}

export interface Translations {
  locale: Locale;
  nav: {
    design: string;
    audio: string;
    voices: string;
    smartHome: string;
    compare: string;
    faq: string;
    buyNow: string;
    openMenu: string;
    closeMenu: string;
    cart: string;
  };
  hero: {
    badge: string;
    productName: string;
    headline: string;
    tagline: string;
    pills: string[];
    buyNow: string;
    hearVoices: string;
  };
  design: {
    headline: string;
    subheadline: string;
    highlights: TextItem[];
  };
  audio: {
    headline: string;
    subheadline: string;
    features: TextItem[];
    specs: string[];
  };
  voices: {
    headline: string;
    subheadline: string;
    vietnameseTitle: string;
    englishTitle: string;
    playSample: string;
    playing: string;
    descriptions: Record<string, string>;
  };
  bilingual: {
    headline: string;
    subheadline: string;
    you: string;
    assistant: string;
  };
  smartHome: {
    headline: string;
    subheadline: string;
    trySaying: string;
    features: TextItem[];
  };
  vietnameseFamilies: {
    headline: string;
    subheadline: string;
    cards: TextItem[];
  };
  experiences: {
    headline: string;
    subheadline: string;
    cases: Record<string, UseCaseItem>;
  };
  gallery: {
    headline: string;
    subheadline: string;
    items: Record<string, string>;
  };
  compare: {
    headline: string;
    subheadline: string;
    feature: string;
    roxlabHome: string;
    typical: string;
    rows: ComparisonItem[];
  };
  specs: {
    headline: string;
    subheadline: string;
    items: Record<string, { label: string; value: string }>;
  };
  testimonials: {
    headline: string;
    subheadline: string;
    items: TestimonialItem[];
    prev: string;
    next: string;
  };
  pricing: {
    badge: string;
    orderNow: string;
    features: string[];
    footer: string;
  };
  faq: {
    headline: string;
    subheadline: string;
    items: Record<string, FAQTranslation>;
  };
  footer: {
    description: string;
    product: string;
    support: string;
    legal: string;
    links: {
      vietnameseVoices: string;
      bilingualAi: string;
      smartHome: string;
      compare: string;
      pricing: string;
      faq: string;
      contact: string;
      warranty: string;
      returns: string;
      privacy: string;
      terms: string;
    };
    copyright: string;
  };
  cart: {
    title: string;
    empty: string;
    emptyHint: string;
    subtotal: string;
    shipping: string;
    free: string;
    total: string;
    checkout: string;
    close: string;
    remove: string;
    decrease: string;
    increase: string;
  };
  language: {
    label: string;
    en: string;
    vi: string;
  };
}
