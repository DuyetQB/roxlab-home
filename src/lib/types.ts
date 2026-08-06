export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  focus: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SpecItem {
  label: string;
  value: string;
}

export interface SmartHomeFeature {
  icon: string;
  title: string;
  description: string;
}

export interface UseCase {
  id: string;
  title: string;
  subtitle: string;
  features: string[];
  image: string;
  gradient: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  aspect: "tall" | "wide" | "square";
}

export interface VoiceProfile {
  id: string;
  name: string;
  description: string;
  language: "vi" | "en";
  languageLabel: string;
  avatarGradient: string;
  initials: string;
  audioSrc: string;
}

export interface ConversationExample {
  id: string;
  userMessage: string;
  assistantMessage: string;
  language: "vi" | "en" | "mixed";
}

export interface VoiceCommand {
  id: string;
  command: string;
  language: "vi" | "en";
}

export interface ComparisonRow {
  feature: string;
  roxlab: string;
  typical: string;
  roxlabPositive?: boolean;
  typicalPositive?: boolean;
}

export interface VietnameseFamilyCard {
  id: string;
  title: string;
  description: string;
  icon: string;
}
