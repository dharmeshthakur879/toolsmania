import React, { useState, useMemo } from 'react';
import {
  Type, Copy, Check, Trash2, ArrowRightLeft, Sparkles, Hash, AlignLeft,
  FileText, CheckCircle, RefreshCw, Layers, ShieldCheck, Download, Search,
  ListOrdered, GitCompare, Code, BarChart2, BookOpen, Clock, Sliders
} from 'lucide-react';
import { ToolDefinition } from '../../types/tools';
import {
  calculateComprehensiveStats,
  convertCase,
  cleanWhitespace,
  deduplicateText,
  sortTextLines,
  formatNumberedList,
  generateLoremIpsum,
  generateAsciiArt,
  convertToUnicodeFont,
  extractTextFromHtml,
  reverseTextContent,
  generateTextSlug,
} from '../../utils/textProcessing';

// Specialized Sub-Components
import { WordCounterView } from './text/WordCounterView';
import { CharacterCounterView } from './text/CharacterCounterView';
import { SentenceParagraphView } from './text/SentenceParagraphView';
import { ReadingTimeView } from './text/ReadingTimeView';
import { CaseConverterView } from './text/CaseConverterView';
import { TextDiffView } from './text/TextDiffView';
import { FindReplaceView } from './text/FindReplaceView';
import { UnicodeFancyView } from './text/UnicodeFancyView';
import { AsciiArtView } from './text/AsciiArtView';
import { TextStatisticsView } from './text/TextStatisticsView';
import { TextSorterControl } from './text/TextSorterControl';
import { NumberedListControl } from './text/NumberedListControl';
import { WhitespaceCleanerControl } from './text/WhitespaceCleanerControl';
import { LoremIpsumControl } from './text/LoremIpsumControl';
import { TextRepeaterControl } from './text/TextRepeaterControl';
import { TextDeduplicatorControl } from './text/TextDeduplicatorControl';
import { TextEncodingControl } from './text/TextEncodingControl';
import { HtmlExtractorView } from './text/HtmlExtractorView';

interface TextEngineProps {
  tool: ToolDefinition;
}

export const TextEngine: React.FC<TextEngineProps> = ({ tool }) => {
  const [inputText, setInputText] = useState<string>(
    'The quick brown fox jumps over the lazy dog. Text analysis tools provide word counting, case conversion, line sorting, and difference checking.'
  );
  const [secondaryText, setSecondaryText] = useState<string>(
    'The swift brown fox jumps over the sleeping dog. Text analysis tools provide character counting, case conversion, line sorting, and difference comparisons.'
  );
  const [copied, setCopied] = useState(false);

  // Case converter state
  const [selectedCase, setSelectedCase] = useState<string>('uppercase');

  // Find & Replace state
  const [findWord, setFindWord] = useState<string>('browser');
  const [replaceWord, setReplaceWord] = useState<string>('web application');
  const [matchCase, setMatchCase] = useState<boolean>(false);
  const [matchWholeWord, setMatchWholeWord] = useState<boolean>(false);
  const [useRegex, setUseRegex] = useState<boolean>(false);

  // Text sorter state
  const [sortMode, setSortMode] = useState<'az' | 'za' | 'natural' | 'length-asc' | 'length-desc' | 'numeric-asc' | 'numeric-desc' | 'random'>('az');
  const [sortCaseSensitive, setSortCaseSensitive] = useState<boolean>(false);
  const [sortRemoveDuplicates, setSortRemoveDuplicates] = useState<boolean>(false);

  // Numbered list state
  const [listStyle, setListStyle] = useState<'numbers' | 'parentheses' | 'brackets' | 'roman' | 'alpha' | 'bullet' | 'dash' | 'arrow' | 'custom'>('numbers');
  const [listStartIndex, setListStartIndex] = useState<number>(1);
  const [listPrefix, setListPrefix] = useState<string>('');
  const [listSuffix, setListSuffix] = useState<string>('');
  const [listSkipEmpty, setListSkipEmpty] = useState<boolean>(true);

  // Whitespace cleaner state
  const [wsCollapse, setWsCollapse] = useState<boolean>(true);
  const [wsTrim, setWsTrim] = useState<boolean>(true);
  const [wsRemoveBlank, setWsRemoveBlank] = useState<boolean>(true);
  const [wsTabToSpaces, setWsTabToSpaces] = useState<boolean>(true);
  const [wsNormalizeNewlines, setWsNormalizeNewlines] = useState<boolean>(true);

  // Text repeater state
  const [repeatCount, setRepeatCount] = useState<number>(5);
  const [repeatSeparator, setRepeatSeparator] = useState<string>('\n');
  const [repeatLineNumbers, setRepeatLineNumbers] = useState<boolean>(false);

  // Text deduplicator state
  const [dedupScope, setDedupScope] = useState<'lines' | 'words' | 'comma'>('lines');
  const [dedupCaseSensitive, setDedupCaseSensitive] = useState<boolean>(false);
  const [dedupTrimWhitespace, setDedupTrimWhitespace] = useState<boolean>(true);
  const [dedupRemoveEmpty, setDedupRemoveEmpty] = useState<boolean>(true);
  const [dedupSortOutput, setDedupSortOutput] = useState<boolean>(false);

  // Lorem ipsum state
  const [loremQuantity, setLoremQuantity] = useState<number>(3);
  const [loremType, setLoremType] = useState<'paragraphs' | 'sentences' | 'words' | 'lists'>('paragraphs');
  const [loremStartWith, setLoremStartWith] = useState<boolean>(true);
  const [loremHtmlWrap, setLoremHtmlWrap] = useState<boolean>(false);
  const [loremSeed, setLoremSeed] = useState<number>(0);

  // Reverse mode state
  const [reverseMode, setReverseMode] = useState<'chars' | 'words' | 'lines' | 'upsidedown' | 'mirror'>('chars');

  // Slug generator state
  const [slugSeparator, setSlugSeparator] = useState<string>('-');
  const [slugRemoveStopWords, setSlugRemoveStopWords] = useState<boolean>(true);

  // Comprehensive Live Statistics Calculation
  const stats = useMemo(() => {
    return calculateComprehensiveStats(inputText);
  }, [inputText]);

  // Find & Replace match count
  const findMatchCount = useMemo(() => {
    if (!findWord) return 0;
    try {
      let flags = 'g';
      if (!matchCase) flags += 'i';
      let pattern = findWord;
      if (!useRegex) {
        pattern = pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (matchWholeWord) pattern = `\\b${pattern}\\b`;
      }
      const regex = new RegExp(pattern, flags);
      const matches = inputText.match(regex);
      return matches ? matches.length : 0;
    } catch {
      return 0;
    }
  }, [inputText, findWord, matchCase, matchWholeWord, useRegex]);

  // Processed Output calculation
  const processedOutput = useMemo(() => {
    switch (tool.id) {
      case 'case-converter':
        return convertCase(inputText, selectedCase);

      case 'find-replace': {
        if (!findWord) return inputText;
        try {
          let flags = 'g';
          if (!matchCase) flags += 'i';
          let pattern = findWord;
          if (!useRegex) {
            pattern = pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            if (matchWholeWord) pattern = `\\b${pattern}\\b`;
          }
          const regex = new RegExp(pattern, flags);
          return inputText.replace(regex, replaceWord);
        } catch {
          return inputText;
        }
      }

      case 'remove-extra-spaces':
      case 'whitespace-cleaner':
        return cleanWhitespace(inputText, {
          collapseSpaces: wsCollapse,
          trimLines: wsTrim,
          removeBlankLines: wsRemoveBlank,
          tabToSpaces: wsTabToSpaces,
          normalizeNewlines: wsNormalizeNewlines,
        });

      case 'remove-duplicate-lines':
      case 'text-deduplicator':
        return deduplicateText(inputText, {
          scope: dedupScope,
          caseSensitive: dedupCaseSensitive,
          trimWhitespace: dedupTrimWhitespace,
          removeEmpty: dedupRemoveEmpty,
          sortOutput: dedupSortOutput,
        });

      case 'text-sorter':
      case 'alphabetical-text-sorter':
        return sortTextLines(inputText, sortMode, {
          caseSensitive: sortCaseSensitive,
          removeDuplicates: sortRemoveDuplicates,
        });

      case 'numbered-list-generator':
        return formatNumberedList(inputText, listStyle, {
          startIndex: listStartIndex,
          prefix: listPrefix,
          suffix: listSuffix,
          skipEmptyLines: listSkipEmpty,
        });

      case 'text-repeater': {
        const lines: string[] = [];
        const base = inputText.trim() || 'Text to Repeat';
        for (let i = 1; i <= Math.max(1, repeatCount); i++) {
          lines.push(repeatLineNumbers ? `${i}. ${base}` : base);
        }
        return lines.join(repeatSeparator);
      }

      case 'reverse-text':
      case 'text-reverser':
        return reverseTextContent(inputText, reverseMode);

      case 'slug-generator':
      case 'text-to-slug':
        return generateTextSlug(inputText, slugSeparator, slugRemoveStopWords);

      case 'lorem-ipsum-generator':
        return generateLoremIpsum(loremQuantity, loremType, {
          startWithLorem: loremStartWith,
          htmlWrap: loremHtmlWrap,
        });

      case 'text-extractor-from-html':
        return extractTextFromHtml(inputText);

      default:
        return inputText;
    }
  }, [
    inputText,
    tool.id,
    selectedCase,
    findWord,
    replaceWord,
    matchCase,
    matchWholeWord,
    useRegex,
    wsCollapse,
    wsTrim,
    wsRemoveBlank,
    wsTabToSpaces,
    wsNormalizeNewlines,
    dedupScope,
    dedupCaseSensitive,
    dedupTrimWhitespace,
    dedupRemoveEmpty,
    dedupSortOutput,
    sortMode,
    sortCaseSensitive,
    sortRemoveDuplicates,
    listStyle,
    listStartIndex,
    listPrefix,
    listSuffix,
    listSkipEmpty,
    repeatCount,
    repeatSeparator,
    repeatLineNumbers,
    reverseMode,
    slugSeparator,
    slugRemoveStopWords,
    loremQuantity,
    loremType,
    loremStartWith,
    loremHtmlWrap,
    loremSeed,
  ]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([processedOutput || inputText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${tool.slug || 'text'}_output.txt`;
    a.click();
  };

  const handleClear = () => {
    setInputText('');
  };

  const isEncodingOrCipher =
    tool.id.includes('encoder') ||
    tool.id.includes('decoder') ||
    tool.id.includes('json') ||
    tool.id.includes('morse') ||
    tool.id.includes('binary') ||
    tool.id.includes('hex') ||
    tool.id.includes('rot13') ||
    tool.id.includes('cipher');

  return (
    <div id="text-tool-engine" className="w-full bg-white rounded-3xl border border-[#CDE1F2] p-6 sm:p-8 shadow-xs space-y-6">
      {/* Top Quick Stats Pill Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2]/70 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-[#6B8CAE] uppercase tracking-wider block">Words</span>
            <span className="text-xl font-serif-display font-bold text-[#0D1B2A]">{stats.words.toLocaleString()}</span>
          </div>
          <Hash className="w-4 h-4 text-[#1B3A6B]" />
        </div>

        <div className="p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2]/70 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-[#6B8CAE] uppercase tracking-wider block">Characters</span>
            <span className="text-xl font-serif-display font-bold text-[#0D1B2A]">{stats.characters.toLocaleString()}</span>
          </div>
          <Type className="w-4 h-4 text-[#1B3A6B]" />
        </div>

        <div className="p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2]/70 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-[#6B8CAE] uppercase tracking-wider block">Sentences</span>
            <span className="text-xl font-serif-display font-bold text-[#1B3A6B]">{stats.sentences}</span>
          </div>
          <AlignLeft className="w-4 h-4 text-[#1B3A6B]" />
        </div>

        <div className="p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2]/70 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-[#6B8CAE] uppercase tracking-wider block">Reading Time</span>
            <span className="text-xl font-serif-display font-bold text-emerald-700">{stats.readingTimeMin} min</span>
          </div>
          <Clock className="w-4 h-4 text-emerald-700" />
        </div>
      </div>

      {/* Main Interactive Work Area */}
      {tool.id === 'text-diff-checker' ? (
        <TextDiffView
          originalText={inputText}
          modifiedText={secondaryText}
          onChangeOriginal={setInputText}
          onChangeModified={setSecondaryText}
        />
      ) : tool.id === 'text-to-ascii-art' ? (
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-[#3D5A80] uppercase tracking-wider">Input Word / Text (Max 20 chars)</label>
              <button
                type="button"
                onClick={() => setInputText('SPEED')}
                className="text-xs font-semibold text-[#1B3A6B] hover:underline"
              >
                Sample: "SPEED"
              </button>
            </div>
            <input
              type="text"
              value={inputText}
              maxLength={20}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type word to render into ASCII art..."
              className="w-full px-4 py-3 text-sm bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] font-semibold text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
            />
          </div>
          <AsciiArtView inputText={inputText} />
        </div>
      ) : tool.id === 'unicode-text-converter' ? (
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-[#3D5A80] uppercase tracking-wider">Input Text for Fancy Fonts</label>
              {inputText && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="text-xs font-semibold text-rose-700 hover:underline inline-flex items-center space-x-1"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear</span>
                </button>
              )}
            </div>
            <textarea
              rows={3}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type text to convert to 20+ aesthetic Unicode fonts..."
              className="w-full p-4 rounded-2xl border border-[#CDE1F2] text-xs font-sans bg-[#FAF7F2] text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
            />
          </div>
          <UnicodeFancyView inputText={inputText} />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Main Text Input Area */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-[#3D5A80] uppercase tracking-wider">
                {tool.id === 'text-extractor-from-html' ? 'Paste HTML Source Code' : 'Input Text'}
              </label>

              <div className="flex items-center space-x-3 text-xs">
                {inputText && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="font-semibold text-rose-700 hover:underline inline-flex items-center space-x-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleCopy(processedOutput || inputText)}
                  className="font-semibold text-[#1B3A6B] hover:underline inline-flex items-center space-x-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Text'}</span>
                </button>
              </div>
            </div>

            <textarea
              rows={tool.id === 'lorem-ipsum-generator' ? 3 : 7}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                tool.id === 'text-extractor-from-html'
                  ? 'Paste <html> or <p> tags here...'
                  : 'Type or paste your text here...'
              }
              className="w-full p-4 rounded-2xl border border-[#CDE1F2] text-xs font-sans bg-[#FAF7F2] text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B] leading-relaxed"
            />
          </div>

          {/* Dedicated Tool-Specific Interactive Controls */}
          {tool.id === 'case-converter' && (
            <CaseConverterView
              inputText={inputText}
              selectedCase={selectedCase}
              onSelectCase={setSelectedCase}
            />
          )}

          {tool.id === 'find-replace' && (
            <FindReplaceView
              findQuery={findWord}
              replaceQuery={replaceWord}
              matchCase={matchCase}
              matchWholeWord={matchWholeWord}
              useRegex={useRegex}
              matchCount={findMatchCount}
              onFindChange={setFindWord}
              onReplaceChange={setReplaceWord}
              onToggleCase={setMatchCase}
              onToggleWholeWord={setMatchWholeWord}
              onToggleRegex={setUseRegex}
              onReplaceAll={() => {
                setInputText(processedOutput);
              }}
            />
          )}

          {(tool.id === 'remove-extra-spaces' || tool.id === 'whitespace-cleaner') && (
            <WhitespaceCleanerControl
              collapseSpaces={wsCollapse}
              trimLines={wsTrim}
              removeBlankLines={wsRemoveBlank}
              tabToSpaces={wsTabToSpaces}
              normalizeNewlines={wsNormalizeNewlines}
              onToggleCollapse={setWsCollapse}
              onToggleTrim={setWsTrim}
              onToggleRemoveBlank={setWsRemoveBlank}
              onToggleTabToSpaces={setWsTabToSpaces}
              onToggleNormalizeNewlines={setWsNormalizeNewlines}
              charactersSaved={Math.max(0, inputText.length - processedOutput.length)}
            />
          )}

          {(tool.id === 'remove-duplicate-lines' || tool.id === 'text-deduplicator') && (
            <TextDeduplicatorControl
              scope={dedupScope}
              caseSensitive={dedupCaseSensitive}
              trimWhitespace={dedupTrimWhitespace}
              removeEmpty={dedupRemoveEmpty}
              sortOutput={dedupSortOutput}
              onScopeChange={setDedupScope}
              onToggleCaseSensitive={setDedupCaseSensitive}
              onToggleTrimWhitespace={setDedupTrimWhitespace}
              onToggleRemoveEmpty={setDedupRemoveEmpty}
              onToggleSortOutput={setDedupSortOutput}
              originalItemsCount={inputText.split('\n').length}
              uniqueItemsCount={processedOutput ? processedOutput.split('\n').length : 0}
              duplicatesRemoved={Math.max(0, inputText.split('\n').length - (processedOutput ? processedOutput.split('\n').length : 0))}
            />
          )}

          {(tool.id === 'text-sorter' || tool.id === 'alphabetical-text-sorter') && (
            <TextSorterControl
              sortMode={sortMode}
              caseSensitive={sortCaseSensitive}
              removeDuplicates={sortRemoveDuplicates}
              onSortModeChange={setSortMode}
              onToggleCaseSensitive={setSortCaseSensitive}
              onToggleRemoveDuplicates={setSortRemoveDuplicates}
              originalLinesCount={inputText.split('\n').length}
              outputLinesCount={processedOutput ? processedOutput.split('\n').length : 0}
            />
          )}

          {tool.id === 'numbered-list-generator' && (
            <NumberedListControl
              listStyle={listStyle}
              startIndex={listStartIndex}
              prefix={listPrefix}
              suffix={listSuffix}
              skipEmptyLines={listSkipEmpty}
              onStyleChange={setListStyle}
              onStartIndexChange={setListStartIndex}
              onPrefixChange={setListPrefix}
              onSuffixChange={setListSuffix}
              onToggleSkipEmpty={setListSkipEmpty}
            />
          )}

          {tool.id === 'text-repeater' && (
            <TextRepeaterControl
              repeatCount={repeatCount}
              separator={repeatSeparator}
              addLineNumbers={repeatLineNumbers}
              onCountChange={setRepeatCount}
              onSeparatorChange={setRepeatSeparator}
              onToggleLineNumbers={setRepeatLineNumbers}
              outputCharCount={processedOutput.length}
            />
          )}

          {(tool.id === 'reverse-text' || tool.id === 'text-reverser') && (
            <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-3">
              <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
                Reversal Direction Mode
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'chars', label: 'Reverse Characters (srahc)' },
                  { id: 'words', label: 'Reverse Words Order' },
                  { id: 'lines', label: 'Reverse Line Order' },
                  { id: 'upsidedown', label: 'Upside Down (ʇxǝʇ)' },
                  { id: 'mirror', label: 'Mirror Text (ɈxɘɈ)' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setReverseMode(m.id as any)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors border ${
                      reverseMode === m.id
                        ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                        : 'bg-[#FAF7F2] text-[#3D5A80] border-[#CDE1F2]/60 hover:bg-[#E8F1FA]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {tool.id === 'lorem-ipsum-generator' && (
            <LoremIpsumControl
              quantity={loremQuantity}
              type={loremType}
              startWithLorem={loremStartWith}
              htmlWrap={loremHtmlWrap}
              onQuantityChange={setLoremQuantity}
              onTypeChange={setLoremType}
              onToggleStartWithLorem={setLoremStartWith}
              onToggleHtmlWrap={setLoremHtmlWrap}
              onRegenerate={() => setLoremSeed((s) => s + 1)}
            />
          )}

          {tool.id === 'text-extractor-from-html' && (
            <HtmlExtractorView inputText={inputText} onInputChange={setInputText} />
          )}

          {isEncodingOrCipher && (
            <TextEncodingControl toolId={tool.id} inputText={inputText} onInputChange={setInputText} />
          )}

          {/* Live Processed Output Panel (for tools that generate transformed output) */}
          {processedOutput &&
            processedOutput !== inputText &&
            tool.id !== 'case-converter' &&
            tool.id !== 'text-extractor-from-html' &&
            !isEncodingOrCipher && (
              <div className="p-5 bg-white rounded-3xl border border-[#CDE1F2] shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
                    <Sparkles className="w-4 h-4 mr-1.5" /> Processed Output Result
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(processedOutput)}
                      className="inline-flex items-center space-x-1 px-3 py-1 rounded-lg text-xs font-bold bg-[#E8F1FA] text-[#1B3A6B] hover:bg-[#1B3A6B] hover:text-white transition-colors"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDownload}
                      className="inline-flex items-center space-x-1 px-3 py-1 rounded-lg text-xs font-bold bg-[#FAF7F2] text-[#3D5A80] border border-[#CDE1F2] hover:border-[#1B3A6B] transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download .txt</span>
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] text-xs font-mono text-[#0D1B2A] whitespace-pre-wrap max-h-72 overflow-y-auto leading-relaxed select-all">
                  {processedOutput}
                </div>
              </div>
            )}

          {/* Specialized Statistical & Analysis Views */}
          {tool.id === 'word-counter' && <WordCounterView stats={stats} />}

          {tool.id === 'character-counter' && <CharacterCounterView stats={stats} />}

          {tool.id === 'sentence-counter' && <SentenceParagraphView stats={stats} mode="sentence" />}

          {tool.id === 'paragraph-counter' && <SentenceParagraphView stats={stats} mode="paragraph" />}

          {tool.id === 'reading-time-calculator' && <ReadingTimeView stats={stats} />}

          {(tool.id === 'text-statistics-analyzer' || tool.id === 'readability-calculator') && (
            <TextStatisticsView stats={stats} />
          )}
        </div>
      )}
    </div>
  );
};
