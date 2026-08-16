import React, { useState } from 'react';
import { Sparkles, Copy, Check, Download, Layers } from 'lucide-react';
import { generateAsciiArt } from '../../../utils/textProcessing';

interface AsciiArtViewProps {
  inputText: string;
}

export const AsciiArtView: React.FC<AsciiArtViewProps> = ({ inputText }) => {
  const [style, setStyle] = useState<'standard' | 'slant' | 'box'>('standard');
  const [copied, setCopied] = useState(false);

  const cleanInput = inputText.trim() ? inputText.split('\n')[0] : 'TOOLS';
  const asciiBanner = generateAsciiArt(cleanInput, style);

  const handleCopy = () => {
    navigator.clipboard.writeText(asciiBanner);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const blob = new Blob([asciiBanner], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ascii_art_${cleanInput.toLowerCase().slice(0, 8)}.txt`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Style Chooser & Action Bar */}
      <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-bold text-[#3D5A80]">Banner Typography:</span>
          {(['standard', 'slant', 'box'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStyle(s)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition-colors border ${
                style === s
                  ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                  : 'bg-[#FAF7F2] text-[#3D5A80] border-[#CDE1F2] hover:bg-[#E8F1FA]'
              }`}
            >
              {s} Style
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center space-x-1 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#E8F1FA] text-[#1B3A6B] hover:bg-[#1B3A6B] hover:text-white transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Art'}</span>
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

      {/* Responsive Ascii Canvas */}
      <div className="p-6 bg-[#0D1B2A] rounded-2xl border border-[#1B3A6B] shadow-sm overflow-x-auto">
        <pre className="font-mono text-xs sm:text-sm text-emerald-400 font-bold leading-none select-all whitespace-pre">
          {asciiBanner}
        </pre>
      </div>
    </div>
  );
};
