import React from 'react';
import { Search, ArrowRightLeft, Check, Sparkles } from 'lucide-react';

interface FindReplaceViewProps {
  findQuery: string;
  replaceQuery: string;
  matchCase: boolean;
  matchWholeWord: boolean;
  useRegex: boolean;
  matchCount: number;
  onFindChange: (val: string) => void;
  onReplaceChange: (val: string) => void;
  onToggleCase: (val: boolean) => void;
  onToggleWholeWord: (val: boolean) => void;
  onToggleRegex: (val: boolean) => void;
  onReplaceAll: () => void;
}

export const FindReplaceView: React.FC<FindReplaceViewProps> = ({
  findQuery,
  replaceQuery,
  matchCase,
  matchWholeWord,
  useRegex,
  matchCount,
  onFindChange,
  onReplaceChange,
  onToggleCase,
  onToggleWholeWord,
  onToggleRegex,
  onReplaceAll,
}) => {
  return (
    <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
          <Search className="w-4 h-4 mr-1.5" /> Find & Replace Controller
        </h4>
        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#E8F1FA] text-[#1B3A6B]">
          {matchCount} Match{matchCount !== 1 ? 'es' : ''} Found
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#3D5A80] mb-1.5">
            Find Text / Pattern
          </label>
          <input
            type="text"
            value={findQuery}
            onChange={(e) => onFindChange(e.target.value)}
            placeholder="Search keyword or regex..."
            className="w-full px-3.5 py-2.5 text-xs bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#3D5A80] mb-1.5">
            Replace With
          </label>
          <input
            type="text"
            value={replaceQuery}
            onChange={(e) => onReplaceChange(e.target.value)}
            placeholder="Replacement string (or $1 for regex groups)..."
            className="w-full px-3.5 py-2.5 text-xs bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
          />
        </div>
      </div>

      {/* Options & Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#CDE1F2]/60">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <label className="flex items-center space-x-2 cursor-pointer select-none text-[#3D5A80]">
            <input
              type="checkbox"
              checked={matchCase}
              onChange={(e) => onToggleCase(e.target.checked)}
              className="rounded text-[#1B3A6B] focus:ring-0"
            />
            <span>Match Case (Aa)</span>
          </label>

          <label className="flex items-center space-x-2 cursor-pointer select-none text-[#3D5A80]">
            <input
              type="checkbox"
              checked={matchWholeWord}
              onChange={(e) => onToggleWholeWord(e.target.checked)}
              className="rounded text-[#1B3A6B] focus:ring-0"
            />
            <span>Whole Words Only</span>
          </label>

          <label className="flex items-center space-x-2 cursor-pointer select-none text-[#3D5A80]">
            <input
              type="checkbox"
              checked={useRegex}
              onChange={(e) => onToggleRegex(e.target.checked)}
              className="rounded text-[#1B3A6B] focus:ring-0"
            />
            <span>Regex Mode (.*)</span>
          </label>
        </div>

        <button
          type="button"
          onClick={onReplaceAll}
          disabled={!findQuery || matchCount === 0}
          className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#1B3A6B] text-white hover:bg-[#152e54] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ArrowRightLeft className="w-3.5 h-3.5" />
          <span>Replace All ({matchCount})</span>
        </button>
      </div>
    </div>
  );
};
