import { ToolDefinition, CategoryId } from '../../types/tools';
import { PDF_TOOLS } from './pdfTools';
import { IMAGE_TOOLS } from './imageTools';
import { DOCUMENT_TOOLS } from './documentTools';
import { VIDEO_TOOLS } from './videoTools';
import { TEXT_TOOLS } from './textTools';
import { SEO_TOOLS } from './seoTools';
import { SOCIAL_TOOLS } from './socialTools';
import { AI_TOOLS } from './aiTools';

export {
  PDF_TOOLS,
  IMAGE_TOOLS,
  DOCUMENT_TOOLS,
  VIDEO_TOOLS,
  TEXT_TOOLS,
  SEO_TOOLS,
  SOCIAL_TOOLS,
  AI_TOOLS,
};

export const ALL_TOOLS: ToolDefinition[] = [
  ...PDF_TOOLS,
  ...IMAGE_TOOLS,
  ...DOCUMENT_TOOLS,
  ...VIDEO_TOOLS,
  ...TEXT_TOOLS,
  ...SEO_TOOLS,
  ...SOCIAL_TOOLS,
  ...AI_TOOLS,
];

// Helper to look up tool by slug
export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return ALL_TOOLS.find((tool) => tool.slug === slug || tool.id === slug);
}

// Helper to get tools by category
export function getToolsByCategory(category: CategoryId): ToolDefinition[] {
  return ALL_TOOLS.filter((tool) => tool.category === category);
}

// Helper to get popular tools
export function getPopularTools(limit = 12): ToolDefinition[] {
  return ALL_TOOLS.filter((tool) => tool.isPopular).slice(0, limit);
}

// Helper to get newly added tools
export function getNewTools(limit = 12): ToolDefinition[] {
  return ALL_TOOLS.filter((tool) => tool.isNew).slice(0, limit);
}

// Global search function with keyword, synonym, name, and description matching
export function searchTools(query: string, categoryFilter?: CategoryId | 'all'): ToolDefinition[] {
  const cleanQuery = query.trim().toLowerCase();
  if (!cleanQuery && (!categoryFilter || categoryFilter === 'all')) {
    return ALL_TOOLS;
  }

  return ALL_TOOLS.filter((tool) => {
    // Category check
    if (categoryFilter && categoryFilter !== 'all' && tool.category !== categoryFilter) {
      return false;
    }

    if (!cleanQuery) return true;

    // Direct name match
    if (tool.name.toLowerCase().includes(cleanQuery)) return true;

    // Slug match
    if (tool.slug.toLowerCase().includes(cleanQuery)) return true;

    // Category Name match
    if (tool.categoryName.toLowerCase().includes(cleanQuery)) return true;

    // Keywords match
    if (tool.keywords.some((kw) => kw.toLowerCase().includes(cleanQuery) || cleanQuery.includes(kw.toLowerCase()))) {
      return true;
    }

    // Short description match
    if (tool.shortDescription.toLowerCase().includes(cleanQuery)) return true;

    // Description match
    if (tool.description.toLowerCase().includes(cleanQuery)) return true;

    // Smart synonym mappings
    const synonymMap: Record<string, string[]> = {
      'reduce': ['compress', 'shrink', 'smaller', 'minimize'],
      'smaller': ['compress', 'resize', 'minimize', 'shrink'],
      'picture': ['image', 'photo', 'png', 'jpg'],
      'photo': ['image', 'picture', 'jpg', 'png'],
      'movie': ['video', 'clip', 'mp4'],
      'film': ['video', 'clip', 'mp4'],
      'word': ['text', 'document', 'docx'],
      'count': ['counter', 'character', 'word', 'density'],
      'link': ['utm', 'url', 'slug', 'canonical'],
      'tags': ['hashtag', 'youtube-tag', 'schema', 'open-graph', 'meta'],
      'bio': ['instagram-bio', 'profile'],
      'caption': ['instagram-caption', 'social-caption', 'copy'],
      'title': ['headline', 'meta-title', 'youtube-title'],
      'summarize': ['summary', 'tldr', 'ai-text-summarizer'],
      'rewrite': ['paraphrase', 'tone', 'ai-rewriter'],
    };

    for (const [key, synonyms] of Object.entries(synonymMap)) {
      if (cleanQuery.includes(key)) {
        if (
          synonyms.some(
            (syn) =>
              tool.name.toLowerCase().includes(syn) ||
              tool.keywords.some((kw) => kw.includes(syn)) ||
              tool.slug.includes(syn)
          )
        ) {
          return true;
        }
      }
    }

    return false;
  });
}
