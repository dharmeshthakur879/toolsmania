import { ToolDefinition } from '../../types/tools';

export const TEXT_TOOLS: ToolDefinition[] = [
  {
    id: 'word-counter',
    name: 'Word Counter',
    slug: 'word-counter',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Instant real-time word, character, sentence, paragraph, syllable, reading time, and speaking time counter.',
    shortDescription: 'Count words, characters, and sentences.',
    iconName: 'Hash',
    keywords: ['word counter', 'count words', 'character counter', 'reading time', 'text statistics', 'count text'],
    inputType: 'text',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    isPopular: true,
    seoTitle: 'Word Counter Online - Real-Time Word & Character Count | ToolsMania',
    seoDescription: 'Accurate, free real-time word and character counter. Counts sentences, paragraphs, reading speed, and keyword density.',
    howToUse: [
      'Type or paste your text into the editor.',
      'View live counts for words, characters, sentences, paragraphs, and reading duration.',
      'Check top keyword frequencies.',
      'Copy clean text or clear with one click.'
    ],
    features: [
      'Live reactive counter with zero lag',
      'Calculates silent reading time & speaking time',
      'Detailed top 10 keyword density breakdown',
      'One-click copy and clear'
    ],
    faq: [
      {
        question: 'Does the counter update as I type?',
        answer: 'Yes! All calculations update in real time with zero delay.'
      }
    ],
    relatedToolSlugs: ['character-counter', 'sentence-counter', 'reading-time-calculator', 'case-converter']
  },
  {
    id: 'character-counter',
    name: 'Character Counter',
    slug: 'character-counter',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Precision character counting tool displaying characters with spaces, without spaces, letters, numbers, and symbols.',
    shortDescription: 'Detailed character count breakdown.',
    iconName: 'Type',
    keywords: ['character counter', 'count letters', 'characters with spaces', 'characters without spaces', 'letter count'],
    inputType: 'text',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    seoTitle: 'Character Counter Online - Precise Letter & Symbol Counter | ToolsMania',
    seoDescription: 'Count characters with and without spaces, alphanumeric characters, punctuation, and byte sizes in real-time.',
    howToUse: [
      'Enter or paste your text.',
      'Inspect detailed metrics for letters, digits, spaces, and special symbols.',
      'Copy statistics or text.'
    ],
    features: [
      'Characters with spaces & without spaces',
      'Breakdown of uppercase letters, lowercase letters, numbers, and special characters',
      'UTF-8 and UTF-16 byte estimations',
      'Copy summary with one click'
    ],
    faq: [
      {
        question: 'How do spaces affect character count?',
        answer: 'This tool separates character counts with and without whitespace so you can match specific publisher guidelines.'
      }
    ],
    relatedToolSlugs: ['word-counter', 'social-media-character-counter', 'case-converter']
  },
  {
    id: 'sentence-counter',
    name: 'Sentence Counter & Analysis',
    slug: 'sentence-counter',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Count sentences, analyze average words per sentence, and identify overly complex or long sentences.',
    shortDescription: 'Count sentences and analyze sentence complexity.',
    iconName: 'AlignJustify',
    keywords: ['sentence counter', 'count sentences', 'sentence length checker', 'average sentence length'],
    inputType: 'text',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    seoTitle: 'Sentence Counter Online - Analyze Sentence Structure | ToolsMania',
    seoDescription: 'Count sentences and measure average words per sentence to improve writing flow and clarity.',
    howToUse: [
      'Paste your article, essay, or copy.',
      'View total sentence count, shortest sentence, longest sentence, and average words per sentence.',
      'Identify complex sentences for editing.'
    ],
    features: [
      'Detects standard punctuation sentence terminators (. ! ?)',
      'Highlights long sentences (25+ words) needing simplification',
      'Calculates average sentence length metric',
      '100% private in-browser analysis'
    ],
    faq: [
      {
        question: 'What is an optimal average sentence length?',
        answer: 'For readability, an average of 14 to 18 words per sentence keeps readers engaged and ensures clear comprehension.'
      }
    ],
    relatedToolSlugs: ['word-counter', 'paragraph-counter', 'reading-time-calculator']
  },
  {
    id: 'paragraph-counter',
    name: 'Paragraph Counter',
    slug: 'paragraph-counter',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Count paragraphs, calculate average sentences per paragraph, and inspect document layout balance.',
    shortDescription: 'Count paragraphs and check pacing.',
    iconName: 'AlignLeft',
    keywords: ['paragraph counter', 'count paragraphs', 'paragraph analyzer', 'text structure'],
    inputType: 'text',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    seoTitle: 'Paragraph Counter Online - Analyze Paragraph Structure | ToolsMania',
    seoDescription: 'Count paragraphs and analyze structural pacing in your articles and essays. Free and instant.',
    howToUse: [
      'Paste your text into the editor.',
      'View paragraph count, words per paragraph, and empty line statistics.',
      'Copy results.'
    ],
    features: [
      'Ignores trailing empty whitespace lines',
      'Calculates average words and sentences per paragraph',
      'Visual breakdown table',
      'Real-time updates'
    ],
    faq: [
      {
        question: 'Does this count blank lines as paragraphs?',
        answer: 'No, blank lines are automatically excluded from the substantive paragraph count.'
      }
    ],
    relatedToolSlugs: ['sentence-counter', 'word-counter', 'remove-extra-spaces']
  },
  {
    id: 'reading-time-calculator',
    name: 'Reading Time Calculator',
    slug: 'reading-time-calculator',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Estimate silent reading time and speaking/presentation time across multiple speeds (slow, average, fast).',
    shortDescription: 'Calculate reading and speaking duration.',
    iconName: 'Clock',
    keywords: ['reading time calculator', 'speech time calculator', 'calculate reading duration', 'words to minutes'],
    inputType: 'text',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    isPopular: true,
    seoTitle: 'Reading Time Calculator Online - Silent & Speech Time | ToolsMania',
    seoDescription: 'Calculate how long it takes to read or speak any text. Ideal for blog posts, speeches, and presentations.',
    howToUse: [
      'Paste your script, article, or presentation text.',
      'Review estimated silent reading time and spoken presentation duration.',
      'Adjust custom Words Per Minute (WPM) slider as needed.'
    ],
    features: [
      'Silent reading speeds: Slow (150 WPM), Average (220 WPM), Fast (300 WPM)',
      'Speech/presentation speeds: Slow (110 WPM), Normal (140 WPM), Fast (170 WPM)',
      'Custom WPM slider',
      'Formatted in minutes and seconds'
    ],
    faq: [
      {
        question: 'What is standard speech speed for presentations?',
        answer: 'Around 130-150 words per minute is standard for clear keynote presentations and lectures.'
      }
    ],
    relatedToolSlugs: ['word-counter', 'document-word-counter']
  },
  {
    id: 'case-converter',
    name: 'Case Converter',
    slug: 'case-converter',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Convert text between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, kebab-case, snake_case, PascalCase, and Alternating Case.',
    shortDescription: 'Convert text between multiple cases.',
    iconName: 'Sparkles',
    keywords: ['case converter', 'uppercase converter', 'lowercase converter', 'title case', 'camelcase', 'kebab-case', 'snake_case'],
    inputType: 'text',
    outputType: 'text',
    processingMethod: 'client-browser',
    isPopular: true,
    seoTitle: 'Case Converter Online - UPPERCASE, lowercase, Title Case | ToolsMania',
    seoDescription: 'Convert text case instantly. Title Case, UPPERCASE, lowercase, Sentence case, camelCase, snake_case, and kebab-case.',
    howToUse: [
      'Type or paste text into the box.',
      'Click the button for your desired case (e.g. "Title Case", "UPPERCASE", "camelCase").',
      'Click "Copy to Clipboard" to use your converted text.'
    ],
    features: [
      '10+ case formats: UPPERCASE, lowercase, Title Case, Sentence case, Capitalized, camelCase, kebab-case, snake_case, PascalCase, Alternating Case, InVeRsE CaSe',
      'Smart title capitalization (preserves minor words like "of", "and", "the")',
      'One-click instant copy',
      'Live character & word counter'
    ],
    faq: [
      {
        question: 'Does Title Case follow standard grammar rules?',
        answer: 'Yes, Title Case capitalizes primary words while keeping standard articles and conjunctions lowercase unless at the start of a title.'
      }
    ],
    relatedToolSlugs: ['remove-extra-spaces', 'word-counter', 'seo-slug-generator']
  },
  {
    id: 'remove-extra-spaces',
    name: 'Remove Extra Spaces & Blank Lines',
    slug: 'remove-extra-spaces',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Clean up text by removing consecutive spaces, leading/trailing whitespace, redundant empty lines, and fixing tab indentation.',
    shortDescription: 'Clean unnecessary spaces and blank lines.',
    iconName: 'Minimize',
    keywords: ['remove extra spaces', 'clean text', 'strip whitespace', 'remove blank lines', 'trim spaces'],
    inputType: 'text',
    outputType: 'text',
    processingMethod: 'client-browser',
    seoTitle: 'Remove Extra Spaces & Blank Lines Online | ToolsMania',
    seoDescription: 'Clean multiple spaces, trailing whitespace, and excessive empty lines from your text in one click.',
    howToUse: [
      'Paste your messy or unformatted text.',
      'Select cleaning options: Single space between words, Trim leading/trailing, Remove consecutive blank lines, Replace tabs with spaces.',
      'Click "Clean Text".',
      'Copy the cleaned result.'
    ],
    features: [
      'Collapses multiple spaces into single spaces',
      'Removes trailing whitespace from every line',
      'Eliminates duplicate empty lines',
      'Converts tabs to spaces or vice-versa'
    ],
    faq: [
      {
        question: 'Can I preserve intentional paragraph breaks while cleaning spaces?',
        answer: 'Yes! You can enable "Keep Single Empty Line" so your paragraphs remain formatted while all stray spaces are cleaned.'
      }
    ],
    relatedToolSlugs: ['case-converter', 'remove-duplicate-lines', 'text-sorter']
  },
  {
    id: 'remove-duplicate-lines',
    name: 'Remove Duplicate Lines',
    slug: 'remove-duplicate-lines',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Deduplicate text lists, email addresses, URLs, or data lines with case-sensitive and trimming options.',
    shortDescription: 'Remove duplicate lines from lists.',
    iconName: 'ListFilter',
    keywords: ['remove duplicate lines', 'deduplicate list', 'delete duplicate lines', 'unique lines only', 'list deduplicator'],
    inputType: 'text',
    outputType: 'text',
    processingMethod: 'client-browser',
    isPopular: true,
    seoTitle: 'Remove Duplicate Lines Online - Fast List Deduplicator | ToolsMania',
    seoDescription: 'Remove duplicate lines from text, email lists, or data. Fast, secure, with options for case sensitivity and empty line stripping.',
    howToUse: [
      'Paste your list of items (one per line).',
      'Configure options: Case-sensitive, Trim whitespace, Remove empty lines.',
      'Click "Remove Duplicates".',
      'View how many duplicate lines were removed and copy unique items.'
    ],
    features: [
      'Instant deduplication showing exact count of removed duplicates',
      'Case-sensitive or case-insensitive matching',
      'Option to sort unique lines alphabetically',
      'Fast client-side processing for large lists'
    ],
    faq: [
      {
        question: 'Can I sort the unique list automatically?',
        answer: 'Yes! Check "Sort Results Alphabetically" to sort items from A to Z.'
      }
    ],
    relatedToolSlugs: ['text-sorter', 'remove-extra-spaces', 'find-replace']
  },
  {
    id: 'text-sorter',
    name: 'Text & Line Sorter',
    slug: 'text-sorter',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Sort lists and lines alphabetically (A-Z, Z-A), numerically, by line length, in natural order, or randomize lines.',
    shortDescription: 'Sort lines alphabetically, numerically, or randomly.',
    iconName: 'ArrowUpDown',
    keywords: ['text sorter', 'sort lines', 'alphabetize list', 'sort a to z', 'numerical sort', 'shuffle lines'],
    inputType: 'text',
    outputType: 'text',
    processingMethod: 'client-browser',
    seoTitle: 'Text Sorter Online - Alphabetize & Sort Lists Free | ToolsMania',
    seoDescription: 'Sort text lines alphabetically (A-Z, Z-A), by character length, numerically, or shuffle randomly. Free online sorter.',
    howToUse: [
      'Paste your list of lines.',
      'Choose sort mode: Alphabetical (A-Z or Z-A), Numerical, Line Length (Short to Long / Long to Short), or Shuffle.',
      'Click "Sort Text".',
      'Copy the sorted list.'
    ],
    features: [
      'Alphabetical (A-Z / Z-A) and Natural human sorting (Item 1, Item 2, Item 10)',
      'Numerical sorting for numeric values',
      'Sort by line length or random shuffle',
      'One-click copy to clipboard'
    ],
    faq: [
      {
        question: 'What is "Natural Sort"?',
        answer: 'Natural sort orders numbers logically (e.g. 1, 2, 10) instead of ASCII order (1, 10, 2).'
      }
    ],
    relatedToolSlugs: ['remove-duplicate-lines', 'reverse-text', 'find-replace']
  },
  {
    id: 'text-diff-checker',
    name: 'Text Diff & Difference Checker',
    slug: 'text-diff-checker',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Compare two text snippets side-by-side or inline with visual green/red highlighting for added, removed, and modified characters.',
    shortDescription: 'Compare two texts and highlight differences.',
    iconName: 'GitCompare',
    keywords: ['text diff checker', 'compare text', 'text difference tool', 'compare two files', 'diff viewer'],
    inputType: 'dual-text',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    isPopular: true,
    seoTitle: 'Text Diff Checker Online - Compare Two Texts Free | ToolsMania',
    seoDescription: 'Compare two text passages or code files side-by-side with color-coded difference highlights. Free & instant.',
    howToUse: [
      'Paste Original Text on the left and Modified Text on the right.',
      'Choose comparison granularity (By Words, By Characters, or By Lines).',
      'Review color-coded additions (green) and removals (red).',
      'View exact change count metrics.'
    ],
    features: [
      'Side-by-side split view and unified inline diff view',
      'Word-level, line-level, and character-level diff granularity',
      'Detailed stats on additions, deletions, and unchanged parts',
      'Runs locally using high-performance Myers diff algorithm'
    ],
    faq: [
      {
        question: 'Can I compare code snippets?',
        answer: 'Yes! Diff works on plain text, HTML, CSS, JavaScript, JSON, or any code format.'
      }
    ],
    relatedToolSlugs: ['word-counter', 'find-replace', 'remove-duplicate-lines']
  },
  {
    id: 'reverse-text',
    name: 'Reverse Text Generator',
    slug: 'reverse-text',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Reverse text character-by-character, word-by-word, line-by-line, or flip text upside down for fun and puzzles.',
    shortDescription: 'Reverse text by character, word, or line.',
    iconName: 'FlipHorizontal',
    keywords: ['reverse text', 'backwards text generator', 'reverse words', 'mirror text', 'reverse lines'],
    inputType: 'text',
    outputType: 'text',
    processingMethod: 'client-browser',
    seoTitle: 'Reverse Text Generator Online - Backwards Text | ToolsMania',
    seoDescription: 'Reverse text characters, words, or lines instantly. Free backwards text maker with one-click copy.',
    howToUse: [
      'Type or paste text into the input box.',
      'Select reverse mode: Reverse Characters, Reverse Words, or Reverse Lines.',
      'Copy your backwards text.'
    ],
    features: [
      'Character reversal (Hello → olleH)',
      'Word order reversal (Hello World → World Hello)',
      'Line order reversal (bottom-to-top)',
      'Instant copy to clipboard'
    ],
    faq: [
      {
        question: 'Does this support emojis and Unicode?',
        answer: 'Yes, Unicode grapheme clusters and emojis are preserved properly.'
      }
    ],
    relatedToolSlugs: ['text-sorter', 'case-converter']
  },
  {
    id: 'find-replace',
    name: 'Find & Replace Text',
    slug: 'find-replace',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Powerful find and replace utility with case-sensitivity, whole word matching, regex support, and total match count.',
    shortDescription: 'Find and replace text with Regex support.',
    iconName: 'Search',
    keywords: ['find and replace', 'search and replace', 'replace text', 'regex find and replace', 'batch word replacer'],
    inputType: 'form',
    outputType: 'text',
    processingMethod: 'client-browser',
    seoTitle: 'Find & Replace Text Online - Regex & Case Matching | ToolsMania',
    seoDescription: 'Find and replace words, phrases, or Regex patterns in text. Real-time match count and one-click replacement.',
    howToUse: [
      'Paste your content into the main editor.',
      'Enter the text or pattern to find and the replacement text.',
      'Toggle Match Case, Whole Words Only, or Regular Expression (Regex).',
      'Click "Replace All" and copy the modified text.'
    ],
    features: [
      'Real-time live match counter',
      'Supports full JavaScript Regular Expressions (Regex)',
      'Case-sensitive & whole word boundary matching',
      'Client-side execution'
    ],
    faq: [
      {
        question: 'Can I use Regex capture groups in the replacement?',
        answer: 'Yes! When Regex mode is enabled, you can use $1, $2 capture groups in your replacement string.'
      }
    ],
    relatedToolSlugs: ['remove-extra-spaces', 'case-converter', 'text-diff-checker']
  },
  {
    id: 'lorem-ipsum-generator',
    name: 'Lorem Ipsum Dummy Text Generator',
    slug: 'lorem-ipsum-generator',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Generate customizable placeholder Lorem Ipsum dummy text by paragraphs, sentences, words, or bullet lists.',
    shortDescription: 'Generate custom Lorem Ipsum placeholder text.',
    iconName: 'FileText',
    keywords: ['lorem ipsum generator', 'placeholder text', 'dummy text', 'lipsum generator', 'filler text'],
    inputType: 'form',
    outputType: 'text',
    processingMethod: 'client-browser',
    isNew: true,
    seoTitle: 'Lorem Ipsum Generator Online - Custom Placeholder Text | ToolsMania',
    seoDescription: 'Generate classic Lorem Ipsum dummy text by paragraphs, sentences, or word count. Instant copy with HTML tag options.',
    howToUse: [
      'Choose whether to generate Paragraphs, Sentences, or Words.',
      'Specify quantity (e.g. 5 paragraphs).',
      'Optionally toggle HTML <p> tags or "Start with Lorem ipsum...".',
      'Click "Generate" and copy the placeholder text.'
    ],
    features: [
      'Generate by Paragraphs, Sentences, Words, or Bullet lists',
      'Option to wrap in HTML <p> or <li> markup',
      'Authentic classical Latin placeholder vocabulary',
      'One-click instant copy'
    ],
    faq: [
      {
        question: 'What is Lorem Ipsum?',
        answer: 'Lorem Ipsum is standard dummy text used by designers and developers to showcase typography and layout without distracting readers.'
      }
    ],
    relatedToolSlugs: ['word-counter', 'case-converter']
  },
  {
    id: 'text-repeater',
    name: 'Text Repeater',
    slug: 'text-repeater',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Repeat any text, phrase, or emoji hundreds or thousands of times with custom delimiters, spaces, or newlines.',
    shortDescription: 'Repeat text multiple times with custom delimiters.',
    iconName: 'Repeat',
    keywords: ['text repeater', 'repeat text 1000 times', 'word multiplier', 'spam text generator', 'repeat message online'],
    inputType: 'form',
    outputType: 'text',
    processingMethod: 'client-browser',
    isPopular: true,
    isNew: true,
    seoTitle: 'Text Repeater Online - Repeat Words & Emojis | ToolsMania',
    seoDescription: 'Repeat any word, text string, or emoji up to 10,000 times with newline, comma, space, or custom separators.',
    howToUse: [
      'Enter the text or emoji you want to repeat.',
      'Enter repetition count (e.g. 50, 100, 1000).',
      'Choose separator (Newline, Space, Comma, or Custom string).',
      'Click "Generate Repeated Text" and copy to clipboard.'
    ],
    features: [
      'Instant multiplication up to 10,000 repetitions',
      'Configurable delimiter (Newline, Space, Period, or Custom symbol)',
      'Option to add line numbering prefix (1. 2. 3...)',
      'One-click instant copy'
    ],
    faq: [
      {
        question: 'Can I repeat emojis?',
        answer: 'Yes! You can repeat emojis, special Unicode characters, and multi-line paragraphs.'
      }
    ],
    relatedToolSlugs: ['lorem-ipsum-generator', 'numbered-list-generator']
  },
  {
    id: 'text-reverser',
    name: 'Text Reverser (Backwards & Word Flip)',
    slug: 'text-reverser',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Reverse character sequence, flip word order, invert upside-down text, or reverse entire line structures.',
    shortDescription: 'Reverse words and letter order.',
    iconName: 'Shuffle',
    keywords: ['text reverser', 'reverse text online', 'backwards text generator', 'flip text backwards', 'reverse word order'],
    inputType: 'text',
    outputType: 'text',
    processingMethod: 'client-browser',
    isNew: true,
    seoTitle: 'Text Reverser Online - Reverse Letters & Flip Words | ToolsMania',
    seoDescription: 'Reverse letters backwards, flip word sequence, or turn text upside down with one click in your browser.',
    howToUse: [
      'Type or paste your text.',
      'Select reversal mode: Reverse Characters ("olleH"), Reverse Words ("World Hello"), Reverse Lines, or Upside Down.',
      'Copy the reversed text.'
    ],
    features: [
      'Reverse all characters ("gnirtS")',
      'Reverse word order ("World Hello")',
      'Reverse line-by-line order',
      'Upside down flip text using Unicode mapping'
    ],
    faq: [
      {
        question: 'What is upside-down text used for?',
        answer: 'Upside down text (e.g. ˙ʇxǝʇ) is popular on social media profiles, bios, and gaming tags.'
      }
    ],
    relatedToolSlugs: ['reverse-text', 'unicode-text-converter']
  },
  {
    id: 'alphabetical-text-sorter',
    name: 'Alphabetical Text Sorter (A-Z / Z-A)',
    slug: 'alphabetical-text-sorter',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Sort lists, names, keywords, and text lines alphabetically (A to Z or Z to A), by length, or numerically.',
    shortDescription: 'Sort lines alphabetically A-Z or Z-A.',
    iconName: 'ArrowDownAZ',
    keywords: ['alphabetical text sorter', 'sort list alphabetically', 'a to z sorter', 'alphabetize list online', 'sort names'],
    inputType: 'text',
    outputType: 'text',
    processingMethod: 'client-browser',
    isPopular: true,
    isNew: true,
    seoTitle: 'Alphabetical Text Sorter - Sort Lines A-Z Online | ToolsMania',
    seoDescription: 'Sort lines of text alphabetically (A-Z or Z-A), natural numerical sorting, or string length order instantly.',
    howToUse: [
      'Paste your list or lines of text.',
      'Choose sorting mode: A-Z, Z-A, Shortest to Longest, or Natural Numerical.',
      'Click "Sort Text" and copy result.'
    ],
    features: [
      'Case-sensitive or case-insensitive alphabetical sorting',
      'Natural number sorting (handles item1, item2, item10 correctly)',
      'Sort by string character length',
      'Optional duplicate line removal toggle'
    ],
    faq: [
      {
        question: 'What is natural numerical sorting?',
        answer: 'Natural sorting orders numbers logically (1, 2, 9, 10) instead of ASCII alphabetical sorting (1, 10, 2, 9).'
      }
    ],
    relatedToolSlugs: ['text-sorter', 'remove-duplicate-lines']
  },
  {
    id: 'numbered-list-generator',
    name: 'Numbered List & Prefix Generator',
    slug: 'numbered-list-generator',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Add sequential numbers (1., 2.), Roman numerals (I., II.), alphabet letters (A., B.), or custom bullet prefixes to lines.',
    shortDescription: 'Add numbers/bullets to lines.',
    iconName: 'ListOrdered',
    keywords: ['numbered list generator', 'add numbers to lines', 'prefix text lines', 'bullet point maker', 'roman numeral list'],
    inputType: 'text',
    outputType: 'text',
    processingMethod: 'client-browser',
    isNew: true,
    seoTitle: 'Numbered List Generator - Add Numbers & Bullets Online | ToolsMania',
    seoDescription: 'Add numbers, Roman numerals, letters, bullet points, or custom prefixes/suffixes to every line of text.',
    howToUse: [
      'Paste unnumbered items or list lines.',
      'Choose style (1. 2. 3. / 1) 2) 3) / [1] [2] / I. II. III. / • / - / Custom).',
      'Set starting number and copy your formatted list.'
    ],
    features: [
      'Multiple numbering formats: Numbers, Roman Numerals, Letters (A, B, C)',
      'Custom prefix and suffix attachments (e.g. quotes, brackets, emojis)',
      'Custom start index offset',
      'Automatic empty line skip option'
    ],
    faq: [
      {
        question: 'Can I add suffixes like commas or brackets to every line too?',
        answer: 'Yes! You can specify both custom prefix and suffix strings.'
      }
    ],
    relatedToolSlugs: ['text-repeater', 'alphabetical-text-sorter']
  },
  {
    id: 'text-deduplicator',
    name: 'Text & Word Deduplicator',
    slug: 'text-deduplicator',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Find and remove duplicate words, repeated sentences, or redundant lines while maintaining original ordering.',
    shortDescription: 'Remove duplicate words & phrases.',
    iconName: 'Filter',
    keywords: ['text deduplicator', 'remove duplicate words', 'deduplicate list', 'delete repeated words', 'clean redundant text'],
    inputType: 'text',
    outputType: 'text',
    processingMethod: 'client-browser',
    isPopular: true,
    isNew: true,
    seoTitle: 'Text Deduplicator Online - Remove Repeated Words & Lines | ToolsMania',
    seoDescription: 'Remove duplicate words, list items, or sentences from text. Retains first occurrence and cleans redundant keywords.',
    howToUse: [
      'Paste your text or comma-separated list of keywords.',
      'Select deduplication scope (By Line, By Word, or By Comma Separator).',
      'Click "Deduplicate" and copy clean list.'
    ],
    features: [
      'Line-level, word-level, and comma-separated deduplication',
      'Case-sensitive or case-insensitive matching',
      'Shows duplicate count statistics report',
      'Preserves original list order'
    ],
    faq: [
      {
        question: 'Can I deduplicate comma-separated SEO keywords?',
        answer: 'Yes! Select comma-separated mode to trim spaces and remove duplicate tags instantly.'
      }
    ],
    relatedToolSlugs: ['remove-duplicate-lines', 'whitespace-cleaner']
  },
  {
    id: 'whitespace-cleaner',
    name: 'Whitespace Cleaner & Formatter',
    slug: 'whitespace-cleaner',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Clean multiple consecutive spaces, strip trailing/leading whitespace, remove blank lines, and convert tabs to spaces.',
    shortDescription: 'Clean spaces, tabs, and line breaks.',
    iconName: 'Sparkles',
    keywords: ['whitespace cleaner', 'remove extra spaces', 'clean tabs spaces', 'strip trailing whitespace', 'remove blank lines'],
    inputType: 'text',
    outputType: 'text',
    processingMethod: 'client-browser',
    isNew: true,
    seoTitle: 'Whitespace Cleaner Online - Clean Extra Spaces & Tabs | ToolsMania',
    seoDescription: 'Strip leading/trailing spaces, collapse multiple spaces into single spaces, normalize line breaks, and convert tabs.',
    howToUse: [
      'Paste your messy text or code snippet.',
      'Toggle cleanup rules (Collapse multiple spaces, Trim line ends, Remove empty lines, Tabs to 2/4 spaces).',
      'Click "Clean Whitespace" and copy clean text.'
    ],
    features: [
      'Collapse consecutive spaces to 1 space',
      'Trim leading and trailing whitespace from every line',
      'Remove consecutive empty lines',
      'Convert tabs to 2 or 4 spaces'
    ],
    faq: [
      {
        question: 'Will this affect paragraph indentation in code?',
        answer: 'You can configure whether to preserve leading indentation or trim all edges.'
      }
    ],
    relatedToolSlugs: ['remove-extra-spaces', 'text-deduplicator']
  },
  {
    id: 'text-to-ascii-art',
    name: 'Text to ASCII Art Banner Generator',
    slug: 'text-to-ascii-art',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Convert plain words and headings into large, stylish ASCII art text banners (Standard, Slant, Big, Block, Cyberpunk).',
    shortDescription: 'Convert text to stylized ASCII banners.',
    iconName: 'Code',
    keywords: ['text to ascii art', 'ascii text generator', 'ascii banner maker', 'figlet online', 'big text generator'],
    inputType: 'form',
    outputType: 'code',
    processingMethod: 'client-browser',
    isPopular: true,
    isNew: true,
    seoTitle: 'Text to ASCII Art Generator - Cool FIGlet Banners Online | ToolsMania',
    seoDescription: 'Transform standard text into retro ASCII art banners for code comments, terminal readmes, and social posts.',
    howToUse: [
      'Enter your text or title.',
      'Select ASCII font style (Standard, Big, Slant, Shadow, Block).',
      'Copy generated ASCII banner to clipboard with one click.'
    ],
    features: [
      'Multiple classic ASCII font styles (Standard, Block, Slant, 3D Outline)',
      'Monospaced visual preview with instant copy button',
      'Perfect for README.md, code comments, and Discord banners',
      '100% client-side'
    ],
    faq: [
      {
        question: 'Where can I use ASCII art banners?',
        answer: 'You can paste ASCII art in GitHub README files, code headers, terminal startup screens, and Discord messages.'
      }
    ],
    relatedToolSlugs: ['unicode-text-converter', 'text-repeater']
  },
  {
    id: 'unicode-text-converter',
    name: 'Unicode Fancy Text Converter',
    slug: 'unicode-text-converter',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Convert standard text into 20+ aesthetic Unicode fonts including Bold Serif, Italic, Script/Cursive, Gothic, and Bubble text.',
    shortDescription: 'Convert to bold, italic, fancy Unicode fonts.',
    iconName: 'Type',
    keywords: ['unicode text converter', 'fancy text generator', 'bold text for instagram', 'cursive text generator', 'copy paste fonts'],
    inputType: 'text',
    outputType: 'text',
    processingMethod: 'client-browser',
    isPopular: true,
    isNew: true,
    seoTitle: 'Fancy Unicode Text Converter - Aesthetic Copy & Paste Fonts | ToolsMania',
    seoDescription: 'Convert plain text into bold, cursive, Fraktur gothic, circle, and aesthetic Unicode fonts for Instagram, Twitter, and TikTok.',
    howToUse: [
      'Type or paste your text.',
      'Browse through 20+ real-time converted Unicode font styles.',
      'Click on any style card to copy to clipboard instantly.'
    ],
    features: [
      '20+ Unicode font styles: Bold Serif, Script, Gothic, Double-Struck, Bubble, Small Caps',
      'Compatible with Instagram bios, Twitter/X posts, and Discord usernames',
      'Live responsive preview as you type',
      'One-click clipboard copy'
    ],
    faq: [
      {
        question: 'Do these fancy fonts work on all phones and social apps?',
        answer: 'Yes! They use standard universal Unicode mathematical and aesthetic symbols supported on iOS, Android, and desktop browsers.'
      }
    ],
    relatedToolSlugs: ['text-to-ascii-art', 'case-converter']
  },
  {
    id: 'text-extractor-from-html',
    name: 'Text Extractor from HTML & Webpages',
    slug: 'text-extractor-from-html',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Strip all HTML tags, scripts, stylesheets, and iframe code to extract clean, readable plain text from raw HTML markup.',
    shortDescription: 'Extract plain text from raw HTML markup.',
    iconName: 'FileCode2',
    keywords: ['text extractor from html', 'strip html tags', 'html to plain text', 'clean html to text', 'extract article text'],
    inputType: 'text',
    outputType: 'text',
    processingMethod: 'client-browser',
    isNew: true,
    seoTitle: 'HTML to Plain Text Extractor Online - Strip HTML Tags | ToolsMania',
    seoDescription: 'Convert raw HTML code into clean plain text. Strips <script>, <style>, and formatting tags while keeping readable paragraphs.',
    howToUse: [
      'Paste your raw HTML markup or webpage source code.',
      'Click "Extract Clean Text".',
      'Copy the sanitized plain text.'
    ],
    features: [
      'DOMParser-based extraction strips malicious tags and scripts',
      'Preserves paragraph breaks and list structures',
      'Decodes HTML entities (e.g. &amp; &quot; &mdash;)',
      'Client-side sanitization'
    ],
    faq: [
      {
        question: 'Does this strip hidden scripts and CSS styles?',
        answer: 'Yes! All <script>, <style>, <nav>, and header/footer boilerplates are eliminated.'
      }
    ],
    relatedToolSlugs: ['whitespace-cleaner', 'word-counter']
  },
  {
    id: 'text-statistics-analyzer',
    name: 'Text Statistics & Readability Analyzer',
    slug: 'text-statistics-analyzer',
    category: 'text-tools',
    categoryName: 'Text Tools',
    description: 'Analyze Flesch-Kincaid reading ease, Gunning Fog index, lexical diversity, syllable counts, and sentence complexity.',
    shortDescription: 'Comprehensive readability & vocabulary metrics.',
    iconName: 'BarChart2',
    keywords: ['text statistics analyzer', 'flesch kincaid readability', 'gunning fog index', 'text complexity checker', 'lexical diversity'],
    inputType: 'text',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    isPopular: true,
    isNew: true,
    seoTitle: 'Text Statistics & Readability Analyzer Online | ToolsMania',
    seoDescription: 'Calculate Flesch Reading Ease score, US Grade Level, average sentence length, syllable distribution, and vocabulary uniqueness.',
    howToUse: [
      'Paste your article, essay, or blog post.',
      'Instantly view Readability Score, Grade Level, and Word Difficulty.',
      'Export comprehensive readability breakdown.'
    ],
    features: [
      'Flesch-Kincaid Reading Ease (0-100 scale) and Grade Level',
      'Gunning Fog Index and Automated Readability Index (ARI)',
      'Lexical diversity percentage and unique word ratio',
      'Average words per sentence and syllables per word metrics'
    ],
    faq: [
      {
        question: 'What is a good Flesch Reading Ease score?',
        answer: 'A score of 60–70 is ideal for general web content (equivalent to 8th–9th grade reading level).'
      }
    ],
    relatedToolSlugs: ['word-counter', 'reading-time-calculator']
  }
];
