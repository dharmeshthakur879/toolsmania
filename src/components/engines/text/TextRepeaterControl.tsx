import React from 'react';
import { Copy, Hash, Layers } from 'lucide-react';

interface TextRepeaterControlProps {
  repeatCount: number;
  separator: string;
  addLineNumbers: boolean;
  onCountChange: (count: number) => void;
  onSeparatorChange: (sep: string) => void;
  onToggleLineNumbers: (val: boolean) => void;
  outputCharCount: number;
}

export const TextRepeaterControl: React.FC<TextRepeaterControlProps> = ({
  repeatCount,
  separator,
  addLineNumbers,
  onCountChange,
  onSeparatorChange,
  onToggleLineNumbers,
  outputCharCount,
}) => {
  const separators = [
    { id: '\n', label: 'New Line (\\n)' },
    { id: ' ', label: 'Space (" ")' },
    { id: ', ', label: 'Comma (", ")' },
    { id: '; ', label: 'Semicolon ("; ")' },
    { id: ' - ', label: 'Hyphen (" - ")' },
    { id: ' | ', label: 'Pipe (" | ")' },
  ];

  return (
    <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
          <Copy className="w-4 h-4 mr-1.5" /> Text Repeater Controls
        </h4>
        <span className="text-xs font-bold text-[#1B3A6B]">
          Output: {outputCharCount.toLocaleString()} Characters
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-bold text-[#6B8CAE] mb-1">
            Repetitions ({repeatCount}x)
          </label>
          <input
            type="number"
            min="1"
            max="5000"
            value={repeatCount}
            onChange={(e) => onCountChange(parseInt(e.target.value) || 1)}
            className="w-full px-3.5 py-2 text-xs bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-[#6B8CAE] mb-1">Delimiter / Separator</label>
          <select
            value={separator}
            onChange={(e) => onSeparatorChange(e.target.value)}
            className="w-full px-3.5 py-2 text-xs bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
          >
            {separators.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="pt-2 border-t border-[#CDE1F2]/60 text-xs">
        <label className="flex items-center space-x-2 cursor-pointer select-none text-[#3D5A80]">
          <input
            type="checkbox"
            checked={addLineNumbers}
            onChange={(e) => onToggleLineNumbers(e.target.checked)}
            className="rounded text-[#1B3A6B] focus:ring-0"
          />
          <span>Prefix with sequential index (1. 2. 3...)</span>
        </label>
      </div>
    </div>
  );
};
