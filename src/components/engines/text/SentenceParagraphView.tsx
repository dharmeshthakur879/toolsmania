import React from 'react';
import { AlignJustify, Layers, AlertCircle, CheckCircle2, List } from 'lucide-react';
import { TextStatistics } from '../../../utils/textProcessing';

interface SentenceParagraphViewProps {
  stats: TextStatistics;
  mode: 'sentence' | 'paragraph';
}

export const SentenceParagraphView: React.FC<SentenceParagraphViewProps> = ({ stats, mode }) => {
  const longSentences = stats.sentenceList.filter((s) => s.isLong);

  return (
    <div className="space-y-6">
      {/* Top Level Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs">
          <span className="text-[11px] font-bold text-[#6B8CAE] uppercase tracking-wider block mb-1">
            Total Sentences
          </span>
          <span className="text-2xl font-serif-display font-bold text-[#0D1B2A] block">
            {stats.sentences}
          </span>
          <span className="text-[11px] text-[#6B8CAE]">Punctuation delimited</span>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs">
          <span className="text-[11px] font-bold text-[#6B8CAE] uppercase tracking-wider block mb-1">
            Total Paragraphs
          </span>
          <span className="text-2xl font-serif-display font-bold text-[#0D1B2A] block">
            {stats.paragraphs}
          </span>
          <span className="text-[11px] text-[#6B8CAE]">{stats.lines} total lines</span>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs">
          <span className="text-[11px] font-bold text-[#6B8CAE] uppercase tracking-wider block mb-1">
            Avg Sentence Length
          </span>
          <span className="text-2xl font-serif-display font-bold text-[#1B3A6B] block">
            {stats.avgSentenceLength}
          </span>
          <span className="text-[11px] text-[#6B8CAE]">words per sentence</span>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs">
          <span className="text-[11px] font-bold text-[#6B8CAE] uppercase tracking-wider block mb-1">
            Complex Sentences
          </span>
          <span
            className={`text-2xl font-serif-display font-bold block ${
              longSentences.length > 0 ? 'text-amber-600' : 'text-emerald-700'
            }`}
          >
            {longSentences.length}
          </span>
          <span className="text-[11px] text-[#6B8CAE]">25+ words threshold</span>
        </div>
      </div>

      {/* Complex Sentence Alert */}
      {longSentences.length > 0 ? (
        <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200/80 flex items-start space-x-3 text-xs text-amber-900">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block mb-0.5">Readability Opportunity ({longSentences.length} long sentence{longSentences.length > 1 ? 's' : ''})</span>
            <span>
              Sentences over 25 words can be difficult for readers to digest in one breath. Consider splitting them into shorter, punchy sentences.
            </span>
          </div>
        </div>
      ) : stats.sentences > 0 ? (
        <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200/80 flex items-start space-x-3 text-xs text-emerald-900">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block mb-0.5">Great Sentence Pacing</span>
            <span>All sentences are within healthy, digestible lengths under 25 words.</span>
          </div>
        </div>
      ) : null}

      {/* Sentence or Paragraph List Inspection */}
      {mode === 'sentence' ? (
        <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
              <AlignJustify className="w-4 h-4 mr-1.5" /> Sentence Breakdown ({stats.sentenceList.length})
            </h4>
            <span className="text-[11px] text-[#6B8CAE]">Target: 14-18 words/sentence</span>
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {stats.sentenceList.map((s, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border text-xs flex items-start justify-between space-x-3 ${
                  s.isLong
                    ? 'bg-amber-50/50 border-amber-200 text-[#0D1B2A]'
                    : 'bg-[#FAF7F2] border-[#CDE1F2]/60 text-[#0D1B2A]'
                }`}
              >
                <div className="flex items-start space-x-2">
                  <span className="font-mono font-bold text-[#6B8CAE]">{idx + 1}.</span>
                  <p className="leading-relaxed">{s.text}</p>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                    s.isLong ? 'bg-amber-100 text-amber-800' : 'bg-[#E8F1FA] text-[#1B3A6B]'
                  }`}
                >
                  {s.wordCount} words
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
              <Layers className="w-4 h-4 mr-1.5" /> Paragraph Structure ({stats.paragraphList.length})
            </h4>
            <span className="text-[11px] text-[#6B8CAE]">Substantive blocks</span>
          </div>

          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {stats.paragraphList.map((p, idx) => (
              <div
                key={idx}
                className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60 text-xs space-y-2"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-[#1B3A6B]">Paragraph #{idx + 1}</span>
                  <div className="flex space-x-2 text-[#6B8CAE]">
                    <span>{p.wordCount} words</span>
                    <span>•</span>
                    <span>{p.sentenceCount} sentence{p.sentenceCount > 1 ? 's' : ''}</span>
                  </div>
                </div>
                <p className="text-[#0D1B2A] leading-relaxed line-clamp-3">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
