import React from 'react';
import { BarChart2, Clock, Hash, Type, AlignLeft, Sparkles, BookOpen, Layers } from 'lucide-react';
import { TextStatistics } from '../../../utils/textProcessing';

interface WordCounterViewProps {
  stats: TextStatistics;
}

export const WordCounterView: React.FC<WordCounterViewProps> = ({ stats }) => {
  return (
    <div className="space-y-6">
      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs">
          <div className="flex items-center justify-between text-[#6B8CAE] mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider">Words</span>
            <Hash className="w-4 h-4 text-[#1B3A6B]" />
          </div>
          <span className="text-2xl font-serif-display font-bold text-[#0D1B2A] block">
            {stats.words.toLocaleString()}
          </span>
          <span className="text-[11px] text-[#6B8CAE]">
            {stats.uniqueWordsCount} unique ({stats.lexicalDiversityPercent}%)
          </span>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs">
          <div className="flex items-center justify-between text-[#6B8CAE] mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider">Characters</span>
            <Type className="w-4 h-4 text-[#1B3A6B]" />
          </div>
          <span className="text-2xl font-serif-display font-bold text-[#0D1B2A] block">
            {stats.characters.toLocaleString()}
          </span>
          <span className="text-[11px] text-[#6B8CAE]">
            {stats.charactersNoSpaces.toLocaleString()} without spaces
          </span>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs">
          <div className="flex items-center justify-between text-[#6B8CAE] mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider">Sentences</span>
            <AlignLeft className="w-4 h-4 text-[#1B3A6B]" />
          </div>
          <span className="text-2xl font-serif-display font-bold text-[#0D1B2A] block">
            {stats.sentences}
          </span>
          <span className="text-[11px] text-[#6B8CAE]">
            ~{stats.avgSentenceLength} words/sentence
          </span>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs">
          <div className="flex items-center justify-between text-[#6B8CAE] mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider">Paragraphs</span>
            <Layers className="w-4 h-4 text-[#1B3A6B]" />
          </div>
          <span className="text-2xl font-serif-display font-bold text-[#0D1B2A] block">
            {stats.paragraphs}
          </span>
          <span className="text-[11px] text-[#6B8CAE]">
            {stats.lines} total lines
          </span>
        </div>
      </div>

      {/* Reading & Speech Times */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 bg-[#E8F1FA]/30 rounded-2xl border border-[#CDE1F2] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-white rounded-xl text-emerald-700 shadow-2xs">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#0D1B2A] block">Silent Reading Time</span>
              <span className="text-[11px] text-[#6B8CAE]">Estimated at standard 220 WPM</span>
            </div>
          </div>
          <span className="text-lg font-serif-display font-bold text-emerald-700">
            {stats.readingTimeMin} min
          </span>
        </div>

        <div className="p-4 bg-[#E8F1FA]/30 rounded-2xl border border-[#CDE1F2] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-white rounded-xl text-[#1B3A6B] shadow-2xs">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#0D1B2A] block">Speaking / Speech Duration</span>
              <span className="text-[11px] text-[#6B8CAE]">Estimated at keynote 140 WPM</span>
            </div>
          </div>
          <span className="text-lg font-serif-display font-bold text-[#1B3A6B]">
            {stats.speakingTimeMin} min
          </span>
        </div>
      </div>

      {/* Dominant Keywords Frequency */}
      {stats.keywords.length > 0 && (
        <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] space-y-3 shadow-2xs">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
              <BarChart2 className="w-4 h-4 mr-1.5" /> Top 1-Word Keywords & Density
            </h4>
            <span className="text-[11px] text-[#6B8CAE]">Stop-words filtered</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {stats.keywords.map((kw, i) => (
              <div
                key={i}
                className="p-2.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60 flex items-center justify-between text-xs"
              >
                <span className="font-semibold text-[#0D1B2A] truncate">{kw.word}</span>
                <span className="font-bold text-[#1B3A6B] ml-2 shrink-0">
                  {kw.count}x <span className="text-[#6B8CAE] font-normal">({kw.percentage}%)</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2-Word and 3-Word Phrases if detected */}
      {stats.twoWordPhrases.length > 0 && (
        <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] space-y-3 shadow-2xs">
          <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
            <Sparkles className="w-4 h-4 mr-1.5" /> Common 2-Word Keyphrases
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {stats.twoWordPhrases.map((phrase, i) => (
              <div
                key={i}
                className="p-2.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60 flex items-center justify-between text-xs"
              >
                <span className="font-semibold text-[#0D1B2A] truncate">"{phrase.phrase}"</span>
                <span className="font-bold text-[#1B3A6B] ml-2 shrink-0">
                  {phrase.count} times ({phrase.percentage}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
