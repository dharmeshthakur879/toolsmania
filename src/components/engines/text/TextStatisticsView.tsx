import React from 'react';
import { BookOpen, Award, BarChart2, CheckCircle2, Info, Sparkles } from 'lucide-react';
import { TextStatistics } from '../../../utils/textProcessing';

interface TextStatisticsViewProps {
  stats: TextStatistics;
}

export const TextStatisticsView: React.FC<TextStatisticsViewProps> = ({ stats }) => {
  // Interpret Flesch Reading Ease
  const getFleschInterpretation = (score: number) => {
    if (score >= 90) return { label: 'Very Easy (5th grade)', color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200' };
    if (score >= 80) return { label: 'Easy (6th grade)', color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200' };
    if (score >= 70) return { label: 'Fairly Easy (7th grade)', color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200' };
    if (score >= 60) return { label: 'Standard (8th-9th grade)', color: 'text-[#1B3A6B]', bg: 'bg-[#E8F1FA] border-[#CDE1F2]' };
    if (score >= 50) return { label: 'Fairly Difficult (10th-12th grade)', color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' };
    if (score >= 30) return { label: 'Difficult (College)', color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' };
    return { label: 'Very Confusing (Graduate)', color: 'text-rose-700', bg: 'bg-rose-50 border-rose-200' };
  };

  const flesch = getFleschInterpretation(stats.fleschReadingEase);

  return (
    <div className="space-y-6">
      {/* Flesch Reading Ease Hero Gauge */}
      <div className={`p-6 rounded-2xl border ${flesch.bg} shadow-2xs flex flex-wrap items-center justify-between gap-4`}>
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#6B8CAE]">
            Flesch Reading Ease Score
          </span>
          <div className="flex items-baseline space-x-3">
            <span className={`text-4xl font-serif-display font-bold ${flesch.color}`}>
              {stats.fleschReadingEase}
            </span>
            <span className="text-sm font-bold text-[#0D1B2A]">/ 100</span>
          </div>
          <p className="text-xs font-semibold text-[#3D5A80]">{flesch.label}</p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="p-3 bg-white rounded-2xl border border-[#CDE1F2] text-center shadow-2xs">
            <span className="text-[10px] uppercase font-bold text-[#6B8CAE] block">US Grade Level</span>
            <span className="text-xl font-serif-display font-bold text-[#0D1B2A]">
              Grade {stats.fleschKincaidGrade}
            </span>
          </div>
          <div className="p-3 bg-white rounded-2xl border border-[#CDE1F2] text-center shadow-2xs">
            <span className="text-[10px] uppercase font-bold text-[#6B8CAE] block">Lexical Richness</span>
            <span className="text-xl font-serif-display font-bold text-[#1B3A6B]">
              {stats.lexicalDiversityPercent}%
            </span>
          </div>
        </div>
      </div>

      {/* Readability Indexes Grid */}
      <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-4">
        <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
          <Award className="w-4 h-4 mr-1.5" /> Established Readability Formulations
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
            <span className="text-[#6B8CAE] block mb-0.5 font-semibold">Gunning Fog Index</span>
            <span className="text-lg font-serif-display font-bold text-[#0D1B2A]">
              {stats.gunningFogIndex}
            </span>
            <span className="text-[10px] text-[#6B8CAE] block mt-0.5">Years of formal education</span>
          </div>

          <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
            <span className="text-[#6B8CAE] block mb-0.5 font-semibold">Coleman-Liau Index</span>
            <span className="text-lg font-serif-display font-bold text-[#0D1B2A]">
              {stats.colemanLiauIndex}
            </span>
            <span className="text-[10px] text-[#6B8CAE] block mt-0.5">Character-based grade level</span>
          </div>

          <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
            <span className="text-[#6B8CAE] block mb-0.5 font-semibold">Automated Readability (ARI)</span>
            <span className="text-lg font-serif-display font-bold text-[#0D1B2A]">
              {stats.automatedReadabilityIndex}
            </span>
            <span className="text-[10px] text-[#6B8CAE] block mt-0.5">Grade level assessment</span>
          </div>

          <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
            <span className="text-[#6B8CAE] block mb-0.5 font-semibold">Complex Words (3+ Syllables)</span>
            <span className="text-lg font-serif-display font-bold text-amber-700">
              {stats.complexWords}
            </span>
            <span className="text-[10px] text-[#6B8CAE] block mt-0.5">
              {stats.words > 0 ? `${((stats.complexWords / stats.words) * 100).toFixed(1)}% density` : '0%'}
            </span>
          </div>
        </div>
      </div>

      {/* Structural & Lexical Metrics */}
      <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-4">
        <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
          <BarChart2 className="w-4 h-4 mr-1.5" /> Structural & Phonetic Breakdown
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
            <span className="text-[#6B8CAE] block mb-0.5">Total Syllables</span>
            <span className="font-bold text-[#0D1B2A] text-sm">{stats.syllables}</span>
          </div>
          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
            <span className="text-[#6B8CAE] block mb-0.5">Avg Syllables/Word</span>
            <span className="font-bold text-[#0D1B2A] text-sm">{stats.avgSyllablesPerWord}</span>
          </div>
          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
            <span className="text-[#6B8CAE] block mb-0.5">Avg Sentence Length</span>
            <span className="font-bold text-[#0D1B2A] text-sm">{stats.avgSentenceLength} words</span>
          </div>
          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
            <span className="text-[#6B8CAE] block mb-0.5">Unique Word Count</span>
            <span className="font-bold text-[#0D1B2A] text-sm">{stats.uniqueWordsCount} words</span>
          </div>
        </div>
      </div>
    </div>
  );
};
