import { ToolDefinition } from '../../types/tools';

export const PDF_TOOLS: ToolDefinition[] = [
  {
    id: 'merge-pdf',
    name: 'Merge PDF',
    slug: 'merge-pdf',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Combine multiple PDF files into one clean, unified PDF document in your exact preferred order.',
    shortDescription: 'Combine multiple PDF files into one document.',
    iconName: 'Copy',
    keywords: ['merge pdf', 'combine pdf', 'join pdf', 'unite pdf files', 'append pdf'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    isPopular: true,
    seoTitle: 'Merge PDF Online - Combine PDF Files Free | ToolsMania',
    seoDescription: 'Merge multiple PDF documents into a single file quickly in your browser. 100% private, free, and secure.',
    howToUse: [
      'Select or drag and drop two or more PDF files.',
      'Reorder the files as needed using drag & drop or move buttons.',
      'Click "Merge PDF" to combine the documents.',
      'Download your merged PDF file instantly.'
    ],
    features: [
      'Fast client-side merging with zero server uploads',
      'Preserves original vector quality and text searchability',
      'Supports unlimited page counts and custom reordering',
      'Completely free and privacy-focused'
    ],
    faq: [
      {
        question: 'Are my PDF files uploaded to a remote server?',
        answer: 'No. Merge PDF processes all documents directly inside your browser using WebAssembly and client-side libraries. Your files never leave your device.'
      },
      {
        question: 'Is there a limit on how many PDF files I can merge?',
        answer: 'You can merge as many files as your device memory can handle, typically dozens of standard PDFs without delay.'
      }
    ],
    relatedToolSlugs: ['split-pdf', 'compress-pdf', 'rotate-pdf', 'extract-pdf-pages']
  },
  {
    id: 'split-pdf',
    name: 'Split PDF',
    slug: 'split-pdf',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Split a PDF into separate pages or extract selected page ranges into independent PDF files.',
    shortDescription: 'Split a PDF into separate files or pages.',
    iconName: 'Scissors',
    keywords: ['split pdf', 'cut pdf', 'separate pdf pages', 'divide pdf'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    isPopular: true,
    seoTitle: 'Split PDF Online - Extract Pages Free | ToolsMania',
    seoDescription: 'Split PDF into multiple documents or extract custom page ranges quickly. Safe, private, and free.',
    howToUse: [
      'Upload your PDF file.',
      'Choose split mode: extract all pages individually or define custom page ranges (e.g. 1-3, 4-6).',
      'Click "Split PDF" to process.',
      'Download the split PDF files or a combined ZIP archive.'
    ],
    features: [
      'Custom range selection and page previews',
      'Option to download individual files or a ZIP bundle',
      'No quality loss or text corruption',
      'Browser-based execution for optimal data privacy'
    ],
    faq: [
      {
        question: 'How do I specify page ranges to split?',
        answer: 'You can enter ranges using commas and hyphens, such as "1-2, 3-5", or choose to split every page into a standalone PDF.'
      }
    ],
    relatedToolSlugs: ['merge-pdf', 'extract-pdf-pages', 'delete-pdf-pages', 'rotate-pdf']
  },
  {
    id: 'compress-pdf',
    name: 'Compress PDF',
    slug: 'compress-pdf',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Reduce PDF file size for easier email sharing and storage while maintaining optimal visual clarity.',
    shortDescription: 'Reduce PDF file size quickly.',
    iconName: 'Minimize2',
    keywords: ['compress pdf', 'reduce pdf size', 'shrink pdf', 'make pdf smaller', 'optimize pdf'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    isPopular: true,
    seoTitle: 'Compress PDF Online - Reduce PDF File Size | ToolsMania',
    seoDescription: 'Shrink PDF file sizes quickly and safely. Free online PDF compressor with zero file uploads.',
    howToUse: [
      'Upload the PDF you want to compress.',
      'Select compression strength (Standard, High, or Extreme).',
      'Click "Compress PDF" to start optimization.',
      'View your file size savings and download the compressed PDF.'
    ],
    features: [
      'Client-side stream compaction and image optimization',
      'Clear comparison between original and optimized file size',
      'Retains document layout, fonts, and bookmarks',
      'Instant processing with zero wait queues'
    ],
    faq: [
      {
        question: 'Will compressing my PDF degrade text quality?',
        answer: 'Text vectors and embedded fonts remain sharp. Compression primarily strips redundant metadata and optimizes embedded images.'
      }
    ],
    relatedToolSlugs: ['merge-pdf', 'jpg-to-pdf', 'pdf-to-jpg']
  },
  {
    id: 'jpg-to-pdf',
    name: 'JPG to PDF',
    slug: 'jpg-to-pdf',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Convert JPG / JPEG photos and graphics into a professionally structured multi-page PDF document.',
    shortDescription: 'Convert JPG images into PDF format.',
    iconName: 'Image',
    keywords: ['jpg to pdf', 'jpeg to pdf', 'image to pdf', 'convert photos to pdf'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.jpg', '.jpeg'],
    isPopular: true,
    seoTitle: 'JPG to PDF Converter - Convert Images to PDF Free | ToolsMania',
    seoDescription: 'Convert JPG and JPEG images to clean PDF files online. Reorder images, adjust orientation and margins.',
    howToUse: [
      'Select or drag JPG images into the upload area.',
      'Choose page orientation (Portrait or Landscape) and margin size.',
      'Click "Convert to PDF" to generate the document.',
      'Download your new PDF file.'
    ],
    features: [
      'Supports batch conversion of multiple JPGs',
      'Custom margin spacing (None, Small, Large)',
      'High-resolution output preserving color depth',
      'Works 100% locally in your browser'
    ],
    faq: [
      {
        question: 'Can I reorder my images before creating the PDF?',
        answer: 'Yes, you can drag and drop images to change their display order before generating the final PDF.'
      }
    ],
    relatedToolSlugs: ['png-to-pdf', 'pdf-to-jpg', 'image-compressor']
  },
  {
    id: 'png-to-pdf',
    name: 'PNG to PDF',
    slug: 'png-to-pdf',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Convert PNG images with transparent backgrounds or crisp vector illustrations into PDF format.',
    shortDescription: 'Convert PNG images into PDF format.',
    iconName: 'FileImage',
    keywords: ['png to pdf', 'convert png to pdf', 'png pictures to pdf'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.png'],
    seoTitle: 'PNG to PDF Converter - Fast & Free | ToolsMania',
    seoDescription: 'Transform PNG images into multi-page PDF documents with customizable page layouts and margins.',
    howToUse: [
      'Upload one or more PNG files.',
      'Configure page orientation and margin settings.',
      'Click "Convert to PDF".',
      'Download the generated PDF document.'
    ],
    features: [
      'Maintains transparent background fidelity with clean white page backing',
      'Batch processing for multi-image conversion',
      'Adjustable page size (A4, Letter, Auto-fit)',
      'Private client-side processing'
    ],
    faq: [
      {
        question: 'Does PNG to PDF support high-DPI screenshots?',
        answer: 'Yes, PNG files are scaled crisply to fit standard printable page dimensions without blurring.'
      }
    ],
    relatedToolSlugs: ['jpg-to-pdf', 'pdf-to-png', 'image-converter']
  },
  {
    id: 'pdf-to-jpg',
    name: 'PDF to JPG',
    slug: 'pdf-to-jpg',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Extract and render PDF document pages into high-resolution JPG images ready for web and presentation use.',
    shortDescription: 'Convert PDF pages into JPG images.',
    iconName: 'Layers',
    keywords: ['pdf to jpg', 'pdf to image', 'convert pdf to jpeg', 'pdf page extractor'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    isPopular: true,
    seoTitle: 'PDF to JPG Converter - Convert PDF to Image | ToolsMania',
    seoDescription: 'Extract PDF pages as high quality JPG images online. Fast, secure, and completely free.',
    howToUse: [
      'Upload the PDF file you wish to convert.',
      'Choose image render quality / resolution scale.',
      'Click "Extract to JPG".',
      'Download individual page images or all pages in a ZIP file.'
    ],
    features: [
      'Renders text, shapes, and embedded graphics clearly',
      'Configurable output quality (Medium, High, Ultra)',
      'One-click ZIP download for multi-page documents',
      'Client-side HTML5 canvas rendering'
    ],
    faq: [
      {
        question: 'What resolution are the extracted JPG images?',
        answer: 'By default, pages are rendered at crisp 150-300 DPI equivalent resolution suitable for sharing and printing.'
      }
    ],
    relatedToolSlugs: ['pdf-to-png', 'jpg-to-pdf', 'split-pdf']
  },
  {
    id: 'pdf-to-png',
    name: 'PDF to PNG',
    slug: 'pdf-to-png',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Convert PDF pages into lossless PNG graphics with ultra-sharp text and graphic clarity.',
    shortDescription: 'Convert PDF pages into PNG images.',
    iconName: 'FileCode',
    keywords: ['pdf to png', 'pdf pages to png', 'lossless pdf to image'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    seoTitle: 'PDF to PNG Converter - Lossless Page Extraction | ToolsMania',
    seoDescription: 'Convert PDF pages into crystal clear PNG images. 100% private in-browser tool with zero fees.',
    howToUse: [
      'Upload your PDF document.',
      'Select render DPI scale.',
      'Click "Extract PNGs".',
      'Download the PNG images.'
    ],
    features: [
      'Lossless image output with pristine font rendering',
      'Bulk page download as a structured ZIP archive',
      'Browser-based execution',
      'No email or signup required'
    ],
    faq: [
      {
        question: 'Why choose PNG over JPG for PDF page exports?',
        answer: 'PNG uses lossless compression, making it ideal for diagrams, technical drawings, and dense typography.'
      }
    ],
    relatedToolSlugs: ['pdf-to-jpg', 'png-to-pdf', 'rotate-pdf']
  },
  {
    id: 'rotate-pdf',
    name: 'Rotate PDF',
    slug: 'rotate-pdf',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Permanently rotate upside-down or sideways PDF pages by 90°, 180°, or 270° clockwise.',
    shortDescription: 'Rotate PDF pages permanently.',
    iconName: 'RotateCw',
    keywords: ['rotate pdf', 'fix orientation pdf', 'turn pdf pages', 'rotate pdf 90 degrees'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    seoTitle: 'Rotate PDF Online - Fix Page Orientation Free | ToolsMania',
    seoDescription: 'Rotate all or specific PDF pages by 90, 180, or 270 degrees. Fast, easy, and completely free.',
    howToUse: [
      'Upload your PDF document.',
      'Choose rotation angle: 90° Clockwise, 180°, or 270° Clockwise.',
      'Apply to all pages or select specific page indices.',
      'Click "Save & Download Rotated PDF".'
    ],
    features: [
      'Rotate all pages or selective custom page indices',
      'Maintains vector definitions and searchable text',
      'Instant preview and download',
      '100% secure client-side transformation'
    ],
    faq: [
      {
        question: 'Is the page rotation permanent?',
        answer: 'Yes, downloading the rotated PDF embeds the rotation metadata permanently across all PDF readers.'
      }
    ],
    relatedToolSlugs: ['merge-pdf', 'split-pdf', 'watermark-pdf']
  },
  {
    id: 'extract-pdf-pages',
    name: 'Extract PDF Pages',
    slug: 'extract-pdf-pages',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Select and extract specific pages from a PDF document into a brand new standalone PDF file.',
    shortDescription: 'Extract selected pages into a new PDF.',
    iconName: 'FileCheck',
    keywords: ['extract pdf pages', 'select pdf pages', 'pull pages from pdf', 'save specific pdf pages'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    seoTitle: 'Extract PDF Pages - Create New PDF from Selected Pages | ToolsMania',
    seoDescription: 'Extract specific pages from any PDF document into a new file. Free online PDF page extractor.',
    howToUse: [
      'Upload your PDF file.',
      'Enter page numbers or ranges to extract (e.g. "1, 3, 5-8").',
      'Click "Extract Pages".',
      'Download your new, focused PDF document.'
    ],
    features: [
      'Simple page range syntax with immediate validation',
      'Re-orders pages to your exact specified sequence',
      'Fast client-side extraction',
      'Zero loss in visual fidelity'
    ],
    faq: [
      {
        question: 'Can I extract non-consecutive pages?',
        answer: 'Yes! Simply enter comma-separated numbers like "1, 4, 7, 10-12".'
      }
    ],
    relatedToolSlugs: ['split-pdf', 'delete-pdf-pages', 'merge-pdf']
  },
  {
    id: 'watermark-pdf',
    name: 'Watermark PDF',
    slug: 'watermark-pdf',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Add a custom text watermark (e.g., "CONFIDENTIAL", "DRAFT", or company name) across all pages of a PDF.',
    shortDescription: 'Add text watermark to PDF pages.',
    iconName: 'Stamp',
    keywords: ['watermark pdf', 'add watermark to pdf', 'confidential watermark pdf', 'protect pdf'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    seoTitle: 'Watermark PDF Online - Add Custom Text Watermark Free | ToolsMania',
    seoDescription: 'Add custom text watermarks to your PDF pages. Choose font size, opacity, color, and diagonal angle.',
    howToUse: [
      'Upload your PDF document.',
      'Enter watermark text (e.g., "CONFIDENTIAL", "SAMPLE").',
      'Adjust font size, opacity percentage, and angle.',
      'Click "Apply Watermark" and download the secured PDF.'
    ],
    features: [
      'Adjustable transparency, angle (0° to 90°), and font size',
      'Diagonal or horizontal placement presets',
      'Applied smoothly across every page',
      'Client-side security and data privacy'
    ],
    faq: [
      {
        question: 'Will the watermark obscure the text beneath it?',
        answer: 'You can adjust the opacity slider (e.g., 20%-35%) so the watermark is prominent while keeping document text legible.'
      }
    ],
    relatedToolSlugs: ['rotate-pdf', 'merge-pdf', 'compress-pdf']
  },
  {
    id: 'delete-pdf-pages',
    name: 'Delete PDF Pages',
    slug: 'delete-pdf-pages',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Remove unwanted or blank pages from your PDF file and download the cleaned version.',
    shortDescription: 'Remove specific pages from a PDF.',
    iconName: 'Trash2',
    keywords: ['delete pdf pages', 'remove pdf pages', 'remove blank pages pdf', 'delete pages from pdf'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    isNew: true,
    seoTitle: 'Delete PDF Pages Online - Remove Pages from PDF | ToolsMania',
    seoDescription: 'Quickly remove unwanted or duplicate pages from any PDF file online directly in your browser.',
    howToUse: [
      'Upload the PDF file.',
      'Specify the page numbers to remove (e.g. "2, 4, 7").',
      'Click "Delete Selected Pages".',
      'Download your trimmed PDF.'
    ],
    features: [
      'Quick removal with page counter validation',
      'Preserves remaining page order and structure',
      'No watermarks added',
      'Immediate client-side processing'
    ],
    faq: [
      {
        question: 'Can I remove multiple page ranges simultaneously?',
        answer: 'Yes, you can enter comma-separated numbers and ranges like "2, 5-6, 11".'
      }
    ],
    relatedToolSlugs: ['extract-pdf-pages', 'split-pdf', 'merge-pdf']
  },
  {
    id: 'pdf-page-counter',
    name: 'PDF Page Counter & Inspector',
    slug: 'pdf-page-counter',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Inspect exact page count, PDF version, page dimensions (width & height in points/mm), and metadata properties.',
    shortDescription: 'Count pages and inspect PDF metadata.',
    iconName: 'Binary',
    keywords: ['pdf page counter', 'count pdf pages', 'pdf metadata viewer', 'pdf inspector'],
    inputType: 'file',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    isNew: true,
    seoTitle: 'PDF Page Counter & Inspector Online | ToolsMania',
    seoDescription: 'Instantly count pages and inspect metadata, page dimensions, and version information for any PDF file.',
    howToUse: [
      'Upload any PDF file.',
      'Instantly view the total page count, document title, author, and dimensions.',
      'Export or copy the document summary with one click.'
    ],
    features: [
      'Instant parsing of page count and dimensions',
      'Displays title, author, subject, keywords, and creator info',
      'Works completely offline in your browser',
      'Copy analysis report directly to clipboard'
    ],
    faq: [
      {
        question: 'Does this tool support password-protected files?',
        answer: 'Unencrypted PDFs can be analyzed immediately. Encrypted PDFs will prompt for permission or state encrypted status.'
      }
    ],
    relatedToolSlugs: ['merge-pdf', 'compress-pdf', 'split-pdf']
  },
  {
    id: 'reorder-pdf-pages',
    name: 'Reorder PDF Pages',
    slug: 'reorder-pdf-pages',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Rearrange and change the order of pages in your PDF document visually and download the reorganized file.',
    shortDescription: 'Rearrange page order in a PDF.',
    iconName: 'Layers',
    keywords: ['reorder pdf pages', 'rearrange pdf', 'organize pdf pages', 'sort pdf pages'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    isNew: true,
    seoTitle: 'Reorder PDF Pages Online - Rearrange PDF Order Free | ToolsMania',
    seoDescription: 'Rearrange the sequence of pages in your PDF document effortlessly online with drag and drop or manual ordering.',
    howToUse: [
      'Upload your PDF file.',
      'Drag and drop page cards or enter the new desired page sequence.',
      'Click "Reorder & Save PDF".',
      'Download your reordered document.'
    ],
    features: [
      'Interactive visual page ordering',
      'Move first, last, or swap arbitrary positions',
      'Preserves original hyperlinks, quality, and formatting',
      'Runs 100% in-browser'
    ],
    faq: [
      {
        question: 'Can I duplicate a page while reordering?',
        answer: 'Yes, entering the same page number multiple times in custom order creates duplicates in your output PDF.'
      }
    ],
    relatedToolSlugs: ['merge-pdf', 'split-pdf', 'delete-pdf-pages']
  },
  {
    id: 'pdf-page-numbering',
    name: 'PDF Page Numbering',
    slug: 'pdf-page-numbering',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Add clean, sequential page numbers (e.g., "Page 1 of 10" or "1") to the header or footer of your PDF.',
    shortDescription: 'Add page numbers automatically to PDF.',
    iconName: 'Hash',
    keywords: ['pdf page numbering', 'add page numbers to pdf', 'paginate pdf', 'number pdf pages'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    isNew: true,
    seoTitle: 'PDF Page Numbering - Add Page Numbers Free | ToolsMania',
    seoDescription: 'Automatically add sequential page numbers to header or footer of your PDF documents with custom formats and positions.',
    howToUse: [
      'Upload your PDF document.',
      'Select numbering format (e.g., "1", "Page 1 of N", "1/N").',
      'Choose position (Bottom-Center, Bottom-Right, Top-Right).',
      'Click "Apply Page Numbers" and download.'
    ],
    features: [
      'Multiple numbering formats ("1", "Page 1 of N", "- 1 -")',
      'Custom starting number and margin offsets',
      'Bottom-left, bottom-center, and bottom-right positions',
      'Crisp vector font rendering'
    ],
    faq: [
      {
        question: 'Can I start numbering from a page other than page 1?',
        answer: 'Yes, you can specify custom start page offsets or skip cover pages.'
      }
    ],
    relatedToolSlugs: ['pdf-header-footer', 'watermark-pdf', 'rotate-pdf']
  },
  {
    id: 'pdf-header-footer',
    name: 'PDF Header & Footer',
    slug: 'pdf-header-footer',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Add custom header and footer text, dates, document titles, or copyright notes across all pages of your PDF.',
    shortDescription: 'Add custom headers and footers to PDF.',
    iconName: 'AlignJustify',
    keywords: ['pdf header footer', 'add header to pdf', 'add footer to pdf', 'pdf copyright text'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    isNew: true,
    seoTitle: 'Add Header & Footer to PDF Online Free | ToolsMania',
    seoDescription: 'Insert custom header and footer text, dates, or confidentiality notices across all PDF pages in your browser.',
    howToUse: [
      'Upload your PDF file.',
      'Enter custom Header and Footer text.',
      'Select alignment (Left, Center, Right) and font size.',
      'Click "Apply Header & Footer" and download.'
    ],
    features: [
      'Independent header and footer text fields',
      'Adjustable margin padding and text sizes',
      'Works across all pages seamlessly',
      'Zero quality degradation'
    ],
    faq: [
      {
        question: 'Will this overwrite existing header graphics?',
        answer: 'The header text is overlaid cleanly on the top/bottom margins of the existing PDF.'
      }
    ],
    relatedToolSlugs: ['pdf-page-numbering', 'watermark-pdf', 'pdf-metadata-editor']
  },
  {
    id: 'pdf-metadata-editor',
    name: 'PDF Metadata Editor',
    slug: 'pdf-metadata-editor',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Edit and update PDF metadata properties including Title, Author, Subject, Keywords, Creator, and Producer.',
    shortDescription: 'Edit title, author, subject, keywords in PDF.',
    iconName: 'FileEdit',
    keywords: ['pdf metadata editor', 'edit pdf title', 'change pdf author', 'modify pdf properties'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    isNew: true,
    seoTitle: 'PDF Metadata Editor - Edit PDF Properties Online | ToolsMania',
    seoDescription: 'Change and update Title, Author, Subject, and Keywords in your PDF documents online for free.',
    howToUse: [
      'Upload your PDF document.',
      'Modify Title, Author, Subject, Keywords, and Creator fields.',
      'Click "Save Metadata".',
      'Download your updated PDF.'
    ],
    features: [
      'Direct metadata inspection and in-place updating',
      'Modifies standard XMP and Info dictionaries',
      'Instant client-side rewriting',
      'No data upload to external servers'
    ],
    faq: [
      {
        question: 'Why edit PDF metadata?',
        answer: 'Editing metadata helps SEO indexing, digital asset management, and accurate author attribution.'
      }
    ],
    relatedToolSlugs: ['pdf-metadata-remover', 'pdf-page-counter']
  },
  {
    id: 'pdf-metadata-remover',
    name: 'PDF Metadata Remover',
    slug: 'pdf-metadata-remover',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Scrub and wipe all metadata, author names, creation dates, device info, and tracking tags from your PDF for complete privacy.',
    shortDescription: 'Remove metadata & privacy information from PDF.',
    iconName: 'ShieldAlert',
    keywords: ['remove pdf metadata', 'anonymize pdf', 'strip pdf author', 'clean pdf privacy'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    isNew: true,
    seoTitle: 'PDF Metadata Remover - Strip Privacy Information Free | ToolsMania',
    seoDescription: 'Anonymize PDF files by removing author, software, dates, and metadata tags before sharing or publishing.',
    howToUse: [
      'Upload your PDF file.',
      'Review existing metadata properties.',
      'Click "Wipe All Metadata & Anonymize".',
      'Download the sanitized PDF.'
    ],
    features: [
      'Clears Title, Author, Subject, Keywords, Creator, and Producer',
      'Strips creation and modification timestamps',
      'Enhances document privacy and compliance',
      'Purely client-side sanitization'
    ],
    faq: [
      {
        question: 'Does this alter the visual content of the PDF?',
        answer: 'No. Only invisible metadata properties and privacy tags are scrubbed; the visual page content remains 100% identical.'
      }
    ],
    relatedToolSlugs: ['pdf-metadata-editor', 'pdf-page-counter']
  },
  {
    id: 'pdf-unlocker',
    name: 'PDF Unlocker',
    slug: 'pdf-unlocker',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Remove owner passwords, printing restrictions, copying locks, and permissions from PDF files you have access to.',
    shortDescription: 'Remove password and restrictions from PDF.',
    iconName: 'Unlock',
    keywords: ['pdf unlocker', 'remove pdf password', 'unlock protected pdf', 'decrypt pdf'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    isNew: true,
    seoTitle: 'PDF Unlocker Online - Remove PDF Password & Restrictions | ToolsMania',
    seoDescription: 'Remove passwords and permissions restrictions from your PDF files directly in your browser.',
    howToUse: [
      'Upload your password-protected PDF.',
      'Enter the known password if encrypted.',
      'Click "Unlock & Save Unrestricted PDF".',
      'Download your unlocked PDF file.'
    ],
    features: [
      'Removes print, copy, and edit restrictions',
      'Exports clean standard unencrypted PDF',
      'No server uploads - password never transmitted',
      'Instant browser-based decryption'
    ],
    faq: [
      {
        question: 'Can I unlock a PDF if I know the password?',
        answer: 'Yes! Enter the user/owner password once, and the tool exports a clean version that will never prompt for a password again.'
      }
    ],
    relatedToolSlugs: ['pdf-metadata-remover', 'compress-pdf']
  },
  {
    id: 'pdf-page-size-converter',
    name: 'PDF Page Size Converter',
    slug: 'pdf-page-size-converter',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Convert PDF page dimensions to standard sizes including A4, US Letter, US Legal, A3, or custom dimensions.',
    shortDescription: 'Convert pages to A4, Letter, Legal, etc.',
    iconName: 'Maximize',
    keywords: ['pdf page size converter', 'resize pdf pages', 'convert pdf to a4', 'pdf to letter size'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    isNew: true,
    seoTitle: 'PDF Page Size Converter - Convert to A4, Letter, Legal | ToolsMania',
    seoDescription: 'Resize PDF document pages to standard international formats (A4, Letter, Legal, A3) with intelligent page scaling.',
    howToUse: [
      'Upload your PDF file.',
      'Choose the target page size (A4, US Letter, US Legal, A3).',
      'Select scaling fit mode (Fit page / Maintain aspect ratio).',
      'Click "Convert Page Size" and download.'
    ],
    features: [
      'Supports standard A4 (595x842pt), Letter (612x792pt), Legal (612x1008pt), and A3',
      'Smart proportional page content scaling',
      'Centered placement on new canvas size',
      'High-resolution vector preserving'
    ],
    faq: [
      {
        question: 'Will text become blurry when resized?',
        answer: 'No. Vector fonts and vector graphics maintain sharpness at any scale.'
      }
    ],
    relatedToolSlugs: ['pdf-booklet-maker', 'pdf-page-numbering']
  },
  {
    id: 'pdf-booklet-maker',
    name: 'PDF Booklet Maker',
    slug: 'pdf-booklet-maker',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Impose and arrange PDF pages side-by-side in saddle-stitch booklet order for 2-up double-sided booklet printing.',
    shortDescription: 'Arrange pages for booklet printing.',
    iconName: 'BookOpen',
    keywords: ['pdf booklet maker', 'print pdf booklet', 'saddle stitch pdf', 'impose pdf pages', '2 up pdf'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    isNew: true,
    seoTitle: 'PDF Booklet Maker Online - Impose Pages for Printing | ToolsMania',
    seoDescription: 'Create printable booklets from any PDF. Automatically pairs and reorders pages 2-up for double-sided folding.',
    howToUse: [
      'Upload your multi-page PDF document.',
      'Select booklet binding orientation (Left-to-Right or Right-to-Left).',
      'Click "Generate Printable Booklet".',
      'Download the 2-up imposed PDF ready for duplex printing.'
    ],
    features: [
      'Automatic padding to 4-page multiples',
      'Saddle-stitch 2-up page imposition calculation',
      'Landscape sheet layout ready for standard duplex printers',
      'Instant client-side imposition'
    ],
    faq: [
      {
        question: 'How do I print the resulting booklet?',
        answer: 'Print double-sided (duplex) flipped on short edge, fold down the center, and staple!'
      }
    ],
    relatedToolSlugs: ['pdf-page-size-converter', 'merge-pdf']
  },
  {
    id: 'pdf-image-extractor',
    name: 'PDF Image Extractor',
    slug: 'pdf-image-extractor',
    category: 'pdf-tools',
    categoryName: 'PDF Tools',
    description: 'Extract and download all embedded raster photos, charts, and illustrations from any PDF file in original quality.',
    shortDescription: 'Extract embedded images from a PDF.',
    iconName: 'Image',
    keywords: ['extract images from pdf', 'pdf image extractor', 'save pdf photos', 'rip images from pdf'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.pdf'],
    isNew: true,
    seoTitle: 'PDF Image Extractor - Extract Images from PDF Online | ToolsMania',
    seoDescription: 'Extract all embedded images and photos from PDF documents in high resolution. Free and 100% private.',
    howToUse: [
      'Upload your PDF file.',
      'Scan and view extracted image previews.',
      'Download individual images or export all photos in a ZIP bundle.'
    ],
    features: [
      'Scans document object streams for embedded images',
      'Renders high-res page snapshots and embedded graphics',
      'Instant ZIP download for multi-image extraction',
      'Pure client-side extraction'
    ],
    faq: [
      {
        question: 'What image formats are extracted?',
        answer: 'Extracted images are output in crisp PNG or original JPG formats.'
      }
    ],
    relatedToolSlugs: ['pdf-to-jpg', 'pdf-to-png', 'jpg-to-pdf']
  }
];
