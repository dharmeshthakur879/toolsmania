import React from 'react';
import { Layers, Sparkles } from 'lucide-react';

interface TextDeduplicatorControlProps {
  scope: 'lines' | 'words' | 'comma';
  caseSensitive: boolean;
  trimWhitespace: boolean;
  removeEmpty: boolean;
  sortOutput: boolean;
  onScopeChange: (scope: any) => void;
  onToggleCaseSensitive: (val: boolean) => void;
  onToggleTrimWhitespace: (val: boolean) => void;
  onToggleRemoveEmpty: (val: boolean) => void;
  onToggleSortOutput: (val: boolean) => void;
  originalItemsCount: number;
  uniqueItemsCount: number;
  duplicatesRemoved: number;
}

export const TextDeduplicatorControl: React.FC<TextDeduplicatorControlProps> = ({
  scope,
  caseSensitive,
  trimWhitespace,
  removeEmpty,
  sortOutput,
  onScopeChange,
  onToggleCaseSensitive,
  onToggleTrimWhitespace,
  onToggleRemoveEmpty,
  onToggleSortOutput,
  originalItemsCount,
  uniqueItemsCount,
  duplicatesRemoved,
}) => {
  return (
    <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
          <Layers className="w-4 h-4 mr-1.5" /> Deduplication Scope & Settings
        </h4>
        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-800 border border-rose-200">
          {duplicatesRemoved} Duplicates Removed
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs font-bold text-[#3D5A80]">Deduplicate By:</span>
        {(['lines', 'words', 'comma'] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onScopeChange(s)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition-colors border ${
              scope === s
                ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                : 'bg-[#FAF7F2] text-[#3D5A80] border-[#CDE1F2]/60 hover:bg-[#E8F1FA]'
            }`}
          >
            {s === 'comma' ? 'Comma-Separated Tags' : s}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-[#CDE1F2]/60 text-xs">
        <label className="flex items-center space-x-2 cursor-pointer select-none text-[#3D5A80]">
          <input
            type="checkbox"
            checked={caseSensitive}
            onChange={(e) => onToggleCaseSensitive(e.target.checked)}
            className="rounded text-[#1B3A6B] focus:ring-0"
          />
          <span>Case Sensitive</span>
        </label>

        <label className="flex items-center space-x-2 cursor-pointer select-none text-[#3D5A80]">
          <input
            type="checkbox"
            checked={trimWhitespace}
            onChange={(e) => onToggleTrimWhitespace(e.target.checked)}
            className="rounded text-[#1B3A6B] focus:ring-0"
          />
          <span>Trim Whitespace</span>
        </label>

        <label className="flex items-center space-x-2 cursor-pointer select-none text-[#3D5A80]">
          <input
            type="checkbox"
            checked={removeEmpty}
            onChange={(e) => onToggleRemoveEmpty(e.target.checked)}
            className="rounded text-[#1B3A6B] focus:ring-0"
          />
          <span>Remove Empty</span>
        </label>

        <label className="flex items-center space-x-2 cursor-pointer select-none text-[#3D5A80]">
          <input
            type="checkbox"
            checked={sortOutput}
            onChange={(e) => onToggleSortOutput(e.target.checked)}
            className="rounded text-[#1B3A6B] focus:ring-0"
          />
          <span>Sort Output</span>
        </label>
      </div>
    </div>
  );
};
