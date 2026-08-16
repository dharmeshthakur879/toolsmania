import React from 'react';
import { ArrowUpDown, Check, RefreshCw } from 'lucide-react';

interface TextSorterControlProps {
  sortMode: 'az' | 'za' | 'natural' | 'length-asc' | 'length-desc' | 'numeric-asc' | 'numeric-desc' | 'random';
  caseSensitive: boolean;
  removeDuplicates: boolean;
  onSortModeChange: (mode: any) => void;
  onToggleCaseSensitive: (val: boolean) => void;
  onToggleRemoveDuplicates: (val: boolean) => void;
  originalLinesCount: number;
  outputLinesCount: number;
}

export const TextSorterControl: React.FC<TextSorterControlProps> = ({
  sortMode,
  caseSensitive,
  removeDuplicates,
  onSortModeChange,
  onToggleCaseSensitive,
  onToggleRemoveDuplicates,
  originalLinesCount,
  outputLinesCount,
}) => {
  const sortOptions = [
    { id: 'az', label: 'A to Z (Alphabetical)' },
    { id: 'za', label: 'Z to A (Reverse Alpha)' },
    { id: 'natural', label: 'Natural Numeric (1, 2, 10)' },
    { id: 'length-asc', label: 'Line Length (Shortest First)' },
    { id: 'length-desc', label: 'Line Length (Longest First)' },
    { id: 'numeric-asc', label: 'Numeric Value (Low → High)' },
    { id: 'numeric-desc', label: 'Numeric Value (High → Low)' },
    { id: 'random', label: 'Random Shuffle' },
  ];

  return (
    <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
          <ArrowUpDown className="w-4 h-4 mr-1.5" /> Sorting Algorithm Configuration
        </h4>
        <span className="text-xs font-bold text-[#1B3A6B]">
          {originalLinesCount} lines → {outputLinesCount} sorted lines
        </span>
      </div>

      {/* Sorting Modes Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {sortOptions.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => onSortModeChange(opt.id)}
            className={`p-2.5 rounded-xl text-xs font-bold text-left transition-colors border ${
              sortMode === opt.id
                ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                : 'bg-[#FAF7F2] text-[#3D5A80] border-[#CDE1F2]/60 hover:bg-[#E8F1FA]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Toggles */}
      <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#CDE1F2]/60 text-xs">
        <label className="flex items-center space-x-2 cursor-pointer select-none text-[#3D5A80]">
          <input
            type="checkbox"
            checked={caseSensitive}
            onChange={(e) => onToggleCaseSensitive(e.target.checked)}
            className="rounded text-[#1B3A6B] focus:ring-0"
          />
          <span>Case-Sensitive Sorting</span>
        </label>

        <label className="flex items-center space-x-2 cursor-pointer select-none text-[#3D5A80]">
          <input
            type="checkbox"
            checked={removeDuplicates}
            onChange={(e) => onToggleRemoveDuplicates(e.target.checked)}
            className="rounded text-[#1B3A6B] focus:ring-0"
          />
          <span>Deduplicate Unique Lines</span>
        </label>
      </div>
    </div>
  );
};
