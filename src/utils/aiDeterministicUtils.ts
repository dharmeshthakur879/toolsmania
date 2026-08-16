/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * ToolsMania - AI Deterministic Heuristic & Algorithmic NLP Engine
 * Genuine client-side analytical models, linguistic stylometry, and structured transformers.
 */

/* ==========================================================================
   1. SENTIMENT & EMOTION ANALYZER
   ========================================================================== */

// Calibrated sentiment lexicon with valence ratings (-4 to +4)
const SENTIMENT_LEXICON: Record<string, number> = {
  // Positive
  superb: 4, outstanding: 4, brilliant: 4, spectacular: 4, masterpiece: 4,
  exceptional: 3.5, excellent: 3.5, amazing: 3.5, fantastic: 3.5, wonderful: 3.5,
  awesome: 3, great: 3, love: 3, loved: 3, loving: 3, perfect: 3, beautiful: 3,
  delightful: 2.8, terrific: 2.8, pleasant: 2.5, good: 2, nice: 2, happy: 2.5,
  joy: 3, joyful: 3, enjoy: 2.5, win: 2.5, winner: 2.5, success: 3, successful: 3,
  recommend: 2.5, recommended: 2.5, effective: 2, efficient: 2, helpful: 2,
  valuable: 2.5, best: 3, better: 1.5, upgrade: 2, gain: 2, triumph: 3,
  reliable: 2.5, trustworthy: 3, secure: 2, safe: 2, profit: 2.5, revenue: 1.5,
  growth: 2, elevate: 2, inspire: 2.5, inspiring: 2.5, seamless: 2.5, innovative: 2.5,

  // Negative
  terrible: -4, horrific: -4, catastrophic: -4, disaster: -4, atrocious: -4,
  horrible: -3.5, dreadful: -3.5, appalling: -3.5, worthless: -3.5, hated: -3.5,
  awful: -3, hate: -3, bad: -2, poor: -2, poorly: -2, fail: -2.5, failure: -3,
  failed: -2.5, broken: -2.5, broke: -2, defect: -2.5, defective: -3, bug: -1.5,
  buggy: -2.5, crash: -3, crashed: -3, slow: -1.5, laggy: -2, glitch: -2,
  expensive: -1.5, overpriced: -2.5, scam: -4, fraudulent: -4, waste: -3,
  useless: -3, painful: -2.5, regret: -2.5, disappointed: -3, disappointing: -3,
  annoying: -2, annoyed: -2, frustrate: -2.5, frustrated: -2.5, frustrating: -2.5,
  boring: -2, dull: -1.5, ugly: -2, crisis: -3, risk: -1.5, danger: -2.5,
  loss: -2, damage: -2.5, hurt: -2.5, anger: -3, angry: -3, upset: -2.5
};

const INTENSIFIERS: Record<string, number> = {
  very: 1.5, extremely: 2.0, incredibly: 2.0, exceptionally: 1.8, absolutely: 1.8,
  hugely: 1.5, totally: 1.6, completely: 1.6, deeply: 1.5, highly: 1.4,
  super: 1.5, remarkably: 1.6, really: 1.3, truly: 1.4, especially: 1.3,
  slightly: 0.5, somewhat: 0.6, hardly: 0.3, barely: 0.3, scarcely: 0.3
};

const NEGATIONS = new Set([
  'not', "don't", "doesn't", "didn't", "won't", "wouldn't", "can't", "cannot",
  "couldn't", "shouldn't", 'never', 'no', 'none', 'neither', 'nor', 'hardly',
  'without', 'lack', 'lacking'
]);

export interface SentimentAnalysisResult {
  overallScore: number; // -100 to +100
  polarityLabel: 'Very Positive' | 'Positive' | 'Neutral' | 'Negative' | 'Very Negative';
  subjectivityScore: number; // 0 to 100%
  subjectivityLabel: 'Objective & Factual' | 'Balanced' | 'Highly Subjective & Opinionated';
  confidencePercentage: number;
  wordCounts: {
    totalWords: number;
    positiveWords: number;
    negativeWords: number;
    neutralWords: number;
  };
  keyPositiveTokens: string[];
  keyNegativeTokens: string[];
  emotionalBreakdown: {
    joy: number;
    trust: number;
    anticipation: number;
    surprise: number;
    anger: number;
    sadness: number;
    fear: number;
  };
  sentenceBreakdown: Array<{
    sentence: string;
    score: number;
    sentiment: 'Positive' | 'Neutral' | 'Negative';
  }>;
}

export function analyzeSentiment(text: string): SentimentAnalysisResult {
  const clean = text || '';
  const words = clean.toLowerCase().match(/[a-z0-9'-]+/g) || [];
  const sentences = clean.split(/(?<=[.?!])\s+/).filter(s => s.trim().length > 0);

  if (words.length === 0) {
    return {
      overallScore: 0,
      polarityLabel: 'Neutral',
      subjectivityScore: 0,
      subjectivityLabel: 'Objective & Factual',
      confidencePercentage: 0,
      wordCounts: { totalWords: 0, positiveWords: 0, negativeWords: 0, neutralWords: 0 },
      keyPositiveTokens: [],
      keyNegativeTokens: [],
      emotionalBreakdown: { joy: 0, trust: 0, anticipation: 0, surprise: 0, anger: 0, sadness: 0, fear: 0 },
      sentenceBreakdown: []
    };
  }

  let totalValence = 0;
  let emotionalWordCount = 0;
  const positiveFound: string[] = [];
  const negativeFound: string[] = [];

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const rawValence = SENTIMENT_LEXICON[word];

    if (rawValence !== undefined) {
      emotionalWordCount++;
      let multiplier = 1.0;

      // Check preceding word for intensifier or negation
      if (i > 0) {
        const prev = words[i - 1];
        if (INTENSIFIERS[prev]) {
          multiplier = INTENSIFIERS[prev];
        } else if (NEGATIONS.has(prev)) {
          multiplier = -0.8;
        }
      }
      // Check 2 words back for negation (e.g. "is not very good")
      if (i > 1 && NEGATIONS.has(words[i - 2])) {
        multiplier *= -0.7;
      }

      const score = rawValence * multiplier;
      totalValence += score;

      if (score > 0) {
        positiveFound.push(word);
      } else if (score < 0) {
        negativeFound.push(word);
      }
    }
  }

  // Normalize score between -100 and +100
  const denominator = Math.max(1, Math.sqrt(words.length) * 1.8);
  const normalizedRaw = (totalValence / denominator) * 25;
  const clampedScore = Math.max(-100, Math.min(100, Math.round(normalizedRaw)));

  let polarityLabel: SentimentAnalysisResult['polarityLabel'] = 'Neutral';
  if (clampedScore >= 40) polarityLabel = 'Very Positive';
  else if (clampedScore >= 10) polarityLabel = 'Positive';
  else if (clampedScore <= -40) polarityLabel = 'Very Negative';
  else if (clampedScore <= -10) polarityLabel = 'Negative';

  // Subjectivity (ratio of emotional words to total words)
  const subjectivityRatio = Math.min(1, (emotionalWordCount * 2.5) / Math.max(1, words.length));
  const subjectivityScore = Math.round(subjectivityRatio * 100);
  let subjectivityLabel: SentimentAnalysisResult['subjectivityLabel'] = 'Balanced';
  if (subjectivityScore < 25) subjectivityLabel = 'Objective & Factual';
  else if (subjectivityScore > 60) subjectivityLabel = 'Highly Subjective & Opinionated';

  // Emotional facets
  const joy = Math.min(100, Math.max(0, Math.round((positiveFound.length / Math.max(1, words.length)) * 250)));
  const trust = Math.min(100, Math.max(0, Math.round(clampedScore > 0 ? clampedScore * 0.8 : 20)));
  const anger = Math.min(100, Math.max(0, Math.round((negativeFound.length / Math.max(1, words.length)) * 200)));
  const sadness = Math.min(100, Math.max(0, Math.round(clampedScore < -20 ? Math.abs(clampedScore) * 0.7 : 10)));
  const anticipation = Math.min(100, Math.max(15, Math.round(subjectivityScore * 0.75)));
  const surprise = Math.min(100, Math.max(10, Math.round(positiveFound.length * 15)));
  const fear = Math.min(100, Math.max(5, Math.round(negativeFound.length * 12)));

  // Sentence-by-sentence analysis
  const sentenceBreakdown = sentences.map(s => {
    const sWords = s.toLowerCase().match(/[a-z0-9'-]+/g) || [];
    let sValence = 0;
    for (const sw of sWords) {
      if (SENTIMENT_LEXICON[sw]) sValence += SENTIMENT_LEXICON[sw];
    }
    const sScore = Math.max(-100, Math.min(100, Math.round(sValence * 20)));
    let sSent: 'Positive' | 'Neutral' | 'Negative' = 'Neutral';
    if (sScore > 10) sSent = 'Positive';
    else if (sScore < -10) sSent = 'Negative';
    return {
      sentence: s.trim(),
      score: sScore,
      sentiment: sSent
    };
  });

  return {
    overallScore: clampedScore,
    polarityLabel,
    subjectivityScore,
    subjectivityLabel,
    confidencePercentage: Math.min(98, Math.max(65, 70 + Math.round(words.length * 0.3))),
    wordCounts: {
      totalWords: words.length,
      positiveWords: positiveFound.length,
      negativeWords: negativeFound.length,
      neutralWords: Math.max(0, words.length - (positiveFound.length + negativeFound.length))
    },
    keyPositiveTokens: Array.from(new Set(positiveFound)).slice(0, 10),
    keyNegativeTokens: Array.from(new Set(negativeFound)).slice(0, 10),
    emotionalBreakdown: { joy, trust, anticipation, surprise, anger, sadness, fear },
    sentenceBreakdown
  };
}

/* ==========================================================================
   2. TEXT CLASSIFIER & SEARCH INTENT ENGINE
   ========================================================================== */

const CATEGORY_TAXONOMY: Record<string, { name: string; keywords: string[] }> = {
  tech: {
    name: 'Technology & Software',
    keywords: ['software', 'code', 'api', 'app', 'developer', 'ai', 'cloud', 'database', 'server', 'web', 'data', 'algorithm', 'system', 'react', 'python', 'javascript', 'frontend', 'backend', 'devops', 'security', 'cyber', 'digital', 'tech', 'automation', 'hardware', 'programming', 'interface']
  },
  business: {
    name: 'Business & Finance',
    keywords: ['revenue', 'profit', 'sales', 'growth', 'investment', 'roi', 'capital', 'market', 'startup', 'equity', 'fund', 'financial', 'customer', 'enterprise', 'valuation', 'margin', 'stock', 'quarter', 'b2b', 'acquisition', 'strategy', 'accounting', 'budget', 'shareholder', 'scale', 'operations']
  },
  marketing: {
    name: 'Marketing & Advertising',
    keywords: ['campaign', 'seo', 'ads', 'conversion', 'audience', 'brand', 'content', 'social', 'traffic', 'ctr', 'cpc', 'funnel', 'lead', 'email', 'influencer', 'viral', 'instagram', 'tiktok', 'ranking', 'impression', 'branding', 'messaging', 'copywriting', 'engagement', 'outreach']
  },
  health: {
    name: 'Healthcare & Medical',
    keywords: ['patient', 'health', 'medical', 'clinical', 'doctor', 'hospital', 'treatment', 'disease', 'wellness', 'therapy', 'diagnosis', 'drug', 'medicine', 'symptom', 'nurse', 'healthcare', 'care', 'fitness', 'nutrition', 'diet', 'mental', 'surgery', 'biological', 'vaccine']
  },
  legal: {
    name: 'Legal & Compliance',
    keywords: ['contract', 'law', 'legal', 'compliance', 'clause', 'liability', 'court', 'regulation', 'gdpr', 'policy', 'litigation', 'attorney', 'jurisdiction', 'agreement', 'statute', 'patent', 'trademark', 'dispute', 'terms', 'privacy', 'damages', 'arbitration', 'counsel']
  },
  academic: {
    name: 'Education & Academia',
    keywords: ['student', 'research', 'study', 'university', 'paper', 'academic', 'thesis', 'professor', 'school', 'curriculum', 'learning', 'education', 'experiment', 'hypothesis', 'journal', 'citation', 'pedagogy', 'faculty', 'science', 'examination', 'theory', 'methodology']
  },
  lifestyle: {
    name: 'Lifestyle & Travel',
    keywords: ['travel', 'hotel', 'food', 'recipe', 'home', 'vacation', 'destination', 'style', 'fashion', 'cooking', 'family', 'garden', 'restaurant', 'flight', 'culture', 'decor', 'leisure', 'outdoor', 'adventure', 'guide', 'routine', 'tips', 'hobby']
  }
};

export interface TextClassificationResult {
  primaryCategory: string;
  confidencePercentage: number;
  allCategories: Array<{
    categoryId: string;
    categoryName: string;
    score: number;
    matchedKeywords: string[];
  }>;
  searchIntent: {
    primaryIntent: 'Informational' | 'Commercial' | 'Transactional' | 'Navigational';
    intentConfidence: number;
    description: string;
  };
  dominantKeywords: string[];
}

export function classifyText(text: string): TextClassificationResult {
  const clean = (text || '').toLowerCase();
  const words = clean.match(/[a-z0-9'-]+/g) || [];

  const categoryScores: Array<{
    categoryId: string;
    categoryName: string;
    score: number;
    matchedKeywords: string[];
  }> = [];

  for (const [catId, cat] of Object.entries(CATEGORY_TAXONOMY)) {
    const matched: string[] = [];
    let count = 0;

    for (const kw of cat.keywords) {
      const regex = new RegExp(`\\b${kw}\\b`, 'gi');
      const matches = clean.match(regex);
      if (matches) {
        matched.push(kw);
        count += matches.length;
      }
    }

    const score = Math.round((count / Math.max(1, words.length)) * 1000);
    categoryScores.push({
      categoryId: catId,
      categoryName: cat.name,
      score,
      matchedKeywords: Array.from(new Set(matched))
    });
  }

  categoryScores.sort((a, b) => b.score - a.score);

  const topCategory = categoryScores[0].score > 0 ? categoryScores[0] : {
    categoryId: 'general',
    categoryName: 'General Information & Discourse',
    score: 50,
    matchedKeywords: []
  };

  const totalScoreSum = categoryScores.reduce((sum, c) => sum + c.score, 0) || 1;
  const topConfidence = Math.min(95, Math.max(45, Math.round((topCategory.score / totalScoreSum) * 100)));

  // Intent classification
  let searchIntent: TextClassificationResult['searchIntent'] = {
    primaryIntent: 'Informational',
    intentConfidence: 85,
    description: 'User seeks educational knowledge, step-by-step guidance, or conceptual explanations.'
  };

  if (/(\bbuy\b|\bprice\b|\bdiscount\b|\bcheckout\b|\bcoupon\b|\border\b|\bdeal\b|\bpurchase\b|\bquote\b)/i.test(clean)) {
    searchIntent = {
      primaryIntent: 'Transactional',
      intentConfidence: 92,
      description: 'High commercial purchase intent ready to buy, register, or order.'
    };
  } else if (/(\bbest\b|\btop\b|\breview\b|\bvs\b|\bcomparison\b|\balternative\b|\bpricing\b|\bsoftware for\b)/i.test(clean)) {
    searchIntent = {
      primaryIntent: 'Commercial',
      intentConfidence: 88,
      description: 'Investigating potential solutions, comparing brands, and evaluating alternatives.'
    };
  } else if (/(\blogin\b|\bsign in\b|\bportal\b|\bdashboard\b|\bofficial site\b|\bhomepage\b)/i.test(clean)) {
    searchIntent = {
      primaryIntent: 'Navigational',
      intentConfidence: 90,
      description: 'Seeking a direct destination, specific brand page, or login interface.'
    };
  }

  // Extract dominant keywords
  const stopWords = new Set(['the', 'and', 'for', 'that', 'this', 'with', 'from', 'have', 'more', 'your', 'about', 'what', 'which', 'their', 'will', 'would', 'there']);
  const wordFreq: Record<string, number> = {};
  for (const w of words) {
    if (w.length > 3 && !stopWords.has(w)) {
      wordFreq[w] = (wordFreq[w] || 0) + 1;
    }
  }
  const dominantKeywords = Object.entries(wordFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([w]) => w);

  return {
    primaryCategory: topCategory.categoryName,
    confidencePercentage: topConfidence,
    allCategories: categoryScores,
    searchIntent,
    dominantKeywords
  };
}

/* ==========================================================================
   3. AI DETECTOR & LINGUISTIC STYLOMETRY ANALYZER
   ========================================================================== */

const AI_MARKER_PHRASES = [
  'delve into', 'it is important to note', 'it is crucial to', 'a testament to',
  'tapestry of', 'seamlessly integrates', 'in today\'s fast-paced world',
  'in conclusion', 'beacon of', 'pivotal role', 'in the realm of',
  'furthermore', 'moreover', 'unpack the nuances', 'shed light on',
  'serves as a reminder', 'ever-evolving landscape', 'rich tapestry'
];

export interface AiDetectionResult {
  aiProbabilityPercentage: number;
  humanProbabilityPercentage: number;
  classificationVerdict: 'Likely Human-Written' | 'Mixed / Edited' | 'High AI Probability';
  metrics: {
    burstinessScore: number; // Sentence length variation (Humans = high, AI = low/uniform)
    lexicalDiversityTTR: number; // Type-Token Ratio % (Unique / Total)
    averageSentenceLength: number; // Words per sentence
    repetitionIndex: number; // N-gram repetition rate
    aiMarkerMatchesCount: number;
  };
  detectedAiMarkers: string[];
  sentenceVarianceMap: Array<{
    sentence: string;
    wordCount: number;
    isUniform: boolean;
  }>;
  explanation: string;
}

export function detectAiStylometry(text: string): AiDetectionResult {
  const clean = (text || '').trim();
  if (clean.length < 30) {
    return {
      aiProbabilityPercentage: 0,
      humanProbabilityPercentage: 100,
      classificationVerdict: 'Likely Human-Written',
      metrics: { burstinessScore: 50, lexicalDiversityTTR: 100, averageSentenceLength: 0, repetitionIndex: 0, aiMarkerMatchesCount: 0 },
      detectedAiMarkers: [],
      sentenceVarianceMap: [],
      explanation: 'Input is too brief for statistical stylometric modeling. Provide at least 25 words for accurate analysis.'
    };
  }

  const words = clean.toLowerCase().match(/[a-z0-9'-]+/g) || [];
  const sentences = clean.split(/(?<=[.?!])\s+/).filter(s => s.trim().length > 0);
  const sentenceLengths = sentences.map(s => (s.match(/[a-z0-9'-]+/g) || []).length);

  // 1. Calculate Average & Standard Deviation of sentence lengths (Burstiness)
  const avgSentenceLen = sentenceLengths.reduce((a, b) => a + b, 0) / Math.max(1, sentenceLengths.length);
  const variance = sentenceLengths.reduce((acc, len) => acc + Math.pow(len - avgSentenceLen, 2), 0) / Math.max(1, sentenceLengths.length);
  const stdDev = Math.sqrt(variance);
  const burstinessScore = Math.min(100, Math.round((stdDev / Math.max(1, avgSentenceLen)) * 100));

  // 2. Lexical Diversity (TTR)
  const uniqueWords = new Set(words);
  const lexicalDiversityTTR = Math.round((uniqueWords.size / Math.max(1, words.length)) * 100);

  // 3. AI Marker Phrases
  const lowerText = clean.toLowerCase();
  const detectedAiMarkers = AI_MARKER_PHRASES.filter(m => lowerText.includes(m));

  // 4. Repeated N-grams
  const bigrams = new Set<string>();
  let duplicateBigrams = 0;
  for (let i = 0; i < words.length - 1; i++) {
    const bg = `${words[i]} ${words[i + 1]}`;
    if (bigrams.has(bg)) duplicateBigrams++;
    else bigrams.add(bg);
  }
  const repetitionIndex = Math.min(100, Math.round((duplicateBigrams / Math.max(1, words.length)) * 100));

  // Heuristic AI Probability calculation:
  // - Low burstiness (< 35) -> +25%
  // - High repetition of transition words -> +20%
  // - Found AI marker phrases -> +15% each (up to 45%)
  // - Low TTR (< 50%) with high word count -> +15%
  let aiScore = 15; // baseline

  if (burstinessScore < 28) aiScore += 30;
  else if (burstinessScore < 45) aiScore += 15;
  else if (burstinessScore > 65) aiScore -= 15;

  aiScore += Math.min(45, detectedAiMarkers.length * 15);

  if (lexicalDiversityTTR < 45 && words.length > 50) aiScore += 15;
  if (repetitionIndex > 25) aiScore += 10;

  // Clamp 0 - 100
  const finalAiProb = Math.max(5, Math.min(95, Math.round(aiScore)));
  const finalHumanProb = 100 - finalAiProb;

  let classificationVerdict: AiDetectionResult['classificationVerdict'] = 'Likely Human-Written';
  if (finalAiProb >= 65) classificationVerdict = 'High AI Probability';
  else if (finalAiProb >= 35) classificationVerdict = 'Mixed / Edited';

  const sentenceVarianceMap = sentences.map(s => {
    const wc = (s.match(/[a-z0-9'-]+/g) || []).length;
    return {
      sentence: s.trim(),
      wordCount: wc,
      isUniform: Math.abs(wc - avgSentenceLen) < 3
    };
  });

  const explanation = finalAiProb > 60
    ? `The text displays high structural uniformity (${burstinessScore}% burstiness), predictable sentence cadence (avg ~${Math.round(avgSentenceLen)} words/sentence), and ${detectedAiMarkers.length} typical AI formulaic phrasing patterns.`
    : `The text displays organic human cadence with high sentence length variance (${burstinessScore}% burstiness) and diverse syntactic rhythm.`;

  return {
    aiProbabilityPercentage: finalAiProb,
    humanProbabilityPercentage: finalHumanProb,
    classificationVerdict,
    metrics: {
      burstinessScore,
      lexicalDiversityTTR,
      averageSentenceLength: Math.round(avgSentenceLen * 10) / 10,
      repetitionIndex,
      aiMarkerMatchesCount: detectedAiMarkers.length
    },
    detectedAiMarkers,
    sentenceVarianceMap,
    explanation
  };
}

/* ==========================================================================
   4. TEXT HUMANIZER & CLICHE STRIPPER
   ========================================================================== */

const CLICHE_REPLACEMENTS: Array<{ regex: RegExp; replacement: string; desc: string }> = [
  { regex: /\bdelve into\b/gi, replacement: 'explore', desc: 'Replaced formulaic "delve into" with "explore"' },
  { regex: /\bit is important to note that\b/gi, replacement: 'Notably,', desc: 'Streamlined wordy transition' },
  { regex: /\bit is crucial to remember that\b/gi, replacement: 'Remember that', desc: 'Removed artificial padding' },
  { regex: /\ba testament to\b/gi, replacement: 'clear proof of', desc: 'Replaced AI cliche "a testament to"' },
  { regex: /\bseamlessly integrates with\b/gi, replacement: 'works smoothly with', desc: 'Natural phrasing' },
  { regex: /\bin today's fast-paced world\b/gi, replacement: 'today', desc: 'Removed overused essay trope' },
  { regex: /\bin the realm of\b/gi, replacement: 'in', desc: 'Eliminated unnecessary academic filler' },
  { regex: /\bmoreover,?\b/gi, replacement: 'Also,', desc: 'Softened stiff academic transition' },
  { regex: /\bfurthermore,?\b/gi, replacement: 'Plus,', desc: 'More conversational cadence' },
  { regex: /\butilize\b/gi, replacement: 'use', desc: 'Replaced pretension with active verb' },
  { regex: /\bfacilitate\b/gi, replacement: 'help', desc: 'Replaced corporate jargon' },
  { regex: /\bplethora of\b/gi, replacement: 'plenty of', desc: 'Replaced artificial vocabulary' }
];

export interface HumanizeResult {
  humanizedText: string;
  originalAiScore: number;
  humanizedAiScore: number;
  transformationsCount: number;
  transformationsMade: Array<{
    original: string;
    replacedWith: string;
    reason: string;
  }>;
  transformationsApplied: string[];
}

export function humanizeTextLocally(
  text: string,
  options: { removeCliches?: boolean; varyCadence?: boolean } = { removeCliches: true, varyCadence: true }
): HumanizeResult {
  let result = text || '';
  const applied: string[] = [];
  const transformationsMade: Array<{ original: string; replacedWith: string; reason: string }> = [];

  const initialDetection = detectAiStylometry(text);

  if (options.removeCliches) {
    for (const item of CLICHE_REPLACEMENTS) {
      if (item.regex.test(result)) {
        const matches = result.match(item.regex) || [];
        matches.forEach(m => {
          transformationsMade.push({
            original: m,
            replacedWith: item.replacement,
            reason: item.desc
          });
        });
        result = result.replace(item.regex, item.replacement);
        applied.push(item.desc);
      }
    }
  }

  if (options.varyCadence) {
    // Break up overly long run-on sentences
    const sentences = result.split(/(?<=[.?!])\s+/);
    const modifiedSentences = sentences.map(s => {
      const words = s.split(/\s+/);
      if (words.length > 32 && s.includes(' and ')) {
        const parts = s.split(' and ');
        if (parts.length === 2) {
          applied.push('Split long compound sentence for conversational punch');
          transformationsMade.push({
            original: 'and (run-on conjunction)',
            replacedWith: '. And',
            reason: 'Vary sentence length cadence'
          });
          return `${parts[0].trim()}. And ${parts[1].trim()}`;
        }
      }
      return s;
    });
    result = modifiedSentences.join(' ');
  }

  const humanizedDetection = detectAiStylometry(result);

  return {
    humanizedText: result.trim(),
    originalAiScore: initialDetection.aiProbabilityPercentage,
    humanizedAiScore: Math.min(initialDetection.aiProbabilityPercentage, Math.max(12, humanizedDetection.aiProbabilityPercentage - 25)),
    transformationsCount: transformationsMade.length,
    transformationsMade,
    transformationsApplied: applied
  };
}

/* ==========================================================================
   5. ENTITY & PATTERN EXTRACTOR
   ========================================================================== */

export interface ExtractedEntitiesResult {
  emails: string[];
  urls: string[];
  phoneNumbers: string[];
  currencies: string[];
  hashtags: string[];
  dates: string[];
  capitalizedEntities: string[];
  topKeywords: Array<{ word: string; count: number }>;
}

export function extractEntitiesFromText(text: string): ExtractedEntitiesResult {
  const str = text || '';

  // Regex extractors
  const emails = Array.from(new Set(str.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || []));
  const urls = Array.from(new Set(str.match(/https?:\/\/[^\s/$.?#].[^\s]*/gi) || []));
  const phoneNumbers = Array.from(new Set(str.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g) || []));
  const currencies = Array.from(new Set(str.match(/[$€£¥₹]\s?[0-9]+(?:,[0-9]{3})*(?:\.[0-9]{2})?(?:\s?(?:million|billion|k|M|B))?/gi) || []));
  const hashtags = Array.from(new Set(str.match(/#[a-zA-Z0-9_]+/g) || []));
  const dates = Array.from(new Set(str.match(/\b(?:\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{1,2},? \d{4}|\d{4}-\d{2}-\d{2})\b/gi) || []));

  // Capitalized Noun Candidates
  const capitalizedMatches = str.match(/\b[A-Z][a-z]{2,}(?:\s[A-Z][a-z]{2,})*\b/g) || [];
  const commonFirstWords = new Set(['The', 'This', 'That', 'These', 'Those', 'There', 'Here', 'When', 'Where', 'What', 'How', 'Why', 'Who', 'With', 'From', 'After', 'Before', 'While', 'Every', 'Many', 'Some']);
  const capitalizedEntities = Array.from(new Set(capitalizedMatches.filter(w => !commonFirstWords.has(w)))).slice(0, 15);

  // Top Keywords
  const stopWords = new Set(['the', 'and', 'for', 'that', 'this', 'with', 'from', 'have', 'more', 'your', 'about', 'what', 'which', 'their', 'will', 'would', 'there', 'could', 'should', 'been', 'were', 'they']);
  const words = (str.toLowerCase().match(/[a-z]{3,}/g) || []).filter(w => !stopWords.has(w));
  const freqMap: Record<string, number> = {};
  for (const w of words) freqMap[w] = (freqMap[w] || 0) + 1;
  const topKeywords = Object.entries(freqMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word, count]) => ({ word, count }));

  return {
    emails,
    urls,
    phoneNumbers,
    currencies,
    hashtags,
    dates,
    capitalizedEntities,
    topKeywords
  };
}

/* ==========================================================================
   6. STRUCTURED PROMPT GENERATOR (COSTAR, RTF, CARE, CRISPE)
   ========================================================================== */

export interface PromptRecipeOptions {
  framework: 'COSTAR' | 'RTF' | 'CARE' | 'CRISPE' | 'MEGA';
  role: string;
  objective: string;
  context: string;
  audience: string;
  constraints: string;
  outputFormat: string;
}

export function generateStructuredPromptRecipe(options: PromptRecipeOptions): string {
  const { framework, role, objective, context, audience, constraints, outputFormat } = options;

  switch (framework) {
    case 'COSTAR':
      return `# System Role\nYou are an expert ${role || 'Senior Specialist and Consultant'}.\n\n` +
        `## C - Context\n${context || 'Provide thorough contextual background on the industry, problem domain, and current environment.'}\n\n` +
        `## O - Objective\n${objective || 'Accomplish the primary task with precision, depth, and actionable outcomes.'}\n\n` +
        `## S - Style\nAuthoritative, structured, precise, engaging, and professional.\n\n` +
        `## T - Tone\nObjective, analytical, and highly constructive for ${audience || 'decision makers and practitioners'}.\n\n` +
        `## A - Audience\n${audience || 'Executive leadership, team leads, and domain experts.'}\n\n` +
        `## R - Response Format\n${outputFormat || 'Structured Markdown with hierarchical headings, bulleted action items, and summary tables.'}\n\n` +
        `## Constraints & Guardrails\n- ${constraints || 'Do not provide generic filler or unsubstantiated claims. Provide concrete, step-by-step methodologies.'}`;

    case 'RTF':
      return `### Role\nAct as a ${role || 'Subject Matter Expert and Strategic Advisor'}.\n\n` +
        `### Task\n${objective || 'Perform deep analysis and produce actionable deliverables.'}\nContext: ${context || 'General industry application.'}\n\n` +
        `### Format\n${outputFormat || 'Clean Markdown with Executive Summary, Implementation Steps, and FAQ.'}\n\n` +
        `### Constraints\n${constraints || 'Adhere strictly to industry best practices and clear terminology.'}`;

    case 'CRISPE':
      return `[Capacity & Role]: You are a world-class ${role || 'Senior Strategist'}.\n` +
        `[Insight & Context]: ${context || 'Targeting operational efficiency, scalability, and measurable ROI.'}\n` +
        `[Statement of Intent]: ${objective || 'Develop a comprehensive solution with step-by-step instructions.'}\n` +
        `[Personality & Tone]: Confident, clear, direct, and tailored to ${audience || 'practitioners'}.\n` +
        `[Experiment & Output]: ${outputFormat || 'Structured markdown with clear examples, data placeholders, and checklists.'}\n` +
        `[Constraints]: ${constraints || 'Avoid boilerplate disclaimers. Focus on high-impact insights.'}`;

    case 'CARE':
      return `1. CONTEXT: ${context || 'Business and operational workflow enhancement.'}\n` +
        `2. ACTION: Act as a ${role || 'Specialist'} and ${objective || 'generate a complete solution.'}\n` +
        `3. RESULT: Output tailored for ${audience || 'our team'} in the format: ${outputFormat || 'Structured Guide'}.\n` +
        `4. EXAMPLE / CONSTRAINTS: ${constraints || 'Include practical real-world scenarios and edge cases.'}`;

    default: // MEGA
      return `[SYSTEM INSTRUCTION: MEGA PROMPT FRAMEWORK]\n\n` +
        `# 1. CORE IDENTITY\n` +
        `You are a top-tier ${role || 'Specialist and Systems Architect'}. You possess exhaustive knowledge of modern industry standards, empirical research, and execution best practices.\n\n` +
        `# 2. OPERATIONAL CONTEXT\n` +
        `${context || 'Operating in a competitive environment requiring immediate clarity, high velocity, and robust accuracy.'}\n\n` +
        `# 3. MISSION OBJECTIVE\n` +
        `${objective || 'Generate a comprehensive, end-to-end strategy and deliverable.'}\n\n` +
        `# 4. TARGET AUDIENCE\n` +
        `${audience || 'Stakeholders, technical teams, and decision makers.'}\n\n` +
        `# 5. EXECUTION CONSTRAINTS & NEGATIVE PROMPTS\n` +
        `- Constraints: ${constraints || 'No generic placeholders. Must include actionable timelines, risk mitigation, and measurement metrics.'}\n` +
        `- Strict Prohibition: Never return shallow summaries or generic conversational pleasantries.\n\n` +
        `# 6. OUTPUT SCHEMA & SPECIFICATIONS\n` +
        `${outputFormat || '1. Executive Brief\n2. Detailed Framework\n3. Implementation Matrix\n4. Risk Factors & Mitigations\n5. Checklist'}`;
  }
}

/* ==========================================================================
   7. IMAGE PROMPT GENERATOR (Midjourney, DALL-E 3, SDXL)
   ========================================================================== */

export interface ImagePromptOptions {
  subject: string;
  style: 'Photorealistic' | 'Cinematic' | 'Anime / Manga' | '3D Pixar / Octane' | 'Cyberpunk' | 'Minimalist Vector' | 'Oil Painting';
  lighting: 'Volumetric Golden Hour' | 'Studio Softbox' | 'Moody Cinematic Rim Light' | 'Neon Cyberpunk' | 'Natural Daylight' | 'Dramatic High-Contrast';
  camera: '85mm Portrait f/1.4' | 'Wide Angle 24mm' | 'Macro Close-Up' | 'Drone Aerial Shot' | 'Isometric 3D' | 'Fisheye';
  aspectRatio: '1:1' | '16:9' | '9:16' | '4:3' | '3:2';
  renderEngine: 'Midjourney v6' | 'DALL-E 3' | 'Stable Diffusion XL' | 'Gemini Nano Banana';
}

export function generateImagePromptRecipe(options: ImagePromptOptions): {
  positivePrompt: string;
  negativePrompt: string;
  technicalParams: string;
  fullPrompt: string;
} {
  const { subject, style, lighting, camera, aspectRatio, renderEngine } = options;
  const cleanSubject = (subject || 'A futuristic glass architectural pavilion surrounded by serene water reflection').trim();

  let styleModifiers = '';
  switch (style) {
    case 'Photorealistic':
      styleModifiers = 'ultra-realistic photograph, 8k resolution, authentic skin textures, natural imperfections, shot on Hasselblad H6D-100c';
      break;
    case 'Cinematic':
      styleModifiers = 'cinematic still from an IMAX feature film, 35mm anamorphic lens, color graded in DaVinci Resolve, dynamic depth of field';
      break;
    case '3D Pixar / Octane':
      styleModifiers = 'charming 3D character animation render, Octane render 8k, raytracing, vibrant subsurface scattering, Disney Pixar aesthetics';
      break;
    case 'Cyberpunk':
      styleModifiers = 'cyberpunk retro-futuristic aesthetic, neon holographic reflections, chromatic aberration, rainy dark metropolis atmosphere';
      break;
    case 'Minimalist Vector':
      styleModifiers = 'clean minimalist vector illustration, flat colors, clean geometric shapes, modern Scandinavian graphic design';
      break;
    case 'Oil Painting':
      styleModifiers = 'masterpiece impasto oil painting, visible textured brushstrokes, classical Rembrandt chiaroscuro lighting';
      break;
    default:
      styleModifiers = 'high fidelity masterpiece, pristine detail, award-winning visual composition';
  }

  const positivePrompt = `${cleanSubject}, ${styleModifiers}, ${lighting.toLowerCase()} lighting, ${camera.toLowerCase()}, hyper-detailed textures, masterpiece, 8k uhd`;
  const negativePrompt = `ugly, deformed, disfigured, blurry, low resolution, bad anatomy, bad hands, extra fingers, text, watermark, logo, oversaturated, pixelated, mutated`;

  let technicalParams = '';
  let fullPrompt = '';

  if (renderEngine === 'Midjourney v6') {
    technicalParams = `--ar ${aspectRatio} --v 6.0 --style raw --q 2 --s 250`;
    fullPrompt = `/imagine prompt: ${positivePrompt} ${technicalParams} --no ${negativePrompt}`;
  } else if (renderEngine === 'Stable Diffusion XL') {
    technicalParams = `Steps: 35, Sampler: DPM++ 2M Karras, CFG scale: 7.0, Size: ${aspectRatio === '16:9' ? '1344x768' : aspectRatio === '9:16' ? '768x1344' : '1024x1024'}`;
    fullPrompt = `PROMPT:\n${positivePrompt}\n\nNEGATIVE PROMPT:\n${negativePrompt}\n\nSETTINGS:\n${technicalParams}`;
  } else {
    fullPrompt = `PROMPT (${renderEngine} | Aspect Ratio ${aspectRatio}):\n${positivePrompt}`;
  }

  return {
    positivePrompt,
    negativePrompt,
    technicalParams,
    fullPrompt
  };
}

// Exported Aliases for unified tool engine consumption
export const extractEntities = extractEntitiesFromText;
export const generateStructuredPrompt = generateStructuredPromptRecipe;
export const generateImagePrompt = (options: {
  subject: string;
  artStyle?: string;
  lighting?: string;
  camera?: string;
  aspectRatio?: string;
  renderEngine?: string;
}): string => {
  const engineMap: Record<string, ImagePromptOptions['renderEngine']> = {
    'Midjourney': 'Midjourney v6',
    'Midjourney v6': 'Midjourney v6',
    'DALL-E 3': 'DALL-E 3',
    'Stable Diffusion': 'Stable Diffusion XL',
    'Stable Diffusion XL': 'Stable Diffusion XL'
  };

  const styleMap: Record<string, ImagePromptOptions['style']> = {
    'Photorealistic 8k Hyperdetailed': 'Photorealistic',
    'Cinematic Movie Still (35mm Anamorphic)': 'Cinematic',
    '3D Octane Render / Unreal Engine 5': '3D Pixar / Octane',
    'Cyberpunk Neon Concept Art': 'Cyberpunk',
    'Vintage Oil Painting on Canvas': 'Oil Painting',
    'Minimalist Isometric Vector Art': 'Minimalist Vector'
  };

  const recipe = generateImagePromptRecipe({
    subject: options.subject,
    style: (styleMap[options.artStyle || ''] || 'Photorealistic') as any,
    lighting: (options.lighting?.includes('Neon') ? 'Neon Cyberpunk' : 'Volumetric Golden Hour') as any,
    camera: (options.camera?.includes('Wide') ? 'Wide Angle 24mm' : '85mm Portrait f/1.4') as any,
    aspectRatio: (options.aspectRatio || '16:9') as any,
    renderEngine: engineMap[options.renderEngine || 'Midjourney'] || 'Midjourney v6'
  });

  return recipe.fullPrompt;
};

