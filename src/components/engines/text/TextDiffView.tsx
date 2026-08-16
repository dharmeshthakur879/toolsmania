import React, { useState } from 'react';
import { GitCompare, Plus, Minus, Check, Copy, Sparkles, RefreshCw } from 'lucide-react';
import { computeTextDiff } from '../../../utils/textProcessing';

interface TextDiffViewProps {
  originalText: string;
  modifiedText: string;
  onChangeOriginal: (val: string) => void;
  onChangeModified: (val: string) => void;
}

export const TextDiffView: React.FC<TextDiffViewProps> = ({
  originalText,
  modifiedText,
  onChangeOriginal,
  onChangeModified,
}) => {
  const [granularity, setGranularity] = useState<'lines' | 'words' | 'chars'>('lines');
  const [viewMode, setViewMode] = useState<'unified' | 'split'>('unified');
  const [copied, setCopied] = useState(false);

  const diffResult = computeTextDiff(originalText, modifiedText, granularity);

  const handleLoadSample = () => {
    onChangeOriginal(
      `The quick brown fox jumps over the lazy dog.\nToolsMania provides 215+ lightning-fast browser utilities with zero latency.\nAll data is processed strictly in your browser for privacy.`
    );
    onChangeModified(
      `The swift brown fox leapt over a sleeping dog.\nToolsMania provides 220+ lightning-fast browser utilities with zero cloud latency.\nAll data is processed entirely client-side for maximum security.`
    );
  };

  const handleCopyUnified = () => {
    const unifiedText = diffResult.changes
      .map((c) => {
        if (c.added) return `+ ${c.value}`;
        if (c.removed) return `- ${c.value}`;
        return `  ${c.value}`;
      })
      .join('');
    navigator.clipboard.writeText(unifiedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Controls & Metrics Header */}
      <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-[#3D5A80]">Diff Granularity:</span>
            {(['lines', 'words', 'chars'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGranularity(g)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-colors border ${
                  granularity === g
                    ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                    : 'bg-[#FAF7F2] text-[#3D5A80] border-[#CDE1F2] hover:bg-[#E8F1FA]'
                }`}
              >
                By {g}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#E8F1FA] text-[#1B3A6B] hover:bg-[#1B3A6B] hover:text-white transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Load Sample</span>
            </button>
            <button
              type="button"
              onClick={handleCopyUnified}
              className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#E8F1FA] text-[#1B3A6B] hover:bg-[#1B3A6B] hover:text-white transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Unified Diff'}</span>
            </button>
          </div>
        </div>

        {/* Diff Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-[#CDE1F2]/60 text-xs">
          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60 flex items-center justify-between">
            <span className="text-[#6B8CAE]">Similarity</span>
            <span className="font-bold text-[#1B3A6B] text-sm">{diffResult.similarityPercent}%</span>
          </div>
          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between text-emerald-900">
            <span className="flex items-center"><Plus className="w-3.5 h-3.5 mr-1" /> Additions</span>
            <span className="font-bold text-sm">+{diffResult.addedCount}</span>
          </div>
          <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 flex items-center justify-between text-rose-900">
            <span className="flex items-center"><Minus className="w-3.5 h-3.5 mr-1" /> Deletions</span>
            <span className="font-bold text-sm">-{diffResult.removedCount}</span>
          </div>
          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60 flex items-center justify-between">
            <span className="text-[#6B8CAE]">Unchanged</span>
            <span className="font-bold text-[#0D1B2A] text-sm">{diffResult.unchangedCount}</span>
          </div>
        </div>
      </div>

      {/* Dual Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold text-[#3D5A80] uppercase tracking-wider">
              Original Version (A)
            </label>
            <span className="text-[11px] text-[#6B8CAE]">{originalText.length} chars</span>
          </div>
          <textarea
            rows={8}
            value={originalText}
            onChange={(e) => onChangeOriginal(e.target.value)}
            placeholder="Paste original text here..."
            className="w-full p-4 rounded-xl border border-[#CDE1F2] text-xs font-mono bg-[#FAF7F2] text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold text-[#3D5A80] uppercase tracking-wider">
              Modified Version (B)
            </label>
            <span className="text-[11px] text-[#6B8CAE]">{modifiedText.length} chars</span>
          </div>
          <textarea
            rows={8}
            value={modifiedText}
            onChange={(e) => onChangeModified(e.target.value)}
            placeholder="Paste modified text here..."
            className="w-full p-4 rounded-xl border border-[#CDE1F2] text-xs font-mono bg-[#FAF7F2] text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
          />
        </div>
      </div>

      {/* Live Visual Diff Output */}
      <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
            <GitCompare className="w-4 h-4 mr-1.5" /> Highlighted Differences Comparison
          </h4>
          <span className="text-[11px] text-[#6B8CAE]">
            <span className="inline-block w-2.5 h-2.5 bg-emerald-300 rounded-sm mr-1"></span> Added
            <span className="inline-block w-2.5 h-2.5 bg-rose-300 rounded-sm ml-2.5 mr-1"></span> Removed
          </span>
        </div>

        <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-xs font-mono max-h-80 overflow-y-auto whitespace-pre-wrap leading-relaxed">
          {diffResult.changes.map((part, index) => {
            if (part.added) {
              return (
                <span
                  key={index}
                  className="bg-emerald-200/80 text-emerald-950 font-semibold px-0.5 rounded"
                >
                  {part.value}
                </span>
              );
            }
            if (part.removed) {
              return (
                <span
                  key={index}
                  className="bg-rose-200/80 text-rose-950 line-through px-0.5 rounded"
                >
                  {part.value}
                </span>
              );
            }
            return <span key={index} className="text-[#0D1B2A]">{part.value}</span>;
          })}
        </div>
      </div>
    </div>
  );
};
