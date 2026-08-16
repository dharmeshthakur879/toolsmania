import React from 'react';
import { Sparkles, RefreshCw, Layers, FileText } from 'lucide-react';

interface LoremIpsumControlProps {
  quantity: number;
  type: 'paragraphs' | 'sentences' | 'words' | 'lists';
  startWithLorem: boolean;
  htmlWrap: boolean;
  onQuantityChange: (q: number) => void;
  onTypeChange: (t: any) => void;
  onToggleStartWithLorem: (val: boolean) => void;
  onToggleHtmlWrap: (val: boolean) => void;
  onRegenerate: () => void;
}

export const LoremIpsumControl: React.FC<LoremIpsumControlProps> = ({
  quantity,
  type,
  startWithLorem,
  htmlWrap,
  onQuantityChange,
  onTypeChange,
  onToggleStartWithLorem,
  onToggleHtmlWrap,
  onRegenerate,
}) => {
  return (
    <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
          <FileText className="w-4 h-4 mr-1.5" /> Dummy Placeholder Text Options
        </h4>
        <button
          type="button"
          onClick={onRegenerate}
          className="inline-flex items-center space-x-1 px-3 py-1 rounded-xl text-xs font-bold bg-[#E8F1FA] text-[#1B3A6B] hover:bg-[#1B3A6B] hover:text-white transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Regenerate Content</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div>
          <label className="block text-[11px] font-bold text-[#6B8CAE] mb-1">Quantity</label>
          <input
            type="number"
            min="1"
            max="50"
            value={quantity}
            onChange={(e) => onQuantityChange(parseInt(e.target.value) || 1)}
            className="w-24 px-3.5 py-2 text-xs bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-[#6B8CAE] mb-1">Structure Type</label>
          <div className="flex gap-1.5">
            {(['paragraphs', 'sentences', 'words', 'lists'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => onTypeChange(t)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-colors border ${
                  type === t
                    ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                    : 'bg-[#FAF7F2] text-[#3D5A80] border-[#CDE1F2]/60 hover:bg-[#E8F1FA]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#CDE1F2]/60 text-xs">
        <label className="flex items-center space-x-2 cursor-pointer select-none text-[#3D5A80]">
          <input
            type="checkbox"
            checked={startWithLorem}
            onChange={(e) => onToggleStartWithLorem(e.target.checked)}
            className="rounded text-[#1B3A6B] focus:ring-0"
          />
          <span>Start with "Lorem ipsum dolor sit amet..."</span>
        </label>

        <label className="flex items-center space-x-2 cursor-pointer select-none text-[#3D5A80]">
          <input
            type="checkbox"
            checked={htmlWrap}
            onChange={(e) => onToggleHtmlWrap(e.target.checked)}
            className="rounded text-[#1B3A6B] focus:ring-0"
          />
          <span>Wrap in HTML tags (&lt;p&gt;, &lt;li&gt;)</span>
        </label>
      </div>
    </div>
  );
};
