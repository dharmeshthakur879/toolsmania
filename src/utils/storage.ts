import { ToolDefinition } from '../types/tools';

const FAVORITES_KEY = 'toolsmania_favorites';
const RECENT_TOOLS_KEY = 'toolsmania_recent';

export function getStoredFavorites(): string[] {
  try {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : ['compress-pdf', 'image-compressor', 'word-counter', 'ai-text-summarizer', 'seo-audit-tool'];
  } catch {
    return ['compress-pdf', 'image-compressor', 'word-counter', 'ai-text-summarizer', 'seo-audit-tool'];
  }
}

export function saveFavorite(toolSlug: string): string[] {
  try {
    const current = getStoredFavorites();
    const updated = current.includes(toolSlug)
      ? current.filter((s) => s !== toolSlug)
      : [...current, toolSlug];
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return getStoredFavorites();
  }
}

export function isToolFavorite(toolSlug: string): boolean {
  return getStoredFavorites().includes(toolSlug);
}

export function getRecentTools(): string[] {
  try {
    const data = localStorage.getItem(RECENT_TOOLS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addRecentTool(toolSlug: string): void {
  try {
    const current = getRecentTools();
    const filtered = current.filter((s) => s !== toolSlug);
    const updated = [toolSlug, ...filtered].slice(0, 10);
    localStorage.setItem(RECENT_TOOLS_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }
}

export function clearRecentHistory(): void {
  try {
    localStorage.removeItem(RECENT_TOOLS_KEY);
  } catch {
    // Ignore storage errors
  }
}
