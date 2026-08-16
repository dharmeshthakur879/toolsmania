import { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType, AlignmentType } from 'docx';
import jsPDF from 'jspdf';
import JSZip from 'jszip';
import * as Diff from 'diff';
import mammoth from 'mammoth';
import { extractPdfText } from './pdfUtils';

export interface DocxMetadata {
  title: string;
  creator: string;
  subject: string;
  description: string;
  keywords: string;
  lastModifiedBy: string;
  revision?: string;
  created?: string;
  modified?: string;
  wordCount?: number;
  paragraphCount?: number;
  pageCount?: number;
}

export interface DocumentAnalysisResult {
  wordCount: number;
  charCount: number;
  charNoSpaces: number;
  sentenceCount: number;
  paragraphCount: number;
  lineCount: number;
  blankLineCount: number;
  nonEmptyLineCount: number;
  syllableCount: number;
  longestLineLength: number;
  longestLineNumber: number;
  averageWordsPerSentence: number;
  averageCharactersPerWord: number;
  fleschReadingEase: number;
  fleschKincaidGrade: number;
  gunningFogIndex: number;
  colemanLiauIndex: number;
  ariScore: number;
  readingEaseCategory: string;
  estimatedReadingTimeMinutes: number;
  estimatedSpeakingTimeMinutes: number;
  estimatedHandwritingTimeMinutes: number;
  estimatedPagesSingleSpaced: number;
  estimatedPagesDoubleSpaced: number;
  estimatedPages15Spaced: number;
  lexicalDiversityPercent: number;
  topKeywords: { word: string; count: number; percentage: number }[];
  sentenceLengthDistribution: {
    short: number; // < 12 words
    medium: number; // 12-25 words
    long: number; // > 25 words
  };
}

export interface CharacterMetricsResult {
  totalWithSpaces: number;
  totalWithoutSpaces: number;
  letters: number;
  vowels: number;
  consonants: number;
  digits: number;
  spaces: number;
  tabs: number;
  newlines: number;
  punctuation: number;
  specialSymbols: number;
  utf8Bytes: number;
  asciiCount: number;
  unicodeCount: number;
}

export interface DiffLineResult {
  type: 'added' | 'removed' | 'unchanged' | 'empty';
  content: string;
  lineNumA?: number;
  lineNumB?: number;
}

export interface DocumentComparisonResult {
  lines: DiffLineResult[];
  addedCount: number;
  removedCount: number;
  unchangedCount: number;
  totalOriginalLines: number;
  totalModifiedLines: number;
  similarityPercentage: number;
}

// -------------------------------------------------------------
// 1. CSV & TSV PARSER (RFC 4180 compliant)
// -------------------------------------------------------------
export function parseCsv(text: string, customDelimiter?: string): string[][] {
  if (!text || !text.trim()) return [];

  // Auto-detect delimiter if not specified
  let delimiter = customDelimiter;
  if (!delimiter) {
    const firstLine = text.split(/\r?\n/)[0] || '';
    const commaCount = (firstLine.match(/,/g) || []).length;
    const tabCount = (firstLine.match(/\t/g) || []).length;
    const semiCount = (firstLine.match(/;/g) || []).length;
    const pipeCount = (firstLine.match(/\|/g) || []).length;

    if (tabCount > commaCount && tabCount > semiCount) delimiter = '\t';
    else if (semiCount > commaCount && semiCount > tabCount) delimiter = ';';
    else if (pipeCount > commaCount && pipeCount > tabCount) delimiter = '|';
    else delimiter = ',';
  }

  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let insideQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"') {
      if (insideQuotes && nextChar === '"') {
        currentCell += '"';
        i++; // skip escaped quote
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (char === delimiter && !insideQuotes) {
      currentRow.push(currentCell.trim());
      currentCell = '';
    } else if ((char === '\r' || char === '\n') && !insideQuotes) {
      if (char === '\r' && nextChar === '\n') {
        i++; // skip \r\n
      }
      currentRow.push(currentCell.trim());
      if (currentRow.some((c) => c.length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentCell = '';
    } else {
      currentCell += char;
    }
  }

  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell.trim());
    if (currentRow.some((c) => c.length > 0)) {
      rows.push(currentRow);
    }
  }

  return rows;
}

// -------------------------------------------------------------
// 2. READABILITY & TEXT ANALYZER
// -------------------------------------------------------------
const STOP_WORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and',
  'any', 'are', 'aren\'t', 'as', 'at', 'be', 'because', 'been', 'before', 'being',
  'below', 'between', 'both', 'but', 'by', 'can', 'can\'t', 'cannot', 'could',
  'couldn\'t', 'did', 'didn\'t', 'do', 'does', 'doesn\'t', 'doing', 'don\'t', 'down',
  'during', 'each', 'few', 'for', 'from', 'further', 'had', 'hadn\'t', 'has',
  'hasn\'t', 'have', 'haven\'t', 'having', 'he', 'he\'d', 'he\'ll', 'he\'s', 'her',
  'here', 'here\'s', 'hers', 'herself', 'him', 'himself', 'his', 'how', 'how\'s',
  'i', 'i\'d', 'i\'ll', 'i\'m', 'i\'ve', 'if', 'in', 'into', 'is', 'isn\'t', 'it',
  'it\'s', 'its', 'itself', 'let\'s', 'me', 'more', 'most', 'mustn\'t', 'my',
  'myself', 'no', 'nor', 'not', 'of', 'off', 'on', 'once', 'only', 'or', 'other',
  'ought', 'our', 'ours', 'ourselves', 'out', 'over', 'own', 'same', 'shan\'t',
  'she', 'she\'d', 'she\'ll', 'she\'s', 'should', 'shouldn\'t', 'so', 'some',
  'such', 'than', 'that', 'that\'s', 'the', 'their', 'theirs', 'them', 'themselves',
  'then', 'there', 'there\'s', 'these', 'they', 'they\'d', 'they\'ll', 'they\'re',
  'they\'ve', 'this', 'those', 'through', 'to', 'too', 'under', 'until', 'up',
  'very', 'was', 'wasn\'t', 'we', 'we\'d', 'we\'ll', 'we\'re', 'we\'ve', 'were',
  'weren\'t', 'what', 'what\'s', 'when', 'when\'s', 'where', 'where\'s', 'which',
  'while', 'who', 'who\'s', 'whom', 'why', 'why\'s', 'with', 'won\'t', 'would',
  'wouldn\'t', 'you', 'you\'d', 'you\'ll', 'you\'re', 'you\'ve', 'your', 'yours',
  'yourself', 'yourselves'
]);

function countSyllablesInWord(word: string): number {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return 0;
  if (clean.length <= 3) return 1;
  const processed = clean.replace(/(?:[^laeiouy]|ed|es|e)$/, '').replace(/^y/, '');
  const matches = processed.match(/[aeiouy]{1,2}/g);
  return Math.max(1, matches ? matches.length : 1);
}

export function analyzeDocumentReadability(text: string): DocumentAnalysisResult {
  if (!text || !text.trim()) {
    return {
      wordCount: 0,
      charCount: 0,
      charNoSpaces: 0,
      sentenceCount: 0,
      paragraphCount: 0,
      lineCount: 0,
      blankLineCount: 0,
      nonEmptyLineCount: 0,
      syllableCount: 0,
      longestLineLength: 0,
      longestLineNumber: 0,
      averageWordsPerSentence: 0,
      averageCharactersPerWord: 0,
      fleschReadingEase: 100,
      fleschKincaidGrade: 0,
      gunningFogIndex: 0,
      colemanLiauIndex: 0,
      ariScore: 0,
      readingEaseCategory: 'Very Easy (5th Grade)',
      estimatedReadingTimeMinutes: 0,
      estimatedSpeakingTimeMinutes: 0,
      estimatedHandwritingTimeMinutes: 0,
      estimatedPagesSingleSpaced: 0,
      estimatedPagesDoubleSpaced: 0,
      estimatedPages15Spaced: 0,
      lexicalDiversityPercent: 0,
      topKeywords: [],
      sentenceLengthDistribution: { short: 0, medium: 0, long: 0 },
    };
  }

  const rawLines = text.split(/\r?\n/);
  const lineCount = rawLines.length;
  let blankLineCount = 0;
  let nonEmptyLineCount = 0;
  let longestLineLength = 0;
  let longestLineNumber = 1;

  rawLines.forEach((line, index) => {
    if (line.trim().length === 0) {
      blankLineCount++;
    } else {
      nonEmptyLineCount++;
    }
    if (line.length > longestLineLength) {
      longestLineLength = line.length;
      longestLineNumber = index + 1;
    }
  });

  const charCount = text.length;
  const charNoSpaces = text.replace(/\s+/g, '').length;

  const words = text.match(/\b[A-Za-z0-9'-]+\b/g) || [];
  const wordCount = words.length;

  // Sentences split by . ! ? or double newlines
  const rawSentences = text
    .split(/(?<=[.!?])\s+|\n{2,}/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && /\w/.test(s));
  const sentenceCount = Math.max(1, rawSentences.length);

  // Paragraphs
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
  const paragraphCount = Math.max(1, paragraphs.length);

  // Syllables and Complex Words (>2 syllables)
  let syllableCount = 0;
  let complexWordCount = 0;
  const wordFrequencyMap: Record<string, number> = {};
  const uniqueWordsSet = new Set<string>();

  words.forEach((w) => {
    const lower = w.toLowerCase();
    uniqueWordsSet.add(lower);
    const syl = countSyllablesInWord(lower);
    syllableCount += syl;
    if (syl >= 3) complexWordCount++;

    if (lower.length > 2 && !STOP_WORDS.has(lower)) {
      wordFrequencyMap[lower] = (wordFrequencyMap[lower] || 0) + 1;
    }
  });

  // Sentence distribution
  let shortSentences = 0;
  let medSentences = 0;
  let longSentences = 0;

  rawSentences.forEach((sentence) => {
    const sWords = (sentence.match(/\b[A-Za-z0-9'-]+\b/g) || []).length;
    if (sWords < 12) shortSentences++;
    else if (sWords <= 25) medSentences++;
    else longSentences++;
  });

  const averageWordsPerSentence = wordCount > 0 ? +(wordCount / sentenceCount).toFixed(1) : 0;
  const averageCharactersPerWord = wordCount > 0 ? +(charNoSpaces / wordCount).toFixed(1) : 0;

  // 1. Flesch Reading Ease
  // Formula: 206.835 - 1.015*(words/sentences) - 84.6*(syllables/words)
  const syllablesPerWord = wordCount > 0 ? syllableCount / wordCount : 1;
  const fleschRaw = 206.835 - 1.015 * averageWordsPerSentence - 84.6 * syllablesPerWord;
  const fleschReadingEase = Math.max(0, Math.min(100, Math.round(fleschRaw)));

  let readingEaseCategory = 'Standard Plain English (8th-9th Grade)';
  if (fleschReadingEase >= 90) readingEaseCategory = 'Very Easy (5th Grade)';
  else if (fleschReadingEase >= 80) readingEaseCategory = 'Easy (6th Grade)';
  else if (fleschReadingEase >= 70) readingEaseCategory = 'Fairly Easy (7th Grade)';
  else if (fleschReadingEase >= 60) readingEaseCategory = 'Standard Plain English (8th-9th Grade)';
  else if (fleschReadingEase >= 50) readingEaseCategory = 'Fairly Difficult (10th-12th Grade)';
  else if (fleschReadingEase >= 30) readingEaseCategory = 'Difficult (College Level)';
  else readingEaseCategory = 'Very Difficult (Graduate Level)';

  // 2. Flesch-Kincaid Grade Level
  // Formula: 0.39*(words/sentences) + 11.8*(syllables/words) - 15.59
  const fkGrade = +(0.39 * averageWordsPerSentence + 11.8 * syllablesPerWord - 15.59).toFixed(1);
  const fleschKincaidGrade = Math.max(1, fkGrade);

  // 3. Gunning Fog Index
  // Formula: 0.4 * ((words/sentences) + 100*(complexWords/words))
  const complexPct = wordCount > 0 ? (complexWordCount / wordCount) * 100 : 0;
  const gunningFogIndex = +(0.4 * (averageWordsPerSentence + complexPct)).toFixed(1);

  // 4. Coleman-Liau Index
  // Formula: 0.0588*L - 0.296*S - 15.8 where L is avg letters per 100 words, S is avg sentences per 100 words
  const L = wordCount > 0 ? (charNoSpaces / wordCount) * 100 : 0;
  const S = wordCount > 0 ? (sentenceCount / wordCount) * 100 : 0;
  const colemanLiauIndex = +(0.0588 * L - 0.296 * S - 15.8).toFixed(1);

  // 5. Automated Readability Index (ARI)
  // Formula: 4.71*(characters/words) + 0.5*(words/sentences) - 21.43
  const ariScore = +(4.71 * averageCharactersPerWord + 0.5 * averageWordsPerSentence - 21.43).toFixed(1);

  // Times & Pages
  const estimatedReadingTimeMinutes = +(wordCount / 200).toFixed(1);
  const estimatedSpeakingTimeMinutes = +(wordCount / 130).toFixed(1);
  const estimatedHandwritingTimeMinutes = +(wordCount / 20).toFixed(1);

  const estimatedPagesSingleSpaced = Math.max(1, Math.ceil(wordCount / 500));
  const estimatedPagesDoubleSpaced = Math.max(1, Math.ceil(wordCount / 250));
  const estimatedPages15Spaced = Math.max(1, Math.ceil(wordCount / 375));

  const lexicalDiversityPercent = wordCount > 0 ? +((uniqueWordsSet.size / wordCount) * 100).toFixed(1) : 0;

  // Top keywords
  const topKeywords = Object.entries(wordFrequencyMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word, count]) => ({
      word,
      count,
      percentage: wordCount > 0 ? +((count / wordCount) * 100).toFixed(1) : 0,
    }));

  return {
    wordCount,
    charCount,
    charNoSpaces,
    sentenceCount,
    paragraphCount,
    lineCount,
    blankLineCount,
    nonEmptyLineCount,
    syllableCount,
    longestLineLength,
    longestLineNumber,
    averageWordsPerSentence,
    averageCharactersPerWord,
    fleschReadingEase,
    fleschKincaidGrade,
    gunningFogIndex,
    colemanLiauIndex,
    ariScore,
    readingEaseCategory,
    estimatedReadingTimeMinutes,
    estimatedSpeakingTimeMinutes,
    estimatedHandwritingTimeMinutes,
    estimatedPagesSingleSpaced,
    estimatedPagesDoubleSpaced,
    estimatedPages15Spaced,
    lexicalDiversityPercent,
    topKeywords,
    sentenceLengthDistribution: {
      short: shortSentences,
      medium: medSentences,
      long: longSentences,
    },
  };
}

// -------------------------------------------------------------
// 3. GRANULAR CHARACTER METRICS ANALYZER
// -------------------------------------------------------------
export function analyzeCharacterMetrics(text: string): CharacterMetricsResult {
  let letters = 0;
  let vowels = 0;
  let consonants = 0;
  let digits = 0;
  let spaces = 0;
  let tabs = 0;
  let newlines = 0;
  let punctuation = 0;
  let specialSymbols = 0;
  let asciiCount = 0;
  let unicodeCount = 0;

  const vowelSet = new Set(['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']);
  const punctRegex = /[.,\/#!$%\^&\*;:{}=\-_`~()?"'’“”«»—–\[\]\\<>@|]/;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const code = char.charCodeAt(0);

    if (code <= 127) {
      asciiCount++;
    } else {
      unicodeCount++;
    }

    if (char === ' ') spaces++;
    else if (char === '\t') tabs++;
    else if (char === '\n' || char === '\r') newlines++;
    else if (/[0-9]/.test(char)) digits++;
    else if (/[a-zA-Z]/.test(char)) {
      letters++;
      if (vowelSet.has(char)) vowels++;
      else consonants++;
    } else if (punctRegex.test(char)) {
      punctuation++;
    } else {
      specialSymbols++;
    }
  }

  // UTF-8 bytes estimation
  const utf8Bytes = new TextEncoder().encode(text).length;

  return {
    totalWithSpaces: text.length,
    totalWithoutSpaces: text.replace(/\s+/g, '').length,
    letters,
    vowels,
    consonants,
    digits,
    spaces,
    tabs,
    newlines,
    punctuation,
    specialSymbols,
    utf8Bytes,
    asciiCount,
    unicodeCount,
  };
}

// -------------------------------------------------------------
// 4. DOCUMENT DIFF & COMPARISON ENGINE
// -------------------------------------------------------------
export function compareDocuments(originalText: string, modifiedText: string): DocumentComparisonResult {
  const lineDiff = Diff.diffLines(originalText || '', modifiedText || '');

  const lines: DiffLineResult[] = [];
  let addedCount = 0;
  let removedCount = 0;
  let unchangedCount = 0;
  let currentLineA = 1;
  let currentLineB = 1;

  lineDiff.forEach((part) => {
    const splitLines = part.value.replace(/\r/g, '').split('\n');
    // If ends in trailing newline, last element is empty
    if (splitLines[splitLines.length - 1] === '') {
      splitLines.pop();
    }

    splitLines.forEach((line) => {
      if (part.added) {
        addedCount++;
        lines.push({
          type: 'added',
          content: line,
          lineNumB: currentLineB++,
        });
      } else if (part.removed) {
        removedCount++;
        lines.push({
          type: 'removed',
          content: line,
          lineNumA: currentLineA++,
        });
      } else {
        unchangedCount++;
        lines.push({
          type: 'unchanged',
          content: line,
          lineNumA: currentLineA++,
          lineNumB: currentLineB++,
        });
      }
    });
  });

  const totalOriginalLines = currentLineA - 1;
  const totalModifiedLines = currentLineB - 1;
  const maxTotal = Math.max(1, unchangedCount + addedCount + removedCount);
  const similarityPercentage = Math.max(0, Math.min(100, Math.round((unchangedCount / maxTotal) * 100)));

  return {
    lines,
    addedCount,
    removedCount,
    unchangedCount,
    totalOriginalLines,
    totalModifiedLines,
    similarityPercentage,
  };
}

// -------------------------------------------------------------
// 5. DOCX METADATA INSPECTOR & EDITOR (via JSZip)
// -------------------------------------------------------------
export async function readDocxMetadata(file: File): Promise<DocxMetadata> {
  const zip = new JSZip();
  const arrayBuffer = await file.arrayBuffer();
  const loadedZip = await zip.loadAsync(arrayBuffer);

  const defaultMeta: DocxMetadata = {
    title: file.name.replace(/\.[^/.]+$/, ''),
    creator: 'Unknown Author',
    subject: 'Document',
    description: '',
    keywords: '',
    lastModifiedBy: 'Anonymous',
    created: new Date().toISOString(),
    modified: new Date().toISOString(),
  };

  // 1. Read core.xml
  const coreFile = loadedZip.file('docProps/core.xml');
  if (coreFile) {
    const coreXml = await coreFile.async('text');
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(coreXml, 'application/xml');

    const getTagText = (tagName: string) => {
      const el = xmlDoc.getElementsByTagName(tagName)[0] || xmlDoc.getElementsByTagNameNS('*', tagName)[0];
      return el ? el.textContent || '' : '';
    };

    defaultMeta.title = getTagText('title') || defaultMeta.title;
    defaultMeta.creator = getTagText('creator') || defaultMeta.creator;
    defaultMeta.subject = getTagText('subject') || defaultMeta.subject;
    defaultMeta.description = getTagText('description') || defaultMeta.description;
    defaultMeta.keywords = getTagText('keywords') || defaultMeta.keywords;
    defaultMeta.lastModifiedBy = getTagText('lastModifiedBy') || defaultMeta.lastModifiedBy;
    defaultMeta.revision = getTagText('revision') || '1';
    defaultMeta.created = getTagText('created') || defaultMeta.created;
    defaultMeta.modified = getTagText('modified') || defaultMeta.modified;
  }

  // 2. Read app.xml for stats
  const appFile = loadedZip.file('docProps/app.xml');
  if (appFile) {
    const appXml = await appFile.async('text');
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(appXml, 'application/xml');

    const getTagInt = (tagName: string) => {
      const el = xmlDoc.getElementsByTagName(tagName)[0] || xmlDoc.getElementsByTagNameNS('*', tagName)[0];
      return el ? parseInt(el.textContent || '0', 10) : undefined;
    };

    defaultMeta.wordCount = getTagInt('Words');
    defaultMeta.paragraphCount = getTagInt('Paragraphs');
    defaultMeta.pageCount = getTagInt('Pages');
  }

  return defaultMeta;
}

export async function updateDocxMetadata(file: File, newMeta: DocxMetadata): Promise<Blob> {
  const zip = new JSZip();
  const arrayBuffer = await file.arrayBuffer();
  const loadedZip = await zip.loadAsync(arrayBuffer);

  const nowIso = new Date().toISOString();

  // Construct fresh docProps/core.xml
  const coreXmlContent = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties 
  xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" 
  xmlns:dc="http://purl.org/dc/elements/1.1/" 
  xmlns:dcterms="http://purl.org/dc/terms/" 
  xmlns:dcmitype="http://purl.org/dc/dcmitype/" 
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:title>${escapeXml(newMeta.title || '')}</dc:title>
  <dc:creator>${escapeXml(newMeta.creator || '')}</dc:creator>
  <dc:subject>${escapeXml(newMeta.subject || '')}</dc:subject>
  <dc:description>${escapeXml(newMeta.description || '')}</dc:description>
  <cp:keywords>${escapeXml(newMeta.keywords || '')}</cp:keywords>
  <cp:lastModifiedBy>${escapeXml(newMeta.lastModifiedBy || newMeta.creator || 'ToolsMania User')}</cp:lastModifiedBy>
  <cp:revision>${newMeta.revision || '2'}</cp:revision>
  <dcterms:created xsi:type="dcterms:W3CDTF">${newMeta.created || nowIso}</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">${nowIso}</dcterms:modified>
</cp:coreProperties>`;

  loadedZip.file('docProps/core.xml', coreXmlContent);

  return await loadedZip.generateAsync({
    type: 'blob',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    compression: 'DEFLATE',
  });
}

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// -------------------------------------------------------------
// 6. MARKDOWN & HTML TO DOCX GENERATOR
// -------------------------------------------------------------
export async function convertMarkdownToDocx(
  markdown: string,
  options: { title?: string; author?: string } = {}
): Promise<Blob> {
  const lines = markdown.split(/\r?\n/);
  const elements: (Paragraph | Table)[] = [];

  let inCodeBlock = false;
  let codeBlockLines: string[] = [];
  let inTable = false;
  let tableRows: string[][] = [];

  const flushCodeBlock = () => {
    if (codeBlockLines.length > 0) {
      codeBlockLines.forEach((codeLine) => {
        elements.push(
          new Paragraph({
            children: [
              new TextRun({
                text: codeLine || ' ',
                font: 'Courier New',
                size: 20,
                color: '1E293B',
              }),
            ],
            shading: {
              type: ShadingType.CLEAR,
              fill: 'F1F5F9',
            },
            spacing: { after: 40, before: 40 },
          })
        );
      });
      codeBlockLines = [];
    }
  };

  const flushTable = () => {
    if (tableRows.length > 0) {
      const docxRows = tableRows.map((row, rIdx) => {
        const isHeader = rIdx === 0;
        return new TableRow({
          tableHeader: isHeader,
          children: row.map((cellText) => {
            return new TableCell({
              width: { size: 100 / Math.max(1, row.length), type: WidthType.PERCENTAGE },
              shading: isHeader
                ? { fill: '1B3A6B', type: ShadingType.CLEAR }
                : rIdx % 2 === 1
                ? { fill: 'F8FAFC', type: ShadingType.CLEAR }
                : undefined,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: cellText.trim(),
                      bold: isHeader,
                      color: isHeader ? 'FFFFFF' : '0D1B2A',
                      size: 20,
                    }),
                  ],
                  spacing: { before: 80, after: 80 },
                }),
              ],
            });
          }),
        });
      });

      elements.push(
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: docxRows,
        })
      );
      // add spacer
      elements.push(new Paragraph({ text: '', spacing: { after: 120 } }));
      tableRows = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    // Code block toggle
    if (trimmed.startsWith('```')) {
      if (inCodeBlock) {
        flushCodeBlock();
        inCodeBlock = false;
      } else {
        if (inTable) {
          flushTable();
          inTable = false;
        }
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockLines.push(rawLine);
      continue;
    }

    // Markdown Table line | ... | ... |
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      // Check if it's separator row |---|---|
      if (/^\|[\s\-:|]+\|$/.test(trimmed)) {
        continue;
      }
      inTable = true;
      const cells = trimmed
        .slice(1, -1)
        .split('|')
        .map((c) => c.trim());
      tableRows.push(cells);
      continue;
    } else if (inTable) {
      flushTable();
      inTable = false;
    }

    if (!trimmed) {
      elements.push(new Paragraph({ text: '', spacing: { after: 100 } }));
      continue;
    }

    // Headings
    if (trimmed.startsWith('# ')) {
      elements.push(
        new Paragraph({
          text: trimmed.replace(/^#\s+/, ''),
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 240, after: 120 },
        })
      );
    } else if (trimmed.startsWith('## ')) {
      elements.push(
        new Paragraph({
          text: trimmed.replace(/^##\s+/, ''),
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 200, after: 100 },
        })
      );
    } else if (trimmed.startsWith('### ')) {
      elements.push(
        new Paragraph({
          text: trimmed.replace(/^###\s+/, ''),
          heading: HeadingLevel.HEADING_3,
          spacing: { before: 160, after: 80 },
        })
      );
    } else if (trimmed.startsWith('> ')) {
      // Blockquote
      elements.push(
        new Paragraph({
          children: [
            new TextRun({
              text: trimmed.replace(/^>\s+/, ''),
              italics: true,
              color: '475569',
            }),
          ],
          indent: { left: 720 },
          shading: { fill: 'F8FAFC', type: ShadingType.CLEAR },
          spacing: { before: 100, after: 100 },
        })
      );
    } else if (/^[-*+]\s+/.test(trimmed)) {
      // Bullet list
      const content = trimmed.replace(/^[-*+]\s+/, '');
      elements.push(
        new Paragraph({
          children: parseInlineFormattingToRuns(content),
          bullet: { level: 0 },
          spacing: { after: 60 },
        })
      );
    } else if (/^\d+\.\s+/.test(trimmed)) {
      // Numbered list
      const content = trimmed.replace(/^\d+\.\s+/, '');
      elements.push(
        new Paragraph({
          children: parseInlineFormattingToRuns(content),
          bullet: { level: 0 },
          spacing: { after: 60 },
        })
      );
    } else {
      // Standard paragraph
      elements.push(
        new Paragraph({
          children: parseInlineFormattingToRuns(trimmed),
          spacing: { after: 140 },
        })
      );
    }
  }

  if (inCodeBlock) flushCodeBlock();
  if (inTable) flushTable();

  const doc = new Document({
    creator: options.author || 'ToolsMania User',
    title: options.title || 'Markdown Document',
    sections: [
      {
        properties: {},
        children: elements.length > 0 ? elements : [new Paragraph({ text: 'Empty Document' })],
      },
    ],
  });

  return await Packer.toBlob(doc);
}

// Parses **bold**, *italic*, `code` into TextRun array
function parseInlineFormattingToRuns(text: string): TextRun[] {
  const runs: TextRun[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|[^*`]+)/g;
  let match;

  while ((match = regex.exec(text)) !== null) {
    const chunk = match[0];
    if (chunk.startsWith('**') && chunk.endsWith('**') && chunk.length >= 4) {
      runs.push(new TextRun({ text: chunk.slice(2, -2), bold: true }));
    } else if (chunk.startsWith('*') && chunk.endsWith('*') && chunk.length >= 2) {
      runs.push(new TextRun({ text: chunk.slice(1, -1), italics: true }));
    } else if (chunk.startsWith('`') && chunk.endsWith('`') && chunk.length >= 2) {
      runs.push(
        new TextRun({
          text: chunk.slice(1, -1),
          font: 'Courier New',
          color: 'B91C1C',
          shading: { fill: 'F3F4F6', type: ShadingType.CLEAR },
        })
      );
    } else {
      runs.push(new TextRun({ text: chunk }));
    }
  }

  return runs.length > 0 ? runs : [new TextRun(text)];
}

// -------------------------------------------------------------
// 7. HTML TO DOCX GENERATOR
// -------------------------------------------------------------
export async function convertHtmlToDocx(
  html: string,
  options: { title?: string; author?: string } = {}
): Promise<Blob> {
  const parser = new DOMParser();
  const docHtml = parser.parseFromString(html || '<div></div>', 'text/html');
  const elements: (Paragraph | Table)[] = [];

  const walkNode = (node: Node) => {
    if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      const tag = el.tagName.toLowerCase();

      if (tag === 'h1') {
        elements.push(
          new Paragraph({
            text: el.textContent || '',
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 240, after: 120 },
          })
        );
      } else if (tag === 'h2') {
        elements.push(
          new Paragraph({
            text: el.textContent || '',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 },
          })
        );
      } else if (tag === 'h3') {
        elements.push(
          new Paragraph({
            text: el.textContent || '',
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 160, after: 80 },
          })
        );
      } else if (tag === 'p') {
        elements.push(
          new Paragraph({
            children: [new TextRun(el.textContent || '')],
            spacing: { after: 120 },
          })
        );
      } else if (tag === 'li') {
        elements.push(
          new Paragraph({
            children: [new TextRun(el.textContent || '')],
            bullet: { level: 0 },
            spacing: { after: 60 },
          })
        );
      } else if (tag === 'blockquote') {
        elements.push(
          new Paragraph({
            children: [new TextRun({ text: el.textContent || '', italics: true, color: '475569' })],
            indent: { left: 720 },
            spacing: { before: 100, after: 100 },
          })
        );
      } else if (tag === 'table') {
        const trs = Array.from(el.querySelectorAll('tr'));
        if (trs.length > 0) {
          const docxRows = trs.map((tr, rIdx) => {
            const cells = Array.from(tr.querySelectorAll('th, td'));
            const isHeader = rIdx === 0 || tr.querySelector('th') !== null;
            return new TableRow({
              tableHeader: isHeader,
              children: cells.map((cell) => {
                return new TableCell({
                  width: { size: 100 / Math.max(1, cells.length), type: WidthType.PERCENTAGE },
                  shading: isHeader ? { fill: '1B3A6B', type: ShadingType.CLEAR } : undefined,
                  children: [
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: cell.textContent?.trim() || '',
                          bold: isHeader,
                          color: isHeader ? 'FFFFFF' : '0D1B2A',
                          size: 20,
                        }),
                      ],
                      spacing: { before: 60, after: 60 },
                    }),
                  ],
                });
              }),
            });
          });

          elements.push(
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              rows: docxRows,
            })
          );
          elements.push(new Paragraph({ text: '', spacing: { after: 100 } }));
        }
      } else {
        // Child traversal
        for (let i = 0; i < el.childNodes.length; i++) {
          walkNode(el.childNodes[i]);
        }
      }
    }
  };

  walkNode(docHtml.body);

  const doc = new Document({
    creator: options.author || 'ToolsMania User',
    title: options.title || 'Converted HTML Document',
    sections: [
      {
        properties: {},
        children: elements.length > 0 ? elements : [new Paragraph({ text: docHtml.body.textContent || 'Document' })],
      },
    ],
  });

  return await Packer.toBlob(doc);
}

// -------------------------------------------------------------
// 8. CSV TO DOCX GENERATOR
// -------------------------------------------------------------
export async function convertCsvToDocx(
  csvMatrix: string[][],
  options: { title?: string; author?: string; theme?: 'navy' | 'charcoal' | 'emerald' } = {}
): Promise<Blob> {
  if (csvMatrix.length === 0) {
    throw new Error('CSV is empty. Please provide valid tabular data.');
  }

  const colCount = Math.max(...csvMatrix.map((r) => r.length), 1);
  const themeColor =
    options.theme === 'charcoal' ? '334155' : options.theme === 'emerald' ? '047857' : '1B3A6B';

  const rows = csvMatrix.map((row, rIdx) => {
    const isHeader = rIdx === 0;
    const paddedCells = [...row];
    while (paddedCells.length < colCount) paddedCells.push('');

    return new TableRow({
      tableHeader: isHeader,
      children: paddedCells.map((cellText) => {
        return new TableCell({
          width: { size: 100 / colCount, type: WidthType.PERCENTAGE },
          shading: isHeader
            ? { fill: themeColor, type: ShadingType.CLEAR }
            : rIdx % 2 === 1
            ? { fill: 'F8FAFC', type: ShadingType.CLEAR }
            : undefined,
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: cellText,
                  bold: isHeader,
                  color: isHeader ? 'FFFFFF' : '0D1B2A',
                  size: 20,
                }),
              ],
              spacing: { before: 80, after: 80 },
            }),
          ],
        });
      }),
    });
  });

  const table = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows,
  });

  const titlePara = options.title
    ? new Paragraph({
        text: options.title,
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 100, after: 150 },
      })
    : null;

  const children: (Paragraph | Table)[] = titlePara ? [titlePara, table] : [table];

  const doc = new Document({
    creator: options.author || 'ToolsMania User',
    title: options.title || 'Spreadsheet Export',
    sections: [
      {
        properties: {},
        children,
      },
    ],
  });

  return await Packer.toBlob(doc);
}

// -------------------------------------------------------------
// 9. CSV TO PDF GENERATOR (Multi-page, table formatting)
// -------------------------------------------------------------
export function convertCsvToPdf(
  csvMatrix: string[][],
  options: {
    title?: string;
    orientation?: 'portrait' | 'landscape';
    fontSize?: number;
    theme?: 'navy' | 'charcoal' | 'emerald';
  } = {}
): Blob {
  if (csvMatrix.length === 0) {
    throw new Error('CSV is empty.');
  }

  const orientation = options.orientation || 'landscape';
  const doc = new jsPDF({
    orientation,
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const usableWidth = pageWidth - margin * 2;

  const colCount = Math.max(...csvMatrix.map((r) => r.length), 1);
  const colWidth = usableWidth / colCount;
  const fontSize = options.fontSize || 8;
  const rowHeight = 7;

  let currentY = margin;

  // Title
  if (options.title) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(27, 58, 107);
    doc.text(options.title, margin, currentY + 4);
    currentY += 12;
  }

  const headers = csvMatrix[0] || [];
  const dataRows = csvMatrix.slice(1);

  const drawHeader = () => {
    // Header Background
    if (options.theme === 'charcoal') doc.setFillColor(51, 65, 85);
    else if (options.theme === 'emerald') doc.setFillColor(4, 120, 87);
    else doc.setFillColor(27, 58, 107); // Navy

    doc.rect(margin, currentY, usableWidth, rowHeight + 1, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(fontSize);
    doc.setTextColor(255, 255, 255);

    headers.forEach((h, cIdx) => {
      const x = margin + cIdx * colWidth + 2;
      const text = doc.splitTextToSize(h || `Col ${cIdx + 1}`, colWidth - 4)[0] || '';
      doc.text(text, x, currentY + 5);
    });

    currentY += rowHeight + 1;
  };

  drawHeader();

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(fontSize);

  dataRows.forEach((row, rIdx) => {
    if (currentY + rowHeight > pageHeight - margin) {
      doc.addPage();
      currentY = margin;
      drawHeader();
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(fontSize);
    }

    // Alternating background
    if (rIdx % 2 === 1) {
      doc.setFillColor(248, 250, 252);
      doc.rect(margin, currentY, usableWidth, rowHeight, 'F');
    }

    // Cell border bottom
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, currentY + rowHeight, margin + usableWidth, currentY + rowHeight);

    doc.setTextColor(13, 27, 42);
    row.forEach((cellText, cIdx) => {
      if (cIdx < colCount) {
        const x = margin + cIdx * colWidth + 2;
        const text = doc.splitTextToSize(cellText || '', colWidth - 4)[0] || '';
        doc.text(text, x, currentY + 4.5);
      }
    });

    currentY += rowHeight;
  });

  // Page Numbers
  const totalPages = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin - 20, pageHeight - 8);
  }

  return doc.output('blob');
}
