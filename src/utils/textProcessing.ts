/**
 * Comprehensive Text Processing & Analysis Utilities
 * High-performance, client-side, zero-latency algorithms
 */

import * as Diff from 'diff';

export interface TextStatistics {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  lines: number;
  nonEmptyLines: number;
  sentences: number;
  paragraphs: number;
  syllables: number;
  complexWords: number; // 3+ syllables
  letters: number;
  digits: number;
  whitespaceChars: number;
  punctuationChars: number;
  uppercaseChars: number;
  lowercaseChars: number;
  vowels: number;
  consonants: number;
  utf8Bytes: number;
  utf16Bytes: number;
  readingTimeMin: number;
  speakingTimeMin: number;
  fleschReadingEase: number;
  fleschKincaidGrade: number;
  gunningFogIndex: number;
  colemanLiauIndex: number;
  automatedReadabilityIndex: number;
  lexicalDiversityPercent: number;
  uniqueWordsCount: number;
  avgSentenceLength: number;
  avgWordLength: number;
  avgSyllablesPerWord: number;
  keywords: Array<{ word: string; count: number; percentage: string }>;
  twoWordPhrases: Array<{ phrase: string; count: number; percentage: string }>;
  threeWordPhrases: Array<{ phrase: string; count: number; percentage: string }>;
  sentenceList: Array<{ text: string; wordCount: number; isLong: boolean }>;
  paragraphList: Array<{ text: string; wordCount: number; sentenceCount: number }>;
}

export const COMMON_STOP_WORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'aren\'t',
  'as', 'at', 'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 'can',
  'can\'t', 'cannot', 'could', 'couldn\'t', 'did', 'didn\'t', 'do', 'does', 'doesn\'t', 'doing', 'don\'t',
  'down', 'during', 'each', 'few', 'for', 'from', 'further', 'had', 'hadn\'t', 'has', 'hasn\'t', 'have',
  'haven\'t', 'having', 'he', 'he\'d', 'he\'ll', 'he\'s', 'her', 'here', 'here\'s', 'hers', 'herself', 'him',
  'himself', 'his', 'how', 'how\'s', 'i', 'i\'d', 'i\'ll', 'i\'m', 'i\'ve', 'if', 'in', 'into', 'is', 'isn\'t',
  'it', 'it\'s', 'its', 'itself', 'let\'s', 'me', 'more', 'most', 'mustn\'t', 'my', 'myself', 'no', 'nor',
  'not', 'of', 'off', 'on', 'once', 'only', 'or', 'other', 'ought', 'our', 'ours', 'ourselves', 'out', 'over',
  'own', 'same', 'shan\'t', 'she', 'she\'d', 'she\'ll', 'she\'s', 'should', 'shouldn\'t', 'so', 'some', 'such',
  'than', 'that', 'that\'s', 'the', 'their', 'theirs', 'them', 'themselves', 'then', 'there', 'there\'s', 'these',
  'they', 'they\'d', 'they\'ll', 'they\'re', 'they\'ve', 'this', 'those', 'through', 'to', 'too', 'under',
  'until', 'up', 'very', 'was', 'wasn\'t', 'we', 'we\'d', 'we\'ll', 'we\'re', 'we\'ve', 'were', 'weren\'t',
  'what', 'what\'s', 'when', 'when\'s', 'where', 'where\'s', 'which', 'while', 'who', 'who\'s', 'whom', 'why',
  'why\'s', 'with', 'won\'t', 'would', 'wouldn\'t', 'you', 'you\'d', 'you\'ll', 'you\'re', 'you\'ve', 'your',
  'yours', 'yourself', 'yourselves'
]);

/**
 * Accurately count syllables in an English word
 */
export function countSyllablesInWord(rawWord: string): number {
  let word = rawWord.toLowerCase().replace(/[^a-z]/g, '');
  if (!word) return 0;
  if (word.length <= 3) return 1;

  word = word.replace(/(?:[^laeiouy]|ed|es|e)$/, '');
  word = word.replace(/^y/, '');
  const syllableMatches = word.match(/[aeiouy]{1,2}/g);
  return syllableMatches ? Math.max(1, syllableMatches.length) : 1;
}

/**
 * Comprehensive real-time statistical analyzer
 */
export function analyzeTextStats(text: string, customReadingWpm = 220, customSpeakingWpm = 140): TextStatistics {
  const trimmed = text.trim();
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s+/g, '').length;
  
  // Lines
  const rawLines = text.split(/\r?\n/);
  const lines = text ? rawLines.length : 0;
  const nonEmptyLines = text ? rawLines.filter((l) => l.trim().length > 0).length : 0;

  // Words array
  const wordsArray = trimmed ? trimmed.match(/\b[A-Za-z0-9'-]+\b/g) || [] : [];
  const words = wordsArray.length;

  // Letters, digits, whitespace, punctuation
  let letters = 0;
  let digits = 0;
  let whitespaceChars = 0;
  let punctuationChars = 0;
  let uppercaseChars = 0;
  let lowercaseChars = 0;
  let vowels = 0;
  let consonants = 0;

  const vowelSet = new Set(['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']);

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (/\s/.test(char)) {
      whitespaceChars++;
    } else if (/[0-9]/.test(char)) {
      digits++;
    } else if (/[a-zA-Z]/.test(char)) {
      letters++;
      if (/[A-Z]/.test(char)) uppercaseChars++;
      if (/[a-z]/.test(char)) lowercaseChars++;
      if (vowelSet.has(char)) {
        vowels++;
      } else {
        consonants++;
      }
    } else if (/[.,\/#!$%\^&\*;:{}=\-_`~()?"'\[\]\\<>@+|]/.test(char)) {
      punctuationChars++;
    }
  }

  // Bytes estimation
  const utf8Bytes = new TextEncoder().encode(text).length;
  const utf16Bytes = text.length * 2;

  // Paragraphs
  const rawParagraphs = text.split(/\n\s*\n/).filter((p) => p.trim().length > 0);
  const paragraphs = rawParagraphs.length || (trimmed ? 1 : 0);

  // Sentences
  const rawSentenceMatches = trimmed.match(/[^.!?]+[.!?]+(\s+|$)|[^.!?]+$/g) || [];
  const sentenceList: Array<{ text: string; wordCount: number; isLong: boolean }> = [];

  rawSentenceMatches.forEach((s) => {
    const cleanS = s.trim();
    if (cleanS) {
      const sWords = cleanS.match(/\b[A-Za-z0-9'-]+\b/g) || [];
      sentenceList.push({
        text: cleanS,
        wordCount: sWords.length,
        isLong: sWords.length >= 25,
      });
    }
  });

  const sentences = sentenceList.length || (trimmed ? 1 : 0);

  // Paragraph structure
  const paragraphList: Array<{ text: string; wordCount: number; sentenceCount: number }> = [];
  rawParagraphs.forEach((p) => {
    const pClean = p.trim();
    if (pClean) {
      const pWords = (pClean.match(/\b[A-Za-z0-9'-]+\b/g) || []).length;
      const pSentences = (pClean.match(/[^.!?]+[.!?]+(\s+|$)|[^.!?]+$/g) || []).length;
      paragraphList.push({
        text: pClean,
        wordCount: pWords,
        sentenceCount: Math.max(1, pSentences),
      });
    }
  });

  // Syllables and complex words
  let totalSyllables = 0;
  let complexWords = 0;
  const uniqueWordsSet = new Set<string>();

  wordsArray.forEach((w) => {
    const cleanW = w.toLowerCase();
    uniqueWordsSet.add(cleanW);
    const syl = countSyllablesInWord(cleanW);
    totalSyllables += syl;
    if (syl >= 3) {
      complexWords++;
    }
  });

  const uniqueWordsCount = uniqueWordsSet.size;
  const lexicalDiversityPercent = words > 0 ? +((uniqueWordsCount / words) * 100).toFixed(1) : 0;
  const avgSentenceLength = sentences > 0 ? +(words / sentences).toFixed(1) : 0;
  const avgWordLength = words > 0 ? +(letters / words).toFixed(1) : 0;
  const avgSyllablesPerWord = words > 0 ? +(totalSyllables / words).toFixed(2) : 0;

  // Readability Formulas
  // 1. Flesch Reading Ease
  // 206.835 - 1.015 * (words/sentences) - 84.6 * (syllables/words)
  let fleschReadingEase = 0;
  if (words > 0 && sentences > 0) {
    const fre = 206.835 - 1.015 * (words / sentences) - 84.6 * (totalSyllables / words);
    fleschReadingEase = +Math.max(0, Math.min(100, fre)).toFixed(1);
  }

  // 2. Flesch-Kincaid Grade Level
  // 0.39 * (words/sentences) + 11.8 * (syllables/words) - 15.59
  let fleschKincaidGrade = 0;
  if (words > 0 && sentences > 0) {
    const fkg = 0.39 * (words / sentences) + 11.8 * (totalSyllables / words) - 15.59;
    fleschKincaidGrade = +Math.max(0, fkg).toFixed(1);
  }

  // 3. Gunning Fog Index
  // 0.4 * ((words/sentences) + 100 * (complexWords / words))
  let gunningFogIndex = 0;
  if (words > 0 && sentences > 0) {
    const gfi = 0.4 * ((words / sentences) + 100 * (complexWords / words));
    gunningFogIndex = +Math.max(0, gfi).toFixed(1);
  }

  // 4. Coleman-Liau Index
  // 0.0588 * L - 0.296 * S - 15.8
  // L = avg letters per 100 words, S = avg sentences per 100 words
  let colemanLiauIndex = 0;
  if (words > 0) {
    const L = (letters / words) * 100;
    const S = (sentences / words) * 100;
    const cli = 0.0588 * L - 0.296 * S - 15.8;
    colemanLiauIndex = +Math.max(0, cli).toFixed(1);
  }

  // 5. Automated Readability Index (ARI)
  // 4.71 * (characters / words) + 0.5 * (words / sentences) - 21.43
  let automatedReadabilityIndex = 0;
  if (words > 0 && sentences > 0) {
    const ari = 4.71 * (charactersNoSpaces / words) + 0.5 * (words / sentences) - 21.43;
    automatedReadabilityIndex = +Math.max(0, ari).toFixed(1);
  }

  // Reading & Speaking times
  const readingTimeMin = +(words / Math.max(1, customReadingWpm)).toFixed(2);
  const speakingTimeMin = +(words / Math.max(1, customSpeakingWpm)).toFixed(2);

  // Keyword Frequency Analysis (1-Word)
  const singleWordFreq: Record<string, number> = {};
  wordsArray.forEach((w) => {
    const lower = w.toLowerCase();
    if (lower.length >= 2 && !COMMON_STOP_WORDS.has(lower)) {
      singleWordFreq[lower] = (singleWordFreq[lower] || 0) + 1;
    }
  });

  const keywords = Object.entries(singleWordFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word, count]) => ({
      word,
      count,
      percentage: ((count / Math.max(1, words)) * 100).toFixed(1),
    }));

  // 2-Word Phrases
  const twoWordFreq: Record<string, number> = {};
  for (let i = 0; i < wordsArray.length - 1; i++) {
    const w1 = wordsArray[i].toLowerCase();
    const w2 = wordsArray[i + 1].toLowerCase();
    if (!COMMON_STOP_WORDS.has(w1) || !COMMON_STOP_WORDS.has(w2)) {
      const phrase = `${w1} ${w2}`;
      twoWordFreq[phrase] = (twoWordFreq[phrase] || 0) + 1;
    }
  }

  const twoWordPhrases = Object.entries(twoWordFreq)
    .filter(([_, count]) => count > 1)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([phrase, count]) => ({
      phrase,
      count,
      percentage: ((count / Math.max(1, words - 1)) * 100).toFixed(1),
    }));

  // 3-Word Phrases
  const threeWordFreq: Record<string, number> = {};
  for (let i = 0; i < wordsArray.length - 2; i++) {
    const w1 = wordsArray[i].toLowerCase();
    const w2 = wordsArray[i + 1].toLowerCase();
    const w3 = wordsArray[i + 2].toLowerCase();
    const phrase = `${w1} ${w2} ${w3}`;
    threeWordFreq[phrase] = (threeWordFreq[phrase] || 0) + 1;
  }

  const threeWordPhrases = Object.entries(threeWordFreq)
    .filter(([_, count]) => count > 1)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([phrase, count]) => ({
      phrase,
      count,
      percentage: ((count / Math.max(1, words - 2)) * 100).toFixed(1),
    }));

  return {
    words,
    characters,
    charactersNoSpaces,
    lines,
    nonEmptyLines,
    sentences,
    paragraphs,
    syllables: totalSyllables,
    complexWords,
    letters,
    digits,
    whitespaceChars,
    punctuationChars,
    uppercaseChars,
    lowercaseChars,
    vowels,
    consonants,
    utf8Bytes,
    utf16Bytes,
    readingTimeMin,
    speakingTimeMin,
    fleschReadingEase,
    fleschKincaidGrade,
    gunningFogIndex,
    colemanLiauIndex,
    automatedReadabilityIndex,
    lexicalDiversityPercent,
    uniqueWordsCount,
    avgSentenceLength,
    avgWordLength,
    avgSyllablesPerWord,
    keywords,
    twoWordPhrases,
    threeWordPhrases,
    sentenceList,
    paragraphList,
  };
}

/**
 * Transform text into various case formats
 */
export function convertTextCase(text: string, format: string): string {
  if (!text) return '';

  switch (format) {
    case 'uppercase':
      return text.toUpperCase();

    case 'lowercase':
      return text.toLowerCase();

    case 'titlecase': {
      // Smart APA / Chicago style: lowercase minor words unless first word
      const minorWords = new Set([
        'a', 'an', 'the', 'and', 'but', 'for', 'at', 'by', 'to', 'in', 'of', 'on', 'with', 'or', 'nor', 'as', 'is'
      ]);
      return text.replace(/\w\S*/g, (word, index) => {
        const lower = word.toLowerCase();
        if (index > 0 && minorWords.has(lower)) {
          return lower;
        }
        return word.charAt(0).toUpperCase() + word.substring(1).toLowerCase();
      });
    }

    case 'sentencecase': {
      // Capitalize first letter of every sentence
      return text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
    }

    case 'capitalized': {
      // Every single word starts with uppercase
      return text.replace(/\b\w/g, (c) => c.toUpperCase());
    }

    case 'camelcase': {
      return text
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase())
        .replace(/^[A-Z]/, (c) => c.toLowerCase());
    }

    case 'pascalcase': {
      return text
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase())
        .replace(/^[a-z]/, (c) => c.toUpperCase());
    }

    case 'snakecase': {
      return text
        .replace(/[^\w\s]/g, '')
        .trim()
        .split(/\s+/)
        .map((w) => w.toLowerCase())
        .join('_');
    }

    case 'constantcase':
    case 'screaming_snakecase': {
      return text
        .replace(/[^\w\s]/g, '')
        .trim()
        .split(/\s+/)
        .map((w) => w.toUpperCase())
        .join('_');
    }

    case 'kebabcase': {
      return text
        .replace(/[^\w\s]/g, '')
        .trim()
        .split(/\s+/)
        .map((w) => w.toLowerCase())
        .join('-');
    }

    case 'dotcase': {
      return text
        .replace(/[^\w\s]/g, '')
        .trim()
        .split(/\s+/)
        .map((w) => w.toLowerCase())
        .join('.');
    }

    case 'pathcase': {
      return text
        .replace(/[^\w\s]/g, '')
        .trim()
        .split(/\s+/)
        .map((w) => w.toLowerCase())
        .join('/');
    }

    case 'headercase': {
      return text
        .replace(/[^\w\s]/g, '')
        .trim()
        .split(/\s+/)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join('-');
    }

    case 'alternatingcase': {
      let uppercase = false;
      return text
        .split('')
        .map((char) => {
          if (/[a-zA-Z]/.test(char)) {
            uppercase = !uppercase;
            return uppercase ? char.toUpperCase() : char.toLowerCase();
          }
          return char;
        })
        .join('');
    }

    case 'inversecase': {
      return text
        .split('')
        .map((char) => (char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase()))
        .join('');
    }

    case 'mockingcase': {
      return text
        .split('')
        .map((char, i) => (i % 2 === 0 ? char.toLowerCase() : char.toUpperCase()))
        .join('');
    }

    default:
      return text;
  }
}

export const convertCase = convertTextCase;
export const calculateComprehensiveStats = analyzeTextStats;

export const CASE_CONVERTER_OPTIONS = [
  { id: 'uppercase', label: 'UPPERCASE', example: 'HELLO WORLD' },
  { id: 'lowercase', label: 'lowercase', example: 'hello world' },
  { id: 'titlecase', label: 'Title Case', example: 'Hello World' },
  { id: 'sentencecase', label: 'Sentence case', example: 'Hello world. How are you?' },
  { id: 'capitalized', label: 'Capitalized Case', example: 'Hello World All Words' },
  { id: 'camelcase', label: 'camelCase', example: 'helloWorld' },
  { id: 'pascalcase', label: 'PascalCase', example: 'HelloWorld' },
  { id: 'snakecase', label: 'snake_case', example: 'hello_world' },
  { id: 'constantcase', label: 'CONSTANT_CASE', example: 'HELLO_WORLD' },
  { id: 'kebabcase', label: 'kebab-case', example: 'hello-world' },
  { id: 'dotcase', label: 'dot.case', example: 'hello.world' },
  { id: 'pathcase', label: 'path/case', example: 'hello/world' },
  { id: 'headercase', label: 'Header-Case', example: 'Hello-World' },
  { id: 'alternatingcase', label: 'aLtErNaTiNg cAsE', example: 'hElLo wOrLd' },
  { id: 'inversecase', label: 'iNVERSE cASE', example: 'hELLO wORLD' },
  { id: 'mockingcase', label: 'mOcKiNg sPoNgEbOb', example: 'hElLo wOrLd' },
];

export function deduplicateText(
  text: string,
  options: {
    scope?: 'lines' | 'words' | 'comma';
    caseSensitive?: boolean;
    trimWhitespace?: boolean;
    removeEmpty?: boolean;
    sortOutput?: boolean;
  } = {}
): string {
  const {
    scope = 'lines',
    caseSensitive = false,
    trimWhitespace = true,
    removeEmpty = true,
    sortOutput = false,
  } = options;

  if (scope === 'comma') {
    const items = text.split(',').map((s) => (trimWhitespace ? s.trim() : s));
    const filtered = removeEmpty ? items.filter(Boolean) : items;
    const seen = new Set<string>();
    const unique: string[] = [];
    filtered.forEach((item) => {
      const key = caseSensitive ? item : item.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(item);
      }
    });
    if (sortOutput) {
      unique.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: caseSensitive ? 'variant' : 'base' }));
    }
    return unique.join(', ');
  }

  if (scope === 'words') {
    const words = text.split(/\s+/);
    const filtered = removeEmpty ? words.filter(Boolean) : words;
    const seen = new Set<string>();
    const unique: string[] = [];
    filtered.forEach((w) => {
      const key = caseSensitive ? w : w.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(w);
      }
    });
    if (sortOutput) {
      unique.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: caseSensitive ? 'variant' : 'base' }));
    }
    return unique.join(' ');
  }

  // Lines scope
  const lines = text.split(/\r?\n/);
  const seen = new Set<string>();
  const uniqueLines: string[] = [];

  lines.forEach((line) => {
    const key = trimWhitespace ? line.trim() : line;
    if (removeEmpty && !key) return;
    const lookupKey = caseSensitive ? key : key.toLowerCase();
    if (!seen.has(lookupKey)) {
      seen.add(lookupKey);
      uniqueLines.push(key);
    }
  });

  if (sortOutput) {
    uniqueLines.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: caseSensitive ? 'variant' : 'base' }));
  }

  return uniqueLines.join('\n');
}

/**
 * Text Cleaning & Whitespace Formatter
 */
export interface WhitespaceOptions {
  collapseSpaces?: boolean;
  trimLines?: boolean;
  trimLineStart?: boolean;
  trimLineEnd?: boolean;
  removeBlankLines?: boolean;
  convertTabsToSpaces?: boolean;
  tabToSpaces?: boolean;
  tabSize?: number;
  normalizeNewlines?: boolean;
}

export function cleanWhitespace(text: string, options: Partial<WhitespaceOptions> = {}): string {
  const opts: WhitespaceOptions = {
    collapseSpaces: options.collapseSpaces ?? true,
    trimLines: options.trimLines ?? false,
    trimLineStart: options.trimLineStart ?? false,
    trimLineEnd: options.trimLineEnd ?? true,
    removeBlankLines: options.removeBlankLines ?? false,
    convertTabsToSpaces: options.convertTabsToSpaces ?? options.tabToSpaces ?? true,
    tabSize: options.tabSize ?? 2,
    normalizeNewlines: options.normalizeNewlines ?? true,
  };

  let result = text;

  // Normalize newlines
  if (opts.normalizeNewlines) {
    result = result.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  }

  // Convert tabs to spaces
  if (opts.convertTabsToSpaces) {
    const spaces = ' '.repeat(opts.tabSize || 2);
    result = result.replace(/\t/g, spaces);
  }

  // Process line by line
  let lines = result.split('\n');

  lines = lines.map((line) => {
    let l = line;
    if (opts.collapseSpaces) {
      // Replace multiple consecutive spaces while keeping single spaces
      l = l.replace(/[ ]{2,}/g, ' ');
    }
    if (opts.trimLines || (opts.trimLineStart && opts.trimLineEnd)) {
      l = l.trim();
    } else if (opts.trimLineStart) {
      l = l.trimStart();
    } else if (opts.trimLineEnd) {
      l = l.trimEnd();
    }
    return l;
  });

  if (opts.removeBlankLines) {
    lines = lines.filter((l) => l.trim().length > 0);
  }

  return lines.join('\n');
}

/**
 * Remove duplicate lines or items
 */
export interface DeduplicateOptions {
  caseSensitive: boolean;
  trimWhitespace: boolean;
  removeEmptyLines: boolean;
  sortAlphabetically: boolean;
}

export function deduplicateLines(
  text: string,
  options: Partial<DeduplicateOptions> = {}
): { result: string; originalCount: number; uniqueCount: number; duplicateCount: number } {
  const opts: DeduplicateOptions = {
    caseSensitive: true,
    trimWhitespace: true,
    removeEmptyLines: true,
    sortAlphabetically: false,
    ...options,
  };

  const rawLines = text.split(/\r?\n/);
  const originalCount = rawLines.length;

  const seen = new Set<string>();
  const uniqueLines: string[] = [];

  rawLines.forEach((line) => {
    let key = opts.trimWhitespace ? line.trim() : line;
    if (opts.removeEmptyLines && !key) return;

    const lookupKey = opts.caseSensitive ? key : key.toLowerCase();

    if (!seen.has(lookupKey)) {
      seen.add(lookupKey);
      uniqueLines.push(key);
    }
  });

  if (opts.sortAlphabetically) {
    uniqueLines.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: opts.caseSensitive ? 'variant' : 'base' }));
  }

  const result = uniqueLines.join('\n');
  const uniqueCount = uniqueLines.length;
  const duplicateCount = originalCount - uniqueCount;

  return { result, originalCount, uniqueCount, duplicateCount };
}

/**
 * Deduplicate words or comma separated lists
 */
export function deduplicateWordsOrList(
  text: string,
  mode: 'words' | 'comma' | 'lines',
  caseSensitive = false
): { result: string; duplicateCount: number } {
  if (mode === 'lines') {
    const res = deduplicateLines(text, { caseSensitive });
    return { result: res.result, duplicateCount: res.duplicateCount };
  }

  if (mode === 'comma') {
    const items = text.split(',').map((s) => s.trim()).filter(Boolean);
    const seen = new Set<string>();
    const unique: string[] = [];
    items.forEach((item) => {
      const key = caseSensitive ? item : item.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(item);
      }
    });
    return { result: unique.join(', '), duplicateCount: items.length - unique.length };
  }

  // Words mode
  const words = text.split(/\s+/).filter(Boolean);
  const seen = new Set<string>();
  const unique: string[] = [];
  words.forEach((w) => {
    const key = caseSensitive ? w : w.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(w);
    }
  });
  return { result: unique.join(' '), duplicateCount: words.length - unique.length };
}

/**
 * Text & Line Sorting
 */
export type SortMode = 'az' | 'za' | 'natural' | 'length-asc' | 'length-desc' | 'numeric-asc' | 'numeric-desc' | 'random';

export function sortTextLines(
  text: string,
  mode: SortMode = 'az',
  options: boolean | { caseSensitive?: boolean; removeDuplicates?: boolean } = false
): string {
  const caseSensitive = typeof options === 'boolean' ? options : (options?.caseSensitive ?? false);
  const removeDuplicates = typeof options === 'object' ? (options?.removeDuplicates ?? false) : false;

  let lines = text.split(/\r?\n/);

  if (removeDuplicates) {
    const seen = new Set<string>();
    lines = lines.filter((l) => {
      const key = caseSensitive ? l : l.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  switch (mode) {
    case 'az':
      return lines
        .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: caseSensitive ? 'variant' : 'base' }))
        .join('\n');

    case 'za':
      return lines
        .sort((a, b) => b.localeCompare(a, undefined, { sensitivity: caseSensitive ? 'variant' : 'base' }))
        .join('\n');

    case 'natural':
      return lines
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: caseSensitive ? 'variant' : 'base' }))
        .join('\n');

    case 'length-asc':
      return lines.sort((a, b) => a.length - b.length || a.localeCompare(b)).join('\n');

    case 'length-desc':
      return lines.sort((a, b) => b.length - a.length || a.localeCompare(b)).join('\n');

    case 'numeric-asc':
      return lines
        .sort((a, b) => {
          const numA = parseFloat(a.replace(/[^0-9.-]/g, '')) || 0;
          const numB = parseFloat(b.replace(/[^0-9.-]/g, '')) || 0;
          return numA - numB;
        })
        .join('\n');

    case 'numeric-desc':
      return lines
        .sort((a, b) => {
          const numA = parseFloat(a.replace(/[^0-9.-]/g, '')) || 0;
          const numB = parseFloat(b.replace(/[^0-9.-]/g, '')) || 0;
          return numB - numA;
        })
        .join('\n');

    case 'random': {
      const shuffled = [...lines];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled.join('\n');
    }

    default:
      return text;
  }
}

/**
 * Numbered List & Prefix/Suffix Formatter
 */
export function formatNumberedList(
  text: string,
  style: 'numbers' | 'parentheses' | 'brackets' | 'roman' | 'alpha' | 'bullet' | 'dash' | 'arrow' | 'custom',
  options: { startIndex?: number; prefix?: string; suffix?: string; skipEmptyLines?: boolean } = {}
): string {
  const { startIndex = 1, prefix = '', suffix = '', skipEmptyLines = true } = options;
  const lines = text.split(/\r?\n/);

  const toRoman = (num: number): string => {
    const lookup: Record<string, number> = {
      M: 1000, CM: 900, D: 500, CD: 400, C: 100, XC: 90, L: 50, XL: 40, X: 10, IX: 9, V: 5, IV: 4, I: 1
    };
    let roman = '';
    let n = num;
    for (const i in lookup) {
      while (n >= lookup[i]) {
        roman += i;
        n -= lookup[i];
      }
    }
    return roman || 'I';
  };

  const toAlpha = (num: number): string => {
    let s = '';
    let n = num - 1;
    while (n >= 0) {
      s = String.fromCharCode((n % 26) + 65) + s;
      n = Math.floor(n / 26) - 1;
    }
    return s || 'A';
  };

  let counter = startIndex;
  const resultLines: string[] = [];

  lines.forEach((line) => {
    // Strip existing prefix if any
    const cleanLine = line.replace(/^(\d+[\.\)]|\[\d+\]|[IVXLCDM]+[\.\)]|[A-Z][\.\)]|[•\-\*\>])\s*/i, '');

    if (skipEmptyLines && !cleanLine.trim()) {
      resultLines.push(line);
      return;
    }

    let marker = '';
    switch (style) {
      case 'numbers':
        marker = `${counter}. `;
        break;
      case 'parentheses':
        marker = `${counter}) `;
        break;
      case 'brackets':
        marker = `[${counter}] `;
        break;
      case 'roman':
        marker = `${toRoman(counter)}. `;
        break;
      case 'alpha':
        marker = `${toAlpha(counter)}. `;
        break;
      case 'bullet':
        marker = '• ';
        break;
      case 'dash':
        marker = '- ';
        break;
      case 'arrow':
        marker = '→ ';
        break;
      case 'custom':
        marker = `${prefix}${counter}${suffix} `;
        break;
      default:
        marker = `${counter}. `;
    }

    resultLines.push(`${marker}${cleanLine}`);
    counter++;
  });

  return resultLines.join('\n');
}

/**
 * Text Diff using Myers diff
 */
export interface DiffChange {
  value: string;
  added?: boolean;
  removed?: boolean;
  count?: number;
}

export function computeTextDiff(
  originalText: string,
  modifiedText: string,
  granularity: 'lines' | 'words' | 'chars' = 'lines'
): {
  changes: DiffChange[];
  addedCount: number;
  removedCount: number;
  unchangedCount: number;
  similarityPercent: number;
} {
  let changes: DiffChange[] = [];

  if (granularity === 'chars') {
    changes = Diff.diffChars(originalText, modifiedText);
  } else if (granularity === 'words') {
    changes = Diff.diffWordsWithSpace(originalText, modifiedText);
  } else {
    changes = Diff.diffLines(originalText, modifiedText);
  }

  let addedCount = 0;
  let removedCount = 0;
  let unchangedCount = 0;
  let totalLength = 0;
  let matchingLength = 0;

  changes.forEach((c) => {
    const len = c.value.length;
    totalLength += len;
    if (c.added) {
      addedCount++;
    } else if (c.removed) {
      removedCount++;
    } else {
      unchangedCount++;
      matchingLength += len * 2; // matches both sides
    }
  });

  const totalPossible = originalText.length + modifiedText.length;
  const similarityPercent = totalPossible > 0 ? +((matchingLength / totalPossible) * 100).toFixed(1) : 100;

  return {
    changes,
    addedCount,
    removedCount,
    unchangedCount,
    similarityPercent,
  };
}

/**
 * Reverse Text Modes
 */
export function reverseTextContent(text: string, mode: 'chars' | 'words' | 'lines' | 'upsidedown' | 'mirror'): string {
  if (!text) return '';

  switch (mode) {
    case 'chars':
      return Array.from(text).reverse().join('');

    case 'words':
      return text
        .split('\n')
        .map((line) => line.split(/\s+/).reverse().join(' '))
        .join('\n');

    case 'lines':
      return text.split('\n').reverse().join('\n');

    case 'upsidedown': {
      const upsideDownMap: Record<string, string> = {
        a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ', j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ',
        n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z',
        A: '∀', B: '𐐒', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: '⅁', H: 'H', I: 'I', J: 'ſ', K: 'ʞ', L: '˥', M: 'W',
        N: 'N', O: 'O', P: 'Ԁ', Q: 'Ό', R: 'ᴚ', S: 'S', T: '⊥', U: '∩', V: 'Λ', W: 'M', X: 'X', Y: '⅄', Z: 'Z',
        '0': '0', '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6',
        ',': "'", '.': '˙', '?': '¿', '!': '¡', '"': '„', "'": ',', '`': ',', '(': ')', ')': '(', '[': ']', ']': '[',
        '{': '}', '}': '{', '<': '>', '>': '<', '&': '⅋', '_': '‾'
      };
      return Array.from(text)
        .reverse()
        .map((c) => upsideDownMap[c] || c)
        .join('');
    }

    case 'mirror': {
      const mirrorMap: Record<string, string> = {
        a: 'ɒ', b: 'd', c: 'ɔ', d: 'b', e: 'ɘ', f: 'ʇ', g: 'ǫ', h: 'ʜ', i: 'i', j: 'ꞁ', k: 'ʞ', l: 'l', m: 'm',
        n: 'n', o: 'o', p: 'q', q: 'p', r: 'ɿ', s: 'ƨ', t: 'ƚ', u: 'u', v: 'v', w: 'w', x: 'x', y: 'ʏ', z: 'z',
        A: 'A', B: 'ᙠ', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'ꟻ', G: 'Ꭾ', H: 'H', I: 'I', J: 'Ⴑ', K: '⋊', L: '⅃', M: 'M',
        N: 'И', O: 'O', P: 'ꟼ', Q: 'Ọ', R: 'Я', S: 'Ƨ', T: 'T', U: 'U', V: 'V', W: 'W', X: 'X', Y: 'Y', Z: 'Ƶ'
      };
      return Array.from(text)
        .reverse()
        .map((c) => mirrorMap[c] || c)
        .join('');
    }

    default:
      return text;
  }
}

/**
 * Text Extractor from HTML (DOMParser sanitized)
 */
export function extractTextFromHtml(html: string): string {
  if (!html) return '';

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    // Remove scripts, styles, iframes, nav, footer
    const unwanted = doc.querySelectorAll('script, style, noscript, iframe, svg, head');
    unwanted.forEach((el) => el.remove());

    // Replace block elements with line breaks
    const blocks = doc.querySelectorAll('p, div, h1, h2, h3, h4, h5, h6, li, tr, br, blockquote');
    blocks.forEach((el) => {
      el.after(document.createTextNode('\n'));
    });

    const cleanText = doc.body.textContent || '';
    return cleanText
      .replace(/\r\n/g, '\n')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  } catch (e) {
    // Fallback regex if DOMParser fails
    return html
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s{2,}/g, ' ')
      .trim();
  }
}

/**
 * 20+ Unicode Aesthetic & Fancy Font Styles
 */
export const UNICODE_FONTS = [
  { id: 'bold-serif', name: 'Bold Serif', preview: '𝐓𝐞𝐱𝐭' },
  { id: 'bold-sans', name: 'Bold Sans', preview: '𝗧𝗲𝘅𝘁' },
  { id: 'italic-serif', name: 'Italic Serif', preview: '𝑇𝑒𝑥𝑡' },
  { id: 'italic-sans', name: 'Italic Sans', preview: '𝘛𝘦𝘹𝘵' },
  { id: 'bold-italic-serif', name: 'Bold Italic Serif', preview: '𝑻𝒆𝒙𝒕' },
  { id: 'bold-italic-sans', name: 'Bold Italic Sans', preview: '𝙏𝙚𝙭𝙩' },
  { id: 'script', name: 'Script / Cursive', preview: '𝒯𝑒𝓍𝓉' },
  { id: 'bold-script', name: 'Bold Script', preview: '𝓣𝓮𝔁𝓽' },
  { id: 'fraktur', name: 'Fraktur / Gothic', preview: '𝔗𝔢𝔵𝔱' },
  { id: 'bold-fraktur', name: 'Bold Gothic', preview: '𝕿𝖊𝖝𝖙' },
  { id: 'double-struck', name: 'Double-Struck / Blackboard', preview: '𝕋𝕖𝕩𝕥' },
  { id: 'monospace', name: 'Monospace', preview: '𝚃𝚎𝚡𝚝' },
  { id: 'circled', name: 'Circled / Bubble', preview: 'Ⓣⓔⓧⓣ' },
  { id: 'filled-circle', name: 'Filled Circle', preview: '🅣🅔🅧🅣' },
  { id: 'squared', name: 'Squared', preview: '🅃🄴🅇🅃' },
  { id: 'filled-squared', name: 'Filled Squared', preview: '🆃🅴🆇🆃' },
  { id: 'small-caps', name: 'Small Caps', preview: 'ᴛᴇxᴛ' },
  { id: 'strikethrough', name: 'Strikethrough', preview: 't̶e̶x̶t̶' },
  { id: 'underline', name: 'Underline', preview: 't̲e̲x̲t̲' },
  { id: 'double-underline', name: 'Double Underline', preview: 't̳e̳x̳t̳' },
  { id: 'wavy-underline', name: 'Wavy Underline', preview: 't̰ḛx̰t̰' },
  { id: 'upside-down', name: 'Upside Down', preview: 'ʇxǝʇ' },
];

export function convertToUnicodeFont(text: string, fontId: string): string {
  if (!text) return '';

  const charMaps: Record<string, { upper: string; lower: string; digits?: string }> = {
    'bold-serif': {
      upper: '𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙',
      lower: '𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳',
      digits: '𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗',
    },
    'bold-sans': {
      upper: '𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭',
      lower: '𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇',
      digits: '𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵',
    },
    'italic-serif': {
      upper: '𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍',
      lower: '𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧',
    },
    'italic-sans': {
      upper: '𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡',
      lower: '𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻',
    },
    'bold-italic-serif': {
      upper: '𝑨𝑩𝑪𝑫𝑬𝑭𝑮𝑯𝑰𝑱𝑲𝑳𝑴𝑵𝑶𝑷𝑸𝑹𝑺𝑻𝑼𝑽𝑾𝑿𝒀𝒁',
      lower: '𝒂𝒃𝒄𝒅𝒆𝒇𝒈𝒉𝒊𝒋𝒌𝒍𝒎𝒏𝒐𝒑𝒒𝒓𝒔𝒕𝒖𝒗𝒘𝒙𝒚𝒛',
    },
    'bold-italic-sans': {
      upper: '𝘼𝘽𝘾𝘿𝙀𝙁𝙂𝙃𝙄𝙅𝙆𝙇𝙈𝙉𝙊𝙋𝙌𝙍𝙎𝙏𝙐𝙑𝙒𝙓𝙔𝙕',
      lower: '𝙖𝙗𝙘𝙙𝙚𝙛𝙜𝙝𝙞𝙟𝙠𝙡𝙢𝙣𝙤𝙥𝙦𝙧𝙨𝙩𝙪𝙫𝙬𝙭𝙮𝙯',
    },
    'script': {
      upper: '𝒜𝐵𝒞𝒟𝐸𝐹𝒢𝐻𝐼𝒥𝒦𝐿𝑀𝒩𝒪𝒫𝒬𝑅𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵',
      lower: '𝒶𝒷𝒸𝒹𝑒𝒻𝑔𝒽𝒾𝒿𝓀𝓁𝓂𝓃𝑜𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏',
    },
    'bold-script': {
      upper: '𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩',
      lower: '𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃',
    },
    'fraktur': {
      upper: '𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ',
      lower: '𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷',
    },
    'bold-fraktur': {
      upper: '𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅',
      lower: '𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟',
    },
    'double-struck': {
      upper: '𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ',
      lower: '𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫',
      digits: '𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡',
    },
    'monospace': {
      upper: '𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉',
      lower: '𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣',
      digits: '𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿',
    },
    'circled': {
      upper: 'ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ',
      lower: 'ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ',
      digits: '⓪①②③④⑤⑥⑦⑧⑨',
    },
    'filled-circle': {
      upper: '🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩',
      lower: '🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩',
      digits: '⓿➊➋➌➍➎➏➐➑➒',
    },
    'squared': {
      upper: '🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉',
      lower: '🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉',
    },
    'filled-squared': {
      upper: '🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉',
      lower: '🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉',
    },
    'small-caps': {
      upper: 'ᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ',
      lower: 'ᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ',
    },
  };

  // Combining mark styles
  if (fontId === 'strikethrough') {
    return text.split('').map((c) => (c === ' ' || c === '\n' ? c : c + '\u0336')).join('');
  }
  if (fontId === 'underline') {
    return text.split('').map((c) => (c === ' ' || c === '\n' ? c : c + '\u0332')).join('');
  }
  if (fontId === 'double-underline') {
    return text.split('').map((c) => (c === ' ' || c === '\n' ? c : c + '\u0333')).join('');
  }
  if (fontId === 'wavy-underline') {
    return text.split('').map((c) => (c === ' ' || c === '\n' ? c : c + '\u0330')).join('');
  }
  if (fontId === 'upside-down') {
    return reverseTextContent(text, 'upsidedown');
  }

  const map = charMaps[fontId];
  if (!map) return text;

  // Split target alphabet arrays (supports surrogate pairs)
  const upperChars = Array.from(map.upper);
  const lowerChars = Array.from(map.lower);
  const digitChars = map.digits ? Array.from(map.digits) : [];

  return text
    .split('')
    .map((char) => {
      const code = char.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        // Upper case A-Z
        return upperChars[code - 65] || char;
      }
      if (code >= 97 && code <= 122) {
        // Lower case a-z
        return lowerChars[code - 97] || char;
      }
      if (code >= 48 && code <= 57 && digitChars.length === 10) {
        // Digits 0-9
        return digitChars[code - 48] || char;
      }
      return char;
    })
    .join('');
}

/**
 * Text to ASCII Art Banner Generator
 */
export const ASCII_ALPHABET_STANDARD: Record<string, string[]> = {
  A: ['  █████  ', ' ██   ██ ', ' ███████ ', ' ██   ██ ', ' ██   ██ '],
  B: [' ██████  ', ' ██   ██ ', ' ██████  ', ' ██   ██ ', ' ██████  '],
  C: ['  ██████ ', ' ██      ', ' ██      ', ' ██      ', '  ██████ '],
  D: [' ██████  ', ' ██   ██ ', ' ██   ██ ', ' ██   ██ ', ' ██████  '],
  E: [' ███████ ', ' ██      ', ' █████   ', ' ██      ', ' ███████ '],
  F: [' ███████ ', ' ██      ', ' █████   ', ' ██      ', ' ██      '],
  G: ['  ██████ ', ' ██      ', ' ██   ███', ' ██    ██', '  ██████ '],
  H: [' ██   ██ ', ' ██   ██ ', ' ███████ ', ' ██   ██ ', ' ██   ██ '],
  I: ['  ██████ ', '    ██   ', '    ██   ', '    ██   ', '  ██████ '],
  J: ['      ██ ', '      ██ ', '      ██ ', ' ██   ██ ', '  █████  '],
  K: [' ██   ██ ', ' ██  ██  ', ' █████   ', ' ██  ██  ', ' ██   ██ '],
  L: [' ██      ', ' ██      ', ' ██      ', ' ██      ', ' ███████ '],
  M: [' ███ ███ ', ' ██ █ ██ ', ' ██   ██ ', ' ██   ██ ', ' ██   ██ '],
  N: [' ██   ██ ', ' ███  ██ ', ' ██ █ ██ ', ' ██  ███ ', ' ██   ██ '],
  O: ['  █████  ', ' ██   ██ ', ' ██   ██ ', ' ██   ██ ', '  █████  '],
  P: [' ██████  ', ' ██   ██ ', ' ██████  ', ' ██      ', ' ██      '],
  Q: ['  █████  ', ' ██   ██ ', ' ██ █ ██ ', ' ██  ██  ', '  ████ █ '],
  R: [' ██████  ', ' ██   ██ ', ' ██████  ', ' ██   ██ ', ' ██   ██ '],
  S: ['  ██████ ', ' ██      ', '  █████  ', '      ██ ', ' ██████  '],
  T: [' ███████ ', '    ██   ', '    ██   ', '    ██   ', '    ██   '],
  U: [' ██   ██ ', ' ██   ██ ', ' ██   ██ ', ' ██   ██ ', '  █████  '],
  V: [' ██   ██ ', ' ██   ██ ', '  ██ ██  ', '  ██ ██  ', '   ███   '],
  W: [' ██   ██ ', ' ██   ██ ', ' ██ █ ██ ', ' ██ █ ██ ', '  ██ ██  '],
  X: [' ██   ██ ', '  ██ ██  ', '   ███   ', '  ██ ██  ', ' ██   ██ '],
  Y: [' ██   ██ ', '  ██ ██  ', '   ███   ', '    ██   ', '    ██   '],
  Z: [' ███████ ', '     ██  ', '   ███   ', '  ██     ', ' ███████ '],
  '0': ['  █████  ', ' ██  ███ ', ' ██ █ ██ ', ' ███  ██ ', '  █████  '],
  '1': ['   ██    ', '  ███    ', '   ██    ', '   ██    ', '  █████  '],
  '2': ['  █████  ', ' ██   ██ ', '    ███  ', '  ███    ', ' ███████ '],
  '3': ['  █████  ', '     ███ ', '   ████  ', '     ███ ', '  █████  '],
  '4': ['   ████  ', '  ██  ██ ', ' ███████ ', '      ██ ', '      ██ '],
  '5': [' ███████ ', ' ██      ', ' ██████  ', '      ██ ', ' ██████  '],
  '6': ['  █████  ', ' ██      ', ' ██████  ', ' ██   ██ ', '  █████  '],
  '7': [' ███████ ', '      ██ ', '    ███  ', '   ██    ', '  ██     '],
  '8': ['  █████  ', ' ██   ██ ', '  █████  ', ' ██   ██ ', '  █████  '],
  '9': ['  █████  ', ' ██   ██ ', '  ██████ ', '      ██ ', '  █████  '],
  ' ': ['         ', '         ', '         ', '         ', '         '],
  '-': ['         ', '         ', '  █████  ', '         ', '         '],
  '!': ['   ██    ', '   ██    ', '   ██    ', '         ', '   ██    '],
  '?': ['  █████  ', ' ██   ██ ', '     ██  ', '         ', '    ██   '],
  '.': ['         ', '         ', '         ', '         ', '   ██    '],
};

export const ASCII_ALPHABET_SLANT: Record<string, string[]> = {
  A: ['    ____ ', '   /   |', '  / /| |', ' / ___ |', '/_/  |_|'],
  B: ['    ____ ', '   / __ )', '  / __  |', ' / /_/ / ', '/_____/  '],
  C: ['   ______', '  / ____/', ' / /     ', '/ /___   ', '\\____/   '],
  D: ['    ____ ', '   / __ \\', '  / / / /', ' / /_/ / ', '/_____/  '],
  E: ['    ______', '   / ____/', '  / __/   ', ' / /___   ', '/_____/   '],
  F: ['    ______', '   / ____/', '  / /_    ', ' / __/    ', '/_/       '],
  G: ['   ______', '  / ____/', ' / / __  ', '/ /_/ /  ', '\\____/   '],
  H: ['    __  __', '   / / / /', '  / /_/ / ', ' / __  /  ', '/_/ /_/   '],
  I: ['    ____', '   /  _/', '   / /  ', ' _/ /   ', '/___/   '],
  J: ['        __', '       / /', '  __  / / ', ' / /_/ /  ', ' \\____/   '],
  K: ['    __ __', '   / //_/', '  / ,<   ', ' / /| |  ', '/_/ |_|  '],
  L: ['    __   ', '   / /   ', '  / /    ', ' / /___  ', '/_____/  '],
  M: ['    __  ___', '   /  |/  /', '  / /|_/ / ', ' / /  / /  ', '/_/  /_/   '],
  N: ['    _   __', '   / | / /', '  /  |/ / ', ' / /|  /  ', '/_/ |_/   '],
  O: ['   ____  ', '  / __ \\ ', ' / / / / ', '/ /_/ /  ', '\\____/   '],
  P: ['    ____ ', '   / __ \\', '  / /_/ /', ' / ____/ ', '/_/      '],
  Q: ['   ____  ', '  / __ \\ ', ' / / / / ', '/ /_/ /_ ', '\\____\\_\\ '],
  R: ['    ____ ', '   / __ \\', '  / /_/ /', ' / _, _/ ', '/_/ |_|  '],
  S: ['   _____', '  / ___/', '  \\__ \\ ', ' ___/ / ', '/____/  '],
  T: ['  ______', ' /_  __/', '  / /   ', ' / /    ', '/_/     '],
  U: ['   __  __', '  / / / /', ' / / / / ', '/ /_/ /  ', '\\____/   '],
  V: [' _    __', '| |  / /', '| | / / ', '| |/ /  ', '|___/   '],
  W: [' _       __', '| |     / /', '| | /| / / ', '| |/ |/ /  ', '|__/|__/   '],
  X: ['   _  __', '  | |/ /', '  |   / ', ' /   |  ', '/_/|_|  '],
  Y: [' __  __', ' \\ \\/ /', '  \\  / ', '  / /  ', ' /_/   '],
  Z: ['   ____ ', '  /_  / ', '   / /_ ', '  /___/ '],
  ' ': ['    ', '    ', '    ', '    ', '    '],
  '!': ['   __ ', '  / / ', ' / /  ', '/_/   ', '(_)   '],
  '?': ['  ___  ', ' / _ \\ ', '| (_) |', ' \\__\\_\\', '  (_)  '],
};

export function generateAsciiArt(text: string, style: 'standard' | 'slant' | 'box' = 'standard'): string {
  if (!text) return '';

  const cleanText = text.toUpperCase().slice(0, 20); // Cap for reasonable banner width

  if (style === 'box') {
    const padded = `  ${cleanText}  `;
    const top = `┌${'─'.repeat(padded.length)}┐`;
    const mid = `│${padded}│`;
    const bot = `└${'─'.repeat(padded.length)}┘`;
    return `${top}\n${mid}\n${bot}`;
  }

  const alphabet = style === 'slant' ? ASCII_ALPHABET_SLANT : ASCII_ALPHABET_STANDARD;
  const height = 5;
  const rows: string[] = Array(height).fill('');

  for (let c of cleanText) {
    const letterMatrix = alphabet[c] || alphabet[c.toUpperCase()] || alphabet[' '];
    if (letterMatrix) {
      for (let r = 0; r < height; r++) {
        rows[r] += (letterMatrix[r] || '     ') + ' ';
      }
    }
  }

  return rows.join('\n');
}

/**
 * Lorem Ipsum Generator
 */
export const LOREM_SENTENCES = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Curabitur pretium tincidunt lacus, sed facilisis sem dictum ac.',
  'Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.',
  'Integer in mauris eu nibh euismod gravida et a tellus risus vulputate vehicula.',
  'Praesent dapibus, neque id cursus faucibus, tortor neque egestas augue, eu vulputate magna eros eu erat.',
  'Aliquam erat volutpat. Nam dui mi, tincidunt quis, accumsan porttitor, facilisis luctus, metus.',
  'Phasellus ultrices nulla quis nibh. Quisque a lectus. Donec consectetuer ligula vulputate sem tristique cursus.',
  'Pellentesque fermentum dolor. Aliquam quam lectus, facilisis auctor, ultrices ut, elementum vulputate, nunc.',
  'Sed adipiscing ornare risus. Morbi est est, blandit sit amet, hendrerit sit amet, vulputate ac, quam.',
  'Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae.',
];

export function generateLoremIpsum(
  quantity = 3,
  type: 'paragraphs' | 'sentences' | 'words' | 'lists' = 'paragraphs',
  options: { startWithLorem?: boolean; htmlWrap?: boolean } = {}
): string {
  const { startWithLorem = true, htmlWrap = false } = options;

  if (type === 'words') {
    const allWords = LOREM_SENTENCES.join(' ').replace(/[,.]/g, '').split(/\s+/);
    const selected = allWords.slice(0, Math.max(1, quantity));
    if (startWithLorem && selected.length >= 2) {
      selected[0] = 'Lorem';
      selected[1] = 'ipsum';
    }
    return selected.join(' ');
  }

  if (type === 'sentences') {
    const result: string[] = [];
    for (let i = 0; i < quantity; i++) {
      result.push(LOREM_SENTENCES[i % LOREM_SENTENCES.length]);
    }
    if (startWithLorem && result.length > 0) {
      result[0] = LOREM_SENTENCES[0];
    }
    return result.join(' ');
  }

  if (type === 'lists') {
    const result: string[] = [];
    for (let i = 0; i < quantity; i++) {
      const item = LOREM_SENTENCES[i % LOREM_SENTENCES.length];
      result.push(htmlWrap ? `<li>${item}</li>` : `• ${item}`);
    }
    return htmlWrap ? `<ul>\n  ${result.join('\n  ')}\n</ul>` : result.join('\n');
  }

  // Paragraphs
  const paragraphs: string[] = [];
  for (let p = 0; p < quantity; p++) {
    const pSentences: string[] = [];
    const sentenceCount = 4 + (p % 3);
    for (let s = 0; s < sentenceCount; s++) {
      const idx = (p * 4 + s) % LOREM_SENTENCES.length;
      pSentences.push(LOREM_SENTENCES[idx]);
    }
    if (p === 0 && startWithLorem) {
      pSentences[0] = LOREM_SENTENCES[0];
    }
    const paraText = pSentences.join(' ');
    paragraphs.push(htmlWrap ? `<p>${paraText}</p>` : paraText);
  }

  return paragraphs.join(htmlWrap ? '\n' : '\n\n');
}

/**
 * Text to Slug generator
 */
export function generateTextSlug(text: string, separator = '-', removeStopWords = true): string {
  if (!text) return '';

  let str = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove accents
    .replace(/[^a-z0-9\s-]/g, '') // remove invalid chars
    .trim();

  if (removeStopWords) {
    str = str
      .split(/\s+/)
      .filter((w) => !COMMON_STOP_WORDS.has(w))
      .join(' ');
  }

  return str.replace(/\s+/g, separator).replace(new RegExp(`\\${separator}+`, 'g'), separator);
}

/**
 * URL Encoder / Decoder
 */
export function processUrlEncoding(text: string, mode: 'encode' | 'decode' | 'encode-all'): string {
  if (!text) return '';
  try {
    if (mode === 'encode') {
      return encodeURIComponent(text);
    }
    if (mode === 'decode') {
      return decodeURIComponent(text.replace(/\+/g, ' '));
    }
    if (mode === 'encode-all') {
      return text
        .split('')
        .map((c) => '%' + c.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0'))
        .join('');
    }
  } catch (e) {
    return `Error: Invalid URI component (${(e as Error).message})`;
  }
  return text;
}

/**
 * HTML Entity Encoder / Decoder
 */
export function processHtmlEntities(text: string, mode: 'encode' | 'decode'): string {
  if (!text) return '';
  if (mode === 'encode') {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
  // Decode
  const textarea = document.createElement('textarea');
  textarea.innerHTML = text;
  return textarea.value;
}

/**
 * UTF-8 Safe Base64 Encoder / Decoder
 */
export function processBase64(text: string, mode: 'encode' | 'decode'): string {
  if (!text) return '';
  try {
    if (mode === 'encode') {
      const bytes = new TextEncoder().encode(text);
      let binString = '';
      bytes.forEach((byte) => {
        binString += String.fromCharCode(byte);
      });
      return btoa(binString);
    } else {
      const binString = atob(text.trim());
      const bytes = Uint8Array.from(binString, (m) => m.charCodeAt(0));
      return new TextDecoder().decode(bytes);
    }
  } catch (e) {
    return `Error: Invalid Base64 string (${(e as Error).message})`;
  }
}

/**
 * JSON Formatter & Minifier & Validator
 */
export function formatJsonText(text: string, indent: 2 | 4 | 'tab' | 'minify'): { result: string; error?: string; isValid: boolean } {
  if (!text.trim()) return { result: '', isValid: true };
  try {
    const parsed = JSON.parse(text);
    if (indent === 'minify') {
      return { result: JSON.stringify(parsed), isValid: true };
    }
    const space = indent === 'tab' ? '\t' : indent;
    return { result: JSON.stringify(parsed, null, space), isValid: true };
  } catch (e) {
    return { result: text, error: (e as Error).message, isValid: false };
  }
}

/**
 * Morse Code Converter
 */
const MORSE_MAP: Record<string, string> = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---',
  K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-',
  U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
  '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....',
  '6': '-....', '7': '--...', '8': '---..', '9': '----.',
  '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.', '!': '-.-.--', '/': '-..-.',
  '(': '-.--.', ')': '-.--.-', '&': '.-...', ':': '---...', ';': '-.-.-.', '=': '-...-',
  '+': '.-.-.', '-': '-....-', '_': '..--.-', '"': '.-..-.', '$': '...-..-', '@': '.--.-.', ' ': '/'
};

const REVERSE_MORSE: Record<string, string> = {};
Object.entries(MORSE_MAP).forEach(([char, code]) => {
  REVERSE_MORSE[code] = char;
});

export function textToMorse(text: string): string {
  return text
    .toUpperCase()
    .split('')
    .map((c) => MORSE_MAP[c] || (c === '\n' ? '\n' : ''))
    .filter(Boolean)
    .join(' ');
}

export function morseToText(morse: string): string {
  return morse
    .trim()
    .split(/\s+/)
    .map((code) => {
      if (code === '/') return ' ';
      return REVERSE_MORSE[code] || '?';
    })
    .join('');
}

/**
 * Binary & Hex Text Converters
 */
export function textToBinary(text: string): string {
  return Array.from(new TextEncoder().encode(text))
    .map((b) => b.toString(2).padStart(8, '0'))
    .join(' ');
}

export function binaryToText(binary: string): string {
  try {
    const clean = binary.trim().replace(/[^01\s]/g, '');
    const tokens = clean.split(/\s+/);
    const bytes = new Uint8Array(tokens.map((t) => parseInt(t, 2)));
    return new TextDecoder().decode(bytes);
  } catch {
    return 'Error: Invalid binary input';
  }
}

export function textToHex(text: string): string {
  return Array.from(new TextEncoder().encode(text))
    .map((b) => b.toString(16).padStart(2, '0').toUpperCase())
    .join(' ');
}

export function hexToText(hex: string): string {
  try {
    const clean = hex.trim().replace(/[^0-9a-fA-F\s]/g, '');
    const tokens = clean.split(/\s+/);
    const bytes = new Uint8Array(tokens.map((t) => parseInt(t, 16)));
    return new TextDecoder().decode(bytes);
  } catch {
    return 'Error: Invalid hexadecimal input';
  }
}

/**
 * ROT13 / Caesar Cipher
 */
export function rot13Cipher(text: string, shift = 13): string {
  return text.replace(/[a-zA-Z]/g, (c) => {
    const base = c <= 'Z' ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - base + shift) % 26) + base);
  });
}

/**
 * Random String / Password Generator
 */
export function generateRandomString(
  length = 16,
  options: { uppercase?: boolean; lowercase?: boolean; numbers?: boolean; symbols?: boolean } = {}
): string {
  const { uppercase = true, lowercase = true, numbers = true, symbols = true } = options;
  let chars = '';
  if (uppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (lowercase) chars += 'abcdefghijklmnopqrstuvwxyz';
  if (numbers) chars += '0123456789';
  if (symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
  if (!chars) chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

  let result = '';
  const cryptoObj = window.crypto || (window as any).msCrypto;
  if (cryptoObj && cryptoObj.getRandomValues) {
    const values = new Uint32Array(length);
    cryptoObj.getRandomValues(values);
    for (let i = 0; i < length; i++) {
      result += chars[values[i] % chars.length];
    }
  } else {
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
  }
  return result;
}

