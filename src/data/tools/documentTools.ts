import { ToolDefinition } from '../../types/tools';

export const DOCUMENT_TOOLS: ToolDefinition[] = [
  {
    id: 'docx-to-pdf',
    name: 'DOCX to PDF',
    slug: 'docx-to-pdf',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Convert Microsoft Word (.docx) documents into clean, universally readable PDF files in seconds.',
    shortDescription: 'Convert DOCX documents to PDF format.',
    iconName: 'FileText',
    keywords: ['docx to pdf', 'word to pdf', 'convert docx to pdf', 'word document into pdf'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.docx'],
    isPopular: true,
    seoTitle: 'DOCX to PDF Converter Online - Word to PDF Free | ToolsMania',
    seoDescription: 'Convert Word .docx documents to PDF format online. 100% private client-side conversion with zero file limits.',
    howToUse: [
      'Upload your .docx file.',
      'Configure font size and page margins.',
      'Click "Convert to PDF".',
      'Download your formatted PDF document.'
    ],
    features: [
      'Extracts styled paragraphs, headings, bullet lists, and tables',
      'Accurate pagination and margin formatting',
      'Client-side execution with mammoth and jsPDF',
      'No data upload to third-party servers'
    ],
    faq: [
      {
        question: 'Does this tool support password protected DOCX files?',
        answer: 'Please remove password protection from the document before converting.'
      }
    ],
    relatedToolSlugs: ['txt-to-pdf', 'pdf-to-docx', 'document-text-extractor']
  },
  {
    id: 'pdf-to-docx',
    name: 'PDF to DOCX',
    slug: 'pdf-to-docx',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Extract readable text, paragraphs, and structure from PDF documents and export as an editable Microsoft Word (.docx) file.',
    shortDescription: 'Convert PDF into editable DOCX file.',
    iconName: 'FileSpreadsheet',
    keywords: ['pdf to docx', 'pdf to word', 'convert pdf to word document', 'editable pdf to word'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    isPopular: true,
    seoTitle: 'PDF to DOCX Converter - Convert PDF to Word Free | ToolsMania',
    seoDescription: 'Convert PDF files into editable Word .docx files online. Fast, secure, and completely free.',
    howToUse: [
      'Upload the PDF document you wish to convert.',
      'Click "Convert to DOCX".',
      'Download your editable Microsoft Word document.'
    ],
    features: [
      'Converts PDF content into structured Word paragraphs and headings',
      'Generates native OpenXML (.docx) files readable in MS Word, LibreOffice, and Google Docs',
      'In-browser extraction preserving privacy',
      'Instant download'
    ],
    faq: [
      {
        question: 'Can I edit the generated DOCX file in Google Docs?',
        answer: 'Yes! The resulting .docx is fully compatible with Microsoft Word, Google Docs, Apple Pages, and LibreOffice.'
      }
    ],
    relatedToolSlugs: ['docx-to-pdf', 'document-text-extractor', 'txt-to-docx']
  },
  {
    id: 'txt-to-pdf',
    name: 'TXT to PDF',
    slug: 'txt-to-pdf',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Convert plain text files (.txt) or typed text into a formatted PDF document with customizable font family, line spacing, and margins.',
    shortDescription: 'Convert text or TXT files into PDF.',
    iconName: 'FileCode',
    keywords: ['txt to pdf', 'text to pdf', 'convert notepad to pdf', 'make pdf from text'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.txt', '.md', '.log'],
    seoTitle: 'TXT to PDF Converter Online - Plain Text to PDF | ToolsMania',
    seoDescription: 'Convert plain text (.txt, .md) to clean PDF documents with custom typography, page numbers, and margins.',
    howToUse: [
      'Upload a .txt file or paste text directly.',
      'Select font size, font family (Helvetica, Times, Courier), line height, and page margins.',
      'Click "Generate PDF".',
      'Download your clean PDF document.'
    ],
    features: [
      'Auto-wraps long lines and handles pagination gracefully',
      'Option to include page numbers and document title header',
      'Support for large text files',
      'Immediate client-side PDF rendering'
    ],
    faq: [
      {
        question: 'Can I choose different fonts for my text document?',
        answer: 'Yes, you can choose between Standard Sans-Serif, Serif, and Monospace code fonts.'
      }
    ],
    relatedToolSlugs: ['txt-to-docx', 'docx-to-pdf', 'document-merger']
  },
  {
    id: 'txt-to-docx',
    name: 'TXT to DOCX',
    slug: 'txt-to-docx',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Convert plain text or Markdown files into styled Microsoft Word (.docx) documents with paragraphs, headers, and bullet formatting.',
    shortDescription: 'Convert text to Microsoft Word (.docx).',
    iconName: 'FilePlus',
    keywords: ['txt to docx', 'text to word', 'convert text to docx', 'create word file from text'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.txt', '.md', '.rtf'],
    seoTitle: 'TXT to DOCX Converter Online - Text to Word | ToolsMania',
    seoDescription: 'Convert TXT and Markdown files to native Word .docx format. Add heading styles, paragraph spacing, and margins.',
    howToUse: [
      'Upload a text file or paste text.',
      'Configure document title and line spacing.',
      'Click "Convert to DOCX".',
      'Download your new Word document.'
    ],
    features: [
      'Native OpenXML generation via docx library',
      'Clean paragraph spacing and standard margins',
      'Supports UTF-8 international characters',
      'Works completely in the browser'
    ],
    faq: [
      {
        question: 'Does this create a real .docx file or just an HTML wrapper?',
        answer: 'This creates a true native binary .docx file packaged according to Microsoft OpenXML specifications.'
      }
    ],
    relatedToolSlugs: ['txt-to-pdf', 'docx-to-pdf', 'document-splitter']
  },
  {
    id: 'document-merger',
    name: 'Document Merger',
    slug: 'document-merger',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Merge multiple text, markdown, or log files into a single unified document with custom separator rules.',
    shortDescription: 'Merge multiple text documents into one.',
    iconName: 'Layers',
    keywords: ['document merger', 'merge text files', 'combine txt files', 'join text documents'],
    inputType: 'file',
    outputType: 'text',
    processingMethod: 'client-browser',
    supportedFormats: ['.txt', '.md', '.log', '.csv'],
    seoTitle: 'Document Merger Online - Combine TXT & Markdown Files | ToolsMania',
    seoDescription: 'Combine multiple text or markdown files into one document. Add custom file dividers and download.',
    howToUse: [
      'Upload two or more text/markdown files.',
      'Choose separator style (Line break, File name header, Divider line "---").',
      'Click "Merge Files".',
      'Copy the unified content or download as a new file.'
    ],
    features: [
      'Reorder files before merging',
      'Customizable delimiter between files',
      'Live combined character and word count',
      'Zero server upload'
    ],
    faq: [
      {
        question: 'Can I include the original file names as section headers?',
        answer: 'Yes! Toggle "Include File Name Headers" to organize the combined document with file titles.'
      }
    ],
    relatedToolSlugs: ['document-splitter', 'merge-pdf', 'document-text-extractor']
  },
  {
    id: 'document-splitter',
    name: 'Document Splitter',
    slug: 'document-splitter',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Split large text or data documents into smaller chunks by line count, character limit, or custom delimiter into downloadable parts.',
    shortDescription: 'Split documents by lines, count, or delimiter.',
    iconName: 'Scissors',
    keywords: ['document splitter', 'split text file', 'divide text', 'break large txt file'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.txt', '.md', '.log', '.csv'],
    seoTitle: 'Document Splitter Online - Split Text & Log Files | ToolsMania',
    seoDescription: 'Split large text documents into multiple smaller files by line count or delimiter. Download as ZIP.',
    howToUse: [
      'Upload a text or log file (or paste text).',
      'Choose split method (e.g. Every 500 lines, or by Custom Delimiter like "---").',
      'Click "Split Document".',
      'Download individual parts or a ZIP archive containing all split files.'
    ],
    features: [
      'Split by lines, word counts, or custom string delimiters',
      'One-click ZIP download of all generated chunks',
      'Live preview of chunk count and size',
      'Fast client-side execution'
    ],
    faq: [
      {
        question: 'Can I split huge log files?',
        answer: 'Yes, client-side memory easily processes multi-megabyte log and CSV files in fractions of a second.'
      }
    ],
    relatedToolSlugs: ['document-merger', 'split-pdf', 'remove-duplicate-lines']
  },
  {
    id: 'document-word-counter',
    name: 'Document Word & Reading Analyzer',
    slug: 'document-word-counter',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Deeply analyze document word count, sentence structures, syllables, vocabulary diversity, reading ease level, and speech duration.',
    shortDescription: 'Comprehensive word & reading analysis.',
    iconName: 'BarChart2',
    keywords: ['document word counter', 'word frequency', 'reading level analyzer', 'flesch kincaid readability', 'document stats'],
    inputType: 'file',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    supportedFormats: ['.txt', '.docx', '.md', '.pdf'],
    isPopular: true,
    seoTitle: 'Document Word Counter & Reading Analyzer | ToolsMania',
    seoDescription: 'Analyze document word count, readability score, reading time, speaking time, and top keyword frequencies.',
    howToUse: [
      'Upload a document (.txt, .docx, .md, or .pdf) or paste text.',
      'Instantly review word count, character count, sentence length, and Flesch Reading Ease score.',
      'Inspect top keyword frequency table.'
    ],
    features: [
      'Calculates Flesch-Kincaid Grade Level and Reading Ease',
      'Estimated Silent Reading (220 WPM) and Speaking Duration (140 WPM)',
      'Keyword density and frequency analysis',
      'Export analysis summary as PDF or copy to clipboard'
    ],
    faq: [
      {
        question: 'What is a good Flesch Reading Ease score?',
        answer: 'Scores between 60-70 indicate plain English accessible to 8th-9th grade students, ideal for broad consumer audiences.'
      }
    ],
    relatedToolSlugs: ['word-counter', 'document-character-counter', 'reading-time-calculator']
  },
  {
    id: 'document-character-counter',
    name: 'Document Character Counter',
    slug: 'document-character-counter',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Precise breakdown of characters with spaces, without spaces, alphanumeric characters, punctuation marks, digits, and line breaks.',
    shortDescription: 'Count characters, letters, and symbols.',
    iconName: 'Hash',
    keywords: ['document character counter', 'character count without spaces', 'letter counter', 'byte size calculator'],
    inputType: 'file',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    supportedFormats: ['.txt', '.docx', '.md'],
    seoTitle: 'Document Character Counter Online | ToolsMania',
    seoDescription: 'Count characters with/without spaces, vowels, consonants, digits, and symbols in any document.',
    howToUse: [
      'Upload a document or enter text.',
      'View granular character metrics categorized by type.',
      'Copy statistics with one click.'
    ],
    features: [
      'Characters with spaces & without spaces',
      'Vowel, consonant, and numeric count breakdown',
      'UTF-8 byte count estimation',
      'Live reactive counter'
    ],
    faq: [
      {
        question: 'Why do character counts differ across software?',
        answer: 'Some programs count newline breaks (\\r\\n vs \\n) as 2 characters, whereas this tool displays normalized metrics.'
      }
    ],
    relatedToolSlugs: ['document-word-counter', 'character-counter', 'social-media-character-counter']
  },
  {
    id: 'document-text-extractor',
    name: 'Document Text Extractor',
    slug: 'document-text-extractor',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Extract raw, unformatted clean plain text from DOCX documents, HTML files, or Markdown documents.',
    shortDescription: 'Extract clean plain text from documents.',
    iconName: 'FileCheck',
    keywords: ['document text extractor', 'extract text from docx', 'strip formatting from document', 'html to text'],
    inputType: 'file',
    outputType: 'text',
    processingMethod: 'client-browser',
    supportedFormats: ['.docx', '.html', '.htm', '.md', '.txt'],
    seoTitle: 'Document Text Extractor Online - Strip Formatting | ToolsMania',
    seoDescription: 'Extract clean plain text from DOCX, HTML, and rich files. Remove unnecessary tags and styling with 1 click.',
    howToUse: [
      'Upload your document (.docx, .html, .md).',
      'Click "Extract Text".',
      'Copy the clean text or download as a .txt file.'
    ],
    features: [
      'Strips HTML tags, XML formatting, and proprietary styles',
      'Preserves paragraph breaks and readable spacing',
      'One-click copy to clipboard',
      '100% private in-browser extraction'
    ],
    faq: [
      {
        question: 'Does this strip hidden metadata and scripts?',
        answer: 'Yes, only user-visible text content is extracted cleanly.'
      }
    ],
    relatedToolSlugs: ['docx-to-pdf', 'pdf-to-docx', 'remove-extra-spaces']
  },
  {
    id: 'document-metadata-viewer',
    name: 'Document Metadata Inspector',
    slug: 'document-metadata-viewer',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Inspect file properties, MIME types, encoding formats, line ending formats (CRLF vs LF), and binary byte length.',
    shortDescription: 'Inspect document metadata and encoding.',
    iconName: 'Info',
    keywords: ['document metadata viewer', 'file inspector', 'check document encoding', 'line ending checker'],
    inputType: 'file',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    supportedFormats: ['.txt', '.docx', '.pdf', '.md', '.json', '.xml', '.csv'],
    isNew: true,
    seoTitle: 'Document Metadata & File Inspector Online | ToolsMania',
    seoDescription: 'Inspect document file size, MIME type, encoding format, and line breaks for any uploaded document.',
    howToUse: [
      'Upload any document or data file.',
      'Inspect metadata table including MIME type, file size in bytes/KB/MB, and structure.',
      'Copy metadata report.'
    ],
    features: [
      'Detects UTF-8, ASCII, CRLF (Windows) and LF (Unix) line endings',
      'Exact file size in bytes and human-readable format',
      'Checksum calculation preview',
      'Secure client-side analysis'
    ],
    faq: [
      {
        question: 'Are my file contents shared anywhere?',
        answer: 'Never. Inspection happens entirely locally in your browser memory.'
      }
    ],
    relatedToolSlugs: ['pdf-page-counter', 'document-word-counter']
  },
  {
    id: 'docx-word-counter',
    name: 'DOCX Word Counter',
    slug: 'docx-word-counter',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Count exact words, characters, paragraphs, reading time, and lexical density directly from Word DOCX files without MS Office.',
    shortDescription: 'Count words directly from DOCX files.',
    iconName: 'FileText',
    keywords: ['docx word counter', 'count words in docx', 'word count docx file', 'microsoft word counter'],
    inputType: 'file',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    supportedFormats: ['.docx'],
    isPopular: true,
    isNew: true,
    seoTitle: 'DOCX Word Counter Online - Count Words in Word Files | ToolsMania',
    seoDescription: 'Count words, characters, sentences, paragraphs, and reading time in Word DOCX files online for free.',
    howToUse: [
      'Upload any .docx file.',
      'Instantly view word count, character count with/without spaces, and reading speed.',
      'Copy the detailed text analytics report.'
    ],
    features: [
      'Native DOCX XML parsing via Mammoth.js',
      'Excludes headers/footers or counts them optionally',
      'Speaking time and reading time metrics',
      '100% private in-browser analysis'
    ],
    faq: [
      {
        question: 'Does this require Microsoft Word installed?',
        answer: 'No. The tool parses DOCX files directly in your web browser without requiring MS Office.'
      }
    ],
    relatedToolSlugs: ['docx-text-extractor', 'document-word-counter', 'document-line-counter']
  },
  {
    id: 'docx-text-extractor',
    name: 'DOCX Text Extractor',
    slug: 'docx-text-extractor',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Extract clean plain text, paragraphs, and bullet points from Microsoft Word .docx files into TXT format.',
    shortDescription: 'Extract text directly from DOCX documents.',
    iconName: 'FileCode',
    keywords: ['docx text extractor', 'docx to txt', 'extract text docx', 'read docx without word'],
    inputType: 'file',
    outputType: 'text',
    processingMethod: 'client-browser',
    supportedFormats: ['.docx'],
    isNew: true,
    seoTitle: 'DOCX Text Extractor - Extract Plain Text from DOCX Online | ToolsMania',
    seoDescription: 'Extract raw and formatted text from Word DOCX files without MS Word. Download as clean TXT or copy to clipboard.',
    howToUse: [
      'Upload your .docx file.',
      'View extracted text in real-time.',
      'Copy clean text or download as a .txt document.'
    ],
    features: [
      'Extracts paragraphs, lists, tables, and headings',
      'Preserves original paragraph spacing',
      'One-click clipboard copy',
      'No server uploads needed'
    ],
    faq: [
      {
        question: 'Can I extract text from password-protected DOCX files?',
        answer: 'Standard DOCX files are supported immediately. Password-protected files must first be unlocked.'
      }
    ],
    relatedToolSlugs: ['docx-word-counter', 'document-text-extractor', 'markdown-to-docx']
  },
  {
    id: 'docx-metadata-editor',
    name: 'DOCX Metadata Editor',
    slug: 'docx-metadata-editor',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Inspect and edit Microsoft Word document properties such as Document Title, Author, Company, Subject, and Category.',
    shortDescription: 'Edit document metadata & author in DOCX.',
    iconName: 'FileEdit',
    keywords: ['docx metadata editor', 'edit word author', 'change docx title', 'modify word properties'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.docx'],
    isNew: true,
    seoTitle: 'DOCX Metadata Editor - Edit Word Properties Online | ToolsMania',
    seoDescription: 'Edit Title, Author, Subject, and Company tags in Microsoft Word DOCX files online for free.',
    howToUse: [
      'Upload your .docx file.',
      'Edit Title, Author, Subject, and Company fields.',
      'Click "Update Metadata & Download".'
    ],
    features: [
      'Modifies standard docProps/core.xml inside the DOCX ZIP archive',
      'Instant client-side repackaging',
      'Protects document privacy by updating author tags',
      'Full DOCX specification compatibility'
    ],
    faq: [
      {
        question: 'Does this change the visual content inside the document?',
        answer: 'No. Only document properties and core metadata are modified.'
      }
    ],
    relatedToolSlugs: ['document-metadata-viewer', 'docx-text-extractor']
  },
  {
    id: 'document-compare-tool',
    name: 'Document Compare Tool',
    slug: 'document-compare-tool',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Compare two documents or text versions side-by-side to highlight added, modified, and deleted lines with line-by-line diff.',
    shortDescription: 'Compare two document versions side-by-side.',
    iconName: 'GitCompare',
    keywords: ['document compare tool', 'compare docx', 'diff documents online', 'text comparison tool', 'track document changes'],
    inputType: 'dual-text',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    supportedFormats: ['.docx', '.txt', '.md'],
    isPopular: true,
    isNew: true,
    seoTitle: 'Document Compare Tool Online - Side-by-Side Diff | ToolsMania',
    seoDescription: 'Compare two documents or texts online. Highlights additions, deletions, and character modifications with side-by-side diff.',
    howToUse: [
      'Upload or paste Version A (Original) and Version B (Modified).',
      'Click "Compare Documents".',
      'Review color-coded additions in green and deletions in red.'
    ],
    features: [
      'Line-by-line and character-level diff highlighting',
      'Side-by-side and unified diff view modes',
      'Calculates similarity percentage and change statistics',
      'Works with DOCX, TXT, and Markdown files'
    ],
    faq: [
      {
        question: 'Can I compare large documents?',
        answer: 'Yes, thousands of lines are compared in milliseconds directly inside your browser.'
      }
    ],
    relatedToolSlugs: ['text-diff-checker', 'document-word-counter']
  },
  {
    id: 'document-line-counter',
    name: 'Document Line Counter',
    slug: 'document-line-counter',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Count total lines, empty lines, non-empty lines, and maximum line length in documents and code files.',
    shortDescription: 'Count lines in extracted document text.',
    iconName: 'ListOrdered',
    keywords: ['document line counter', 'count lines in file', 'line counter online', 'sloc counter', 'count blank lines'],
    inputType: 'file',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    supportedFormats: ['.txt', '.docx', '.md', '.csv', '.json', '.html'],
    isNew: true,
    seoTitle: 'Document Line Counter Online - Count Lines & Blank Lines | ToolsMania',
    seoDescription: 'Count total lines, non-empty lines, blank lines, and average line length in documents and text files.',
    howToUse: [
      'Upload your document or paste text.',
      'Instantly view Total Lines, Code/Content Lines, and Empty Line count.',
      'Export detailed line breakdown.'
    ],
    features: [
      'Total lines vs non-empty lines breakdown',
      'Longest line character length measurement',
      'Average characters per line analysis',
      'Instant real-time calculation'
    ],
    faq: [
      {
        question: 'Does it support both Unix (LF) and Windows (CRLF) line endings?',
        answer: 'Yes, it accurately normalizes and counts across all line ending conventions.'
      }
    ],
    relatedToolSlugs: ['document-word-counter', 'document-page-counter']
  },
  {
    id: 'document-page-counter',
    name: 'Document Page Counter',
    slug: 'document-page-counter',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Estimate and count physical print pages for DOCX, TXT, and Markdown documents using standard 250/500 words-per-page rules.',
    shortDescription: 'Estimate and count document pages.',
    iconName: 'Book',
    keywords: ['document page counter', 'how many pages docx', 'words to pages converter', 'estimate document pages'],
    inputType: 'file',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    supportedFormats: ['.docx', '.txt', '.md'],
    isNew: true,
    seoTitle: 'Document Page Counter & Estimator Online | ToolsMania',
    seoDescription: 'Calculate how many printed pages your document will take based on font size, spacing, and standard word-per-page benchmarks.',
    howToUse: [
      'Upload your document or enter word count.',
      'Select formatting standard (Single-spaced: ~500 words/page, Double-spaced: ~250 words/page).',
      'View accurate page count estimate.'
    ],
    features: [
      'Standard academic and publishing page calculators (Single vs Double spaced)',
      'Customizable font size (10pt, 12pt, 14pt) and margin presets',
      'Breakdown by words, paragraphs, and reading duration',
      'Instant calculation'
    ],
    faq: [
      {
        question: 'How many words are typically on a standard double-spaced page?',
        answer: 'A standard US Letter or A4 page with Times New Roman 12pt double-spaced contains approximately 250 words.'
      }
    ],
    relatedToolSlugs: ['docx-word-counter', 'pdf-page-counter']
  },
  {
    id: 'markdown-to-docx',
    name: 'Markdown to DOCX Converter',
    slug: 'markdown-to-docx',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Convert GitHub-flavored Markdown text (.md) into styled Microsoft Word documents (.docx) with headings, tables, and lists.',
    shortDescription: 'Convert Markdown into styled DOCX.',
    iconName: 'FileCode2',
    keywords: ['markdown to docx', 'convert md to docx', 'markdown to word online', 'export markdown to word'],
    inputType: 'dual-text',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.md', '.txt'],
    isPopular: true,
    isNew: true,
    seoTitle: 'Markdown to DOCX Converter Online - Export MD to Word | ToolsMania',
    seoDescription: 'Convert Markdown files to Microsoft Word DOCX online for free. Preserves headings, bold/italic, lists, tables, and code blocks.',
    howToUse: [
      'Upload a .md file or paste Markdown text into the editor.',
      'Click "Convert to DOCX".',
      'Download your formatted Microsoft Word document.'
    ],
    features: [
      'Converts H1-H6 headings, bold, italic, and strikethrough',
      'Converts bullet points, numbered lists, and blockquotes',
      'Native DOCX generation powered by docx.js',
      '100% private in-browser generation'
    ],
    faq: [
      {
        question: 'Does this support code blocks and tables?',
        answer: 'Yes! Code blocks are styled with monospaced shading and Markdown tables are converted to Word tables.'
      }
    ],
    relatedToolSlugs: ['html-to-docx', 'txt-to-docx', 'docx-to-pdf']
  },
  {
    id: 'html-to-docx',
    name: 'HTML to DOCX Converter',
    slug: 'html-to-docx',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Convert raw HTML web content, articles, and rich text tables into clean Microsoft Word DOCX files.',
    shortDescription: 'Convert HTML content into DOCX.',
    iconName: 'Code',
    keywords: ['html to docx', 'convert html to word', 'save html as docx', 'webpage to word document'],
    inputType: 'dual-text',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.html', '.htm', '.txt'],
    isNew: true,
    seoTitle: 'HTML to DOCX Converter Online - Save HTML as Word | ToolsMania',
    seoDescription: 'Convert HTML code and rich web articles into Microsoft Word DOCX documents with preserved headings, lists, and formatting.',
    howToUse: [
      'Paste HTML markup or upload an HTML file.',
      'Click "Convert to DOCX".',
      'Download your Word document.'
    ],
    features: [
      'Converts semantic HTML tags (<p>, <h1>, <ul>, <ol>, <table>) to Word styles',
      'Clean typography and margin layout',
      'Fast client-side document synthesis',
      'Zero server upload'
    ],
    faq: [
      {
        question: 'Will CSS styles be applied to the Word file?',
        answer: 'Standard semantic tags and basic inline formatting (bold, italic, colors) are translated into Word paragraph styles.'
      }
    ],
    relatedToolSlugs: ['markdown-to-docx', 'txt-to-docx', 'docx-to-pdf']
  },
  {
    id: 'csv-to-pdf',
    name: 'CSV to PDF Converter',
    slug: 'csv-to-pdf',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Convert comma-separated CSV spreadsheet files into clean, beautifully formatted printable PDF tables.',
    shortDescription: 'Convert CSV data into a printable PDF.',
    iconName: 'FileSpreadsheet',
    keywords: ['csv to pdf', 'convert csv to pdf online', 'csv table to pdf', 'export spreadsheet to pdf'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.csv', '.tsv', '.txt'],
    isPopular: true,
    isNew: true,
    seoTitle: 'CSV to PDF Converter Online - Printable Spreadsheet PDF | ToolsMania',
    seoDescription: 'Convert CSV spreadsheet tables into professional printable PDF documents with headers, gridlines, and alternating row colors.',
    howToUse: [
      'Upload your CSV file or paste tabular data.',
      'Preview the parsed table grid.',
      'Click "Generate PDF" and download your printable document.'
    ],
    features: [
      'Automatic column width adjustment and table auto-layout',
      'Alternating striped row styling for enhanced readability',
      'Automatic multi-page pagination with repeated table headers',
      'Powered by jsPDF in the browser'
    ],
    faq: [
      {
        question: 'Does it handle large CSV files with hundreds of rows?',
        answer: 'Yes! It seamlessly calculates page breaks and repeats column headers on subsequent pages.'
      }
    ],
    relatedToolSlugs: ['csv-to-docx', 'txt-to-pdf', 'docx-to-pdf']
  },
  {
    id: 'csv-to-docx',
    name: 'CSV to DOCX Converter',
    slug: 'csv-to-docx',
    category: 'document-tools',
    categoryName: 'Document Tools',
    description: 'Convert CSV spreadsheet records into structured Microsoft Word DOCX tables with styled header rows.',
    shortDescription: 'Convert CSV data into a formatted Word table.',
    iconName: 'Table',
    keywords: ['csv to docx', 'convert csv to word', 'csv to word table', 'import csv into docx'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.csv', '.tsv', '.txt'],
    isNew: true,
    seoTitle: 'CSV to DOCX Converter Online - CSV to Word Table | ToolsMania',
    seoDescription: 'Convert CSV files into editable Microsoft Word DOCX tables online with styled column headers and cell borders.',
    howToUse: [
      'Upload your CSV file.',
      'Configure table styling (Borders, Header shading).',
      'Click "Convert to DOCX" and download.'
    ],
    features: [
      'Generates native Word XML table structures',
      'Shaded header row and crisp cell borders',
      'Fully editable in Microsoft Word and Google Docs',
      'Client-side execution'
    ],
    faq: [
      {
        question: 'Can I edit the table cells in Microsoft Word afterwards?',
        answer: 'Yes, the table is generated as a 100% native Word table that you can edit, format, or calculate in Word.'
      }
    ],
    relatedToolSlugs: ['csv-to-pdf', 'markdown-to-docx', 'docx-word-counter']
  }
];
