import React, { useState } from 'react';
import { Copy, Check, Sparkles, Search } from 'lucide-react';
import { UNICODE_FONTS, convertToUnicodeFont } from '../../../utils/textProcessing';

interface UnicodeFancyViewProps {
  inputText: string;
}

export const UnicodeFancyView: React.FC<UnicodeFancyViewProps> = ({ inputText }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchFilter, setSearchFilter] = useState('');

  const sampleOrInput = inputText.trim() || 'Modern Typography & Design 2026';

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const filteredFonts = UNICODE_FONTS.filter((f) =>
    f.name.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs flex items-center justify-between gap-4">
        <div className="flex items-center space-x-2 text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
          <Sparkles className="w-4 h-4" />
          <span>Unicode Aesthetic Font Styles ({UNICODE_FONTS.length})</span>
        </div>

        <div className="relative w-48 sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#6B8CAE]" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Filter styles..."
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
          />
        </div>
      </div>

      {/* Font Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredFonts.map((font) => {
          const transformed = convertToUnicodeFont(sampleOrInput, font.id);
          const isCopied = copiedId === font.id;

          return (
            <div
              key={font.id}
              className="p-4 bg-white rounded-2xl border border-[#CDE1F2] hover:border-[#6B8CAE] transition-all shadow-2xs space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1B3A6B]">{font.name}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(transformed, font.id)}
                  className={`inline-flex items-center space-x-1 px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                    isCopied
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-[#E8F1FA] text-[#1B3A6B] hover:bg-[#1B3A6B] hover:text-white'
                  }`}
                >
                  {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{isCopied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60 text-sm leading-relaxed break-words select-all text-[#0D1B2A]">
                {transformed}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
