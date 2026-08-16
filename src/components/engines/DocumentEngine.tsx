import React, { useState, useRef, useEffect, useMemo } from 'react';
import jsPDF from 'jspdf';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import mammoth from 'mammoth';
import JSZip from 'jszip';
import confetti from 'canvas-confetti';
import {
  FileText, Upload, Download, RefreshCw, CheckCircle, AlertCircle,
  Scissors, Layers, BarChart2, Hash, FileCheck, Info, Copy, Check,
  GitCompare, Table, Edit3, Eye, FileCode, ArrowUpDown, Trash2, Plus,
  FileSpreadsheet, Sliders, Type, AlignLeft, BookOpen, Clock, FileDiff,
  Sparkles, FileCode2, Code, MoveUp, MoveDown, CheckSquare, Square, Search
} from 'lucide-react';
import { ToolDefinition } from '../../types/tools';
import { extractPdfText, inspectPdf, PdfDocumentInfo } from '../../utils/pdfUtils';
import {
  parseCsv,
  analyzeDocumentReadability,
  analyzeCharacterMetrics,
  compareDocuments,
  readDocxMetadata,
  updateDocxMetadata,
  convertMarkdownToDocx,
  convertHtmlToDocx,
  convertCsvToDocx,
  convertCsvToPdf,
  DocxMetadata,
  DocumentAnalysisResult,
  CharacterMetricsResult,
  DocumentComparisonResult
} from '../../utils/documentUtils';

interface DocumentEngineProps {
  tool: ToolDefinition;
}

interface MergeFileItem {
  id: string;
  file: File;
  name: string;
  size: number;
  content: string;
}

interface SplitChunkItem {
  id: string;
  name: string;
  content: string;
  lineCount: number;
  wordCount: number;
  charCount: number;
}

export const DocumentEngine: React.FC<DocumentEngineProps> = ({ tool }) => {
  // Input states
  const [files, setFiles] = useState<File[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [secondaryText, setSecondaryText] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [downloadFileName, setDownloadFileName] = useState<string>('output.docx');
  const [copied, setCopied] = useState<boolean>(false);

  // Common Typography & Layout Options
  const [docTitle, setDocTitle] = useState<string>('Document Report');
  const [docAuthor, setDocAuthor] = useState<string>('ToolsMania User');
  const [docSubject, setDocSubject] = useState<string>('General Document');
  const [docKeywords, setDocKeywords] = useState<string>('document, export, report');
  const [fontSizePt, setFontSizePt] = useState<number>(11);
  const [fontFamily, setFontFamily] = useState<'helvetica' | 'times' | 'courier'>('helvetica');
  const [lineSpacing, setLineSpacing] = useState<number>(1.2);
  const [pageMarginMm, setPageMarginMm] = useState<number>(15);
  const [includePageNumbers, setIncludePageNumbers] = useState<boolean>(true);
  const [tableTheme, setTableTheme] = useState<'navy' | 'charcoal' | 'emerald'>('navy');
  const [pageOrientation, setPageOrientation] = useState<'portrait' | 'landscape'>('landscape');

  // Metadata Editor Fields (DOCX)
  const [docxMeta, setDocxMeta] = useState<DocxMetadata>({
    title: 'Untitled Document',
    creator: 'Author Name',
    subject: 'Overview',
    description: '',
    keywords: 'document, report',
    lastModifiedBy: 'Editor',
    revision: '1',
  });
  const [pdfMetaInfo, setPdfMetaInfo] = useState<PdfDocumentInfo | null>(null);

  // Analytics results
  const [readabilityStats, setReadabilityStats] = useState<DocumentAnalysisResult | null>(null);
  const [charMetrics, setCharMetrics] = useState<CharacterMetricsResult | null>(null);
  const [diffResult, setDiffResult] = useState<DocumentComparisonResult | null>(null);
  const [diffFilter, setDiffFilter] = useState<'all' | 'changes'>('all');

  // Document Page Estimator Options
  const [pageSpacingMode, setPageSpacingMode] = useState<'single' | '1.5' | 'double'>('double');
  const [pageEstimateFont, setPageEstimateFont] = useState<string>('Times New Roman 12pt');
  const [pageEstimateMargin, setPageEstimateMargin] = useState<string>('Standard 1 inch');

  // Document Merger States
  const [mergeFilesList, setMergeFilesList] = useState<MergeFileItem[]>([]);
  const [mergeSeparatorStyle, setMergeSeparatorStyle] = useState<'divider' | 'filename' | 'newline' | 'custom'>('divider');
  const [customMergeSeparator, setCustomMergeSeparator] = useState<string>('\n\n--- NEXT DOCUMENT ---\n\n');

  // Document Splitter States
  const [splitMethod, setSplitMethod] = useState<'lines' | 'words' | 'chars' | 'delimiter'>('lines');
  const [splitLinesCount, setSplitLinesCount] = useState<number>(100);
  const [splitWordsCount, setSplitWordsCount] = useState<number>(500);
  const [splitCharsCount, setSplitCharsCount] = useState<number>(3000);
  const [splitCustomDelimiter, setSplitCustomDelimiter] = useState<string>('---');
  const [splitChunks, setSplitChunks] = useState<SplitChunkItem[]>([]);

  // CSV Table Matrix
  const [csvMatrix, setCsvMatrix] = useState<string[][]>([]);
  const [csvSearchQuery, setCsvSearchQuery] = useState<string>('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const secondaryFileInputRef = useRef<HTMLInputElement>(null);

  // Initialize sample content when tool loads
  useEffect(() => {
    setDownloadUrl(null);
    setStatusMessage(null);
    setErrorMessage(null);

    if (tool.id === 'markdown-to-docx' && !inputText) {
      const sampleMd = `# Project Overview & Executive Summary

## 1. Introduction
This document was generated using **ToolsMania Markdown to DOCX Engine**. It converts rich markdown formatting into *native Microsoft Word documents* with pristine typography.

### Key Highlights
- **100% Client-Side**: No documents leave your browser.
- **Rich Elements**: Supports tables, bullet lists, blockquotes, and code blocks.
- **Cross-Platform**: Fully compatible with MS Word, Google Docs, Apple Pages, and LibreOffice.

> "Simplicity is the prerequisite for reliability." — Edsger W. Dijkstra

### Specifications Table
| Feature | Supported | Benchmark |
| :--- | :--- | :--- |
| H1 - H6 Headings | Yes | Immediate |
| Native Tables | Yes | Full Grid Styling |
| Inline Formatting | Yes | Bold, Italic, Code |

\`\`\`
// Code block preview
const formattedDocx = await convertMarkdownToDocx(markdownText);
\`\`\`
`;
      setInputText(sampleMd);
      runTextAnalysis(sampleMd);
    } else if (tool.id === 'html-to-docx' && !inputText) {
      const sampleHtml = `<h1>Annual Operational Review</h1>
<p>This report outlines the quarterly progress, operational milestones, and strategic initiatives.</p>
<h2>1. Strategic Objectives</h2>
<ul>
  <li>Enhance digital document processing speed by 40%</li>
  <li>Ensure strict client-side encryption and zero-knowledge privacy</li>
  <li>Expand cross-platform file format support</li>
</ul>
<blockquote>"Quality is not an act, it is a habit."</blockquote>
<h2>2. Performance Summary</h2>
<table>
  <tr><th>Metric</th><th>Target</th><th>Achieved</th></tr>
  <tr><td>Document Conversion Speed</td><td>&lt; 500ms</td><td>180ms</td></tr>
  <tr><td>Data Security</td><td>100% Client-side</td><td>100% Verified</td></tr>
  <tr><td>Supported Formats</td><td>15+</td><td>20+</td></tr>
</table>`;
      setInputText(sampleHtml);
      runTextAnalysis(sampleHtml);
    } else if ((tool.id === 'csv-to-pdf' || tool.id === 'csv-to-docx') && !inputText) {
      const sampleCsv = `ID,Department,Employee Name,Role,Status,Budget (USD)
101,Engineering,Alexander Wright,Lead Systems Architect,Active,145000
102,Product,Elena Rostova,Senior Product Manager,Active,138000
103,Design,Marcus Chen,Principal UI/UX Designer,Active,125000
104,Marketing,Sophia Patel,Growth Lead,Active,112000
105,Operations,Liam O'Connor,Operations Director,Active,130000
106,Legal,David Miller,Compliance Officer,Active,140000
107,Support,Amara Okafor,Customer Success Lead,Active,95000`;
      setInputText(sampleCsv);
      const parsed = parseCsv(sampleCsv);
      setCsvMatrix(parsed);
      runTextAnalysis(sampleCsv);
    } else if (tool.id === 'document-compare-tool' && !inputText && !secondaryText) {
      const sampleA = `1. Introduction to Digital Systems
2. Architecture Overview and Security Guidelines
3. Client-side processing ensures 100% confidentiality.
4. Export options include PDF, DOCX, and TXT.
5. All operations run synchronously in browser memory.
6. End of Document.`;
      const sampleB = `1. Introduction to Next-Gen Digital Systems
2. Architecture Overview and Enhanced Security Guidelines
3. Client-side processing guarantees complete privacy.
4. Export options include PDF, DOCX, CSV, and TXT.
5. All operations run instantaneously in browser memory.
6. Support for multi-page batch compilation added.
7. End of Document.`;
      setInputText(sampleA);
      setSecondaryText(sampleB);
      const comp = compareDocuments(sampleA, sampleB);
      setDiffResult(comp);
    } else if (inputText) {
      runTextAnalysis(inputText);
    }
  }, [tool.id]);

  const runTextAnalysis = (text: string) => {
    const read = analyzeDocumentReadability(text);
    setReadabilityStats(read);
    const chars = analyzeCharacterMetrics(text);
    setCharMetrics(chars);
  };

  // Handle Primary File Upload
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const uploadedFiles: File[] = Array.from(e.target.files);
    setFiles(uploadedFiles);
    setDownloadUrl(null);
    setStatusMessage(null);
    setErrorMessage(null);

    // Multi-file merger handling
    if (tool.id === 'document-merger') {
      const items: MergeFileItem[] = [];
      for (const f of uploadedFiles) {
        let textContent = '';
        if (f.name.endsWith('.docx')) {
          try {
            const ab = await f.arrayBuffer();
            const res = await mammoth.extractRawText({ arrayBuffer: ab });
            textContent = res.value;
          } catch {
            textContent = `[Failed to extract text from ${f.name}]`;
          }
        } else if (f.name.endsWith('.pdf')) {
          try {
            const pdfExt = await extractPdfText(f);
            textContent = pdfExt.fullText;
          } catch {
            textContent = `[Failed to extract text from ${f.name}]`;
          }
        } else {
          textContent = await f.text();
        }
        items.push({
          id: Math.random().toString(36).substring(2, 9),
          file: f,
          name: f.name,
          size: f.size,
          content: textContent,
        });
      }
      setMergeFilesList((prev) => [...prev, ...items]);
      return;
    }

    const first = uploadedFiles[0];
    if (!first) return;

    setDocTitle(first.name.replace(/\.[^/.]+$/, ''));

    // Handle DOCX files
    if (first.name.endsWith('.docx')) {
      try {
        const ab = await first.arrayBuffer();
        const res = await mammoth.extractRawText({ arrayBuffer: ab });
        setInputText(res.value);
        runTextAnalysis(res.value);

        // Extract real DOCX metadata
        const meta = await readDocxMetadata(first);
        setDocxMeta(meta);
        if (meta.title) setDocTitle(meta.title);
        if (meta.creator) setDocAuthor(meta.creator);
        if (meta.subject) setDocSubject(meta.subject);
        if (meta.keywords) setDocKeywords(meta.keywords);
      } catch (err: any) {
        console.warn('DOCX parse warning:', err);
      }
    }
    // Handle PDF files
    else if (first.name.endsWith('.pdf') || first.type.includes('pdf')) {
      try {
        const pdfExt = await extractPdfText(first);
        setInputText(pdfExt.fullText);
        runTextAnalysis(pdfExt.fullText);

        const pdfInfo = await inspectPdf(first);
        setPdfMetaInfo(pdfInfo);
        if (pdfInfo.title) setDocTitle(pdfInfo.title);
        if (pdfInfo.author) setDocAuthor(pdfInfo.author);
      } catch (err: any) {
        console.warn('PDF parse warning:', err);
      }
    }
    // Handle CSV / TSV
    else if (first.name.endsWith('.csv') || first.name.endsWith('.tsv')) {
      const text = await first.text();
      setInputText(text);
      const matrix = parseCsv(text);
      setCsvMatrix(matrix);
      runTextAnalysis(text);
    }
    // Handle standard Text / Markdown / HTML / Log files
    else {
      const text = await first.text();
      setInputText(text);
      runTextAnalysis(text);
    }
  };

  // Handle Secondary File for Compare Tool
  const handleSecondaryFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    if (!file) return;

    let text = '';
    if (file.name.endsWith('.docx')) {
      const ab = await file.arrayBuffer();
      const res = await mammoth.extractRawText({ arrayBuffer: ab });
      text = res.value;
    } else if (file.name.endsWith('.pdf')) {
      const ext = await extractPdfText(file);
      text = ext.fullText;
    } else {
      text = await file.text();
    }
    setSecondaryText(text);
    const comp = compareDocuments(inputText, text);
    setDiffResult(comp);
  };

  // Move files up/down in merge list
  const moveMergeFile = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= mergeFilesList.length) return;
    const updated = [...mergeFilesList];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;
    setMergeFilesList(updated);
  };

  const removeMergeFile = (index: number) => {
    setMergeFilesList((prev) => prev.filter((_, i) => i !== index));
  };

  // Execute Main Tool Operation
  const executeDocumentTool = async () => {
    setIsProcessing(true);
    setErrorMessage(null);
    setStatusMessage('Processing document operation...');

    try {
      // -------------------------------------------------------------
      // 1. DOCX TO PDF
      // -------------------------------------------------------------
      if (tool.id === 'docx-to-pdf') {
        let textContent = inputText;
        if (!textContent && files[0]) {
          const ab = await files[0].arrayBuffer();
          const res = await mammoth.extractRawText({ arrayBuffer: ab });
          textContent = res.value;
        }
        if (!textContent || !textContent.trim()) {
          throw new Error('Please upload a .docx file or provide document text.');
        }

        const doc = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4',
        });

        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        const usableWidth = pageWidth - pageMarginMm * 2;

        doc.setFont(fontFamily, 'normal');
        doc.setFontSize(fontSizePt);

        // Header Title
        let cursorY = pageMarginMm + 6;
        if (docTitle) {
          doc.setFont(fontFamily, 'bold');
          doc.setFontSize(fontSizePt + 5);
          doc.setTextColor(27, 58, 107);
          doc.text(docTitle, pageMarginMm, cursorY);
          cursorY += 10;
          doc.setFont(fontFamily, 'normal');
          doc.setFontSize(fontSizePt);
          doc.setTextColor(13, 27, 42);
        }

        const paragraphs = textContent.split(/\r?\n/);
        const lineSpacingMm = fontSizePt * 0.3528 * lineSpacing + 2;

        paragraphs.forEach((p) => {
          if (!p.trim()) {
            cursorY += lineSpacingMm * 0.8;
            return;
          }

          const splitLines = doc.splitTextToSize(p, usableWidth);
          splitLines.forEach((line: string) => {
            if (cursorY + lineSpacingMm > pageHeight - pageMarginMm) {
              doc.addPage();
              cursorY = pageMarginMm + 6;
            }
            doc.text(line, pageMarginMm, cursorY);
            cursorY += lineSpacingMm;
          });
          cursorY += 2;
        });

        // Page numbers
        if (includePageNumbers) {
          const totalPages = (doc as any).internal.getNumberOfPages();
          for (let i = 1; i <= totalPages; i++) {
            doc.setPage(i);
            doc.setFontSize(8);
            doc.setTextColor(148, 163, 184);
            doc.text(`Page ${i} of ${totalPages}`, pageWidth - pageMarginMm - 16, pageHeight - 8);
          }
        }

        const blob = doc.output('blob');
        const url = URL.createObjectURL(blob);
        setDownloadUrl(url);
        const outName = files[0] ? `${files[0].name.replace(/\.[^/.]+$/, '')}.pdf` : `${docTitle || 'document'}.pdf`;
        setDownloadFileName(outName);
        setStatusMessage('DOCX converted into formatted PDF successfully!');
        confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
      }

      // -------------------------------------------------------------
      // 2. PDF TO DOCX
      // -------------------------------------------------------------
      else if (tool.id === 'pdf-to-docx') {
        let textContent = inputText;
        if (!textContent && files[0]) {
          const ext = await extractPdfText(files[0]);
          textContent = ext.fullText;
        }
        if (!textContent || !textContent.trim()) {
          throw new Error('Please upload a PDF document to convert.');
        }

        const lines = textContent.split(/\r?\n/);
        const paragraphs = lines.map((line) => {
          const trimmed = line.trim();
          if (trimmed.length > 0 && trimmed.length < 50 && (trimmed === trimmed.toUpperCase() || trimmed.endsWith(':'))) {
            return new Paragraph({
              children: [new TextRun({ text: trimmed, bold: true, size: 24, color: '1B3A6B' })],
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 200, after: 100 },
            });
          }
          return new Paragraph({
            children: [new TextRun({ text: line, size: 22, color: '0D1B2A' })],
            spacing: { after: 120 },
          });
        });

        const doc = new Document({
          creator: docAuthor || 'ToolsMania PDF to DOCX',
          title: docTitle || 'Extracted PDF Document',
          description: docSubject,
          sections: [
            {
              properties: {},
              children: paragraphs.length > 0 ? paragraphs : [new Paragraph({ text: 'Extracted PDF Content' })],
            },
          ],
        });

        const blob = await Packer.toBlob(doc);
        const url = URL.createObjectURL(blob);
        setDownloadUrl(url);
        const outName = files[0] ? `${files[0].name.replace(/\.[^/.]+$/, '')}.docx` : 'converted_pdf.docx';
        setDownloadFileName(outName);
        setStatusMessage('PDF content extracted and converted to native Microsoft Word (.docx)!');
        confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
      }

      // -------------------------------------------------------------
      // 3. TXT TO PDF
      // -------------------------------------------------------------
      else if (tool.id === 'txt-to-pdf') {
        const textContent = inputText || (files[0] ? await files[0].text() : '');
        if (!textContent || !textContent.trim()) {
          throw new Error('Please type text or upload a .txt / .md file.');
        }

        const doc = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4',
        });

        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        const usableWidth = pageWidth - pageMarginMm * 2;

        doc.setFont(fontFamily, 'normal');
        doc.setFontSize(fontSizePt);

        let cursorY = pageMarginMm + 6;
        if (docTitle) {
          doc.setFont(fontFamily, 'bold');
          doc.setFontSize(fontSizePt + 4);
          doc.setTextColor(27, 58, 107);
          doc.text(docTitle, pageMarginMm, cursorY);
          cursorY += 10;
          doc.setFont(fontFamily, 'normal');
          doc.setFontSize(fontSizePt);
          doc.setTextColor(13, 27, 42);
        }

        const lineSpacingMm = fontSizePt * 0.3528 * lineSpacing + 2;
        const paragraphs = textContent.split(/\r?\n/);

        paragraphs.forEach((p) => {
          if (!p.trim()) {
            cursorY += lineSpacingMm * 0.7;
            return;
          }
          const splitLines = doc.splitTextToSize(p, usableWidth);
          splitLines.forEach((line: string) => {
            if (cursorY + lineSpacingMm > pageHeight - pageMarginMm) {
              doc.addPage();
              cursorY = pageMarginMm + 6;
            }
            doc.text(line, pageMarginMm, cursorY);
            cursorY += lineSpacingMm;
          });
          cursorY += 2;
        });

        if (includePageNumbers) {
          const totalPages = (doc as any).internal.getNumberOfPages();
          for (let i = 1; i <= totalPages; i++) {
            doc.setPage(i);
            doc.setFontSize(8);
            doc.setTextColor(148, 163, 184);
            doc.text(`Page ${i} of ${totalPages}`, pageWidth - pageMarginMm - 16, pageHeight - 8);
          }
        }

        const blob = doc.output('blob');
        const url = URL.createObjectURL(blob);
        setDownloadUrl(url);
        setDownloadFileName(`${docTitle || 'document'}.pdf`);
        setStatusMessage('Text document compiled into clean PDF.');
        confetti({ particleCount: 35, spread: 50 });
      }

      // -------------------------------------------------------------
      // 4. TXT TO DOCX
      // -------------------------------------------------------------
      else if (tool.id === 'txt-to-docx') {
        const textContent = inputText || (files[0] ? await files[0].text() : '');
        if (!textContent || !textContent.trim()) {
          throw new Error('Please type text or upload a file.');
        }

        const lines = textContent.split(/\r?\n/);
        const paragraphs = lines.map((line) => {
          const trimmed = line.trim();
          if (trimmed.startsWith('# ')) {
            return new Paragraph({
              text: trimmed.replace(/^#\s+/, ''),
              heading: HeadingLevel.HEADING_1,
              spacing: { before: 240, after: 120 },
            });
          }
          if (trimmed.startsWith('## ')) {
            return new Paragraph({
              text: trimmed.replace(/^##\s+/, ''),
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 180, after: 90 },
            });
          }
          return new Paragraph({
            children: [new TextRun({ text: line, size: fontSizePt * 2, color: '0D1B2A' })],
            spacing: { after: Math.round(fontSizePt * 10 * lineSpacing) },
          });
        });

        const doc = new Document({
          creator: docAuthor || 'ToolsMania User',
          title: docTitle || 'Text Document',
          sections: [{ properties: {}, children: paragraphs }],
        });

        const blob = await Packer.toBlob(doc);
        const url = URL.createObjectURL(blob);
        setDownloadUrl(url);
        setDownloadFileName(`${docTitle || 'document'}.docx`);
        setStatusMessage('Converted text to native Microsoft Word (.docx)!');
        confetti({ particleCount: 35, spread: 50 });
      }

      // -------------------------------------------------------------
      // 5. DOCUMENT MERGER
      // -------------------------------------------------------------
      else if (tool.id === 'document-merger') {
        if (mergeFilesList.length < 2) {
          throw new Error('Please upload at least 2 files to merge.');
        }

        const combinedParts: string[] = [];

        mergeFilesList.forEach((item, index) => {
          if (index > 0) {
            if (mergeSeparatorStyle === 'divider') {
              combinedParts.push(`\n\n--- [ ${item.name} ] ---\n\n`);
            } else if (mergeSeparatorStyle === 'filename') {
              combinedParts.push(`\n\n# ${item.name}\n\n`);
            } else if (mergeSeparatorStyle === 'custom') {
              combinedParts.push(customMergeSeparator);
            } else {
              combinedParts.push('\n\n');
            }
          } else if (mergeSeparatorStyle === 'divider' || mergeSeparatorStyle === 'filename') {
            combinedParts.push(`# ${item.name}\n\n`);
          }
          combinedParts.push(item.content);
        });

        const mergedText = combinedParts.join('');
        setInputText(mergedText);
        runTextAnalysis(mergedText);

        const blob = new Blob([mergedText], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        setDownloadUrl(url);
        setDownloadFileName('merged_documents.txt');
        setStatusMessage(`Successfully combined ${mergeFilesList.length} files into 1 document!`);
        confetti({ particleCount: 45, spread: 60 });
      }

      // -------------------------------------------------------------
      // 6. DOCUMENT SPLITTER
      // -------------------------------------------------------------
      else if (tool.id === 'document-splitter') {
        const textContent = inputText || (files[0] ? await files[0].text() : '');
        if (!textContent || !textContent.trim()) {
          throw new Error('Please provide text or upload a document to split.');
        }

        const chunks: SplitChunkItem[] = [];

        if (splitMethod === 'lines') {
          const lines = textContent.split(/\r?\n/);
          for (let i = 0; i < lines.length; i += splitLinesCount) {
            const chunkLines = lines.slice(i, i + splitLinesCount);
            const chunkStr = chunkLines.join('\n');
            const words = (chunkStr.match(/\b\w+\b/g) || []).length;
            chunks.push({
              id: `chunk_${i / splitLinesCount + 1}`,
              name: `part_${i / splitLinesCount + 1}.txt`,
              content: chunkStr,
              lineCount: chunkLines.length,
              wordCount: words,
              charCount: chunkStr.length,
            });
          }
        } else if (splitMethod === 'words') {
          const words = textContent.match(/\S+/g) || [];
          for (let i = 0; i < words.length; i += splitWordsCount) {
            const chunkWords = words.slice(i, i + splitWordsCount);
            const chunkStr = chunkWords.join(' ');
            chunks.push({
              id: `chunk_${i / splitWordsCount + 1}`,
              name: `part_${i / splitWordsCount + 1}.txt`,
              content: chunkStr,
              lineCount: chunkStr.split(/\r?\n/).length,
              wordCount: chunkWords.length,
              charCount: chunkStr.length,
            });
          }
        } else if (splitMethod === 'chars') {
          for (let i = 0; i < textContent.length; i += splitCharsCount) {
            const chunkStr = textContent.slice(i, i + splitCharsCount);
            chunks.push({
              id: `chunk_${i / splitCharsCount + 1}`,
              name: `part_${i / splitCharsCount + 1}.txt`,
              content: chunkStr,
              lineCount: chunkStr.split(/\r?\n/).length,
              wordCount: (chunkStr.match(/\b\w+\b/g) || []).length,
              charCount: chunkStr.length,
            });
          }
        } else {
          // Custom Delimiter
          const rawParts = textContent.split(splitCustomDelimiter).map((p) => p.trim()).filter(Boolean);
          rawParts.forEach((part, idx) => {
            chunks.push({
              id: `chunk_${idx + 1}`,
              name: `part_${idx + 1}.txt`,
              content: part,
              lineCount: part.split(/\r?\n/).length,
              wordCount: (part.match(/\b\w+\b/g) || []).length,
              charCount: part.length,
            });
          });
        }

        if (chunks.length === 0) {
          throw new Error('No chunks generated with the selected split criteria.');
        }

        setSplitChunks(chunks);

        // Package into ZIP
        const zip = new JSZip();
        chunks.forEach((chunk) => {
          zip.file(chunk.name, chunk.content);
        });

        const zipBlob = await zip.generateAsync({ type: 'blob' });
        const url = URL.createObjectURL(zipBlob);
        setDownloadUrl(url);
        setDownloadFileName('split_document_parts.zip');
        setStatusMessage(`Document divided into ${chunks.length} parts. ZIP package ready!`);
        confetti({ particleCount: 40, spread: 50 });
      }

      // -------------------------------------------------------------
      // 7. WORD & READING ANALYZER / CHARACTER COUNTER / LINE / PAGE COUNTERS
      // -------------------------------------------------------------
      else if (
        tool.id === 'document-word-counter' ||
        tool.id === 'document-character-counter' ||
        tool.id === 'document-line-counter' ||
        tool.id === 'document-page-counter' ||
        tool.id === 'docx-word-counter' ||
        tool.id === 'document-metadata-viewer'
      ) {
        const textContent = inputText || (files[0] ? await files[0].text() : '');
        runTextAnalysis(textContent);
        setStatusMessage('Deep analysis calculated and updated in real-time!');
      }

      // -------------------------------------------------------------
      // 8. TEXT EXTRACTORS (DOCX & Document)
      // -------------------------------------------------------------
      else if (tool.id === 'document-text-extractor' || tool.id === 'docx-text-extractor') {
        let extracted = '';
        if (files[0]?.name.endsWith('.docx')) {
          const ab = await files[0].arrayBuffer();
          const res = await mammoth.extractRawText({ arrayBuffer: ab });
          extracted = res.value;
        } else if (files[0]?.name.endsWith('.pdf')) {
          const ext = await extractPdfText(files[0]);
          extracted = ext.fullText;
        } else {
          extracted = inputText || (files[0] ? await files[0].text() : '');
        }

        // Clean formatting, strip html tags, markdown artifacts
        const clean = extracted
          .replace(/<[^>]*>/g, '')
          .replace(/&nbsp;/g, ' ')
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .trim();

        setInputText(clean);
        runTextAnalysis(clean);

        const blob = new Blob([clean], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        setDownloadUrl(url);
        setDownloadFileName(files[0] ? `${files[0].name.replace(/\.[^/.]+$/, '')}_clean.txt` : 'extracted_text.txt');
        setStatusMessage('Extracted clean plain text and stripped all formatting.');
      }

      // -------------------------------------------------------------
      // 9. DOCX METADATA EDITOR
      // -------------------------------------------------------------
      else if (tool.id === 'docx-metadata-editor') {
        if (!files[0] || !files[0].name.endsWith('.docx')) {
          throw new Error('Please upload a .docx file to edit its metadata properties.');
        }

        const updatedBlob = await updateDocxMetadata(files[0], docxMeta);
        const url = URL.createObjectURL(updatedBlob);
        setDownloadUrl(url);
        setDownloadFileName(`${files[0].name.replace('.docx', '')}_updated.docx`);
        setStatusMessage('DOCX metadata tags updated! All formatting and contents preserved.');
        confetti({ particleCount: 40, spread: 60 });
      }

      // -------------------------------------------------------------
      // 10. DOCUMENT COMPARE TOOL
      // -------------------------------------------------------------
      else if (tool.id === 'document-compare-tool') {
        const comp = compareDocuments(inputText, secondaryText);
        setDiffResult(comp);
        setStatusMessage(`Diff comparison complete! ${comp.similarityPercentage}% document similarity.`);
      }

      // -------------------------------------------------------------
      // 11. MARKDOWN TO DOCX
      // -------------------------------------------------------------
      else if (tool.id === 'markdown-to-docx') {
        const mdText = inputText || (files[0] ? await files[0].text() : '');
        if (!mdText || !mdText.trim()) {
          throw new Error('Please enter Markdown content or upload a .md file.');
        }

        const docxBlob = await convertMarkdownToDocx(mdText, {
          title: docTitle || 'Markdown Document',
          author: docAuthor,
        });

        const url = URL.createObjectURL(docxBlob);
        setDownloadUrl(url);
        setDownloadFileName(`${docTitle || 'markdown_doc'}.docx`);
        setStatusMessage('Markdown converted into styled Microsoft Word (.docx) file!');
        confetti({ particleCount: 40, spread: 60 });
      }

      // -------------------------------------------------------------
      // 12. HTML TO DOCX
      // -------------------------------------------------------------
      else if (tool.id === 'html-to-docx') {
        const htmlText = inputText || (files[0] ? await files[0].text() : '');
        if (!htmlText || !htmlText.trim()) {
          throw new Error('Please paste HTML content or upload an .html file.');
        }

        const docxBlob = await convertHtmlToDocx(htmlText, {
          title: docTitle || 'HTML Converted Document',
          author: docAuthor,
        });

        const url = URL.createObjectURL(docxBlob);
        setDownloadUrl(url);
        setDownloadFileName(`${docTitle || 'html_document'}.docx`);
        setStatusMessage('HTML converted into structured Microsoft Word (.docx) document!');
        confetti({ particleCount: 40, spread: 60 });
      }

      // -------------------------------------------------------------
      // 13. CSV TO PDF
      // -------------------------------------------------------------
      else if (tool.id === 'csv-to-pdf') {
        const rawCsv = inputText || (files[0] ? await files[0].text() : '');
        const matrix = csvMatrix.length > 0 ? csvMatrix : parseCsv(rawCsv);
        if (matrix.length === 0) {
          throw new Error('CSV is empty or invalid. Please upload valid CSV data.');
        }

        const pdfBlob = convertCsvToPdf(matrix, {
          title: docTitle || 'Spreadsheet Report',
          orientation: pageOrientation,
          fontSize: fontSizePt < 8 ? 8 : fontSizePt > 11 ? 10 : fontSizePt,
          theme: tableTheme,
        });

        const url = URL.createObjectURL(pdfBlob);
        setDownloadUrl(url);
        setDownloadFileName(`${docTitle || 'spreadsheet'}.pdf`);
        setStatusMessage('CSV table converted into printable PDF document!');
        confetti({ particleCount: 40, spread: 60 });
      }

      // -------------------------------------------------------------
      // 14. CSV TO DOCX
      // -------------------------------------------------------------
      else if (tool.id === 'csv-to-docx') {
        const rawCsv = inputText || (files[0] ? await files[0].text() : '');
        const matrix = csvMatrix.length > 0 ? csvMatrix : parseCsv(rawCsv);
        if (matrix.length === 0) {
          throw new Error('CSV is empty. Please upload valid tabular data.');
        }

        const docxBlob = await convertCsvToDocx(matrix, {
          title: docTitle || 'Spreadsheet Table',
          author: docAuthor,
          theme: tableTheme,
        });

        const url = URL.createObjectURL(docxBlob);
        setDownloadUrl(url);
        setDownloadFileName(`${docTitle || 'spreadsheet_table'}.docx`);
        setStatusMessage('CSV converted into editable Microsoft Word (.docx) table!');
        confetti({ particleCount: 40, spread: 60 });
      }

    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'An error occurred while executing the document operation.');
    } finally {
      setIsProcessing(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Filtered CSV preview rows
  const filteredCsvRows = useMemo(() => {
    if (!csvMatrix || csvMatrix.length === 0) return [];
    if (!csvSearchQuery.trim()) return csvMatrix.slice(0, 50);
    const q = csvSearchQuery.toLowerCase();
    return csvMatrix.filter((row, idx) => {
      if (idx === 0) return true; // keep header
      return row.some((cell) => cell.toLowerCase().includes(q));
    }).slice(0, 50);
  }, [csvMatrix, csvSearchQuery]);

  return (
    <div id="document-tool-engine" className="w-full bg-white rounded-2xl border border-[#CDE1F2] p-6 sm:p-8 shadow-xs space-y-6">
      {/* TOOL HEADER SUMMARY */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E8F1FA]">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#E8F1FA] text-[#1B3A6B] flex items-center justify-center border border-[#CDE1F2]">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#0D1B2A]">{tool.name}</h2>
            <p className="text-xs text-[#3D5A80]">{tool.shortDescription}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
          <CheckCircle className="w-3.5 h-3.5" />
          <span>100% Client-Side Processing</span>
        </div>
      </div>

      {/* UPLOAD ZONE (When applicable) */}
      {tool.id !== 'document-compare-tool' && (
        <div
          id="document-upload-zone"
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center cursor-pointer transition-all duration-200 ${
            files.length > 0 || mergeFilesList.length > 0
              ? 'border-[#1B3A6B] bg-[#E8F1FA]/40'
              : 'border-[#CDE1F2] hover:border-[#6B8CAE] hover:bg-[#FAF7F2]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={
              tool.id === 'docx-to-pdf' || tool.id === 'docx-word-counter' || tool.id === 'docx-text-extractor' || tool.id === 'docx-metadata-editor'
                ? '.docx'
                : tool.id === 'pdf-to-docx'
                ? '.pdf'
                : tool.id === 'csv-to-pdf' || tool.id === 'csv-to-docx'
                ? '.csv, .tsv, .txt'
                : '.docx, .pdf, .txt, .md, .csv, .html, .log, .json, .xml'
            }
            multiple={tool.id === 'document-merger'}
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="flex flex-col items-center justify-center space-y-2.5">
            <div className="w-12 h-12 rounded-xl bg-[#E8F1FA] text-[#1B3A6B] flex items-center justify-center border border-[#CDE1F2]">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-[#0D1B2A] text-sm">
                {tool.id === 'document-merger'
                  ? mergeFilesList.length > 0
                    ? `${mergeFilesList.length} files selected for merging`
                    : 'Click or drop multiple files (.txt, .md, .docx, .csv) to merge'
                  : files.length > 0
                  ? `${files[0].name} (${(files[0].size / 1024).toFixed(1)} KB)`
                  : `Choose or drag & drop ${tool.supportedFormats?.join(', ') || 'document'} file`}
              </p>
              <p className="text-xs text-[#3D5A80] mt-0.5">
                Processed privately in browser memory with zero server uploads.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* MERGER FILE LIST MANAGER */}
      {tool.id === 'document-merger' && mergeFilesList.length > 0 && (
        <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#0D1B2A] flex items-center space-x-1.5">
              <Layers className="w-4 h-4 text-[#1B3A6B]" />
              <span>Merge Queue Order ({mergeFilesList.length} Documents)</span>
            </h3>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-xs font-semibold text-[#1B3A6B] hover:underline flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add More Files</span>
            </button>
          </div>

          <div className="space-y-2">
            {mergeFilesList.map((item, idx) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 bg-white rounded-xl border border-[#CDE1F2] text-xs shadow-2xs"
              >
                <div className="flex items-center space-x-2.5 truncate">
                  <span className="w-5 h-5 rounded-full bg-[#E8F1FA] text-[#1B3A6B] font-bold flex items-center justify-center text-[10px] shrink-0">
                    {idx + 1}
                  </span>
                  <span className="font-semibold text-[#0D1B2A] truncate">{item.name}</span>
                  <span className="text-[#6B8CAE] text-[11px] shrink-0">({(item.size / 1024).toFixed(1)} KB)</span>
                </div>
                <div className="flex items-center space-x-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveMergeFile(idx, 'up')}
                    disabled={idx === 0}
                    className="p-1 rounded-md text-[#3D5A80] hover:bg-[#E8F1FA] disabled:opacity-30"
                    title="Move Up"
                  >
                    <MoveUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveMergeFile(idx, 'down')}
                    disabled={idx === mergeFilesList.length - 1}
                    className="p-1 rounded-md text-[#3D5A80] hover:bg-[#E8F1FA] disabled:opacity-30"
                    title="Move Down"
                  >
                    <MoveDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeMergeFile(idx)}
                    className="p-1 rounded-md text-rose-600 hover:bg-rose-50"
                    title="Remove File"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Separator Style Options */}
          <div className="pt-2 border-t border-[#E8F1FA] space-y-2">
            <label className="block text-xs font-semibold text-[#3D5A80]">File Divider Format</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'divider', label: 'Divider Line (---)' },
                { id: 'filename', label: 'Markdown Header (#)' },
                { id: 'newline', label: 'Double Linebreak' },
                { id: 'custom', label: 'Custom Delimiter' },
              ].map((sep) => (
                <button
                  key={sep.id}
                  type="button"
                  onClick={() => setMergeSeparatorStyle(sep.id as any)}
                  className={`p-2 rounded-xl text-xs font-semibold border transition-all text-center ${
                    mergeSeparatorStyle === sep.id
                      ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                      : 'bg-white text-[#3D5A80] border-[#CDE1F2] hover:border-[#6B8CAE]'
                  }`}
                >
                  {sep.label}
                </button>
              ))}
            </div>
            {mergeSeparatorStyle === 'custom' && (
              <input
                type="text"
                value={customMergeSeparator}
                onChange={(e) => setCustomMergeSeparator(e.target.value)}
                placeholder="Enter custom separator..."
                className="w-full mt-2 px-3 py-2 text-xs bg-white rounded-xl border border-[#CDE1F2]"
              />
            )}
          </div>
        </div>
      )}

      {/* DOCUMENT SPLITTER OPTIONS */}
      {tool.id === 'document-splitter' && (
        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="flex items-center space-x-2">
            <Scissors className="w-4 h-4 text-[#1B3A6B]" />
            <h3 className="text-xs font-bold text-[#0D1B2A]">Split Partition Criteria</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'lines', label: `By Line Count (${splitLinesCount})` },
              { id: 'words', label: `By Word Count (${splitWordsCount})` },
              { id: 'chars', label: `By Chars (${splitCharsCount})` },
              { id: 'delimiter', label: 'By Delimiter' },
            ].map((method) => (
              <button
                key={method.id}
                type="button"
                onClick={() => setSplitMethod(method.id as any)}
                className={`p-2.5 rounded-xl text-xs font-semibold border transition-all text-center ${
                  splitMethod === method.id
                    ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                    : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
                }`}
              >
                {method.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {splitMethod === 'lines' && (
              <div className="flex items-center space-x-2">
                <span className="text-xs font-semibold text-[#3D5A80]">Lines per chunk:</span>
                <input
                  type="number"
                  min={5}
                  max={5000}
                  value={splitLinesCount}
                  onChange={(e) => setSplitLinesCount(Math.max(1, parseInt(e.target.value) || 100))}
                  className="w-24 px-3 py-1.5 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold"
                />
              </div>
            )}
            {splitMethod === 'words' && (
              <div className="flex items-center space-x-2">
                <span className="text-xs font-semibold text-[#3D5A80]">Words per chunk:</span>
                <input
                  type="number"
                  min={50}
                  max={10000}
                  value={splitWordsCount}
                  onChange={(e) => setSplitWordsCount(Math.max(10, parseInt(e.target.value) || 500))}
                  className="w-24 px-3 py-1.5 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold"
                />
              </div>
            )}
            {splitMethod === 'chars' && (
              <div className="flex items-center space-x-2">
                <span className="text-xs font-semibold text-[#3D5A80]">Characters per chunk:</span>
                <input
                  type="number"
                  min={100}
                  max={50000}
                  value={splitCharsCount}
                  onChange={(e) => setSplitCharsCount(Math.max(50, parseInt(e.target.value) || 3000))}
                  className="w-24 px-3 py-1.5 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold"
                />
              </div>
            )}
            {splitMethod === 'delimiter' && (
              <div className="flex items-center space-x-2 flex-1">
                <span className="text-xs font-semibold text-[#3D5A80]">Split string delimiter:</span>
                <input
                  type="text"
                  value={splitCustomDelimiter}
                  onChange={(e) => setSplitCustomDelimiter(e.target.value)}
                  placeholder="e.g. --- or PAGE_BREAK"
                  className="flex-1 px-3 py-1.5 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold"
                />
              </div>
            )}
          </div>

          {/* Split Chunks Preview */}
          {splitChunks.length > 0 && (
            <div className="pt-3 border-t border-[#CDE1F2] space-y-2">
              <span className="text-xs font-bold text-[#0D1B2A]">
                Generated Chunks ({splitChunks.length} Parts):
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
                {splitChunks.map((chunk) => (
                  <div key={chunk.id} className="p-3 bg-white rounded-xl border border-[#CDE1F2] text-xs space-y-1">
                    <div className="flex items-center justify-between font-bold text-[#1B3A6B]">
                      <span>{chunk.name}</span>
                      <span className="text-[10px] text-[#6B8CAE]">{chunk.wordCount} words</span>
                    </div>
                    <p className="text-[11px] text-[#3D5A80] line-clamp-2 italic font-mono bg-[#FAF7F2] p-1.5 rounded-md">
                      {chunk.content.slice(0, 80)}...
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* METADATA INSPECTOR VIEW */}
      {tool.id === 'document-metadata-viewer' && (
        <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#0D1B2A] flex items-center space-x-1.5">
              <Info className="w-4 h-4 text-[#1B3A6B]" />
              <span>Document File & Encoding Inspection Report</span>
            </h3>
            {files[0] && (
              <button
                type="button"
                onClick={() =>
                  copyToClipboard(
                    JSON.stringify(
                      {
                        fileName: files[0].name,
                        fileSize: `${files[0].size} bytes`,
                        mimeType: files[0].type || 'application/octet-stream',
                        lastModified: new Date(files[0].lastModified).toISOString(),
                        docxMeta,
                        pdfMetaInfo,
                        readabilityStats,
                      },
                      null,
                      2
                    )
                  )
                }
                className="text-xs font-semibold text-[#1B3A6B] hover:underline flex items-center space-x-1"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy JSON Report</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] font-semibold text-[#6B8CAE] uppercase block">File Name</span>
              <span className="font-bold text-[#0D1B2A] truncate block mt-0.5">{files[0]?.name || 'Direct Text Input'}</span>
            </div>
            <div className="p-3.5 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] font-semibold text-[#6B8CAE] uppercase block">File Size</span>
              <span className="font-bold text-[#0D1B2A] block mt-0.5">
                {files[0] ? `${(files[0].size / 1024).toFixed(2)} KB (${files[0].size} bytes)` : `${charMetrics?.utf8Bytes || 0} bytes`}
              </span>
            </div>
            <div className="p-3.5 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] font-semibold text-[#6B8CAE] uppercase block">Line Ending Standard</span>
              <span className="font-bold text-emerald-700 block mt-0.5">
                {inputText.includes('\r\n') ? 'Windows (CRLF)' : 'Unix / macOS (LF)'}
              </span>
            </div>

            {docxMeta.creator && (
              <div className="p-3.5 bg-white rounded-xl border border-[#CDE1F2]">
                <span className="text-[10px] font-semibold text-[#6B8CAE] uppercase block">Author / Creator (DOCX)</span>
                <span className="font-bold text-[#0D1B2A] block mt-0.5">{docxMeta.creator}</span>
              </div>
            )}
            {docxMeta.title && (
              <div className="p-3.5 bg-white rounded-xl border border-[#CDE1F2]">
                <span className="text-[10px] font-semibold text-[#6B8CAE] uppercase block">Title Tag (DOCX)</span>
                <span className="font-bold text-[#0D1B2A] block mt-0.5">{docxMeta.title}</span>
              </div>
            )}
            {pdfMetaInfo && (
              <div className="p-3.5 bg-white rounded-xl border border-[#CDE1F2]">
                <span className="text-[10px] font-semibold text-[#6B8CAE] uppercase block">PDF Pages & Version</span>
                <span className="font-bold text-[#0D1B2A] block mt-0.5">
                  {pdfMetaInfo.pageCount} Pages (v{pdfMetaInfo.version})
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* DOCX METADATA EDITOR FORM */}
      {tool.id === 'docx-metadata-editor' && (
        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="flex items-center space-x-2">
            <Edit3 className="w-4 h-4 text-[#1B3A6B]" />
            <h3 className="text-xs font-bold text-[#0D1B2A]">Edit Microsoft Word Document Properties</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Document Title</label>
              <input
                type="text"
                value={docxMeta.title}
                onChange={(e) => setDocxMeta({ ...docxMeta, title: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Author / Creator</label>
              <input
                type="text"
                value={docxMeta.creator}
                onChange={(e) => setDocxMeta({ ...docxMeta, creator: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Subject / Category</label>
              <input
                type="text"
                value={docxMeta.subject}
                onChange={(e) => setDocxMeta({ ...docxMeta, subject: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Keywords (Comma-separated)</label>
              <input
                type="text"
                value={docxMeta.keywords}
                onChange={(e) => setDocxMeta({ ...docxMeta, keywords: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
              />
            </div>
          </div>
        </div>
      )}

      {/* DOCUMENT PAGE ESTIMATOR CONTROLS */}
      {tool.id === 'document-page-counter' && (
        <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-4 h-4 text-[#1B3A6B]" />
            <h3 className="text-xs font-bold text-[#0D1B2A]">Print Layout & Spacing Simulator</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Line Spacing Format</label>
              <select
                value={pageSpacingMode}
                onChange={(e) => setPageSpacingMode(e.target.value as any)}
                className="w-full px-3 py-2 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
              >
                <option value="single">Single Spaced (~500 words/page)</option>
                <option value="1.5">1.5 Line Spaced (~375 words/page)</option>
                <option value="double">Double Spaced (~250 words/page)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Standard Typography</label>
              <select
                value={pageEstimateFont}
                onChange={(e) => setPageEstimateFont(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
              >
                <option value="Times New Roman 12pt">Times New Roman 12pt (Academic Standard)</option>
                <option value="Arial 11pt">Arial 11pt (Modern Corporate)</option>
                <option value="Calibri 11pt">Calibri 11pt (Microsoft Office)</option>
                <option value="Courier New 12pt">Courier New 12pt (Manuscript / Screenplay)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Page Margins</label>
              <select
                value={pageEstimateMargin}
                onChange={(e) => setPageEstimateMargin(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
              >
                <option value="Standard 1 inch">Standard 1 inch (25.4mm)</option>
                <option value="Narrow 0.5 inch">Narrow 0.5 inch (12.7mm)</option>
                <option value="Wide 1.5 inch">Wide 1.5 inch (38.1mm)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
              <span className="text-[10px] font-semibold text-emerald-800 uppercase tracking-wider block">Estimated Print Pages</span>
              <span className="text-3xl font-serif-display font-bold text-emerald-900 block mt-1">
                {pageSpacingMode === 'single'
                  ? readabilityStats?.estimatedPagesSingleSpaced || 1
                  : pageSpacingMode === '1.5'
                  ? readabilityStats?.estimatedPages15Spaced || 1
                  : readabilityStats?.estimatedPagesDoubleSpaced || 1}
                <span className="text-xs font-normal text-emerald-700 ml-1">pages</span>
              </span>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2]">
              <span className="text-[10px] font-semibold text-[#6B8CAE] uppercase tracking-wider block">Double-Sided Sheets</span>
              <span className="text-3xl font-serif-display font-bold text-[#1B3A6B] block mt-1">
                {Math.ceil(
                  (pageSpacingMode === 'single'
                    ? readabilityStats?.estimatedPagesSingleSpaced || 1
                    : pageSpacingMode === '1.5'
                    ? readabilityStats?.estimatedPages15Spaced || 1
                    : readabilityStats?.estimatedPagesDoubleSpaced || 1) / 2
                )}
                <span className="text-xs font-normal text-[#3D5A80] ml-1">sheets</span>
              </span>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2]">
              <span className="text-[10px] font-semibold text-[#6B8CAE] uppercase tracking-wider block">Reading Duration</span>
              <span className="text-3xl font-serif-display font-bold text-[#0D1B2A] block mt-1">
                {readabilityStats?.estimatedReadingTimeMinutes || 0}
                <span className="text-xs font-normal text-[#3D5A80] ml-1">min</span>
              </span>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2]">
              <span className="text-[10px] font-semibold text-[#6B8CAE] uppercase tracking-wider block">Total Word Count</span>
              <span className="text-3xl font-serif-display font-bold text-[#0D1B2A] block mt-1">
                {readabilityStats?.wordCount.toLocaleString() || 0}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* CSV DATA TABLE PREVIEW */}
      {(tool.id === 'csv-to-pdf' || tool.id === 'csv-to-docx') && csvMatrix.length > 0 && (
        <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center space-x-2">
              <Table className="w-4 h-4 text-[#1B3A6B]" />
              <h3 className="text-xs font-bold text-[#0D1B2A]">
                Parsed Spreadsheet Grid ({csvMatrix.length - 1} Data Rows, {csvMatrix[0]?.length || 0} Columns)
              </h3>
            </div>
            <div className="relative w-full sm:w-60">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#6B8CAE]" />
              <input
                type="text"
                placeholder="Search spreadsheet rows..."
                value={csvSearchQuery}
                onChange={(e) => setCsvSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-white rounded-xl border border-[#CDE1F2]"
              />
            </div>
          </div>

          {/* Table Configuration Bar */}
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-[#3D5A80]">Theme:</span>
              <div className="flex space-x-1">
                {(['navy', 'charcoal', 'emerald'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTableTheme(t)}
                    className={`px-2.5 py-1 rounded-lg capitalize font-semibold border ${
                      tableTheme === t ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {tool.id === 'csv-to-pdf' && (
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-[#3D5A80]">Orientation:</span>
                <button
                  type="button"
                  onClick={() => setPageOrientation(pageOrientation === 'landscape' ? 'portrait' : 'landscape')}
                  className="px-2.5 py-1 bg-white rounded-lg border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
                >
                  {pageOrientation === 'landscape' ? 'Landscape (Wide)' : 'Portrait (Tall)'}
                </button>
              </div>
            )}
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#CDE1F2] bg-white max-h-72">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className={tableTheme === 'charcoal' ? 'bg-slate-700 text-white' : tableTheme === 'emerald' ? 'bg-emerald-700 text-white' : 'bg-[#1B3A6B] text-white'}>
                  {csvMatrix[0]?.map((col, idx) => (
                    <th key={idx} className="p-2.5 font-bold border-r border-white/20 last:border-0 truncate">
                      {col || `Col ${idx + 1}`}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredCsvRows.slice(1).map((row, rIdx) => (
                  <tr key={rIdx} className={`border-b border-[#E8F1FA] hover:bg-[#FAF7F2] ${rIdx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'}`}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="p-2.5 border-r border-[#E8F1FA] last:border-0 text-[#0D1B2A]">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* DOCUMENT COMPARE SIDE-BY-SIDE DIFF */}
      {tool.id === 'document-compare-tool' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Version A */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#0D1B2A] flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500 inline-block" />
                  <span>Document Version A (Original)</span>
                </label>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-xs font-semibold text-[#1B3A6B] hover:underline flex items-center space-x-1"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload File A</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".docx, .txt, .md, .pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
              <textarea
                rows={7}
                value={inputText}
                onChange={(e) => {
                  setInputText(e.target.value);
                  setDiffResult(compareDocuments(e.target.value, secondaryText));
                }}
                placeholder="Paste original document text or upload file A..."
                className="w-full p-3.5 rounded-xl border border-[#CDE1F2] text-xs font-mono bg-[#FAF7F2] text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
              />
            </div>

            {/* Version B */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#0D1B2A] flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                  <span>Document Version B (Modified)</span>
                </label>
                <button
                  type="button"
                  onClick={() => secondaryFileInputRef.current?.click()}
                  className="text-xs font-semibold text-[#1B3A6B] hover:underline flex items-center space-x-1"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload File B</span>
                </button>
                <input
                  ref={secondaryFileInputRef}
                  type="file"
                  accept=".docx, .txt, .md, .pdf"
                  onChange={handleSecondaryFileChange}
                  className="hidden"
                />
              </div>
              <textarea
                rows={7}
                value={secondaryText}
                onChange={(e) => {
                  setSecondaryText(e.target.value);
                  setDiffResult(compareDocuments(inputText, e.target.value));
                }}
                placeholder="Paste modified document text or upload file B..."
                className="w-full p-3.5 rounded-xl border border-[#CDE1F2] text-xs font-mono bg-[#FAF7F2] text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
              />
            </div>
          </div>

          {/* Diff Results Output */}
          {diffResult && (
            <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E8F1FA]">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-[#0D1B2A]">
                    <GitCompare className="w-4 h-4 text-[#1B3A6B]" />
                    <span>Similarity: {diffResult.similarityPercentage}%</span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    +{diffResult.addedCount} Added
                  </span>
                  <span className="text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
                    -{diffResult.removedCount} Removed
                  </span>
                  <span className="text-xs font-semibold text-[#3D5A80] bg-[#E8F1FA] px-2.5 py-1 rounded-full border border-[#CDE1F2]">
                    {diffResult.unchangedCount} Unchanged
                  </span>
                </div>

                <div className="flex items-center space-x-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setDiffFilter('all')}
                    className={`px-3 py-1 rounded-lg font-semibold border ${
                      diffFilter === 'all' ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
                    }`}
                  >
                    Show All
                  </button>
                  <button
                    type="button"
                    onClick={() => setDiffFilter('changes')}
                    className={`px-3 py-1 rounded-lg font-semibold border ${
                      diffFilter === 'changes' ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
                    }`}
                  >
                    Changes Only
                  </button>
                </div>
              </div>

              {/* Line-by-Line Highlighted Diff Viewer */}
              <div className="font-mono text-xs rounded-xl border border-[#CDE1F2] overflow-x-auto max-h-80 overflow-y-auto bg-slate-900 text-slate-100 p-2 space-y-0.5">
                {diffResult.lines
                  .filter((l) => (diffFilter === 'changes' ? l.type !== 'unchanged' : true))
                  .map((line, idx) => (
                    <div
                      key={idx}
                      className={`flex items-start px-2 py-1 rounded-sm ${
                        line.type === 'added'
                          ? 'bg-emerald-950/80 text-emerald-300 border-l-4 border-emerald-500'
                          : line.type === 'removed'
                          ? 'bg-rose-950/80 text-rose-300 border-l-4 border-rose-500'
                          : 'text-slate-300 hover:bg-slate-800/50'
                      }`}
                    >
                      <span className="w-8 select-none text-slate-500 text-right pr-2 shrink-0">
                        {line.lineNumA || line.lineNumB || ''}
                      </span>
                      <span className="w-4 select-none font-bold shrink-0">
                        {line.type === 'added' ? '+' : line.type === 'removed' ? '-' : ' '}
                      </span>
                      <span className="whitespace-pre-wrap break-all flex-1">{line.content || ' '}</span>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* STANDARD TEXT INPUT / LIVE EDITOR */
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[#0D1B2A] flex items-center space-x-1.5">
              <FileCode className="w-4 h-4 text-[#1B3A6B]" />
              <span>Document Content & Live Editor</span>
            </label>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => copyToClipboard(inputText)}
                className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Text'}</span>
              </button>
            </div>
          </div>
          <textarea
            rows={8}
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              runTextAnalysis(e.target.value);
              if (tool.id === 'csv-to-pdf' || tool.id === 'csv-to-docx') {
                setCsvMatrix(parseCsv(e.target.value));
              }
            }}
            placeholder="Type, paste, or upload document content here..."
            className="w-full p-4 rounded-xl border border-[#CDE1F2] text-xs font-sans bg-[#FAF7F2] text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
          />
        </div>
      )}

      {/* METRIC TILES (Live Reactive Counter) */}
      {readabilityStats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-4 bg-[#E8F1FA]/50 rounded-2xl border border-[#CDE1F2]">
            <span className="text-[11px] font-semibold text-[#6B8CAE] uppercase tracking-wider block">Words</span>
            <span className="text-2xl font-serif-display font-bold text-[#0D1B2A]">
              {readabilityStats.wordCount.toLocaleString()}
            </span>
          </div>
          <div className="p-4 bg-[#E8F1FA]/50 rounded-2xl border border-[#CDE1F2]">
            <span className="text-[11px] font-semibold text-[#6B8CAE] uppercase tracking-wider block">Characters</span>
            <span className="text-2xl font-serif-display font-bold text-[#0D1B2A]">
              {readabilityStats.charCount.toLocaleString()}
            </span>
          </div>
          <div className="p-4 bg-[#E8F1FA]/50 rounded-2xl border border-[#CDE1F2]">
            <span className="text-[11px] font-semibold text-[#6B8CAE] uppercase tracking-wider block">Lines & Sentences</span>
            <span className="text-2xl font-serif-display font-bold text-[#1B3A6B]">
              {readabilityStats.lineCount} / {readabilityStats.sentenceCount}
            </span>
          </div>
          <div className="p-4 bg-[#E8F1FA]/50 rounded-2xl border border-[#CDE1F2]">
            <span className="text-[11px] font-semibold text-[#6B8CAE] uppercase tracking-wider block">Reading Ease Score</span>
            <span className="text-2xl font-serif-display font-bold text-emerald-700">
              {readabilityStats.fleschReadingEase} / 100
            </span>
          </div>
        </div>
      )}

      {/* GRANULAR CHARACTER BREAKDOWN (When Character Counter is selected) */}
      {tool.id === 'document-character-counter' && charMetrics && (
        <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
          <h3 className="text-xs font-bold text-[#0D1B2A] flex items-center space-x-1.5">
            <Hash className="w-4 h-4 text-[#1B3A6B]" />
            <span>Granular Character & Byte Breakdown</span>
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5 text-xs">
            <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-semibold block">Letters</span>
              <span className="font-bold text-[#0D1B2A] text-lg">{charMetrics.letters}</span>
            </div>
            <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-semibold block">Vowels / Consonants</span>
              <span className="font-bold text-[#1B3A6B] text-lg">{charMetrics.vowels} / {charMetrics.consonants}</span>
            </div>
            <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-semibold block">Digits</span>
              <span className="font-bold text-[#0D1B2A] text-lg">{charMetrics.digits}</span>
            </div>
            <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-semibold block">Punctuation</span>
              <span className="font-bold text-[#0D1B2A] text-lg">{charMetrics.punctuation}</span>
            </div>
            <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-semibold block">Spaces & Tabs</span>
              <span className="font-bold text-[#0D1B2A] text-lg">{charMetrics.spaces + charMetrics.tabs}</span>
            </div>
            <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-semibold block">UTF-8 File Size</span>
              <span className="font-bold text-emerald-700 text-lg">{charMetrics.utf8Bytes} B</span>
            </div>
          </div>
        </div>
      )}

      {/* LINE BREAKDOWN (When Line Counter is selected) */}
      {tool.id === 'document-line-counter' && readabilityStats && (
        <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
          <h3 className="text-xs font-bold text-[#0D1B2A] flex items-center space-x-1.5">
            <AlignLeft className="w-4 h-4 text-[#1B3A6B]" />
            <span>Line & Structure Analytics</span>
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3.5 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-semibold uppercase block">Total Lines</span>
              <span className="text-2xl font-bold text-[#0D1B2A]">{readabilityStats.lineCount}</span>
            </div>
            <div className="p-3.5 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-semibold uppercase block">Content Lines</span>
              <span className="text-2xl font-bold text-emerald-700">{readabilityStats.nonEmptyLineCount}</span>
            </div>
            <div className="p-3.5 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-semibold uppercase block">Blank Lines</span>
              <span className="text-2xl font-bold text-amber-700">{readabilityStats.blankLineCount}</span>
            </div>
            <div className="p-3.5 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-semibold uppercase block">Longest Line</span>
              <span className="text-2xl font-bold text-[#1B3A6B]">
                {readabilityStats.longestLineLength} <span className="text-xs font-normal">chars (Line {readabilityStats.longestLineNumber})</span>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* READABILITY & KEYWORD FREQUENCY (When Word Counter is selected) */}
      {tool.id === 'document-word-counter' && readabilityStats && (
        <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
          <h3 className="text-xs font-bold text-[#0D1B2A] flex items-center space-x-1.5">
            <BarChart2 className="w-4 h-4 text-[#1B3A6B]" />
            <span>Readability Indices & Top Keyword Density</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-semibold uppercase block">Flesch-Kincaid Grade</span>
              <span className="text-xl font-bold text-[#0D1B2A] mt-0.5 block">
                Grade {readabilityStats.fleschKincaidGrade} ({readabilityStats.readingEaseCategory})
              </span>
            </div>
            <div className="p-3.5 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-semibold uppercase block">Gunning Fog Index</span>
              <span className="text-xl font-bold text-[#1B3A6B] mt-0.5 block">
                {readabilityStats.gunningFogIndex} (High School / College)
              </span>
            </div>
            <div className="p-3.5 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-semibold uppercase block">Speaking Duration (130 WPM)</span>
              <span className="text-xl font-bold text-emerald-700 mt-0.5 block">
                ~{readabilityStats.estimatedSpeakingTimeMinutes} minutes
              </span>
            </div>
          </div>

          {/* Keywords Table */}
          {readabilityStats.topKeywords.length > 0 && (
            <div className="pt-2">
              <span className="text-xs font-semibold text-[#3D5A80] block mb-2">Top Repeated Keywords:</span>
              <div className="flex flex-wrap gap-2">
                {readabilityStats.topKeywords.map((kw, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white rounded-full border border-[#CDE1F2] text-xs"
                  >
                    <span className="font-bold text-[#0D1B2A]">{kw.word}</span>
                    <span className="text-[#6B8CAE] text-[10px]">({kw.count}x / {kw.percentage}%)</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ACTION BUTTONS */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={executeDocumentTool}
          disabled={isProcessing || (!inputText && files.length === 0 && mergeFilesList.length === 0)}
          className="w-full sm:w-auto px-7 py-3 rounded-full font-bold text-xs text-white bg-[#1B3A6B] hover:bg-[#0D1B2A] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2 shadow-xs cursor-pointer"
        >
          {isProcessing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Processing Document Operation...</span>
            </>
          ) : (
            <>
              <FileCheck className="w-4 h-4" />
              <span>Execute {tool.name}</span>
            </>
          )}
        </button>

        {downloadUrl && (
          <a
            href={downloadUrl}
            download={downloadFileName}
            className="w-full sm:w-auto px-7 py-3 rounded-full font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-700 transition-colors flex items-center justify-center space-x-2 shadow-xs cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download {downloadFileName}</span>
          </a>
        )}
      </div>

      {/* Status Messages */}
      {statusMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center space-x-2">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
};
