export type CarClass = "sedan" | "crossover" | "ev";

export type BayStatusType = "free" | "busy" | "diagnostics";

export interface BayStatusItem {
  id: string;
  code: string;
  label: string;
  status: BayStatusType;
  statusText: string;
}

export interface HeroContent {
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  imageUrl: string;
}

export interface ContactInfo {
  address: string;
  phoneWorkshop: string;
  phoneMaster: string;
  hours: string;
  telegramLabel: string;
}

export interface GuaranteeItem {
  id: string;
  title: string;
  description: string;
}

export interface PromoOffer {
  id: string;
  title: string;
  condition: string;
  priceUzs: number;
  oldPriceUzs?: number;
}

export interface ServiceItemDTO {
  id: string;
  categoryId: string;
  slug: string;
  name: string;
  description: string;
  priceUzs: number;
  durationMin: number;
  warrantyText: string;
  isPopular: boolean;
  isActive: boolean;
  sortOrder: number;
}

export interface ServiceCategoryDTO {
  id: string;
  slug: string;
  name: string;
  sortOrder: number;
  services: ServiceItemDTO[];
}

export interface QaEntryDTO {
  id: string;
  question: string;
  normalizedQuestion: string;
  keywords: string[];
  answer: string;
  source: "ADMIN" | "AI_GENERATED";
  hitCount: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessageDTO {
  id: string;
  sessionId: string;
  role: "USER" | "ASSISTANT";
  content: string;
  source: "DB" | "GEMINI" | "GROQ" | "ADMIN_EDITED";
  matchedQaId: string | null;
  isEdited: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FeedbackRequestDTO {
  id: string;
  name: string;
  phone: string;
  carModel: string;
  carClass: CarClass;
  serviceSummary: string;
  estimatedTotalUzs: number;
  comment: string;
  source: "WEB" | "TELEGRAM_MINI_APP";
  telegramUserId?: string | null;
  telegramUsername?: string | null;
  status: "NEW" | "IN_PROGRESS" | "CONFIRMED" | "CLOSED";
  telegramDelivered: boolean;
  createdAt: string;
}

export interface AiConfigDTO {
  provider: "gemini" | "groq";
  welcomeMessage: string;
  systemToneNote: string;
}

export interface CarModelCard {
  id: string;
  model: string;
  carClass: CarClass;
  serviceNote: string;
  fromPriceUzs: number;
  imageUrl: string;
}

export interface SiteContent {
  hero: HeroContent;
  contacts: ContactInfo;
  bays: BayStatusItem[];
  carModels: CarModelCard[];
  guarantees: GuaranteeItem[];
  promos: PromoOffer[];
  categories: ServiceCategoryDTO[];
  aiConfig: AiConfigDTO;
}
