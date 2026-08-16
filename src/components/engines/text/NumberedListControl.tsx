import React from 'react';
import { ListOrdered, Hash, Sparkles } from 'lucide-react';

interface NumberedListControlProps {
  listStyle: 'numbers' | 'parentheses' | 'brackets' | 'roman' | 'alpha' | 'bullet' | 'dash' | 'arrow' | 'custom';
  startIndex: number;
  prefix: string;
  suffix: string;
  skipEmptyLines: boolean;
  onStyleChange: (style: any) => void;
  onStartIndexChange: (idx: number) => void;
  onPrefixChange: (p: string) => void;
  onSuffixChange: (s: string) => void;
  onToggleSkipEmpty: (skip: boolean) => void;
}

export const NumberedListControl: React.FC<NumberedListControlProps> = ({
  listStyle,
  startIndex,
  prefix,
  suffix,
  skipEmptyLines,
  onStyleChange,
  onStartIndexChange,
  onPrefixChange,
  onSuffixChange,
  onToggleSkipEmpty,
}) => {
  const styles = [
    { id: 'numbers', label: '1. 2. 3.', sample: '1. Item' },
    { id: 'parentheses', label: '1) 2) 3)', sample: '1) Item' },
    { id: 'brackets', label: '[1] [2]', sample: '[1] Item' },
    { id: 'roman', label: 'I. II. III.', sample: 'I. Item' },
    { id: 'alpha', label: 'A. B. C.', sample: 'A. Item' },
    { id: 'bullet', label: '• Bullets', sample: '• Item' },
    { id: 'dash', label: '- Dashes', sample: '- Item' },
    { id: 'arrow', label: '→ Arrows', sample: '→ Item' },
    { id: 'custom', label: 'Custom Format', sample: 'Custom' },
  ];

  return (
    <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
          <ListOrdered className="w-4 h-4 mr-1.5" /> List Prefixing & Numbering Style
        </h4>
        <span className="text-[11px] text-[#6B8CAE]">Automated indexation</span>
      </div>

      {/* Style Chips */}
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
        {styles.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onStyleChange(s.id)}
            className={`p-2.5 rounded-xl text-xs font-bold transition-colors text-center border ${
              listStyle === s.id
                ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                : 'bg-[#FAF7F2] text-[#3D5A80] border-[#CDE1F2]/60 hover:bg-[#E8F1FA]'
            }`}
          >
            <span className="block">{s.label}</span>
          </button>
        ))}
      </div>

      {/* Custom options row */}
      <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#CDE1F2]/60 text-xs">
        <div>
          <label className="block text-[11px] font-bold text-[#6B8CAE] mb-1">Start Number Index</label>
          <input
            type="number"
            min="0"
            max="10000"
            value={startIndex}
            onChange={(e) => onStartIndexChange(parseInt(e.target.value) || 1)}
            className="w-24 px-3 py-1.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
          />
        </div>

        {listStyle === 'custom' && (
          <>
            <div>
              <label className="block text-[11px] font-bold text-[#6B8CAE] mb-1">Prefix</label>
              <input
                type="text"
                value={prefix}
                onChange={(e) => onPrefixChange(e.target.value)}
                placeholder="Step #"
                className="w-24 px-3 py-1.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#6B8CAE] mb-1">Suffix</label>
              <input
                type="text"
                value={suffix}
                onChange={(e) => onSuffixChange(e.target.value)}
                placeholder=":"
                className="w-24 px-3 py-1.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
              />
            </div>
          </>
        )}

        <label className="flex items-center space-x-2 cursor-pointer select-none text-[#3D5A80] mt-4 sm:mt-auto">
          <input
            type="checkbox"
            checked={skipEmptyLines}
            onChange={(e) => onToggleSkipEmpty(e.target.checked)}
            className="rounded text-[#1B3A6B] focus:ring-0"
          />
          <span>Skip blank lines</span>
        </label>
      </div>
    </div>
  );
};
