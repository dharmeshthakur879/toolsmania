import React, { useState, useRef, useEffect } from 'react';
import { 
  FileText, Upload, Download, RefreshCw, CheckCircle, AlertCircle, 
  RotateCw, Scissors, Layers, Hash, Trash2, Sliders, Image as ImageIcon,
  Copy, Check, FileCheck, Info, FileSpreadsheet, Eye, ArrowUp, ArrowDown,
  Lock, Unlock, Maximize, BookOpen, ShieldAlert, AlignJustify, Plus,
  FileCode, Sparkles, Filter, ShieldCheck, X
} from 'lucide-react';
import { ToolDefinition } from '../../types/tools';
import { 
  inspectPdf, mergePdfFiles, splitPdf, compressPdf, rotatePdf, 
  extractPdfPages, deletePdfPages, reorderPdfPages, watermarkPdf, 
  paginatePdf, addHeaderFooterPdf, editPdfMetadata, sanitizePdfMetadata, 
  unlockPdf, resizePdfPages, createBookletPdf, imagesToPdf, 
  renderPdfToImages, extractPdfText, formatBytes, PdfDocumentInfo, 
  ExtractedImageItem, parsePageRangeString, validatePdfFile 
} from '../../utils/pdfUtils';

interface PdfEngineProps {
  tool: ToolDefinition;
}

export const PdfEngine: React.FC<PdfEngineProps> = ({ tool }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [downloadFileName, setDownloadFileName] = useState<string>('document_output.pdf');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pdfInfo, setPdfInfo] = useState<PdfDocumentInfo | null>(null);
  const [copied, setCopied] = useState(false);

  // Tool specific configurations
  // 1. Compression
  const [compressionLevel, setCompressionLevel] = useState<'standard' | 'high' | 'extreme'>('standard');
  
  // 2. Split options
  const [splitMode, setSplitMode] = useState<'range' | 'all' | 'fixed'>('range');
  const [splitRange, setSplitRange] = useState<string>('1-2');
  const [splitInterval, setSplitInterval] = useState<number>(2);

  // 3. Rotation
  const [rotationAngle, setRotationAngle] = useState<number>(90);
  const [rotatePageSelection, setRotatePageSelection] = useState<'all' | 'custom' | 'individual'>('all');
  const [rotateCustomPages, setRotateCustomPages] = useState<string>('1');
  const [individualRotations, setIndividualRotations] = useState<Record<number, number>>({});

  // 4. Extract / Delete / Reorder
  const [selectedExtractPages, setSelectedExtractPages] = useState<number[]>([]);
  const [extractRangeInput, setExtractRangeInput] = useState<string>('1');
  const [pagesToDelete, setPagesToDelete] = useState<number[]>([]);
  const [reorderList, setReorderList] = useState<number[]>([]);

  // 5. Watermark
  const [watermarkText, setWatermarkText] = useState<string>('CONFIDENTIAL');
  const [watermarkOpacity, setWatermarkOpacity] = useState<number>(0.3);
  const [watermarkColor, setWatermarkColor] = useState<string>('#ef4444');
  const [watermarkPosition, setWatermarkPosition] = useState<'diagonal' | 'center' | 'header' | 'footer'>('diagonal');
  const [watermarkPageSelection, setWatermarkPageSelection] = useState<'all' | 'first' | 'odd' | 'even'>('all');

  // 6. Page Numbering
  const [numberingFormat, setNumberingFormat] = useState<'page_of_total' | 'num' | 'slash' | 'dash'>('page_of_total');
  const [pageNumberPosition, setPageNumberPosition] = useState<'bottom-center' | 'bottom-right' | 'bottom-left' | 'top-center' | 'top-right' | 'top-left'>('bottom-center');
  const [pageNumberStart, setPageNumberStart] = useState<number>(1);
  const [skipFirstPageNumber, setSkipFirstPageNumber] = useState<boolean>(false);

  // 7. Header & Footer
  const [headerLeft, setHeaderLeft] = useState<string>('');
  const [headerCenter, setHeaderCenter] = useState<string>('CONFIDENTIAL REPORT');
  const [headerRight, setHeaderRight] = useState<string>('{date}');
  const [footerLeft, setFooterLeft] = useState<string>('{filename}');
  const [footerCenter, setFooterCenter] = useState<string>('Page {page} of {total}');
  const [footerRight, setFooterRight] = useState<string>('ToolsMania Suite');
  const [skipFirstHeaderFooter, setSkipFirstHeaderFooter] = useState<boolean>(false);

  // 8. Metadata Editor
  const [metaTitle, setMetaTitle] = useState<string>('');
  const [metaAuthor, setMetaAuthor] = useState<string>('');
  const [metaSubject, setMetaSubject] = useState<string>('');
  const [metaKeywords, setMetaKeywords] = useState<string>('');
  const [metaCreator, setMetaCreator] = useState<string>('');

  // 9. Password Unlocker
  const [unlockPassword, setUnlockPassword] = useState<string>('');

  // 10. Page Size Converter
  const [targetPageSize, setTargetPageSize] = useState<'A4' | 'LETTER' | 'LEGAL' | 'A3' | 'A5' | 'TABLOID'>('A4');
  const [pageSizeFitMode, setPageSizeFitMode] = useState<'fit' | 'fill'>('fit');

  // 11. Booklet Maker
  const [bookletBinding, setBookletBinding] = useState<'ltr' | 'rtl'>('ltr');

  // 12. Images to PDF
  const [imgOrientation, setImgOrientation] = useState<'portrait' | 'landscape' | 'fit'>('fit');
  const [imgMargin, setImgMargin] = useState<number>(0);
  const [imgPageSize, setImgPageSize] = useState<'FIT' | 'A4' | 'LETTER'>('FIT');

  // 13. PDF to Images & Image Extractor
  const [renderScale, setRenderScale] = useState<number>(2.0);
  const [renderedImages, setRenderedImages] = useState<ExtractedImageItem[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const isImageUploadTool = tool.id === 'jpg-to-pdf' || tool.id === 'png-to-pdf';

  // Load inspection and initial state on file selection
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const newFiles: File[] = Array.from(e.target.files);
    setFiles(newFiles);
    setDownloadUrl(null);
    setStatusMessage(null);
    setErrorMessage(null);
    setRenderedImages([]);
    setIndividualRotations({});
    setPagesToDelete([]);

    const first = newFiles[0];
    if (first && (first.type.includes('pdf') || first.name.toLowerCase().endsWith('.pdf'))) {
      try {
        const info = await inspectPdf(first);
        setPdfInfo(info);

        const initialSeq = Array.from({ length: info.pageCount }, (_, i) => i + 1);
        setReorderList(initialSeq);
        setSelectedExtractPages([1]);
        setExtractRangeInput(`1-${Math.min(3, info.pageCount)}`);
        setSplitRange(`1-${Math.min(2, info.pageCount)}`);

        // Populate metadata fields
        setMetaTitle(info.title || '');
        setMetaAuthor(info.author !== 'Unspecified' ? info.author : '');
        setMetaSubject(info.subject !== 'None' ? info.subject : '');
        setMetaKeywords(info.keywords !== 'None' ? info.keywords : '');
        setMetaCreator(info.creator || '');
      } catch (err: any) {
        setErrorMessage(`Note on uploaded file: ${err.message}`);
      }
    } else {
      setPdfInfo(null);
    }
  };

  // Drag and drop handling
  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      const fakeEvent = { target: { files: droppedFiles } } as any;
      await handleFileChange(fakeEvent);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  // Reordering helpers
  const moveFile = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= files.length) return;
    const updated = [...files];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);
    setFiles(updated);
  };

  const removeFile = (index: number) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    if (updated.length === 0) {
      setPdfInfo(null);
      setDownloadUrl(null);
    }
  };

  const movePageSequence = (fromIdx: number, toIdx: number) => {
    if (toIdx < 0 || toIdx >= reorderList.length) return;
    const updated = [...reorderList];
    const [item] = updated.splice(fromIdx, 1);
    updated.splice(toIdx, 0, item);
    setReorderList(updated);
  };

  // Main execution switch
  const runPdfTool = async () => {
    if (files.length === 0) {
      setErrorMessage(isImageUploadTool ? 'Please upload at least one image file.' : 'Please upload a PDF file first.');
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);
    setStatusMessage('Processing your document client-side in your browser...');

    try {
      // 1. MERGE PDF
      if (tool.id === 'merge-pdf') {
        if (files.length < 2) {
          throw new Error('Please select at least 2 PDF files to merge into a single document.');
        }
        const result = await mergePdfFiles(files);
        const url = URL.createObjectURL(result.blob);
        setDownloadUrl(url);
        setDownloadFileName('merged_document.pdf');
        setStatusMessage(`Merged ${files.length} PDF files into a single ${result.pageCount}-page document (${formatBytes(result.outputSize)})!`);
      }

      // 2. SPLIT PDF
      else if (tool.id === 'split-pdf') {
        const file = files[0];
        const result = await splitPdf(file, {
          mode: splitMode,
          range: splitRange,
          fixedInterval: splitInterval,
        });

        if (result.singleBlob) {
          const url = URL.createObjectURL(result.singleBlob);
          setDownloadUrl(url);
          setDownloadFileName(result.singleFileName || 'split_document.pdf');
        } else if (result.zipBlob) {
          const url = URL.createObjectURL(result.zipBlob);
          setDownloadUrl(url);
          setDownloadFileName(result.zipFileName || 'split_pages.zip');
        }
        setStatusMessage(result.summary);
      }

      // 3. COMPRESS PDF
      else if (tool.id === 'compress-pdf') {
        const file = files[0];
        const result = await compressPdf(file, compressionLevel);
        const url = URL.createObjectURL(result.blob);
        setDownloadUrl(url);
        setDownloadFileName(`compressed_${file.name}`);
        setStatusMessage(result.summary);
      }

      // 4. ROTATE PDF
      else if (tool.id === 'rotate-pdf') {
        const file = files[0];
        let customPages: number[] | undefined;
        if (rotatePageSelection === 'custom') {
          customPages = parsePageRangeString(rotateCustomPages, pdfInfo?.pageCount || 100);
        }

        const result = await rotatePdf(file, {
          angle: rotationAngle,
          pageSelection: rotatePageSelection,
          customPages,
          individualRotations: rotatePageSelection === 'individual' ? individualRotations : undefined,
        });

        const url = URL.createObjectURL(result.blob);
        setDownloadUrl(url);
        setDownloadFileName(`rotated_${file.name}`);
        setStatusMessage(result.summary);
      }

      // 5. EXTRACT PDF PAGES
      else if (tool.id === 'extract-pdf-pages') {
        const file = files[0];
        let pagesToExtract: number[] = [];
        if (selectedExtractPages.length > 0) {
          pagesToExtract = selectedExtractPages;
        } else {
          pagesToExtract = parsePageRangeString(extractRangeInput, pdfInfo?.pageCount || 100);
        }

        const result = await extractPdfPages(file, pagesToExtract);
        const url = URL.createObjectURL(result.blob);
        setDownloadUrl(url);
        setDownloadFileName(`extracted_pages_${file.name}`);
        setStatusMessage(result.summary);
      }

      // 6. DELETE PDF PAGES
      else if (tool.id === 'delete-pdf-pages') {
        const file = files[0];
        const result = await deletePdfPages(file, pagesToDelete);
        const url = URL.createObjectURL(result.blob);
        setDownloadUrl(url);
        setDownloadFileName(`cleaned_${file.name}`);
        setStatusMessage(result.summary);
      }

      // 7. REORDER PDF PAGES
      else if (tool.id === 'reorder-pdf-pages') {
        const file = files[0];
        const result = await reorderPdfPages(file, reorderList);
        const url = URL.createObjectURL(result.blob);
        setDownloadUrl(url);
        setDownloadFileName(`reordered_${file.name}`);
        setStatusMessage(result.summary);
      }

      // 8. WATERMARK PDF
      else if (tool.id === 'watermark-pdf') {
        const file = files[0];
        const result = await watermarkPdf(file, {
          text: watermarkText,
          opacity: watermarkOpacity,
          fontColor: watermarkColor,
          position: watermarkPosition,
          pageSelection: watermarkPageSelection,
        });
        const url = URL.createObjectURL(result.blob);
        setDownloadUrl(url);
        setDownloadFileName(`watermarked_${file.name}`);
        setStatusMessage(result.summary);
      }

      // 9. PDF PAGE NUMBERING
      else if (tool.id === 'pdf-page-numbering') {
        const file = files[0];
        const result = await paginatePdf(file, {
          format: numberingFormat,
          position: pageNumberPosition,
          startNumber: pageNumberStart,
          skipFirstPage: skipFirstPageNumber,
        });
        const url = URL.createObjectURL(result.blob);
        setDownloadUrl(url);
        setDownloadFileName(`numbered_${file.name}`);
        setStatusMessage(result.summary);
      }

      // 10. PDF HEADER & FOOTER
      else if (tool.id === 'pdf-header-footer') {
        const file = files[0];
        const result = await addHeaderFooterPdf(file, {
          headerLeft,
          headerCenter,
          headerRight,
          footerLeft,
          footerCenter,
          footerRight,
          skipFirstPage: skipFirstHeaderFooter,
        });
        const url = URL.createObjectURL(result.blob);
        setDownloadUrl(url);
        setDownloadFileName(`header_footer_${file.name}`);
        setStatusMessage(result.summary);
      }

      // 11. PDF METADATA EDITOR
      else if (tool.id === 'pdf-metadata-editor') {
        const file = files[0];
        const result = await editPdfMetadata(file, {
          title: metaTitle,
          author: metaAuthor,
          subject: metaSubject,
          keywords: metaKeywords,
          creator: metaCreator,
        });
        const url = URL.createObjectURL(result.blob);
        setDownloadUrl(url);
        setDownloadFileName(`updated_metadata_${file.name}`);
        setStatusMessage(result.summary);
      }

      // 12. PDF METADATA REMOVER / SANITIZER
      else if (tool.id === 'pdf-metadata-remover') {
        const file = files[0];
        const result = await sanitizePdfMetadata(file);
        const url = URL.createObjectURL(result.blob);
        setDownloadUrl(url);
        setDownloadFileName(`sanitized_${file.name}`);
        setStatusMessage(result.summary);
      }

      // 13. PDF UNLOCKER
      else if (tool.id === 'pdf-unlocker') {
        const file = files[0];
        const result = await unlockPdf(file, unlockPassword);
        const url = URL.createObjectURL(result.blob);
        setDownloadUrl(url);
        setDownloadFileName(`unlocked_${file.name}`);
        setStatusMessage(result.summary);
      }

      // 14. PDF PAGE SIZE CONVERTER
      else if (tool.id === 'pdf-page-size-converter') {
        const file = files[0];
        const result = await resizePdfPages(file, targetPageSize, pageSizeFitMode);
        const url = URL.createObjectURL(result.blob);
        setDownloadUrl(url);
        setDownloadFileName(`${targetPageSize.toLowerCase()}_resized_${file.name}`);
        setStatusMessage(result.summary);
      }

      // 15. PDF BOOKLET MAKER
      else if (tool.id === 'pdf-booklet-maker') {
        const file = files[0];
        const result = await createBookletPdf(file, bookletBinding);
        const url = URL.createObjectURL(result.blob);
        setDownloadUrl(url);
        setDownloadFileName(`booklet_${file.name}`);
        setStatusMessage(result.summary);
      }

      // 16. JPG TO PDF & PNG TO PDF
      else if (tool.id === 'jpg-to-pdf' || tool.id === 'png-to-pdf') {
        const result = await imagesToPdf(files, {
          orientation: imgOrientation,
          margin: imgMargin,
          pageSize: imgPageSize,
        });
        const url = URL.createObjectURL(result.blob);
        setDownloadUrl(url);
        setDownloadFileName(`converted_images.pdf`);
        setStatusMessage(result.summary);
      }

      // 17. PDF TO JPG, PDF TO PNG & PDF IMAGE EXTRACTOR
      else if (tool.id === 'pdf-to-jpg' || tool.id === 'pdf-to-png' || tool.id === 'pdf-image-extractor') {
        const file = files[0];
        const format = tool.id === 'pdf-to-jpg' ? 'jpg' : 'png';
        const result = await renderPdfToImages(file, {
          format,
          scale: renderScale,
        });

        setRenderedImages(result.images);

        if (result.singleDataUrl) {
          setDownloadUrl(result.singleDataUrl);
          setDownloadFileName(result.singleFileName || `page_1.${format}`);
        } else if (result.zipBlob) {
          const url = URL.createObjectURL(result.zipBlob);
          setDownloadUrl(url);
          setDownloadFileName(result.zipFileName || `pdf_images_${format}.zip`);
        }
        setStatusMessage(result.summary);
      }

      // 18. PDF PAGE COUNTER & INSPECTOR
      else if (tool.id === 'pdf-page-counter') {
        const file = files[0];
        const info = await inspectPdf(file);
        setPdfInfo(info);
        setStatusMessage(`Comprehensive inspection complete for ${info.pageCount} page(s).`);
      }

      // FALLBACK
      else {
        const file = files[0];
        const info = await inspectPdf(file);
        setPdfInfo(info);
        setStatusMessage('PDF document inspected and ready.');
      }
    } catch (err: any) {
      console.error('PDF Operation Error:', err);
      setErrorMessage(err.message || 'An unexpected error occurred during PDF processing.');
    } finally {
      setIsProcessing(false);
    }
  };

  const copyInspectionSummary = () => {
    if (!pdfInfo) return;
    const summaryText = `PDF INSPECTOR ANALYSIS REPORT\n` +
      `---------------------------------\n` +
      `Document Title: ${pdfInfo.title || 'N/A'}\n` +
      `Total Pages: ${pdfInfo.pageCount}\n` +
      `File Size: ${pdfInfo.fileSizeFormatted}\n` +
      `Author: ${pdfInfo.author}\n` +
      `Subject: ${pdfInfo.subject}\n` +
      `Creator: ${pdfInfo.creator}\n` +
      `Producer: ${pdfInfo.producer}\n` +
      `Keywords: ${pdfInfo.keywords}\n` +
      `Creation Date: ${pdfInfo.creationDate}\n` +
      `Modification Date: ${pdfInfo.modificationDate}\n` +
      (pdfInfo.dimensions?.length ? `Page 1 Dimensions: ${pdfInfo.dimensions[0].widthPt} × ${pdfInfo.dimensions[0].heightPt} pt (${pdfInfo.dimensions[0].widthMm} × ${pdfInfo.dimensions[0].heightMm} mm) - ${pdfInfo.dimensions[0].orientation} (${pdfInfo.dimensions[0].standardSizeName})\n` : '');

    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="pdf-engine-container" className="w-full bg-white rounded-3xl border border-[#CDE1F2] p-6 sm:p-8 shadow-xs space-y-6">
      {/* 1. UPLOAD & DROPZONE */}
      <div
        id="pdf-drop-target"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
          files.length > 0
            ? 'border-[#3D5A80] bg-[#E8F1FA]/50'
            : 'border-[#CDE1F2] hover:border-[#3D5A80] hover:bg-[#FAF7F2]'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={isImageUploadTool ? '.jpg, .jpeg, .png, .webp, image/*' : '.pdf, application/pdf'}
          multiple={tool.id === 'merge-pdf' || isImageUploadTool}
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#E8F1FA] text-[#1B3A6B] flex items-center justify-center border border-[#CDE1F2] shadow-xs">
            {isImageUploadTool ? <ImageIcon className="w-6 h-6" /> : <Upload className="w-6 h-6" />}
          </div>

          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#0D1B2A]">
              {files.length > 0
                ? `${files.length} file(s) selected`
                : tool.id === 'merge-pdf'
                ? 'Select or Drop Multiple PDF Files to Merge'
                : isImageUploadTool
                ? 'Select or Drop JPG / PNG Images to Convert'
                : 'Click or Drag & Drop PDF File Here'}
            </h3>
            <p className="text-xs text-[#6B8CAE]">
              {isImageUploadTool
                ? 'Supports JPG, PNG, WEBP. Fast client-side compilation.'
                : '100% private, client-side browser processing. No uploads to cloud servers.'}
            </p>
          </div>

          {/* Uploaded Files Tag List */}
          {files.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2 justify-center max-w-2xl">
              {files.map((f, idx) => (
                <div
                  key={idx}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center space-x-2 px-3 py-1.5 bg-white border border-[#CDE1F2] rounded-xl text-xs font-semibold text-[#0D1B2A] shadow-2xs"
                >
                  <FileText className="w-3.5 h-3.5 text-[#1B3A6B]" />
                  <span className="max-w-[180px] truncate">{f.name}</span>
                  <span className="text-[10px] text-[#6B8CAE]">({formatBytes(f.size)})</span>
                  {tool.id === 'merge-pdf' && files.length > 1 && (
                    <div className="flex items-center space-x-1 pl-1 border-l border-[#E8F1FA]">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveFile(idx, idx - 1)}
                        className="text-[#6B8CAE] hover:text-[#1B3A6B] disabled:opacity-30 p-0.5"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === files.length - 1}
                        onClick={() => moveFile(idx, idx + 1)}
                        className="text-[#6B8CAE] hover:text-[#1B3A6B] disabled:opacity-30 p-0.5"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => removeFile(idx)}
                    className="text-[#6B8CAE] hover:text-red-600 p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 2. PDF PAGE COUNTER & DEEP INSPECTOR VIEW */}
      {tool.id === 'pdf-page-counter' && pdfInfo && (
        <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8F1FA] pb-3">
            <div className="flex items-center space-x-2">
              <Info className="w-4 h-4 text-[#1B3A6B]" />
              <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#0D1B2A]">
                Document Structure & Metadata Inspection
              </h4>
            </div>
            <button
              type="button"
              onClick={copyInspectionSummary}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-white border border-[#CDE1F2] rounded-full text-xs font-semibold text-[#1B3A6B] hover:bg-[#E8F1FA] transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Analysis'}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-bold uppercase block">Total Pages</span>
              <span className="text-2xl font-serif-display font-bold text-[#0D1B2A]">{pdfInfo.pageCount}</span>
            </div>
            <div className="p-4 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-bold uppercase block">File Size</span>
              <span className="text-2xl font-serif-display font-bold text-[#1B3A6B]">{pdfInfo.fileSizeFormatted}</span>
            </div>
            <div className="p-4 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-bold uppercase block">Creation Date</span>
              <span className="text-xs font-bold text-[#0D1B2A] truncate block mt-1">{pdfInfo.creationDate}</span>
            </div>
            <div className="p-4 bg-white rounded-xl border border-[#CDE1F2]">
              <span className="text-[10px] text-[#6B8CAE] font-bold uppercase block">Author</span>
              <span className="text-xs font-bold text-[#0D1B2A] truncate block mt-1">{pdfInfo.author}</span>
            </div>
          </div>

          {/* Detailed Metadata Grid */}
          <div className="p-4 bg-white rounded-xl border border-[#CDE1F2] text-xs space-y-2 text-[#3D5A80]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div><strong className="text-[#0D1B2A]">Document Title:</strong> {pdfInfo.title || 'Unspecified'}</div>
              <div><strong className="text-[#0D1B2A]">Subject:</strong> {pdfInfo.subject || 'None'}</div>
              <div><strong className="text-[#0D1B2A]">Creator Tool:</strong> {pdfInfo.creator || 'Standard'}</div>
              <div><strong className="text-[#0D1B2A]">Producer:</strong> {pdfInfo.producer || 'Standard PDF Engine'}</div>
              <div><strong className="text-[#0D1B2A]">Keywords:</strong> {pdfInfo.keywords || 'None'}</div>
              <div><strong className="text-[#0D1B2A]">Modified:</strong> {pdfInfo.modificationDate}</div>
            </div>

            {pdfInfo.dimensions && pdfInfo.dimensions.length > 0 && (
              <div className="pt-2 border-t border-[#E8F1FA] mt-2">
                <strong className="text-[#0D1B2A] block mb-1">Page Dimensions & Orientation:</strong>
                <div className="flex flex-wrap gap-2">
                  {pdfInfo.dimensions.slice(0, 8).map((d) => (
                    <span key={d.pageNumber} className="px-2.5 py-1 bg-[#E8F1FA] text-[#1B3A6B] rounded-lg text-[11px] font-mono font-medium">
                      P{d.pageNumber}: {d.widthPt} × {d.heightPt} pt ({d.widthMm} × {d.heightMm} mm) • {d.orientation} ({d.standardSizeName})
                    </span>
                  ))}
                  {pdfInfo.dimensions.length > 8 && (
                    <span className="px-2.5 py-1 bg-[#FAF7F2] text-[#6B8CAE] rounded-lg text-[11px]">
                      +{pdfInfo.dimensions.length - 8} more pages
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. TOOL CONFIGURATION & OPTIONS PANELS */}
      {files.length > 0 && tool.id !== 'pdf-page-counter' && (
        <div className="p-5 sm:p-6 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="flex items-center space-x-2 text-[#1B3A6B] font-bold text-xs uppercase tracking-wider">
            <Sliders className="w-4 h-4" />
            <span>Options & Configuration</span>
          </div>

          {/* Compress options */}
          {tool.id === 'compress-pdf' && (
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#0D1B2A]">Optimization Strength</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'standard', title: 'Standard Optimization', desc: 'Preserves high print quality while optimizing streams' },
                  { id: 'high', title: 'High Compression', desc: 'Balanced compression ideal for email attachments and web' },
                  { id: 'extreme', title: 'Maximum Shrink', desc: 'Aggressively strips unused metadata & structures' },
                ].map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setCompressionLevel(lvl.id as any)}
                    className={`p-3 rounded-xl text-left border transition-all ${
                      compressionLevel === lvl.id
                        ? 'bg-[#1B3A6B] text-white border-[#1B3A6B] shadow-xs'
                        : 'bg-white text-[#0D1B2A] border-[#CDE1F2] hover:border-[#6B8CAE]'
                    }`}
                  >
                    <span className="text-xs font-bold block">{lvl.title}</span>
                    <span className={`text-[11px] block mt-0.5 leading-tight ${compressionLevel === lvl.id ? 'text-white/80' : 'text-[#6B8CAE]'}`}>
                      {lvl.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Split options */}
          {tool.id === 'split-pdf' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setSplitMode('range')}
                  className={`p-3 rounded-xl text-xs font-bold border transition-all text-left ${
                    splitMode === 'range' ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#0D1B2A] border-[#CDE1F2]'
                  }`}
                >
                  <span>Extract Custom Page Range</span>
                  <span className="block text-[10px] font-normal opacity-80 mt-0.5">e.g. 1-3, 5</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSplitMode('all')}
                  className={`p-3 rounded-xl text-xs font-bold border transition-all text-left ${
                    splitMode === 'all' ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#0D1B2A] border-[#CDE1F2]'
                  }`}
                >
                  <span>Split Every Page into Standalone PDF</span>
                  <span className="block text-[10px] font-normal opacity-80 mt-0.5">Outputs a ZIP archive of all pages</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSplitMode('fixed')}
                  className={`p-3 rounded-xl text-xs font-bold border transition-all text-left ${
                    splitMode === 'fixed' ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#0D1B2A] border-[#CDE1F2]'
                  }`}
                >
                  <span>Split by Fixed Interval</span>
                  <span className="block text-[10px] font-normal opacity-80 mt-0.5">e.g. Every 2 or 5 pages</span>
                </button>
              </div>

              {splitMode === 'range' && (
                <div className="p-3 bg-white rounded-xl border border-[#CDE1F2] space-y-1">
                  <label className="text-xs font-semibold text-[#0D1B2A]">Specify Pages or Range (Total Pages: {pdfInfo?.pageCount || 'Unknown'})</label>
                  <input
                    type="text"
                    value={splitRange}
                    onChange={(e) => setSplitRange(e.target.value)}
                    className="w-full max-w-sm px-3 py-2 text-xs rounded-xl border border-[#CDE1F2] bg-[#FAF7F2] font-mono text-[#0D1B2A] focus:bg-white"
                    placeholder="e.g. 1-3, 5, 8-10"
                  />
                  <span className="text-[10px] text-[#6B8CAE] block">Provide commas or hyphens for ranges. Example: "1-2, 4, 6"</span>
                </div>
              )}

              {splitMode === 'fixed' && (
                <div className="p-3 bg-white rounded-xl border border-[#CDE1F2] flex items-center space-x-3">
                  <label className="text-xs font-semibold text-[#0D1B2A]">Split every:</label>
                  <input
                    type="number"
                    min="1"
                    max={pdfInfo?.pageCount || 100}
                    value={splitInterval}
                    onChange={(e) => setSplitInterval(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20 px-3 py-1.5 text-xs rounded-xl border border-[#CDE1F2] text-center font-bold"
                  />
                  <span className="text-xs text-[#6B8CAE]">page(s) per file</span>
                </div>
              )}
            </div>
          )}

          {/* Rotate options */}
          {tool.id === 'rotate-pdf' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[#0D1B2A]">Rotation Angle:</span>
                {[
                  { angle: 90, label: '90° Clockwise' },
                  { angle: 180, label: '180° Flip' },
                  { angle: 270, label: '270° (90° Counter-Clockwise)' },
                ].map((r) => (
                  <button
                    key={r.angle}
                    type="button"
                    onClick={() => setRotationAngle(r.angle)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                      rotationAngle === r.angle
                        ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                        : 'bg-white text-[#0D1B2A] border-[#CDE1F2] hover:border-[#6B8CAE]'
                    }`}
                  >
                    <RotateCw className="w-3.5 h-3.5 inline mr-1" />
                    <span>{r.label}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center space-x-3 text-xs">
                <span className="font-semibold text-[#0D1B2A]">Apply to:</span>
                <label className="flex items-center space-x-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="rotateScope"
                    checked={rotatePageSelection === 'all'}
                    onChange={() => setRotatePageSelection('all')}
                    className="accent-[#1B3A6B]"
                  />
                  <span>All Pages</span>
                </label>
                <label className="flex items-center space-x-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="rotateScope"
                    checked={rotatePageSelection === 'custom'}
                    onChange={() => setRotatePageSelection('custom')}
                    className="accent-[#1B3A6B]"
                  />
                  <span>Custom Page Range</span>
                </label>
              </div>

              {rotatePageSelection === 'custom' && (
                <input
                  type="text"
                  value={rotateCustomPages}
                  onChange={(e) => setRotateCustomPages(e.target.value)}
                  className="w-full max-w-sm px-3 py-1.5 text-xs rounded-xl border border-[#CDE1F2] bg-white font-mono"
                  placeholder="e.g. 1, 3-5"
                />
              )}
            </div>
          )}

          {/* Extract Pages options */}
          {tool.id === 'extract-pdf-pages' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-semibold text-[#0D1B2A]">
                  Select Pages to Extract ({pdfInfo ? `${pdfInfo.pageCount} Total Pages` : ''})
                </label>
                <div className="flex items-center space-x-2 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      if (!pdfInfo) return;
                      const all = Array.from({ length: pdfInfo.pageCount }, (_, i) => i + 1);
                      setSelectedExtractPages(all);
                      setExtractRangeInput(`1-${pdfInfo.pageCount}`);
                    }}
                    className="px-2.5 py-1 bg-white border border-[#CDE1F2] rounded-lg text-[#1B3A6B] font-semibold hover:bg-[#E8F1FA]"
                  >
                    Select All
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!pdfInfo) return;
                      const odd = Array.from({ length: pdfInfo.pageCount }, (_, i) => i + 1).filter((p) => p % 2 !== 0);
                      setSelectedExtractPages(odd);
                      setExtractRangeInput(odd.join(', '));
                    }}
                    className="px-2.5 py-1 bg-white border border-[#CDE1F2] rounded-lg text-[#1B3A6B] font-semibold hover:bg-[#E8F1FA]"
                  >
                    Odd Pages
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!pdfInfo) return;
                      const even = Array.from({ length: pdfInfo.pageCount }, (_, i) => i + 1).filter((p) => p % 2 === 0);
                      setSelectedExtractPages(even);
                      setExtractRangeInput(even.join(', '));
                    }}
                    className="px-2.5 py-1 bg-white border border-[#CDE1F2] rounded-lg text-[#1B3A6B] font-semibold hover:bg-[#E8F1FA]"
                  >
                    Even Pages
                  </button>
                </div>
              </div>

              <input
                type="text"
                value={extractRangeInput}
                onChange={(e) => {
                  setExtractRangeInput(e.target.value);
                  const parsed = parsePageRangeString(e.target.value, pdfInfo?.pageCount || 100);
                  setSelectedExtractPages(parsed);
                }}
                className="w-full px-3 py-2 text-xs rounded-xl border border-[#CDE1F2] bg-white font-mono text-[#0D1B2A]"
                placeholder="e.g. 1, 3, 5-7"
              />
            </div>
          )}

          {/* Delete Pages options */}
          {tool.id === 'delete-pdf-pages' && pdfInfo && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0D1B2A]">
                  Click pages to mark for deletion ({pagesToDelete.length} of {pdfInfo.pageCount} marked to delete):
                </span>
                <button
                  type="button"
                  onClick={() => setPagesToDelete([])}
                  className="text-[11px] text-[#1B3A6B] font-bold hover:underline"
                >
                  Reset / Retain All
                </button>
              </div>

              <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-3 bg-white rounded-xl border border-[#CDE1F2]">
                {Array.from({ length: pdfInfo.pageCount }, (_, i) => i + 1).map((pageNum) => {
                  const isMarked = pagesToDelete.includes(pageNum);
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => {
                        if (isMarked) {
                          setPagesToDelete(pagesToDelete.filter((p) => p !== pageNum));
                        } else {
                          setPagesToDelete([...pagesToDelete, pageNum]);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                        isMarked
                          ? 'bg-red-100 text-red-700 border border-red-300 line-through'
                          : 'bg-[#E8F1FA] text-[#1B3A6B] border border-[#CDE1F2] hover:border-[#6B8CAE]'
                      }`}
                    >
                      <span>Page {pageNum}</span>
                      <Trash2 className={`w-3 h-3 ${isMarked ? 'text-red-600' : 'text-[#6B8CAE]'}`} />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Reorder Pages options */}
          {tool.id === 'reorder-pdf-pages' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0D1B2A]">
                  Drag or click arrow buttons to reorder pages sequence:
                </span>
                <button
                  type="button"
                  onClick={() => setReorderList([...reorderList].reverse())}
                  className="px-2.5 py-1 bg-white border border-[#CDE1F2] rounded-lg text-xs font-semibold text-[#1B3A6B]"
                >
                  Reverse Order
                </button>
              </div>

              <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-3 bg-white rounded-xl border border-[#CDE1F2]">
                {reorderList.map((pageNum, idx) => (
                  <div
                    key={idx}
                    className="flex items-center bg-[#FAF7F2] border border-[#CDE1F2] px-3 py-1.5 rounded-xl text-xs font-semibold text-[#0D1B2A] space-x-1.5"
                  >
                    <span>P{pageNum}</span>
                    <div className="flex items-center space-x-0.5 border-l border-[#CDE1F2] pl-1.5">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => movePageSequence(idx, idx - 1)}
                        className="text-[#6B8CAE] hover:text-[#1B3A6B] disabled:opacity-25"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === reorderList.length - 1}
                        onClick={() => movePageSequence(idx, idx + 1)}
                        className="text-[#6B8CAE] hover:text-[#1B3A6B] disabled:opacity-25"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Watermark options */}
          {tool.id === 'watermark-pdf' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Watermark Text</label>
                  <input
                    type="text"
                    value={watermarkText}
                    onChange={(e) => setWatermarkText(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#CDE1F2] bg-white font-bold"
                    placeholder="CONFIDENTIAL"
                  />
                  {/* Preset chips */}
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {['CONFIDENTIAL', 'DRAFT', 'SAMPLE', 'COPY', 'URGENT'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setWatermarkText(t)}
                        className="text-[10px] px-2 py-0.5 bg-white border border-[#CDE1F2] rounded-full text-[#1B3A6B] hover:bg-[#E8F1FA]"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">
                    Opacity ({Math.round(watermarkOpacity * 100)}%)
                  </label>
                  <input
                    type="range"
                    min="0.05"
                    max="1.0"
                    step="0.05"
                    value={watermarkOpacity}
                    onChange={(e) => setWatermarkOpacity(parseFloat(e.target.value))}
                    className="w-full accent-[#1B3A6B] mt-2"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Color & Placement</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={watermarkColor}
                      onChange={(e) => setWatermarkColor(e.target.value)}
                      className="w-8 h-8 rounded-lg cursor-pointer border border-[#CDE1F2] bg-transparent"
                    />
                    <select
                      value={watermarkPosition}
                      onChange={(e: any) => setWatermarkPosition(e.target.value)}
                      className="flex-1 px-2.5 py-1.5 text-xs rounded-xl border border-[#CDE1F2] bg-white"
                    >
                      <option value="diagonal">Diagonal (45° Center)</option>
                      <option value="center">Horizontal Center</option>
                      <option value="header">Top Header</option>
                      <option value="footer">Bottom Footer</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Page Numbering Options */}
          {tool.id === 'pdf-page-numbering' && (
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Numbering Format</label>
                <select
                  value={numberingFormat}
                  onChange={(e: any) => setNumberingFormat(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#CDE1F2] bg-white font-medium"
                >
                  <option value="page_of_total">Page N of Total</option>
                  <option value="num">1, 2, 3...</option>
                  <option value="slash">N / Total</option>
                  <option value="dash">- N -</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Position</label>
                <select
                  value={pageNumberPosition}
                  onChange={(e: any) => setPageNumberPosition(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#CDE1F2] bg-white font-medium"
                >
                  <option value="bottom-center">Bottom Center</option>
                  <option value="bottom-right">Bottom Right</option>
                  <option value="bottom-left">Bottom Left</option>
                  <option value="top-center">Top Center</option>
                  <option value="top-right">Top Right</option>
                  <option value="top-left">Top Left</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Start Number</label>
                <input
                  type="number"
                  min="1"
                  value={pageNumberStart}
                  onChange={(e) => setPageNumberStart(parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#CDE1F2] bg-white font-bold"
                />
              </div>

              <div className="flex items-end pb-1.5">
                <label className="flex items-center space-x-2 text-xs font-semibold text-[#0D1B2A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={skipFirstPageNumber}
                    onChange={(e) => setSkipFirstPageNumber(e.target.checked)}
                    className="accent-[#1B3A6B] rounded"
                  />
                  <span>Skip Cover Page</span>
                </label>
              </div>
            </div>
          )}

          {/* Header & Footer Options */}
          {tool.id === 'pdf-header-footer' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Header Left</label>
                  <input
                    type="text"
                    value={headerLeft}
                    onChange={(e) => setHeaderLeft(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#CDE1F2] bg-white"
                    placeholder="Optional left header"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Header Center</label>
                  <input
                    type="text"
                    value={headerCenter}
                    onChange={(e) => setHeaderCenter(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#CDE1F2] bg-white font-semibold"
                    placeholder="CONFIDENTIAL"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Header Right</label>
                  <input
                    type="text"
                    value={headerRight}
                    onChange={(e) => setHeaderRight(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#CDE1F2] bg-white"
                    placeholder="{date}"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Footer Left</label>
                  <input
                    type="text"
                    value={footerLeft}
                    onChange={(e) => setFooterLeft(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#CDE1F2] bg-white"
                    placeholder="{filename}"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Footer Center</label>
                  <input
                    type="text"
                    value={footerCenter}
                    onChange={(e) => setFooterCenter(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#CDE1F2] bg-white font-semibold"
                    placeholder="Page {page} of {total}"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Footer Right</label>
                  <input
                    type="text"
                    value={footerRight}
                    onChange={(e) => setFooterRight(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#CDE1F2] bg-white"
                    placeholder="Confidential"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-1 text-[11px] text-[#6B8CAE]">
                <span>Tokens supported: <code>&#123;page&#125;</code>, <code>&#123;total&#125;</code>, <code>&#123;date&#125;</code>, <code>&#123;filename&#125;</code></span>
              </div>
            </div>
          )}

          {/* Metadata Editor Options */}
          {tool.id === 'pdf-metadata-editor' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Document Title</label>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#CDE1F2] bg-white font-medium"
                  placeholder="Official Report"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Author / Organization</label>
                <input
                  type="text"
                  value={metaAuthor}
                  onChange={(e) => setMetaAuthor(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#CDE1F2] bg-white font-medium"
                  placeholder="ToolsMania Team"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Subject / Summary</label>
                <input
                  type="text"
                  value={metaSubject}
                  onChange={(e) => setMetaSubject(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#CDE1F2] bg-white font-medium"
                  placeholder="Project Overview"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Keywords (Comma separated)</label>
                <input
                  type="text"
                  value={metaKeywords}
                  onChange={(e) => setMetaKeywords(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#CDE1F2] bg-white font-medium"
                  placeholder="finance, pdf, quarterly"
                />
              </div>
            </div>
          )}

          {/* Metadata Remover / Sanitizer */}
          {tool.id === 'pdf-metadata-remover' && (
            <div className="p-4 bg-white rounded-xl border border-[#CDE1F2] space-y-2 text-xs text-[#3D5A80]">
              <div className="flex items-center space-x-2 text-[#0D1B2A] font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Privacy Sanitizer</span>
              </div>
              <p>
                Clicking <strong>Execute</strong> will permanently strip all hidden author metadata, producer signatures, creation dates, camera GPS tags, and software history from the PDF file.
              </p>
            </div>
          )}

          {/* Password Unlocker */}
          {tool.id === 'pdf-unlocker' && (
            <div className="space-y-2 max-w-sm">
              <label className="text-xs font-semibold text-[#0D1B2A] block">
                PDF Password (Optional for permission-locked / owner-locked files)
              </label>
              <input
                type="password"
                value={unlockPassword}
                onChange={(e) => setUnlockPassword(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-[#CDE1F2] bg-white"
                placeholder="Enter password if encrypted"
              />
            </div>
          )}

          {/* Page Size Converter */}
          {tool.id === 'pdf-page-size-converter' && (
            <div className="space-y-3">
              <label className="text-xs font-semibold text-[#0D1B2A] block">Choose Target Standard Size</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'A4', label: 'A4 Standard', desc: '595 × 842 pt (International standard)' },
                  { id: 'LETTER', label: 'US Letter', desc: '612 × 792 pt (North America standard)' },
                  { id: 'LEGAL', label: 'US Legal', desc: '612 × 1008 pt (Legal contracts)' },
                  { id: 'A3', label: 'A3 Poster', desc: '842 × 1191 pt (Double A4)' },
                  { id: 'A5', label: 'A5 Booklet', desc: '420 × 595 pt (Half A4)' },
                  { id: 'TABLOID', label: 'Tabloid / Ledger', desc: '792 × 1224 pt (11 × 17 in)' },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setTargetPageSize(s.id as any)}
                    className={`p-3 rounded-xl text-left border transition-all ${
                      targetPageSize === s.id
                        ? 'bg-[#1B3A6B] text-white border-[#1B3A6B] shadow-xs'
                        : 'bg-white text-[#0D1B2A] border-[#CDE1F2] hover:border-[#6B8CAE]'
                    }`}
                  >
                    <span className="font-bold text-xs block">{s.label}</span>
                    <span className={`text-[10px] block mt-0.5 ${targetPageSize === s.id ? 'text-white/80' : 'text-[#6B8CAE]'}`}>
                      {s.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Booklet Maker */}
          {tool.id === 'pdf-booklet-maker' && (
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#0D1B2A] block">Reading / Binding Direction</label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setBookletBinding('ltr')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                    bookletBinding === 'ltr' ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#0D1B2A] border-[#CDE1F2]'
                  }`}
                >
                  Left-to-Right (English, European, Standard)
                </button>
                <button
                  type="button"
                  onClick={() => setBookletBinding('rtl')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                    bookletBinding === 'rtl' ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#0D1B2A] border-[#CDE1F2]'
                  }`}
                >
                  Right-to-Left (Arabic, Hebrew, Manga)
                </button>
              </div>
            </div>
          )}

          {/* JPG & PNG to PDF options */}
          {(tool.id === 'jpg-to-pdf' || tool.id === 'png-to-pdf') && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Page Orientation</label>
                <select
                  value={imgOrientation}
                  onChange={(e: any) => setImgOrientation(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#CDE1F2] bg-white font-medium"
                >
                  <option value="fit">Auto-Fit to Image Aspect Ratio</option>
                  <option value="portrait">Strict Portrait</option>
                  <option value="landscape">Strict Landscape</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Page Margins</label>
                <select
                  value={imgMargin}
                  onChange={(e: any) => setImgMargin(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#CDE1F2] bg-white font-medium"
                >
                  <option value="0">No Margins (Full Bleed)</option>
                  <option value="20">Small (20 pt)</option>
                  <option value="40">Large (40 pt)</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#0D1B2A] block mb-1">Page Size</label>
                <select
                  value={imgPageSize}
                  onChange={(e: any) => setImgPageSize(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#CDE1F2] bg-white font-medium"
                >
                  <option value="FIT">Exact Image Dimensions</option>
                  <option value="A4">A4 Page Standard</option>
                  <option value="LETTER">US Letter Standard</option>
                </select>
              </div>
            </div>
          )}

          {/* PDF to Image Render Quality */}
          {(tool.id === 'pdf-to-jpg' || tool.id === 'pdf-to-png' || tool.id === 'pdf-image-extractor') && (
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#0D1B2A] block">Render Resolution / DPI</label>
              <div className="flex flex-wrap gap-2">
                {[
                  { scale: 1.0, label: 'Standard Screen (72 DPI)' },
                  { scale: 2.0, label: 'High Definition (150 DPI - Recommended)' },
                  { scale: 3.0, label: 'Ultra High Print (300 DPI)' },
                ].map((s) => (
                  <button
                    key={s.scale}
                    type="button"
                    onClick={() => setRenderScale(s.scale)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                      renderScale === s.scale
                        ? 'bg-[#1B3A6B] text-white border-[#1B3A6B] shadow-xs'
                        : 'bg-white text-[#0D1B2A] border-[#CDE1F2] hover:border-[#6B8CAE]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. EXECUTE BUTTON */}
      {tool.id !== 'pdf-page-counter' && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="text-xs text-[#6B8CAE] font-medium">
            {pdfInfo && (
              <span>Document: {pdfInfo.pageCount} page(s) • {pdfInfo.fileSizeFormatted}</span>
            )}
            {isImageUploadTool && files.length > 0 && (
              <span>Images: {files.length} selected</span>
            )}
          </div>

          <button
            id="run-pdf-process-btn"
            type="button"
            onClick={runPdfTool}
            disabled={files.length === 0 || isProcessing}
            className="w-full sm:w-auto px-7 py-3 rounded-full font-bold text-xs text-white bg-[#1B3A6B] hover:bg-[#0D1B2A] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2 shadow-xs cursor-pointer active:scale-98"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Processing Document...</span>
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4" />
                <span>Execute {tool.name}</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* 5. STATUS NOTIFICATIONS */}
      {statusMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium flex items-center space-x-2.5">
          <CheckCircle className="w-4 h-4 shrink-0 text-emerald-600" />
          <span>{statusMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs font-medium flex items-center space-x-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* 6. DOWNLOAD / RESULT AREA */}
      {downloadUrl && (
        <div className="pt-4 border-t border-[#E8F1FA] flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs font-semibold text-[#0D1B2A]">
            Your output file is generated and ready to download!
          </span>
          <a
            id="download-processed-pdf-link"
            href={downloadUrl}
            download={downloadFileName}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download {downloadFileName}</span>
          </a>
        </div>
      )}

      {/* 7. LIVE IMAGE PREVIEW GALLERY (For PDF to JPG / PNG) */}
      {renderedImages.length > 0 && (
        <div className="pt-6 border-t border-[#E8F1FA] space-y-3">
          <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#0D1B2A]">
            Extracted Page Previews ({renderedImages.length} images)
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {renderedImages.map((img) => (
              <div key={img.id} className="p-2 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] space-y-2">
                <img
                  src={img.dataUrl}
                  alt={`Page ${img.pageNum}`}
                  className="w-full h-36 object-contain bg-white rounded-lg border border-[#CDE1F2]/60"
                />
                <div className="flex items-center justify-between text-[10px] text-[#6B8CAE] px-1">
                  <span>Page {img.pageNum}</span>
                  <a
                    href={img.dataUrl}
                    download={`page_${img.pageNum}.${img.format === 'png' ? 'png' : 'jpg'}`}
                    className="text-[#1B3A6B] font-bold hover:underline flex items-center"
                  >
                    Save <Download className="w-3 h-3 ml-0.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
