export type LicenseType = "open-source" | "proprietary";

/** Distinguishes the two model catalogs, which share one card/detail shape. */
export type ModelKind = "llm" | "slm";

export interface Stats {
  totalAiProducts: number;
  totalUseCases: number;
  totalAiPlatforms: number;
  totalLlms: number;
  totalSlms: number;
  totalCategories: number;
  totalVendorSolutions: number;
}

export interface TrendingItem {
  id: number;
  name: string;
  category: "llm" | "slm" | "platform" | "agent";
  companyName: string;
  shortDescription: string;
  certified: boolean;
}

/* ---------------------------------------------------------------- agents */

export interface AgentUseCase {
  id: string;
  departmentName: string;
  shortDescription: string;
  category: string;
  totalVendors: number;
  totalCertified: number;
}

export interface AgentCounts {
  totalUseCases: number;
  totalVendors: number;
  totalCertified: number;
}

export interface VendorSolutionSummary {
  id: string;
  name: string;
  shortDescription: string;
  certified: boolean;
}

export interface AgentSolutions {
  agent: {
    category: string;
    name: string;
    shortDescription: string;
    longDescription: string | null;
    totalVendorSolutions: number;
    totalCertified: number;
  };
  availableSolutions: VendorSolutionSummary[];
}

export interface SolutionDetail {
  parent: {
    agentId: string;
    agentName: string;
    categoryName: string;
    useCaseName: string;
  };
  solution: {
    id: string;
    name: string;
    useCase: string;
    shortDescription: string;
    longDescription: string | null;
    shortUrl: string | null;
    longUrl: string | null;
    website: string | null;
    certified: boolean;
    createdAt: string;
  };
}

/* ---------------------------------------------------------------- models */

export interface ModelSummary {
  id: string;
  name: string;
  companyName: string;
  shortDescription: string;
  type: string;
  parameters: string | null;
  contextWindow: number | null;
  vidyaAiCertified: boolean;
  licenseType: LicenseType;
}

export interface ModelDetail extends ModelSummary {
  modelCategory: ModelKind;
  releaseDate: string | null;
  longDescription: string | null;
  shortVideoUrl: string | null;
  longVideoUrl: string | null;
  website: string | null;
  promptLibraries: unknown[];
  modelBenchmarks: unknown[];
}

/* ------------------------------------------------------------- platforms */

export interface PlatformSummary {
  id: string;
  name: string;
  companyName: string;
  shortDescription: string;
  features: string[];
  targetAudience: string | null;
  vidyaAiCertified: boolean;
  licenseType: LicenseType;
}

export interface PlatformDetail extends PlatformSummary {
  longDescription: string | null;
  shortVideoUrl: string | null;
  longVideoUrl: string | null;
  website: string | null;
}

export interface LicenseCounts {
  openSource: number;
  proprietary: number;
}

/** Shared envelope for every paginated catalog. */
export interface Catalog<T> {
  total: number;
  licenseCounts: LicenseCounts;
  items: T[];
}

/* --------------------------------------------------------------- contact */

export interface EnquiryType {
  id: number;
  label: string;
  email: string;
  desc: string | null;
  icon: string;
  is_active: boolean;
}

export interface SupportConfig {
  heading: string;
  subheading: string;
  email: string;
  phone: string;
  address: string;
  enquiryTypes: EnquiryType[];
  sidebarTitle: string;
  sidebarContent: string;
}

export interface PartnerBenefit {
  id: number;
  icon: string;
  title: string;
  description: string;
  is_active: boolean;
}

export interface VendorConfig {
  title: string;
  subtitle: string;
  partnerBenefits: PartnerBenefit[];
  onboardingSteps: string[];
  companySizes: string[];
  productCategories: string[];
  integrationOptions: string[];
}

export interface ContactConfig {
  support: SupportConfig;
  vendor: VendorConfig;
}

/* ------------------------------------------------------------ about, faq */

export interface AboutProcessStep {
  id: number;
  title: string;
  description: string;
  is_active: boolean;
  display_order: number;
}

export interface AboutValue {
  id: number;
  icon: string;
  title: string;
  description: string;
  is_active: boolean;
  display_order: number;
}

export interface AboutConfig {
  /** Mission and vision arrive as HTML fragments from the CMS. */
  mission: string;
  vision: string;
  process: AboutProcessStep[];
  values: AboutValue[];
  aiProductCount: number;
  totalCategories: number;
  totalVendorSolutions: number;
}

export interface FaqItem {
  id: string;
  question: string;
  /** HTML fragment. */
  answer: string;
  displayOrder: number;
}
