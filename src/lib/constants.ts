import type {
  ComparisonRow,
  ConversationExample,
  FAQItem,
  GalleryItem,
  SmartHomeFeature,
  SpecItem,
  Testimonial,
  UseCase,
  VietnameseFamilyCard,
  VoiceCommand,
  VoiceProfile,
} from "./types";

export const PRODUCT_IMAGE = "/images/product-hero.png";

export const ORDER_URL =
  "https://www.facebook.com/profile.php?id=61582862770678";

export const PRODUCT = {
  id: "roxlab-home",
  name: "RoxLab Home",
  price: 99,
  badge: "🇻🇳 Made For Vietnamese Homes",
  headline: "Speak Naturally. In Vietnamese or English.",
  tagline:
    "RoxLab Home understands and responds naturally in Vietnamese and English with beautiful, human-like voices.",
  description:
    "The Vietnamese smart speaker with bilingual AI assistant, premium audio, and seamless smart home control — built for Vietnamese homes, ready for the world.",
  image: PRODUCT_IMAGE,
};

export const HERO_FEATURE_PILLS = [
  "Vietnamese AI Assistant",
  "English AI Assistant",
  "Multiple Voice Options",
  "Natural Conversations",
  "Smart Home Control",
];

export const NAV_LINKS = [
  { label: "Design", href: "#design" },
  { label: "Audio", href: "#audio" },
  { label: "Voices", href: "#voices" },
  { label: "Smart Home", href: "#smart-home" },
  { label: "Compare", href: "#compare" },
  { label: "FAQ", href: "#faq" },
];

export const DESIGN_HIGHLIGHTS = [
  {
    title: "Premium Fabric Finish",
    description:
      "Acoustically transparent woven fabric that feels as luxurious as it sounds.",
    image: "/images/design-fabric.svg",
  },
  {
    title: "Premium Plastic Casing",
    description:
      "Lightweight matte plastic enclosure — durable, refined, and finished for a clean modern look.",
    image: "/images/design-aluminum.svg",
  },
  {
    title: "Minimalist Design",
    description:
      "Clean lines and subtle proportions that complement any interior aesthetic.",
    image: "/images/design-minimal.svg",
  },
  {
    title: "Modern Home Ready",
    description:
      "Designed to blend seamlessly into contemporary living spaces.",
    image: "/images/design-home.svg",
  },
];

export const AUDIO_FEATURES = [
  {
    title: "Deep Bass",
    description: "Rich, powerful low-end that fills the room without distortion.",
  },
  {
    title: "Crystal Clear Vocals",
    description: "Vocal clarity that brings every lyric and conversation to life.",
  },
  {
    title: "360° Room Filling Sound",
    description: "Omnidirectional audio that reaches every corner of your space.",
  },
  {
    title: "Adaptive Audio Tuning",
    description: "Intelligent EQ that adjusts to your room's unique acoustics.",
  },
];

export const AUDIO_SPECS = [
  "High Fidelity Speakers",
  "Dual Passive Radiators",
  "Smart Acoustic Processing",
  "Multi-Room Audio Support",
];

export const VIETNAMESE_VOICES: VoiceProfile[] = [
  {
    id: "linh",
    name: "Linh",
    description: "Warm and friendly",
    language: "vi",
    languageLabel: "Tiếng Việt",
    avatarGradient: "from-rose-500/80 to-pink-600/80",
    initials: "Li",
    audioSrc: "/audio/voices/linh.mp3",
  },
  {
    id: "mai",
    name: "Mai",
    description: "Gentle and elegant",
    language: "vi",
    languageLabel: "Tiếng Việt",
    avatarGradient: "from-violet-500/80 to-purple-600/80",
    initials: "Ma",
    audioSrc: "/audio/voices/mai.mp3",
  },
  {
    id: "an",
    name: "An",
    description: "Professional and clear",
    language: "vi",
    languageLabel: "Tiếng Việt",
    avatarGradient: "from-sky-500/80 to-blue-600/80",
    initials: "An",
    audioSrc: "/audio/voices/an.mp3",
  },
  {
    id: "huy",
    name: "Huy",
    description: "Deep and confident",
    language: "vi",
    languageLabel: "Tiếng Việt",
    avatarGradient: "from-amber-600/80 to-orange-700/80",
    initials: "Hu",
    audioSrc: "/audio/voices/huy.mp3",
  },
];

export const ENGLISH_VOICES: VoiceProfile[] = [
  {
    id: "emma",
    name: "Emma",
    description: "Friendly and natural",
    language: "en",
    languageLabel: "English",
    avatarGradient: "from-emerald-500/80 to-teal-600/80",
    initials: "Em",
    audioSrc: "/audio/voices/emma.mp3",
  },
  {
    id: "sophia",
    name: "Sophia",
    description: "Professional and intelligent",
    language: "en",
    languageLabel: "English",
    avatarGradient: "from-indigo-500/80 to-blue-600/80",
    initials: "So",
    audioSrc: "/audio/voices/sophia.mp3",
  },
  {
    id: "james",
    name: "James",
    description: "Calm and confident",
    language: "en",
    languageLabel: "English",
    avatarGradient: "from-slate-500/80 to-zinc-600/80",
    initials: "Ja",
    audioSrc: "/audio/voices/james.mp3",
  },
  {
    id: "alex",
    name: "Alex",
    description: "Modern and versatile",
    language: "en",
    languageLabel: "English",
    avatarGradient: "from-cyan-500/80 to-sky-600/80",
    initials: "Al",
    audioSrc: "/audio/voices/alex.mp3",
  },
];

export const BILINGUAL_CONVERSATIONS: ConversationExample[] = [
  {
    id: "weather",
    userMessage: "Thời tiết hôm nay thế nào?",
    assistantMessage:
      "Hôm nay tại Đà Nẵng trời nắng, nhiệt độ khoảng 32 độ C.",
    language: "vi",
  },
  {
    id: "music",
    userMessage: "Play my favorite jazz playlist.",
    assistantMessage: "Sure, playing your Jazz Favorites playlist.",
    language: "en",
  },
  {
    id: "lights",
    userMessage: "Tắt đèn phòng khách lúc 10 giờ tối.",
    assistantMessage:
      "Đã tạo lịch tự động tắt đèn phòng khách lúc 10 giờ tối.",
    language: "vi",
  },
];

export const VOICE_COMMANDS: VoiceCommand[] = [
  { id: "1", command: "Rox, bật đèn phòng khách.", language: "vi" },
  { id: "2", command: "Rox, mở rèm cửa.", language: "vi" },
  { id: "3", command: "Rox, bật nhạc jazz.", language: "vi" },
  { id: "4", command: "Rox, what's the weather today?", language: "en" },
  { id: "5", command: "Rox, turn off all lights.", language: "en" },
];

export const VIETNAMESE_FAMILY_CARDS: VietnameseFamilyCard[] = [
  {
    id: "understands",
    title: "Truly Understands Vietnamese",
    description:
      "Handles natural Vietnamese conversation and regional accents with context-aware AI that feels warm, not robotic.",
    icon: "MessageCircle",
  },
  {
    id: "voices",
    title: "Beautiful Vietnamese Voices",
    description:
      "Multiple premium Vietnamese voice personalities that sound natural, expressive, and human — not like a machine.",
    icon: "AudioLines",
  },
  {
    id: "bilingual",
    title: "Bilingual Assistant",
    description:
      "Seamlessly switch between Vietnamese and English in the same conversation. Perfect for bilingual families.",
    icon: "Languages",
  },
  {
    id: "homes",
    title: "Built For Vietnamese Homes",
    description:
      "Designed around local smart home needs, daily routines, and the way Vietnamese families actually live.",
    icon: "Home",
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: "Vietnamese Support",
    roxlab: "✓ Native",
    typical: "Limited",
    roxlabPositive: true,
    typicalPositive: false,
  },
  {
    feature: "Multiple Vietnamese Voices",
    roxlab: "✓",
    typical: "✗",
    roxlabPositive: true,
    typicalPositive: false,
  },
  {
    feature: "English Support",
    roxlab: "✓",
    typical: "✓",
    roxlabPositive: true,
    typicalPositive: true,
  },
  {
    feature: "Smart Home Control",
    roxlab: "✓",
    typical: "✓",
    roxlabPositive: true,
    typicalPositive: true,
  },
  {
    feature: "Natural Conversations",
    roxlab: "✓",
    typical: "Partial",
    roxlabPositive: true,
    typicalPositive: false,
  },
  {
    feature: "OTA Updates",
    roxlab: "✓",
    typical: "✓",
    roxlabPositive: true,
    typicalPositive: true,
  },
];

export const SMART_HOME_FEATURES: SmartHomeFeature[] = [
  {
    icon: "Mic",
    title: "Voice Assistant",
    description:
      "Native Vietnamese and English voice assistant with bilingual conversations, context-aware AI, and fast response time.",
  },
  {
    icon: "Lightbulb",
    title: "Smart Lighting Control",
    description: "Dim, brighten, and set scenes with a simple voice command.",
  },
  {
    icon: "Plug",
    title: "Smart Plug Control",
    description: "Manage connected devices effortlessly from anywhere in your home.",
  },
  {
    icon: "Blinds",
    title: "Smart Curtain Control",
    description: "Open and close curtains automatically based on time or voice.",
  },
  {
    icon: "Sparkles",
    title: "Scene Automation",
    description: "Create custom routines that orchestrate your entire smart home.",
  },
  {
    icon: "Shield",
    title: "Smart Security Integration",
    description: "Connect with security systems for alerts and automated responses.",
  },
];

export const USE_CASES: UseCase[] = [
  {
    id: "morning",
    title: "Morning Routine",
    subtitle: "Start every day with intention",
    features: ["Wake up with music", "Weather updates"],
    image: "/images/usecase-morning.svg",
    gradient: "from-amber-900/40 to-orange-950/60",
  },
  {
    id: "family",
    title: "Family Time",
    subtitle: "Bring everyone together",
    features: ["Stream music", "Smart home control"],
    image: "/images/usecase-family.svg",
    gradient: "from-emerald-900/40 to-teal-950/60",
  },
  {
    id: "movie",
    title: "Movie Night",
    subtitle: "Cinema-quality at home",
    features: ["Immersive sound"],
    image: "/images/usecase-movie.svg",
    gradient: "from-indigo-900/40 to-purple-950/60",
  },
  {
    id: "night",
    title: "Night Mode",
    subtitle: "Wind down in peace",
    features: ["Relaxing ambient audio"],
    image: "/images/usecase-night.svg",
    gradient: "from-slate-900/40 to-blue-950/60",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: "front", title: "Front View", image: PRODUCT_IMAGE, aspect: "tall" },
  { id: "side", title: "Side View", image: "/images/gallery-side.svg", aspect: "square" },
  { id: "top", title: "Top View", image: "/images/gallery-top.svg", aspect: "square" },
  { id: "living", title: "Living Room", image: "/images/gallery-living.svg", aspect: "wide" },
  { id: "bedroom", title: "Bedroom", image: "/images/gallery-bedroom.svg", aspect: "tall" },
  { id: "workspace", title: "Workspace", image: "/images/gallery-workspace.svg", aspect: "wide" },
];

export const SPECIFICATIONS: SpecItem[] = [
  { label: "Dimensions", value: '6.3" × 6.3" × 7.1" (160 × 160 × 180 mm)' },
  { label: "Weight", value: "300 g" },
  { label: "Connectivity", value: "Bluetooth 5.4 · WiFi 6 · USB-C" },
  { label: "Voice Assistant", value: "Vietnamese & English · Bilingual · On-device processing" },
  { label: "Multi-Room Audio", value: "Up to 12 speakers synchronized" },
  { label: "Power Output", value: "30W RMS · Class D Amplifier" },
  { label: "Smart Home Protocols", value: "Matter · Thread · Apple Home · Google Home" },
  { label: "Frequency Response", value: "45 Hz – 20 kHz" },
  { label: "Processor", value: "Quad-core ARM with Neural Engine" },
  { label: "Power Input", value: "100–240V AC · 50/60 Hz" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Nguyễn Minh Anh",
    role: "Hà Nội · Smart Home User",
    rating: 5,
    focus: "Vietnamese voice",
    quote:
      "Cuối cùng cũng có loa thông minh hiểu tiếng Việt thật sự tự nhiên. Giọng Linh nghe ấm áp như đang nói chuyện với bạn bè.",
  },
  {
    id: "2",
    name: "Trần Quốc Huy",
    role: "Đà Nẵng · Tech Enthusiast",
    rating: 5,
    focus: "Bilingual AI",
    quote:
      "My kids speak Vietnamese, I switch to English for work calls. RoxLab handles both without missing a beat. Genuinely impressive bilingual AI assistant.",
  },
  {
    id: "3",
    name: "Sarah Chen",
    role: "Interior Designer",
    rating: 5,
    focus: "Design",
    quote:
      "The RoxLab Home is the first smart speaker I've recommended to clients. It looks like a design object, not a gadget.",
  },
  {
    id: "4",
    name: "Phạm Thu Hà",
    role: "TP. Hồ Chí Minh · Family of Four",
    rating: 5,
    focus: "Ease of use",
    quote:
      "Bà ngoại tôi 70 tuổi dùng được ngay. Chỉ cần nói 'Rox, bật nhạc' là xong. Smart home speaker dành cho cả gia đình Việt.",
  },
  {
    id: "5",
    name: "Marcus Williams",
    role: "Audiophile & Podcaster",
    rating: 5,
    focus: "Sound quality",
    quote:
      "I've tested speakers at every price point. The clarity and bass response here rival products twice the price.",
  },
];

export const PRICING_FEATURES = [
  "Vietnamese AI Included",
  "English AI Included",
  "Multiple Voice Personalities",
  "Smart Home Automation",
  "Free OTA Updates",
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "shipping",
    question: "What are the shipping options and delivery times?",
    answer:
      "We offer free standard shipping (5–7 business days) and express shipping (2–3 business days) for $19.99. All orders are tracked and insured. International shipping is available to select countries.",
  },
  {
    id: "warranty",
    question: "What warranty does RoxLab Home include?",
    answer:
      "Every RoxLab Home comes with a 2-year limited warranty covering manufacturing defects. Extended warranty options are available at checkout for up to 4 years of coverage.",
  },
  {
    id: "returns",
    question: "What is your return policy?",
    answer:
      "We offer a 30-day satisfaction guarantee. If you're not completely satisfied, return your RoxLab Home in its original packaging for a full refund. Return shipping is free for defective products.",
  },
  {
    id: "compatibility",
    question: "Which smart home platforms are supported?",
    answer:
      "RoxLab Home supports Matter, Thread, Apple HomeKit, Google Home, Amazon Alexa, and Samsung SmartThings. New integrations are added via over-the-air updates.",
  },
  {
    id: "voice",
    question: "Does RoxLab Home support Vietnamese voice commands?",
    answer:
      "Yes. RoxLab Home features a native Vietnamese voice assistant with multiple premium voice personalities including Linh, Mai, An, and Huy. It understands natural Vietnamese conversation, regional accents, and bilingual commands mixing Vietnamese and English.",
  },
  {
    id: "privacy",
    question: "How does the voice assistant handle privacy?",
    answer:
      "Voice processing happens on-device for common commands in both Vietnamese and English. Cloud processing is only used for complex queries, and you can review or delete your voice history anytime in the mobile app.",
  },
];

export const FOOTER_LINKS = {
  product: [
    { label: "Vietnamese Voices", href: "#voices" },
    { label: "Bilingual AI", href: "#bilingual" },
    { label: "Smart Home", href: "#smart-home" },
    { label: "Compare", href: "#compare" },
    { label: "Pricing", href: "#pricing" },
  ],
  support: [
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#" },
    { label: "Warranty", href: "#faq" },
    { label: "Returns", href: "#faq" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};

export const SOCIAL_LINKS = [
  { label: "Twitter", href: "https://twitter.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "YouTube", href: "https://youtube.com" },
];
