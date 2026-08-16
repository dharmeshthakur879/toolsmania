import React, { useState } from 'react';
import { Code2, Sparkles, Copy, Check, Download, Layers } from 'lucide-react';
import { extractTextFromHtml } from '../../../utils/textProcessing';

interface HtmlExtractorViewProps {
  inputText: string;
  onInputChange: (val: string) => void;
}

export const HtmlExtractorView: React.FC<HtmlExtractorViewProps> = ({ inputText, onInputChange }) => {
  const [copied, setCopied] = useState(false);

  const sampleHtml = `<article class="post">
  <h1>Modern Client-Side Web Architecture</h1>
  <p>ToolsMania executes <strong>high-performance</strong> browser utilities with <em>zero cloud latency</em>.</p>
  <ul>
    <li>100% Privacy Focused</li>
    <li>Zero Server Roundtrips</li>
    <li>Native WebAssembly & Web APIs</li>
  </ul>
  <footer>Published on ToolsMania &copy; 2026</footer>
</article>`;

  const extracted = extractTextFromHtml(inputText || sampleHtml);

  // Count tags stripped
  const tagMatches = (inputText || sampleHtml).match(/<[^>]+>/g) || [];

  const handleLoadSample = () => {
    onInputChange(sampleHtml);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(extracted);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const blob = new Blob([extracted], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `extracted_plain_text.txt`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Action Bar & Stats */}
      <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={handleLoadSample}
            className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#E8F1FA] text-[#1B3A6B] hover:bg-[#1B3A6B] hover:text-white transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Load HTML Sample</span>
          </button>
          <span className="text-xs font-bold text-[#1B3A6B]">
            {tagMatches.length} HTML tags stripped
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center space-x-1 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#E8F1FA] text-[#1B3A6B] hover:bg-[#1B3A6B] hover:text-white transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Clean Text'}</span>
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center space-x-1 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#FAF7F2] text-[#3D5A80] border border-[#CDE1F2] hover:border-[#1B3A6B] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download .txt</span>
          </button>
        </div>
      </div>

      {/* Clean Extracted Output */}
      <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-3">
        <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
          <Layers className="w-4 h-4 mr-1.5" /> Extracted Plain Text Result
        </h4>
        <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-xs font-mono text-[#0D1B2A] max-h-72 overflow-y-auto whitespace-pre-wrap select-all leading-relaxed">
          {extracted}
        </div>
      </div>
    </div>
  );
};
