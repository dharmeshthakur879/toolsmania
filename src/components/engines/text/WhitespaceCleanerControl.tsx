import React from 'react';
import { AlignLeft, Sparkles, Check } from 'lucide-react';

interface WhitespaceCleanerControlProps {
  collapseSpaces: boolean;
  trimLines: boolean;
  removeBlankLines: boolean;
  tabToSpaces: boolean;
  normalizeNewlines: boolean;
  onToggleCollapse: (val: boolean) => void;
  onToggleTrim: (val: boolean) => void;
  onToggleRemoveBlank: (val: boolean) => void;
  onToggleTabToSpaces: (val: boolean) => void;
  onToggleNormalizeNewlines: (val: boolean) => void;
  charactersSaved: number;
}

export const WhitespaceCleanerControl: React.FC<WhitespaceCleanerControlProps> = ({
  collapseSpaces,
  trimLines,
  removeBlankLines,
  tabToSpaces,
  normalizeNewlines,
  onToggleCollapse,
  onToggleTrim,
  onToggleRemoveBlank,
  onToggleTabToSpaces,
  onToggleNormalizeNewlines,
  charactersSaved,
}) => {
  return (
    <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
          <AlignLeft className="w-4 h-4 mr-1.5" /> Whitespace & Formatting Cleaner Options
        </h4>
        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
          {charactersSaved} characters reduced
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
        <label className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60 flex items-center space-x-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={collapseSpaces}
            onChange={(e) => onToggleCollapse(e.target.checked)}
            className="rounded text-[#1B3A6B] focus:ring-0"
          />
          <span className="font-semibold text-[#0D1B2A]">Collapse Multiple Spaces to 1</span>
        </label>

        <label className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60 flex items-center space-x-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={trimLines}
            onChange={(e) => onToggleTrim(e.target.checked)}
            className="rounded text-[#1B3A6B] focus:ring-0"
          />
          <span className="font-semibold text-[#0D1B2A]">Trim Leading & Trailing Line Spaces</span>
        </label>

        <label className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60 flex items-center space-x-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={removeBlankLines}
            onChange={(e) => onToggleRemoveBlank(e.target.checked)}
            className="rounded text-[#1B3A6B] focus:ring-0"
          />
          <span className="font-semibold text-[#0D1B2A]">Remove Consecutive Empty Lines</span>
        </label>

        <label className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60 flex items-center space-x-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={tabToSpaces}
            onChange={(e) => onToggleTabToSpaces(e.target.checked)}
            className="rounded text-[#1B3A6B] focus:ring-0"
          />
          <span className="font-semibold text-[#0D1B2A]">Convert Tabs (\t) to 2 Spaces</span>
        </label>

        <label className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60 flex items-center space-x-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={normalizeNewlines}
            onChange={(e) => onToggleNormalizeNewlines(e.target.checked)}
            className="rounded text-[#1B3A6B] focus:ring-0"
          />
          <span className="font-semibold text-[#0D1B2A]">Normalize Line Breaks (\r\n → \n)</span>
        </label>
      </div>
    </div>
  );
};
