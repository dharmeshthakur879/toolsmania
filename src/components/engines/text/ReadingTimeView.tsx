import React, { useState } from 'react';
import { Clock, BookOpen, Mic, Sliders, Volume2 } from 'lucide-react';
import { TextStatistics } from '../../../utils/textProcessing';

interface ReadingTimeViewProps {
  stats: TextStatistics;
  onSpeedChange?: (readingWpm: number, speakingWpm: number) => void;
}

export const ReadingTimeView: React.FC<ReadingTimeViewProps> = ({ stats }) => {
  const [readingWpm, setReadingWpm] = useState<number>(220);
  const [speakingWpm, setSpeakingWpm] = useState<number>(140);

  const calculateDuration = (words: number, wpm: number) => {
    if (words === 0 || wpm === 0) return { min: 0, sec: 0, formatted: '0s' };
    const totalSeconds = Math.round((words / wpm) * 60);
    const min = Math.floor(totalSeconds / 60);
    const sec = totalSeconds % 60;
    if (min === 0) return { min, sec, formatted: `${sec}s` };
    return { min, sec, formatted: `${min}m ${sec}s` };
  };

  const silentTime = calculateDuration(stats.words, readingWpm);
  const speechTime = calculateDuration(stats.words, speakingWpm);

  return (
    <div className="space-y-6">
      {/* Time Breakdown Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Silent Reading */}
        <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-emerald-50 rounded-xl text-emerald-700">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#0D1B2A] block">Silent Reading Time</span>
                <span className="text-[11px] text-[#6B8CAE]">Article & blog skimming</span>
              </div>
            </div>
            <span className="text-2xl font-serif-display font-bold text-emerald-700">
              {silentTime.formatted}
            </span>
          </div>

          <div className="pt-2 border-t border-[#CDE1F2]/60 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-[#3D5A80]">Reading Speed ({readingWpm} WPM)</span>
              <span className="text-[#6B8CAE]">
                {readingWpm < 180 ? 'Slow' : readingWpm > 260 ? 'Fast' : 'Average'}
              </span>
            </div>
            <input
              type="range"
              min="100"
              max="450"
              step="10"
              value={readingWpm}
              onChange={(e) => setReadingWpm(parseInt(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#6B8CAE]">
              <button
                type="button"
                onClick={() => setReadingWpm(150)}
                className="hover:text-emerald-700 hover:underline"
              >
                Slow (150 WPM)
              </button>
              <button
                type="button"
                onClick={() => setReadingWpm(220)}
                className="hover:text-emerald-700 hover:underline font-bold text-emerald-700"
              >
                Standard (220 WPM)
              </button>
              <button
                type="button"
                onClick={() => setReadingWpm(300)}
                className="hover:text-emerald-700 hover:underline"
              >
                Fast (300 WPM)
              </button>
            </div>
          </div>
        </div>

        {/* Speech / Presentation */}
        <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-[#E8F1FA] rounded-xl text-[#1B3A6B]">
                <Mic className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#0D1B2A] block">Speaking / Speech Duration</span>
                <span className="text-[11px] text-[#6B8CAE]">Keynote & podcast delivery</span>
              </div>
            </div>
            <span className="text-2xl font-serif-display font-bold text-[#1B3A6B]">
              {speechTime.formatted}
            </span>
          </div>

          <div className="pt-2 border-t border-[#CDE1F2]/60 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-[#3D5A80]">Speaking Speed ({speakingWpm} WPM)</span>
              <span className="text-[#6B8CAE]">
                {speakingWpm < 125 ? 'Deliberate' : speakingWpm > 160 ? 'Rapid' : 'Conversational'}
              </span>
            </div>
            <input
              type="range"
              min="80"
              max="240"
              step="5"
              value={speakingWpm}
              onChange={(e) => setSpeakingWpm(parseInt(e.target.value))}
              className="w-full accent-[#1B3A6B] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#6B8CAE]">
              <button
                type="button"
                onClick={() => setSpeakingWpm(110)}
                className="hover:text-[#1B3A6B] hover:underline"
              >
                Slow/Deliberate (110)
              </button>
              <button
                type="button"
                onClick={() => setSpeakingWpm(140)}
                className="hover:text-[#1B3A6B] hover:underline font-bold text-[#1B3A6B]"
              >
                Normal (140)
              </button>
              <button
                type="button"
                onClick={() => setSpeakingWpm(175)}
                className="hover:text-[#1B3A6B] hover:underline"
              >
                Fast (175)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Reference Table */}
      <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-2xs space-y-3">
        <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
          <Clock className="w-4 h-4 mr-1.5" /> Media Format Pacing Estimates
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
            <span className="text-[#6B8CAE] block mb-0.5">Twitter / Short Video</span>
            <span className="font-bold text-[#0D1B2A]">
              {calculateDuration(Math.min(stats.words, 60), speakingWpm).formatted}
            </span>
          </div>
          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
            <span className="text-[#6B8CAE] block mb-0.5">Podcast Segment</span>
            <span className="font-bold text-[#0D1B2A]">{speechTime.formatted}</span>
          </div>
          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
            <span className="text-[#6B8CAE] block mb-0.5">Total Word Volume</span>
            <span className="font-bold text-[#0D1B2A]">{stats.words} Words</span>
          </div>
          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
            <span className="text-[#6B8CAE] block mb-0.5">Total Character Volume</span>
            <span className="font-bold text-[#0D1B2A]">{stats.characters} Chars</span>
          </div>
        </div>
      </div>
    </div>
  );
};
