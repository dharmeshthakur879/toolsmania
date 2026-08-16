export type CategoryId =
  | 'pdf-tools'
  | 'image-tools'
  | 'document-tools'
  | 'video-tools'
  | 'text-tools'
  | 'seo-tools'
  | 'social-media-tools'
  | 'ai-tools';

export type InputType = 'file' | 'text' | 'form' | 'dual-text' | 'calculator' | 'chat';
export type OutputType = 'file' | 'text' | 'json' | 'image' | 'analysis' | 'code' | 'chat';
export type ProcessingMethod = 'client-browser' | 'server-ai' | 'client-canvas' | 'client-wasm';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  id: string;
  name: string;
  slug: string;
  category: CategoryId;
  categoryName: string;
  description: string;
  shortDescription: string;
  iconName: string;
  keywords: string[];
  inputType: InputType;
  outputType: OutputType;
  processingMethod: ProcessingMethod;
  supportedFormats?: string[];
  isPopular?: boolean;
  isNew?: boolean;
  seoTitle: string;
  seoDescription: string;
  howToUse: string[];
  features: string[];
  faq: FAQItem[];
  relatedToolSlugs: string[];
}

export interface CategoryDefinition {
  id: CategoryId;
  name: string;
  slug: string;
  description: string;
  iconName: string;
  badgeColor: string;
  accentColor: string;
  toolCount: number;
}

export interface HistoryItem {
  id: string;
  toolId: string;
  toolName: string;
  toolSlug: string;
  category: CategoryId;
  timestamp: number;
  status: 'completed' | 'failed';
  details?: string;
}
