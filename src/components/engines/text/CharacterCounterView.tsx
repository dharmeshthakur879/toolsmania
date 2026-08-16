import React from 'react';
import { Type, Binary, AlignJustify, Hash } from 'lucide-react';
import { TextStatistics } from '../../../utils/textProcessing';

interface CharacterCounterViewProps {
  stats: TextStatistics;
}

export const CharacterCounterView: React.FC<CharacterCounterViewProps> = ({ stats }) => {
  const charBreakdown = [
    { label: 'Total Characters (with spaces)', value: stats.characters, highlight: true },
    { label: 'Characters (without spaces)', value: stats.charactersNoSpaces, highlight: true },
    { label: 'Letters (Alphabet)', value: stats.letters },
    { label: 'Uppercase Letters (A-Z)', value: stats.uppercaseChars },
    { label: 'Lowercase Letters (a-z)', value: stats.lowercaseChars },
    { label: 'Digits & Numbers (0-9)', value: stats.digits },
    { label: 'Whitespace Characters (Spaces/Tabs/Newlines)', value: stats.whitespaceChars },
    { label: 'Punctuation & Symbols', value: stats.punctuationChars },
    { label: 'Vowels (A, E, I, O, U)', value: stats.vowels },
    { label: 'Consonants', value: stats.consonants },
  ];

  return (
    <div className="space-y-6">
      {/* Primary Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] shadow-2xs">
          <span className="text-xs font-semibold text-[#6B8CAE] uppercase tracking-wider block mb-1">
            Total Character Count
          </span>
          <span className="text-3xl font-serif-display font-bold text-[#0D1B2A]">
            {stats.characters.toLocaleString()}
          </span>
          <span className="text-xs text-[#6B8CAE] block mt-1">Including all whitespace, tabs & newlines</span>
        </div>

        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] shadow-2xs">
          <span className="text-xs font-semibold text-[#6B8CAE] uppercase tracking-wider block mb-1">
            Characters (Excluding Spaces)
          </span>
          <span className="text-3xl font-serif-display font-bold text-[#1B3A6B]">
            {stats.charactersNoSpaces.toLocaleString()}
          </span>
          <span className="text-xs text-[#6B8CAE] block mt-1">
            {stats.characters > 0
              ? `${((stats.charactersNoSpaces / stats.characters) * 100).toFixed(1)}% substantive content`
              : '0%'}
          </span>
        </div>
      </div>

      {/* Detailed Breakdown Grid */}
      <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-4">
        <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
          <Type className="w-4 h-4 mr-1.5" /> Character Type Classification
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {charBreakdown.map((item, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-xl border flex items-center justify-between text-xs ${
                item.highlight
                  ? 'bg-[#E8F1FA]/30 border-[#CDE1F2] font-semibold text-[#0D1B2A]'
                  : 'bg-[#FAF7F2] border-[#CDE1F2]/60 text-[#3D5A80]'
              }`}
            >
              <span>{item.label}</span>
              <span className="font-bold text-[#0D1B2A] ml-2">{item.value.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Encoding & Byte Estimations */}
      <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-3">
        <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
          <Binary className="w-4 h-4 mr-1.5" /> Memory Size & Encodings
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
            <span className="text-[#6B8CAE] block mb-0.5">UTF-8 Size</span>
            <span className="font-bold text-[#0D1B2A] text-sm">{stats.utf8Bytes} Bytes</span>
          </div>
          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
            <span className="text-[#6B8CAE] block mb-0.5">UTF-16 Size</span>
            <span className="font-bold text-[#0D1B2A] text-sm">{stats.utf16Bytes} Bytes</span>
          </div>
          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
            <span className="text-[#6B8CAE] block mb-0.5">Avg Word Length</span>
            <span className="font-bold text-[#0D1B2A] text-sm">{stats.avgWordLength} letters</span>
          </div>
          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
            <span className="text-[#6B8CAE] block mb-0.5">Total Words</span>
            <span className="font-bold text-[#0D1B2A] text-sm">{stats.words}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
