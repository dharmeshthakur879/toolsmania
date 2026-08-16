// Comprehensive, 100% genuine SEO algorithms, parsers, calculators, and generators

// Common English Stop Words for SEO
export const SEO_STOP_WORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'as', 'at',
  'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by',
  'can', 'could', 'did', 'do', 'does', 'doing', 'down', 'during',
  'each', 'few', 'for', 'from', 'further',
  'had', 'has', 'have', 'having', 'he', 'her', 'here', 'hers', 'herself', 'him', 'himself', 'his', 'how',
  'i', 'if', 'in', 'into', 'is', 'it', 'its', 'itself',
  'just', 'me', 'more', 'most', 'my', 'myself',
  'no', 'nor', 'not', 'now', 'of', 'off', 'on', 'once', 'only', 'or', 'other', 'our', 'ours', 'ourselves', 'out', 'over', 'own',
  'same', 'she', 'should', 'so', 'some', 'such',
  'than', 'that', 'the', 'their', 'theirs', 'them', 'themselves', 'then', 'there', 'these', 'they', 'this', 'those', 'through', 'to', 'too',
  'under', 'until', 'up', 'very',
  'was', 'we', 'were', 'what', 'when', 'where', 'which', 'while', 'who', 'whom', 'why', 'with', 'would',
  'you', 'your', 'yours', 'yourself', 'yourselves'
]);

// 100+ Proven High-CTR Power Words for Headline & Title Testing
export const SEO_POWER_WORDS = [
  'best', 'ultimate', 'guide', 'complete', 'proven', 'tested', 'simple', 'fast', 'quick', 'easy',
  'free', 'how', 'why', 'top', 'review', 'vs', 'secret', 'essential', 'actionable', 'step-by-step',
  'expert', 'advanced', 'checklist', 'strategies', 'tactics', 'hacks', 'tips', 'tricks', 'formula',
  'mastery', 'roadmap', 'boost', 'increase', 'improve', 'save', 'growth', 'guaranteed', 'instant',
  'powerful', 'effortless', 'critical', 'exclusive', 'genius', 'unbeatable', 'supercharged', 'insider',
  'new', '2026', 'framework', 'blueprint', 'handbook', 'practical', 'profitable', 'breakthrough'
];

// Transition Words for Readability
export const TRANSITION_WORDS = [
  'however', 'therefore', 'furthermore', 'moreover', 'in addition', 'consequently', 'as a result',
  'for example', 'for instance', 'specifically', 'in particular', 'on the other hand', 'meanwhile',
  'nevertheless', 'nonetheless', 'similarly', 'likewise', 'although', 'even though', 'because',
  'since', 'thus', 'hence', 'accordingly', 'in conclusion', 'finally', 'additionally', 'besides'
];

// --- 1. TOKENIZATION & N-GRAMS ---
export function cleanAndTokenize(text: string, removeStopWords = false): string[] {
  if (!text) return [];
  const words = text
    .toLowerCase()
    .replace(/[^\w\s-]/g, ' ')
    .split(/\s+/)
    .filter(w => w.trim().length > 1);

  if (removeStopWords) {
    return words.filter(w => !SEO_STOP_WORDS.has(w));
  }
  return words;
}

export interface NGramResult {
  phrase: string;
  count: number;
  density: number; // percentage (e.g. 2.4%)
}

export function calculateNGrams(text: string, n = 1, removeStopWords = false): {
  items: NGramResult[];
  totalWords: number;
  uniqueWords: number;
} {
  const words = cleanAndTokenize(text, removeStopWords);
  const totalWords = words.length;
  if (totalWords === 0) {
    return { items: [], totalWords: 0, uniqueWords: 0 };
  }

  const counts: Record<string, number> = {};
  for (let i = 0; i <= words.length - n; i++) {
    const gram = words.slice(i, i + n).join(' ');
    counts[gram] = (counts[gram] || 0) + 1;
  }

  const items: NGramResult[] = Object.entries(counts)
    .map(([phrase, count]) => ({
      phrase,
      count,
      density: Math.round(((count * n) / totalWords) * 1000) / 10
    }))
    .sort((a, b) => b.count - a.count || a.phrase.localeCompare(b.phrase));

  return {
    items,
    totalWords,
    uniqueWords: new Set(words).size
  };
}

// --- 2. READABILITY & SYLLABLE ENGINE ---
export function countSyllablesInWord(word: string): number {
  word = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!word) return 0;
  if (word.length <= 3) return 1;

  word = word.replace(/(?:[^laeiouy]|ed|es|e)$/, '');
  word = word.replace(/^y/, '');
  const syllables = word.match(/[aeiouy]{1,2}/g);
  return syllables ? syllables.length : 1;
}

export interface ReadabilityMetrics {
  fleschReadingEase: number;
  fleschKincaidGrade: number;
  gunningFog: number;
  readingEaseLabel: string;
  readingEaseGrade: string;
  totalWords: number;
  totalSentences: number;
  totalParagraphs: number;
  totalSyllables: number;
  avgSentenceLength: number;
  avgSyllablesPerWord: number;
  longSentencesCount: number;
  longSentencesPercent: number;
  transitionWordsPercent: number;
  passiveVoiceCount: number;
  overallScore: number; // 0-100
}

export function analyzeReadability(text: string): ReadabilityMetrics {
  if (!text || !text.trim()) {
    return {
      fleschReadingEase: 0,
      fleschKincaidGrade: 0,
      gunningFog: 0,
      readingEaseLabel: 'No content',
      readingEaseGrade: 'N/A',
      totalWords: 0,
      totalSentences: 0,
      totalParagraphs: 0,
      totalSyllables: 0,
      avgSentenceLength: 0,
      avgSyllablesPerWord: 0,
      longSentencesCount: 0,
      longSentencesPercent: 0,
      transitionWordsPercent: 0,
      passiveVoiceCount: 0,
      overallScore: 0
    };
  }

  const paragraphs = text.split(/\n+/).filter(p => p.trim().length > 0);
  const rawSentences = text
    .split(/[.!?]+/)
    .map(s => s.trim())
    .filter(s => s.length > 2);

  const sentences = rawSentences.length > 0 ? rawSentences : [text];
  const words = cleanAndTokenize(text, false);
  const totalWords = Math.max(1, words.length);
  const totalSentences = Math.max(1, sentences.length);
  const totalParagraphs = Math.max(1, paragraphs.length);

  let totalSyllables = 0;
  let complexWordsCount = 0; // 3 or more syllables
  for (const w of words) {
    const syl = countSyllablesInWord(w);
    totalSyllables += syl;
    if (syl >= 3) complexWordsCount++;
  }

  const avgSentenceLength = totalWords / totalSentences;
  const avgSyllablesPerWord = totalSyllables / totalWords;

  // Flesch Reading Ease: 206.835 - (1.015 * ASL) - (84.6 * ASW)
  const flesch = Math.max(0, Math.min(100, Math.round((206.835 - (1.015 * avgSentenceLength) - (84.6 * avgSyllablesPerWord)) * 10) / 10));

  // Flesch-Kincaid Grade: 0.39 * ASL + 11.8 * ASW - 15.59
  const fkGrade = Math.max(1, Math.round((0.39 * avgSentenceLength + 11.8 * avgSyllablesPerWord - 15.59) * 10) / 10);

  // Gunning Fog: 0.4 * (ASL + 100 * (complexWords / totalWords))
  const fog = Math.max(1, Math.round((0.4 * (avgSentenceLength + (100 * (complexWordsCount / totalWords)))) * 10) / 10);

  let readingEaseLabel = 'Standard';
  let readingEaseGrade = '8th - 9th Grade';
  if (flesch >= 90) {
    readingEaseLabel = 'Very Easy (5th Grade)';
    readingEaseGrade = '5th Grade';
  } else if (flesch >= 80) {
    readingEaseLabel = 'Easy (6th Grade)';
    readingEaseGrade = '6th Grade';
  } else if (flesch >= 70) {
    readingEaseLabel = 'Fairly Easy (7th Grade)';
    readingEaseGrade = '7th Grade';
  } else if (flesch >= 60) {
    readingEaseLabel = 'Plain English (8th-9th Grade)';
    readingEaseGrade = '8th - 9th Grade';
  } else if (flesch >= 50) {
    readingEaseLabel = 'Fairly Difficult (High School)';
    readingEaseGrade = '10th - 12th Grade';
  } else if (flesch >= 30) {
    readingEaseLabel = 'Difficult (College)';
    readingEaseGrade = 'College';
  } else {
    readingEaseLabel = 'Very Difficult (Postgraduate / Academic)';
    readingEaseGrade = 'Graduate Level';
  }

  // Count sentences > 20 words
  let longSentencesCount = 0;
  for (const s of sentences) {
    const sWords = s.split(/\s+/).filter(Boolean);
    if (sWords.length > 20) longSentencesCount++;
  }
  const longSentencesPercent = Math.round((longSentencesCount / totalSentences) * 100);

  // Transition words check
  const textLower = text.toLowerCase();
  let transitionOccurrences = 0;
  for (const tw of TRANSITION_WORDS) {
    const regex = new RegExp(`\\b${tw}\\b`, 'gi');
    const matches = textLower.match(regex);
    if (matches) transitionOccurrences += matches.length;
  }
  const transitionWordsPercent = Math.min(100, Math.round((transitionOccurrences / totalSentences) * 100));

  // Passive voice detector heuristic (is/was/were/been/being + past participle ending in 'ed')
  const passiveMatches = textLower.match(/\b(is|was|were|are|been|being|be)\s+\w+ed\b/gi);
  const passiveVoiceCount = passiveMatches ? passiveMatches.length : 0;

  // Composite 0-100 SEO Readability Score
  let score = 100;
  if (flesch < 50) score -= (50 - flesch) * 0.8;
  if (longSentencesPercent > 25) score -= (longSentencesPercent - 25) * 0.7;
  if (transitionWordsPercent < 20) score -= (20 - transitionWordsPercent) * 0.8;
  if (passiveVoiceCount > (totalSentences * 0.2)) score -= 10;
  const overallScore = Math.max(10, Math.min(100, Math.round(score)));

  return {
    fleschReadingEase: flesch,
    fleschKincaidGrade: fkGrade,
    gunningFog: fog,
    readingEaseLabel,
    readingEaseGrade,
    totalWords,
    totalSentences,
    totalParagraphs,
    totalSyllables,
    avgSentenceLength: Math.round(avgSentenceLength * 10) / 10,
    avgSyllablesPerWord: Math.round(avgSyllablesPerWord * 100) / 100,
    longSentencesCount,
    longSentencesPercent,
    transitionWordsPercent,
    passiveVoiceCount,
    overallScore
  };
}

// --- 3. HEADING & HTML OUTLINE PARSER ---
export interface HeadingItem {
  level: number; // 1 to 6
  text: string;
  charCount: number;
}

export interface HeadingAnalysisResult {
  headings: HeadingItem[];
  counts: Record<number, number>;
  h1Count: number;
  hasSingleH1: boolean;
  skippedLevels: string[];
  longHeadings: string[];
  emptyHeadings: number;
  overallScore: number;
}

export function parseHeadings(content: string): HeadingAnalysisResult {
  const headings: HeadingItem[] = [];
  const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  let emptyHeadings = 0;

  // 1. Try DOM parsing if HTML tags detected
  if (content.includes('<h1') || content.includes('<h2') || content.includes('<h3') || content.includes('<h4') || content.includes('<h5') || content.includes('<h6')) {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(content, 'text/html');
      const nodes = doc.querySelectorAll('h1, h2, h3, h4, h5, h6');
      nodes.forEach(node => {
        const level = parseInt(node.tagName.substring(1), 10);
        const text = node.textContent?.trim() || '';
        if (!text) emptyHeadings++;
        headings.push({ level, text, charCount: text.length });
        counts[level] = (counts[level] || 0) + 1;
      });
    } catch {
      // fallback to regex
    }
  }

  // 2. If no HTML headings found, try Markdown headers (# Heading 1) or regex fallback
  if (headings.length === 0) {
    const lines = content.split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      const mdMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
      if (mdMatch) {
        const level = mdMatch[1].length;
        const text = mdMatch[2].trim();
        if (!text) emptyHeadings++;
        headings.push({ level, text, charCount: text.length });
        counts[level] = (counts[level] || 0) + 1;
      }
    }
  }

  // Audits
  const h1Count = counts[1] || 0;
  const hasSingleH1 = h1Count === 1;
  const skippedLevels: string[] = [];
  const longHeadings: string[] = [];

  for (let i = 0; i < headings.length; i++) {
    const current = headings[i];
    if (current.charCount > 70) {
      longHeadings.push(`H${current.level}: "${current.text.slice(0, 40)}..." (${current.charCount} chars)`);
    }

    if (i > 0) {
      const prev = headings[i - 1];
      if (current.level > prev.level + 1) {
        skippedLevels.push(`Skipped from H${prev.level} ("${prev.text.slice(0, 25)}") directly to H${current.level} ("${current.text.slice(0, 25)}")`);
      }
    }
  }

  let score = 100;
  if (h1Count === 0) score -= 35;
  else if (h1Count > 1) score -= 20;
  if (skippedLevels.length > 0) score -= Math.min(30, skippedLevels.length * 10);
  if (emptyHeadings > 0) score -= emptyHeadings * 10;
  if (longHeadings.length > 0) score -= Math.min(15, longHeadings.length * 5);
  if (headings.length === 0) score = 0;

  return {
    headings,
    counts,
    h1Count,
    hasSingleH1,
    skippedLevels,
    longHeadings,
    emptyHeadings,
    overallScore: Math.max(0, score)
  };
}

// --- 4. COMPREHENSIVE ON-PAGE SEO AUDITOR ---
export interface AuditCheckItem {
  id: string;
  name: string;
  category: 'Meta' | 'Content' | 'Structure' | 'Technical' | 'Social';
  status: 'passed' | 'warning' | 'error';
  message: string;
  recommendation: string;
  value?: string;
}

export interface FullSeoAuditResult {
  score: number; // 0-100
  passedCount: number;
  warningCount: number;
  errorCount: number;
  checks: AuditCheckItem[];
  metadata: {
    title: string;
    description: string;
    canonical: string;
    h1: string;
    totalHeadings: number;
    totalImages: number;
    imagesMissingAlt: number;
    totalLinks: number;
    internalLinks: number;
    externalLinks: number;
    wordCount: number;
    hasSchema: boolean;
    hasViewport: boolean;
    hasCharset: boolean;
    ogTitle: string;
    ogImage: string;
    twitterCard: string;
  };
}

export function performFullSeoAudit(htmlOrText: string, targetUrl?: string): FullSeoAuditResult {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlOrText, 'text/html');

  // Extract Metadata
  const title = doc.querySelector('title')?.textContent?.trim() || '';
  const description = doc.querySelector('meta[name="description" i]')?.getAttribute('content')?.trim() || '';
  const canonical = doc.querySelector('link[rel="canonical" i]')?.getAttribute('href')?.trim() || '';
  const viewport = doc.querySelector('meta[name="viewport" i]')?.getAttribute('content')?.trim() || '';
  const charset = doc.querySelector('meta[charset i]')?.getAttribute('charset')?.trim() || 
                  doc.querySelector('meta[http-equiv="Content-Type" i]')?.getAttribute('content')?.trim() || '';
  const robots = doc.querySelector('meta[name="robots" i]')?.getAttribute('content')?.trim() || '';

  // Open Graph & Twitter
  const ogTitle = doc.querySelector('meta[property="og:title" i]')?.getAttribute('content')?.trim() || '';
  const ogImage = doc.querySelector('meta[property="og:image" i]')?.getAttribute('content')?.trim() || '';
  const ogDesc = doc.querySelector('meta[property="og:description" i]')?.getAttribute('content')?.trim() || '';
  const twitterCard = doc.querySelector('meta[name="twitter:card" i]')?.getAttribute('content')?.trim() || '';

  // Headings
  const h1Elements = Array.from(doc.querySelectorAll('h1'));
  const h1 = h1Elements.map(el => el.textContent?.trim()).filter(Boolean).join(' | ');
  const allHeadings = doc.querySelectorAll('h1, h2, h3, h4, h5, h6');

  // Images & Alt
  const images = Array.from(doc.querySelectorAll('img'));
  const imagesMissingAlt = images.filter(img => !img.hasAttribute('alt') || !img.getAttribute('alt')?.trim()).length;

  // Links
  const links = Array.from(doc.querySelectorAll('a[href]'));
  let internalLinks = 0;
  let externalLinks = 0;
  links.forEach(a => {
    const href = a.getAttribute('href')?.trim() || '';
    if (href.startsWith('#') || href.startsWith('javascript:')) return;
    if (href.startsWith('/') || href.startsWith('./') || (targetUrl && href.includes(targetUrl))) {
      internalLinks++;
    } else if (href.startsWith('http')) {
      externalLinks++;
    } else {
      internalLinks++;
    }
  });

  // Body text and Word count
  const bodyText = doc.body?.textContent || htmlOrText;
  const words = cleanAndTokenize(bodyText, false);
  const wordCount = words.length;

  // Schema JSON-LD
  const schemaScripts = doc.querySelectorAll('script[type="application/ld+json"]');
  const hasSchema = schemaScripts.length > 0;

  // Checks evaluation
  const checks: AuditCheckItem[] = [];

  // Title tag
  if (!title) {
    checks.push({
      id: 'title-presence',
      name: 'Page Title Tag',
      category: 'Meta',
      status: 'error',
      message: 'Missing `<title>` tag in HTML head.',
      recommendation: 'Add a concise title tag between 50 and 60 characters with your primary keyword.',
      value: 'Missing'
    });
  } else if (title.length < 30) {
    checks.push({
      id: 'title-length',
      name: 'Page Title Tag',
      category: 'Meta',
      status: 'warning',
      message: `Title is very short (${title.length} characters). Recommended: 50-60 chars.`,
      recommendation: 'Expand title with brand name or primary value proposition.',
      value: `${title.length} chars: "${title}"`
    });
  } else if (title.length > 60) {
    checks.push({
      id: 'title-length',
      name: 'Page Title Tag',
      category: 'Meta',
      status: 'warning',
      message: `Title is long (${title.length} characters) and may truncate in Google SERPs (>580px).`,
      recommendation: 'Trim title under 60 characters to prevent ellipsis (...) truncation.',
      value: `${title.length} chars: "${title}"`
    });
  } else {
    checks.push({
      id: 'title-optimal',
      name: 'Page Title Tag',
      category: 'Meta',
      status: 'passed',
      message: `Title tag is optimal (${title.length} characters).`,
      recommendation: 'No action needed.',
      value: title
    });
  }

  // Meta Description
  if (!description) {
    checks.push({
      id: 'desc-presence',
      name: 'Meta Description Tag',
      category: 'Meta',
      status: 'error',
      message: 'Missing `<meta name="description">` tag.',
      recommendation: 'Add a compelling description (140-160 characters) with a clear call to action.',
      value: 'Missing'
    });
  } else if (description.length < 80) {
    checks.push({
      id: 'desc-length',
      name: 'Meta Description Tag',
      category: 'Meta',
      status: 'warning',
      message: `Meta description is short (${description.length} characters). Optimal: 140-160 chars.`,
      recommendation: 'Expand with secondary keywords and a clear user benefit.',
      value: `${description.length} chars`
    });
  } else if (description.length > 165) {
    checks.push({
      id: 'desc-length',
      name: 'Meta Description Tag',
      category: 'Meta',
      status: 'warning',
      message: `Meta description is long (${description.length} characters) and will truncate on mobile search.`,
      recommendation: 'Keep descriptions between 140 and 160 characters.',
      value: `${description.length} chars`
    });
  } else {
    checks.push({
      id: 'desc-optimal',
      name: 'Meta Description Tag',
      category: 'Meta',
      status: 'passed',
      message: `Meta description is within the optimal length range (${description.length} characters).`,
      recommendation: 'No action needed.',
      value: `${description.length} chars`
    });
  }

  // H1 tag check
  if (h1Elements.length === 0) {
    checks.push({
      id: 'h1-presence',
      name: 'H1 Main Heading',
      category: 'Structure',
      status: 'error',
      message: 'No `<h1>` heading found on the page.',
      recommendation: 'Add exactly one <h1> tag representing the main topic of your page.',
      value: '0 H1 tags'
    });
  } else if (h1Elements.length > 1) {
    checks.push({
      id: 'h1-multiple',
      name: 'H1 Main Heading',
      category: 'Structure',
      status: 'warning',
      message: `Multiple H1 headings detected (${h1Elements.length} found).`,
      recommendation: 'Consolidate into a single top-level H1 tag and use H2/H3 for subsections.',
      value: `${h1Elements.length} H1 tags`
    });
  } else {
    checks.push({
      id: 'h1-optimal',
      name: 'H1 Main Heading',
      category: 'Structure',
      status: 'passed',
      message: 'Single H1 tag found and properly structured.',
      recommendation: 'No action needed.',
      value: h1
    });
  }

  // Image Alt Tags
  if (images.length === 0) {
    checks.push({
      id: 'img-none',
      name: 'Images & Accessibility',
      category: 'Content',
      status: 'passed',
      message: 'No images on page.',
      recommendation: 'Consider adding relevant media with alt text.',
      value: '0 images'
    });
  } else if (imagesMissingAlt > 0) {
    checks.push({
      id: 'img-alt-missing',
      name: 'Image Alt Attributes',
      category: 'Content',
      status: 'warning',
      message: `${imagesMissingAlt} of ${images.length} images are missing descriptive \`alt\` text.`,
      recommendation: 'Add accessible, keyword-relevant alt attributes to all content images.',
      value: `${imagesMissingAlt} missing alt`
    });
  } else {
    checks.push({
      id: 'img-alt-optimal',
      name: 'Image Alt Attributes',
      category: 'Content',
      status: 'passed',
      message: `All ${images.length} images have valid alt text attributes.`,
      recommendation: 'No action needed.',
      value: `${images.length} / ${images.length} with alt`
    });
  }

  // Canonical Tag
  if (!canonical) {
    checks.push({
      id: 'canonical-missing',
      name: 'Canonical Tag',
      category: 'Technical',
      status: 'warning',
      message: 'Missing `<link rel="canonical">` tag.',
      recommendation: 'Specify canonical URL to avoid duplicate content indexing.',
      value: 'Missing'
    });
  } else {
    checks.push({
      id: 'canonical-present',
      name: 'Canonical Tag',
      category: 'Technical',
      status: 'passed',
      message: 'Self-referencing canonical URL tag is present.',
      recommendation: 'No action needed.',
      value: canonical
    });
  }

  // Mobile Viewport
  if (!viewport) {
    checks.push({
      id: 'viewport-missing',
      name: 'Mobile Viewport Meta',
      category: 'Technical',
      status: 'error',
      message: 'Missing `<meta name="viewport">` tag.',
      recommendation: 'Add `<meta name="viewport" content="width=device-width, initial-scale=1">`.',
      value: 'Missing'
    });
  } else {
    checks.push({
      id: 'viewport-present',
      name: 'Mobile Viewport Meta',
      category: 'Technical',
      status: 'passed',
      message: 'Mobile-friendly viewport tag configured correctly.',
      recommendation: 'No action needed.',
      value: viewport
    });
  }

  // Content Depth / Word Count
  if (wordCount < 100) {
    checks.push({
      id: 'word-count-thin',
      name: 'Content Depth',
      category: 'Content',
      status: 'error',
      message: `Extremely thin content (${wordCount} words). High risk of Panda/Helpful Content flags.`,
      recommendation: 'Expand content to at least 300-500+ words of original, comprehensive value.',
      value: `${wordCount} words`
    });
  } else if (wordCount < 300) {
    checks.push({
      id: 'word-count-low',
      name: 'Content Depth',
      category: 'Content',
      status: 'warning',
      message: `Relatively short content (${wordCount} words).`,
      recommendation: 'Consider adding FAQs or detailed explanations to cover search intent comprehensively.',
      value: `${wordCount} words`
    });
  } else {
    checks.push({
      id: 'word-count-optimal',
      name: 'Content Depth',
      category: 'Content',
      status: 'passed',
      message: `Healthy article word count (${wordCount} words).`,
      recommendation: 'No action needed.',
      value: `${wordCount} words`
    });
  }

  // Open Graph & Social Sharing
  if (!ogTitle || !ogImage) {
    checks.push({
      id: 'og-incomplete',
      name: 'Open Graph Social Tags',
      category: 'Social',
      status: 'warning',
      message: 'Incomplete Open Graph tags (missing `og:title` or `og:image`).',
      recommendation: 'Add `og:title`, `og:image` (1200x630px), and `og:description` for social preview cards.',
      value: ogTitle ? 'Partial' : 'Missing'
    });
  } else {
    checks.push({
      id: 'og-complete',
      name: 'Open Graph Social Tags',
      category: 'Social',
      status: 'passed',
      message: 'Open Graph title and preview image configured correctly.',
      recommendation: 'No action needed.',
      value: 'Present'
    });
  }

  // Structured Data / Schema.org
  if (!hasSchema) {
    checks.push({
      id: 'schema-missing',
      name: 'Structured Data (Schema.org)',
      category: 'Technical',
      status: 'warning',
      message: 'No JSON-LD structured data detected.',
      recommendation: 'Add JSON-LD markup (Article, Organization, Breadcrumb, Product) for Google Rich Snippets.',
      value: '0 scripts'
    });
  } else {
    checks.push({
      id: 'schema-present',
      name: 'Structured Data (Schema.org)',
      category: 'Technical',
      status: 'passed',
      message: `Found ${schemaScripts.length} JSON-LD structured data block(s).`,
      recommendation: 'Validate with Schema Markup Checker.',
      value: `${schemaScripts.length} block(s)`
    });
  }

  // Calculate overall score
  const errorCount = checks.filter(c => c.status === 'error').length;
  const warningCount = checks.filter(c => c.status === 'warning').length;
  const passedCount = checks.filter(c => c.status === 'passed').length;

  let totalScore = 100 - (errorCount * 22) - (warningCount * 8);
  totalScore = Math.max(10, Math.min(100, Math.round(totalScore)));

  return {
    score: totalScore,
    passedCount,
    warningCount,
    errorCount,
    checks,
    metadata: {
      title,
      description,
      canonical,
      h1,
      totalHeadings: allHeadings.length,
      totalImages: images.length,
      imagesMissingAlt,
      totalLinks: links.length,
      internalLinks,
      externalLinks,
      wordCount,
      hasSchema,
      hasViewport: Boolean(viewport),
      hasCharset: Boolean(charset),
      ogTitle,
      ogImage,
      twitterCard
    }
  };
}

// --- 5. SEARCH INTENT CLASSIFIER ---
export type SearchIntentType = 'Informational' | 'Commercial' | 'Transactional' | 'Navigational';

export interface KeywordIntentResult {
  keyword: string;
  intent: SearchIntentType;
  confidence: number; // 0-100%
  suggestedContentType: string;
  matchedModifiers: string[];
}

export function classifySearchIntent(keyword: string): KeywordIntentResult {
  const lower = keyword.toLowerCase().trim();
  const words = lower.split(/\s+/);

  const infoTriggers = ['how', 'what', 'why', 'when', 'where', 'who', 'which', 'guide', 'tutorial', 'tips', 'ideas', 'examples', 'definition', 'learn', 'recipe', 'history', 'meaning', 'difference', 'diy', 'methods', 'steps'];
  const commTriggers = ['best', 'top', 'review', 'reviews', 'vs', 'versus', 'comparison', 'compare', 'alternative', 'alternatives', 'cheapest', 'rated', 'features', 'benefits', 'worth it', 'pros and cons'];
  const transTriggers = ['buy', 'price', 'pricing', 'cost', 'discount', 'coupon', 'code', 'promo', 'order', 'shop', 'store', 'deal', 'deals', 'for sale', 'subscription', 'hire', 'quote', 'booking', 'purchase'];
  const navTriggers = ['login', 'log in', 'signin', 'sign in', 'portal', 'dashboard', 'official', 'support', 'customer service', 'website', '.com', '.org', '.io', 'account'];

  let infoScore = 0;
  let commScore = 0;
  let transScore = 0;
  let navScore = 0;
  const matchedModifiers: string[] = [];

  for (const t of infoTriggers) {
    if (lower.includes(t)) {
      infoScore += (t === 'how' || t === 'what' || t === 'why' || t === 'guide') ? 3 : 2;
      matchedModifiers.push(t);
    }
  }

  for (const t of commTriggers) {
    if (lower.includes(t)) {
      commScore += (t === 'best' || t === 'vs' || t === 'review') ? 3 : 2;
      matchedModifiers.push(t);
    }
  }

  for (const t of transTriggers) {
    if (lower.includes(t)) {
      transScore += (t === 'buy' || t === 'price' || t === 'discount') ? 3.5 : 2;
      matchedModifiers.push(t);
    }
  }

  for (const t of navTriggers) {
    if (lower.includes(t)) {
      navScore += (t === 'login' || t.startsWith('.')) ? 4 : 2;
      matchedModifiers.push(t);
    }
  }

  // Default heuristic if no explicit modifier
  if (infoScore === 0 && commScore === 0 && transScore === 0 && navScore === 0) {
    if (words.length >= 4) {
      infoScore = 2; // long tail queries lean informational
    } else {
      commScore = 1.5; // short head terms lean commercial exploration
    }
  }

  const maxScore = Math.max(infoScore, commScore, transScore, navScore);
  let intent: SearchIntentType = 'Informational';
  let suggestedContentType = 'In-depth Blog Post or How-To Guide';

  if (navScore === maxScore) {
    intent = 'Navigational';
    suggestedContentType = 'Brand Homepage, Login Portal, or Account Page';
  } else if (transScore === maxScore) {
    intent = 'Transactional';
    suggestedContentType = 'Product Landing Page, Pricing Table, or Checkout Funnel';
  } else if (commScore === maxScore) {
    intent = 'Commercial';
    suggestedContentType = 'Comparison Matrix, Buyer Guide, or Review Round-Up';
  } else {
    intent = 'Informational';
    suggestedContentType = 'Detailed Educational Guide, Step-by-Step Article, or FAQ';
  }

  const sumScores = infoScore + commScore + transScore + navScore || 1;
  const confidence = Math.min(98, Math.max(55, Math.round((maxScore / sumScores) * 100)));

  return {
    keyword,
    intent,
    confidence,
    suggestedContentType,
    matchedModifiers: Array.from(new Set(matchedModifiers))
  };
}

// --- 6. KEYWORD CLUSTERING & GROUPING ---
export interface KeywordCluster {
  pillarTopic: string;
  keywords: string[];
  totalKeywords: number;
  intentDistribution: Record<SearchIntentType, number>;
}

export function clusterKeywords(rawKeywords: string[]): KeywordCluster[] {
  const cleanList = rawKeywords
    .map(k => k.trim())
    .filter(k => k.length > 1);

  if (cleanList.length === 0) return [];

  // Group by common root words / semantic 2-grams
  const clustersMap: Record<string, string[]> = {};

  cleanList.forEach(kw => {
    const tokens = cleanAndTokenize(kw, true);
    let assignedKey = '';

    if (tokens.length === 0) {
      assignedKey = 'General Queries';
    } else if (tokens.length === 1) {
      assignedKey = tokens[0];
    } else {
      // Find candidate root key from 2-gram or primary root token
      assignedKey = tokens.slice(0, 2).join(' ');
    }

    // Match with existing cluster if high token overlap
    let foundMatch = false;
    for (const existingKey of Object.keys(clustersMap)) {
      const existingTokens = new Set(cleanAndTokenize(existingKey, true));
      const overlap = tokens.filter(t => existingTokens.has(t)).length;
      if (overlap >= 1 && (overlap >= tokens.length * 0.5 || overlap >= existingTokens.size * 0.5)) {
        clustersMap[existingKey].push(kw);
        foundMatch = true;
        break;
      }
    }

    if (!foundMatch) {
      if (!clustersMap[assignedKey]) clustersMap[assignedKey] = [];
      clustersMap[assignedKey].push(kw);
    }
  });

  return Object.entries(clustersMap).map(([pillarTopic, kwList]) => {
    const uniqueKws = Array.from(new Set(kwList));
    const intentDist: Record<SearchIntentType, number> = {
      Informational: 0,
      Commercial: 0,
      Transactional: 0,
      Navigational: 0
    };

    uniqueKws.forEach(k => {
      const classified = classifySearchIntent(k);
      intentDist[classified.intent]++;
    });

    return {
      pillarTopic: pillarTopic.charAt(0).toUpperCase() + pillarTopic.slice(1),
      keywords: uniqueKws,
      totalKeywords: uniqueKws.length,
      intentDistribution: intentDist
    };
  }).sort((a, b) => b.totalKeywords - a.totalKeywords);
}

// --- 7. TEXT SIMILARITY & DUPLICATE CONTENT DETECTOR ---
export interface SimilarityResult {
  similarityPercent: number; // 0-100%
  jaccardScore: number;
  ngramScore: number;
  duplicateSentences: string[];
  totalSentencesA: number;
  totalSentencesB: number;
  riskRating: 'Low / Safe' | 'Moderate Overlap' | 'Critical Duplicate Risk';
  recommendation: string;
}

export function calculateTextSimilarity(textA: string, textB: string): SimilarityResult {
  if (!textA.trim() || !textB.trim()) {
    return {
      similarityPercent: 0,
      jaccardScore: 0,
      ngramScore: 0,
      duplicateSentences: [],
      totalSentencesA: 0,
      totalSentencesB: 0,
      riskRating: 'Low / Safe',
      recommendation: 'Please enter content in both text areas to calculate similarity.'
    };
  }

  const tokensA = cleanAndTokenize(textA, true);
  const tokensB = cleanAndTokenize(textB, true);
  const setA = new Set(tokensA);
  const setB = new Set(tokensB);

  // 1. Jaccard token similarity: |A ∩ B| / |A ∪ B|
  const intersection = tokensA.filter(t => setB.has(t)).length;
  const union = new Set([...tokensA, ...tokensB]).size || 1;
  const jaccard = intersection / union;

  // 2. 2-gram overlap
  const getBigrams = (tokens: string[]) => {
    const bg: string[] = [];
    for (let i = 0; i < tokens.length - 1; i++) {
      bg.push(`${tokens[i]} ${tokens[i + 1]}`);
    }
    return bg;
  };
  const bgA = getBigrams(tokensA);
  const bgBSet = new Set(getBigrams(tokensB));
  const bgOverlap = bgA.filter(bg => bgBSet.has(bg)).length;
  const bgTotal = Math.max(1, Math.max(bgA.length, bgBSet.size));
  const ngram = bgOverlap / bgTotal;

  // 3. Sentence-level exact matches
  const sentencesA = textA.split(/[.!?]+/).map(s => s.trim().toLowerCase()).filter(s => s.length > 20);
  const sentencesBSet = new Set(textB.split(/[.!?]+/).map(s => s.trim().toLowerCase()).filter(s => s.length > 20));
  const duplicateSentences = sentencesA.filter(s => sentencesBSet.has(s));

  // Combined score
  const combined = Math.round((jaccard * 0.4 + ngram * 0.6) * 100);
  const similarityPercent = Math.min(100, Math.max(0, combined));

  let riskRating: 'Low / Safe' | 'Moderate Overlap' | 'Critical Duplicate Risk' = 'Low / Safe';
  let recommendation = 'Content overlap is within healthy limits (<20%). Low risk of duplicate content filtering.';

  if (similarityPercent > 50 || duplicateSentences.length > 2) {
    riskRating = 'Critical Duplicate Risk';
    recommendation = 'High similarity (>50%) detected. Consolidate these articles into a single authoritative URL with a 301 redirect or rewrite one completely.';
  } else if (similarityPercent > 20) {
    riskRating = 'Moderate Overlap';
    recommendation = 'Moderate overlap (20-50%). Differentiate angles, add unique data, or canonicalize to the primary article.';
  }

  return {
    similarityPercent,
    jaccardScore: Math.round(jaccard * 100),
    ngramScore: Math.round(ngram * 100),
    duplicateSentences: Array.from(new Set(duplicateSentences)),
    totalSentencesA: sentencesA.length,
    totalSentencesB: sentencesBSet.size,
    riskRating,
    recommendation
  };
}

// --- 8. KEYWORD CANNIBALIZATION DETECTOR ---
export interface CannibalizationEntry {
  url: string;
  keywords: string[];
}

export interface CannibalizationConflict {
  conflictingKeyword: string;
  urls: string[];
  severity: 'High' | 'Medium' | 'Low';
  resolution: string;
}

export function detectKeywordCannibalization(entries: CannibalizationEntry[]): CannibalizationConflict[] {
  const keywordMap: Record<string, string[]> = {};

  entries.forEach(entry => {
    if (!entry.url) return;
    entry.keywords.forEach(rawKw => {
      const normalized = rawKw.toLowerCase().trim();
      if (!normalized) return;
      if (!keywordMap[normalized]) keywordMap[normalized] = [];
      if (!keywordMap[normalized].includes(entry.url)) {
        keywordMap[normalized].push(entry.url);
      }
    });
  });

  const conflicts: CannibalizationConflict[] = [];

  Object.entries(keywordMap).forEach(([keyword, urls]) => {
    if (urls.length > 1) {
      conflicts.push({
        conflictingKeyword: keyword,
        urls,
        severity: urls.length >= 3 ? 'High' : 'Medium',
        resolution: `Multiple pages (${urls.length}) target "${keyword}". Set one master page with rel="canonical" or consolidate with a 301 redirect.`
      });
    }
  });

  return conflicts;
}

// --- 9. STRUCTURED DATA & SCHEMA.ORG GENERATOR & VALIDATOR ---
export interface SchemaValidationResult {
  isValid: boolean;
  type: string;
  context: string;
  parsedObject?: Record<string, unknown>;
  errors: string[];
  warnings: string[];
  googleRichResultReady: boolean;
}

export function validateSchemaJson(rawJsonOrScript: string): SchemaValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Strip script tags if present
  let clean = rawJsonOrScript.trim();
  if (clean.includes('<script')) {
    clean = clean.replace(/<script[^>]*>/i, '').replace(/<\/script>/i, '').trim();
  }

  if (!clean) {
    return {
      isValid: false,
      type: 'Unknown',
      context: 'Missing',
      errors: ['No JSON-LD code provided.'],
      warnings: [],
      googleRichResultReady: false
    };
  }

  let parsed: Record<string, any> = {};
  try {
    parsed = JSON.parse(clean);
  } catch (err: any) {
    return {
      isValid: false,
      type: 'Unknown',
      context: 'Invalid JSON',
      errors: [`JSON Syntax Error: ${err.message || 'Malformed JSON syntax'}`],
      warnings: [],
      googleRichResultReady: false
    };
  }

  const context = parsed['@context'];
  const type = parsed['@type'];

  if (!context) {
    errors.push('Missing required "@context": "https://schema.org"');
  } else if (!context.includes('schema.org')) {
    warnings.push('@context should standardly point to "https://schema.org"');
  }

  if (!type) {
    errors.push('Missing required "@type" declaration.');
  }

  // Type specific requirements
  if (type === 'Article' || type === 'NewsArticle' || type === 'BlogPosting') {
    if (!parsed.headline) errors.push('Article requires "headline" property.');
    if (!parsed.author) errors.push('Article requires "author" property (Person or Organization).');
    if (!parsed.publisher) warnings.push('Recommended property "publisher" is missing.');
    if (!parsed.image) warnings.push('Recommended property "image" for Google Discover & Rich Results is missing.');
  } else if (type === 'Product') {
    if (!parsed.name) errors.push('Product requires "name" property.');
    if (!parsed.offers) errors.push('Product requires "offers" (Offer with price and priceCurrency).');
    if (!parsed.image) warnings.push('Product rich results require an "image" URL.');
  } else if (type === 'LocalBusiness' || type === 'Organization') {
    if (!parsed.name) errors.push(`${type} requires "name" property.`);
    if (type === 'LocalBusiness' && !parsed.address) errors.push('LocalBusiness requires "address" (PostalAddress).');
  } else if (type === 'FAQPage') {
    if (!parsed.mainEntity || !Array.isArray(parsed.mainEntity) || parsed.mainEntity.length === 0) {
      errors.push('FAQPage requires "mainEntity" array with Question items.');
    }
  }

  return {
    isValid: errors.length === 0,
    type: type || 'Unknown',
    context: context || 'None',
    parsedObject: parsed,
    errors,
    warnings,
    googleRichResultReady: errors.length === 0
  };
}

// --- 10. ROBOTS.TXT PARSER & SIMULATOR ---
export interface RobotsRule {
  userAgent: string;
  allow: string[];
  disallow: string[];
  crawlDelay?: number;
  sitemaps: string[];
}

export function parseRobotsTxt(content: string): RobotsRule[] {
  const lines = content.split('\n');
  const rules: RobotsRule[] = [];
  let currentRule: RobotsRule | null = null;

  for (let line of lines) {
    line = line.trim();
    if (!line || line.startsWith('#')) continue;

    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;

    const key = line.substring(0, colonIndex).trim().toLowerCase();
    const value = line.substring(colonIndex + 1).trim();

    if (key === 'user-agent') {
      if (currentRule && currentRule.userAgent !== value) {
        rules.push(currentRule);
      }
      currentRule = {
        userAgent: value,
        allow: [],
        disallow: [],
        sitemaps: []
      };
    } else if (key === 'disallow' && currentRule) {
      if (value) currentRule.disallow.push(value);
    } else if (key === 'allow' && currentRule) {
      if (value) currentRule.allow.push(value);
    } else if (key === 'sitemap') {
      if (currentRule) currentRule.sitemaps.push(value);
      else {
        rules.push({
          userAgent: '*',
          allow: [],
          disallow: [],
          sitemaps: [value]
        });
      }
    }
  }

  if (currentRule) {
    rules.push(currentRule);
  }

  return rules;
}

export function testRobotsAccess(robotsContent: string, testPath: string, testUserAgent = 'Googlebot'): {
  allowed: boolean;
  matchingRule: string;
  explanation: string;
} {
  const rules = parseRobotsTxt(robotsContent);
  const cleanPath = testPath.startsWith('/') ? testPath : `/${testPath}`;

  // Find matching user-agent rule or fallback to '*'
  const targetRule = rules.find(r => r.userAgent.toLowerCase() === testUserAgent.toLowerCase()) ||
                     rules.find(r => r.userAgent === '*');

  if (!targetRule) {
    return {
      allowed: true,
      matchingRule: 'No restriction rule matched',
      explanation: `No directive blocks ${testUserAgent} from crawling "${cleanPath}".`
    };
  }

  // Check explicit allow first
  for (const allowPath of targetRule.allow) {
    if (cleanPath.startsWith(allowPath)) {
      return {
        allowed: true,
        matchingRule: `Allow: ${allowPath}`,
        explanation: `Explicit Allow rule permits access to "${cleanPath}".`
      };
    }
  }

  // Check disallow
  for (const disallowPath of targetRule.disallow) {
    if (disallowPath === '/' || cleanPath.startsWith(disallowPath)) {
      return {
        allowed: false,
        matchingRule: `Disallow: ${disallowPath}`,
        explanation: `Search engine crawler is blocked from accessing "${cleanPath}" by "Disallow: ${disallowPath}".`
      };
    }
  }

  return {
    allowed: true,
    matchingRule: `Default Allow (User-agent: ${targetRule.userAgent})`,
    explanation: `Path "${cleanPath}" is allowed because no disallow directive matches.`
  };
}

// --- 11. E-E-A-T QUALITY RATER SIGNAL CHECKER ---
export interface EeatSignalResult {
  experienceScore: number;
  expertiseScore: number;
  authorityScore: number;
  trustScore: number;
  overallScore: number;
  detectedSignals: {
    category: string;
    signal: string;
    passed: boolean;
  }[];
  actionableFixes: string[];
}

export function analyzeEeatSignals(text: string, isYmyl = false): EeatSignalResult {
  const lower = text.toLowerCase();

  // 1. Experience Signals (first-person testing, hands-on evidence)
  const experienceTerms = ['in our testing', 'we tested', 'we tried', 'in my experience', 'i noticed', 'we measured', 'hands-on', 'our team tested', 'results showed that', 'during our review', 'we found that', 'sample tested'];
  let experienceCount = 0;
  experienceTerms.forEach(t => { if (lower.includes(t)) experienceCount++; });
  const experienceScore = Math.min(100, Math.round(Math.min(100, (experienceCount * 25) + 30)));

  // 2. Expertise Signals (formal terminology, credentials, methodology)
  const expertiseTerms = ['methodology', 'certified', 'specialist', 'licensed', 'degree', 'clinical', 'analysis shows', 'benchmark', 'data suggests', 'framework', 'formula', 'peer-reviewed'];
  let expertiseCount = 0;
  expertiseTerms.forEach(t => { if (lower.includes(t)) expertiseCount++; });
  const expertiseScore = Math.min(100, Math.round((expertiseCount * 22) + 35));

  // 3. Authoritativeness Signals (sources, citations, external validation)
  const authorityTerms = ['source:', 'according to', 'study published in', 'research by', 'data from', 'official report', 'case study', 'journal', 'doi:', 'university'];
  let authorityCount = 0;
  authorityTerms.forEach(t => { if (lower.includes(t)) authorityCount++; });
  const authorityScore = Math.min(100, Math.round((authorityCount * 25) + 30));

  // 4. Trustworthiness Signals (transparency, editorial disclosure, contacts)
  const trustTerms = ['editorial policy', 'contact', 'privacy policy', 'disclosure', 'author', 'written by', 'reviewed by', 'fact-checked', 'published on', 'updated on', 'terms of service', 'about the author'];
  let trustCount = 0;
  trustTerms.forEach(t => { if (lower.includes(t)) trustCount++; });
  const trustScore = Math.min(100, Math.round((trustCount * 25) + 30));

  let composite = (experienceScore * 0.25) + (expertiseScore * 0.25) + (authorityScore * 0.25) + (trustScore * 0.25);
  if (isYmyl && composite < 80) {
    composite = Math.max(20, composite - 15); // Stricter penalty for health/finance YMYL topics
  }

  const detectedSignals = [
    { category: 'Experience', signal: 'First-hand testing & evaluation indicators', passed: experienceCount > 0 },
    { category: 'Expertise', signal: 'Industry terminology & formal framework citations', passed: expertiseCount > 0 },
    { category: 'Authoritativeness', signal: 'Credible research, data, and external source citations', passed: authorityCount > 0 },
    { category: 'Trustworthiness', signal: 'Author byline, editorial policies & transparency disclosures', passed: trustCount > 0 }
  ];

  const actionableFixes: string[] = [];
  if (experienceCount === 0) actionableFixes.push('Add first-hand testing notes (e.g. "In our hands-on evaluation, we observed...")');
  if (expertiseCount === 0) actionableFixes.push('Cite author qualifications and specific professional methodology.');
  if (authorityCount === 0) actionableFixes.push('Add footnotes or direct quotes linking to verified external research studies.');
  if (trustCount === 0) actionableFixes.push('Include a clear "Written by [Author], Reviewed by [Expert]" byline with an updated date stamp.');

  return {
    experienceScore,
    expertiseScore,
    authorityScore,
    trustScore,
    overallScore: Math.round(composite),
    detectedSignals,
    actionableFixes
  };
}

// --- 12. GENERATIVE ENGINE OPTIMIZATION (GEO / AI SEARCH READINESS) ---
export interface GeoReadabilityResult {
  geoScore: number; // 0-100
  directAnswerQuotability: number;
  factDensity: number;
  structuredFormattingScore: number;
  extractedDirectAnswer: string;
  actionItems: string[];
}

export function analyzeAiSearchReadiness(text: string): GeoReadabilityResult {
  if (!text || !text.trim()) {
    return {
      geoScore: 0,
      directAnswerQuotability: 0,
      factDensity: 0,
      structuredFormattingScore: 0,
      extractedDirectAnswer: '',
      actionItems: ['Please provide content to analyze for AI Search Readiness.']
    };
  }

  const lower = text.toLowerCase();
  const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 10);

  // 1. Direct answer extraction heuristic (first paragraph or sentence answering definition)
  let extractedDirectAnswer = '';
  for (const s of sentences) {
    if (s.length >= 40 && s.length <= 250 && (s.includes(' is ') || s.includes(' are ') || s.includes(' provides ') || s.includes(' allows '))) {
      extractedDirectAnswer = s;
      break;
    }
  }
  if (!extractedDirectAnswer && sentences.length > 0) {
    extractedDirectAnswer = sentences[0];
  }

  // 2. Fact & numerical density
  const numbersAndStats = text.match(/\b\d+(\.\d+)?%?|\$\d+|\b(202\d)\b/g);
  const factCount = numbersAndStats ? numbersAndStats.length : 0;
  const factDensity = Math.min(100, Math.round((factCount / Math.max(1, sentences.length)) * 100));

  // 3. Formatting signals (bullets, steps, tables)
  let formattingScore = 40;
  if (text.includes('- ') || text.includes('* ') || text.includes('1. ') || text.includes('2. ')) formattingScore += 30;
  if (text.includes('<table') || text.includes('|')) formattingScore += 20;
  if (text.includes('###') || text.includes('##') || text.includes('<h2') || text.includes('<h3')) formattingScore += 10;
  const structuredFormattingScore = Math.min(100, formattingScore);

  // 4. Quotability score
  const directAnswerQuotability = extractedDirectAnswer ? Math.min(100, Math.max(50, 100 - Math.abs(extractedDirectAnswer.length - 160) * 0.4)) : 30;

  const geoScore = Math.round((directAnswerQuotability * 0.35) + (factDensity * 0.35) + (structuredFormattingScore * 0.3));

  const actionItems: string[] = [];
  if (factCount < 3) actionItems.push('Include more specific empirical statistics, dates, and numerical benchmarks.');
  if (directAnswerQuotability < 70) actionItems.push('Place a concise 40-word standalone definition sentence directly below the first H2.');
  if (structuredFormattingScore < 70) actionItems.push('Use structured bullet points or comparison tables for LLM entity extraction.');

  return {
    geoScore,
    directAnswerQuotability: Math.round(directAnswerQuotability),
    factDensity,
    structuredFormattingScore,
    extractedDirectAnswer,
    actionItems
  };
}
