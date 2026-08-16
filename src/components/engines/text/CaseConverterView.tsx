import React, { useState } from 'react';
import { Copy, Check, Sparkles, ArrowRight } from 'lucide-react';
import { convertCase, CASE_CONVERTER_OPTIONS } from '../../../utils/textProcessing';

interface CaseConverterViewProps {
  inputText: string;
  selectedCase: string;
  onSelectCase: (caseId: string) => void;
}

export const CaseConverterView: React.FC<CaseConverterViewProps> = ({
  inputText,
  selectedCase,
  onSelectCase,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopySingle = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Case Selection Button Cloud */}
      <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
            <Sparkles className="w-4 h-4 mr-1.5" /> Choose Output Case Format
          </span>
          <span className="text-[11px] text-[#6B8CAE]">15+ Transformations</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {CASE_CONVERTER_OPTIONS.map((opt) => {
            const isSelected = selectedCase === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectCase(opt.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                  isSelected
                    ? 'bg-[#1B3A6B] text-white border-[#1B3A6B] shadow-xs'
                    : 'bg-[#FAF7F2] text-[#3D5A80] border-[#CDE1F2]/60 hover:bg-[#E8F1FA] hover:border-[#6B8CAE]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Instant Preview Grid for All Cases */}
      {inputText.trim() && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
              Instant Previews & Single-Click Copy
            </h4>
            <span className="text-[11px] text-[#6B8CAE]">Live reactive conversions</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CASE_CONVERTER_OPTIONS.map((opt) => {
              const converted = convertCase(inputText, opt.id);
              const isCopied = copiedId === opt.id;
              const isSelected = selectedCase === opt.id;

              return (
                <div
                  key={opt.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    isSelected
                      ? 'bg-[#E8F1FA]/40 border-[#1B3A6B] ring-1 ring-[#1B3A6B]/30'
                      : 'bg-white border-[#CDE1F2] hover:border-[#6B8CAE]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#1B3A6B]">{opt.label}</span>
                    <button
                      type="button"
                      onClick={() => handleCopySingle(converted, opt.id)}
                      className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                        isCopied
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-[#E8F1FA] text-[#1B3A6B] hover:bg-[#1B3A6B] hover:text-white'
                      }`}
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{isCopied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <p className="text-xs font-mono text-[#0D1B2A] bg-[#FAF7F2] p-2.5 rounded-xl border border-[#CDE1F2]/60 truncate select-all">
                    {converted || <span className="text-[#6B8CAE] italic">Empty input</span>}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
