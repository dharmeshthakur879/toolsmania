import React, { useState } from 'react';
import { 
  TrendingUp, Smile, Frown, Meh, BarChart2, Heart, 
  HelpCircle, Copy, Check, Sparkles, MessageCircle 
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { analyzeSentiment, SentimentAnalysisResult } from '../../../utils/aiDeterministicUtils';

export const AiSentimentView: React.FC<{ tool: ToolDefinition }> = ({ tool }) => {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<SentimentAnalysisResult | null>(null);
  const [copied, setCopied] = useState(false);

  const handleAnalyze = () => {
    if (!inputText.trim()) return;
    const res = analyzeSentiment(inputText);
    setResult(res);
  };

  const handleSample = (type: 'positive' | 'negative') => {
    if (type === 'positive') {
      setInputText("This new release is an outstanding masterpiece! The user interface is exceptionally smooth, fast, and delightful to work with. Our team loves the innovative design and we highly recommend it to everyone.");
    } else {
      setInputText("The software crashed multiple times and caused horrific data loss. The customer support was terrible and slow. We are deeply frustrated, disappointed, and completely regret purchasing this buggy product.");
    }
  };

  return (
    <div id="ai-sentiment-tool" className="w-full bg-white rounded-2xl border border-gray-200 p-6 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-gray-900 flex items-center">
            <TrendingUp className="w-4 h-4 mr-1.5 text-blue-600" />
            Lexicon & Valence Sentiment & Emotion Analyzer
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Evaluates valence polarity (-100 to +100), emotional breakdown, subjectivity, and sentence-by-sentence tone.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => handleSample('positive')}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 bg-emerald-50 px-2.5 py-1 rounded-lg transition-colors"
          >
            + Positive Sample
          </button>
          <button
            type="button"
            onClick={() => handleSample('negative')}
            className="text-xs font-semibold text-red-700 hover:text-red-900 bg-red-50 px-2.5 py-1 rounded-lg transition-colors"
          >
            - Negative Sample
          </button>
        </div>
      </div>

      {/* Input Textarea */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
          Text / Customer Review / Comment to Analyze
        </label>
        <textarea
          rows={5}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Paste customer review, email feedback, tweet, or draft..."
          className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all font-sans leading-relaxed"
        />
      </div>

      {/* Execute Button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleAnalyze}
          disabled={!inputText.trim()}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center space-x-2"
        >
          <Smile className="w-4 h-4" />
          <span>Analyze Sentiment & Emotions</span>
        </button>
      </div>

      {/* Results Display */}
      {result && (
        <div className="space-y-6 pt-4 border-t border-gray-100 animate-in fade-in duration-300">
          {/* Main Polarity Banner */}
          <div className={`p-5 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
            result.overallScore > 10 
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950' 
              : result.overallScore < -10 
              ? 'bg-red-50 border-red-200 text-red-950' 
              : 'bg-gray-50 border-gray-200 text-gray-900'
          }`}>
            <div className="flex items-center space-x-3.5">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                result.overallScore > 10 
                  ? 'bg-emerald-600 text-white' 
                  : result.overallScore < -10 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-600 text-white'
              }`}>
                {result.overallScore > 10 ? <Smile className="w-6 h-6" /> : result.overallScore < -10 ? <Frown className="w-6 h-6" /> : <Meh className="w-6 h-6" />}
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider block opacity-70">Polarity Classification</span>
                <h3 className="text-xl font-black">{result.polarityLabel}</h3>
                <span className="text-xs opacity-80">{result.subjectivityLabel} ({result.subjectivityScore}% Subjectivity)</span>
              </div>
            </div>

            <div className="text-center shrink-0">
              <span className={`text-3xl font-black block ${
                result.overallScore > 0 ? 'text-emerald-700' : result.overallScore < 0 ? 'text-red-700' : 'text-gray-700'
              }`}>
                {result.overallScore > 0 ? `+${result.overallScore}` : result.overallScore}
              </span>
              <span className="text-[10px] font-bold uppercase text-gray-500">Valence Score (-100 to +100)</span>
            </div>
          </div>

          {/* Emotional Radar Bars */}
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-3">
            <h4 className="text-xs font-bold text-gray-800 flex items-center">
              <Heart className="w-3.5 h-3.5 mr-1 text-red-500" />
              Emotional Facets Spectrum
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Joy & Delight', val: result.emotionalBreakdown.joy, color: 'bg-emerald-500' },
                { label: 'Trust & Confidence', val: result.emotionalBreakdown.trust, color: 'bg-blue-500' },
                { label: 'Anticipation', val: result.emotionalBreakdown.anticipation, color: 'bg-indigo-500' },
                { label: 'Surprise', val: result.emotionalBreakdown.surprise, color: 'bg-purple-500' },
                { label: 'Anger & Frustration', val: result.emotionalBreakdown.anger, color: 'bg-red-500' },
                { label: 'Disappointment', val: result.emotionalBreakdown.sadness, color: 'bg-amber-500' },
                { label: 'Apprehension', val: result.emotionalBreakdown.fear, color: 'bg-stone-500' }
              ].map(f => (
                <div key={f.label} className="p-2.5 bg-white rounded-xl border border-gray-200">
                  <div className="flex justify-between text-[10px] font-bold text-gray-600 mb-1">
                    <span>{f.label}</span>
                    <span>{f.val}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                    <div className={`${f.color} h-full rounded-full`} style={{ width: `${Math.min(100, f.val)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tokens Highlight Cloud */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-200">
              <span className="text-xs font-bold text-emerald-900 block mb-2">
                Positive Lexical Tokens ({result.keyPositiveTokens.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {result.keyPositiveTokens.length > 0 ? (
                  result.keyPositiveTokens.map((t, i) => (
                    <span key={i} className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-md text-xs font-mono font-semibold">
                      +{t}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-gray-500 italic">No strong positive tokens detected</span>
                )}
              </div>
            </div>

            <div className="p-4 bg-red-50/50 rounded-xl border border-red-200">
              <span className="text-xs font-bold text-red-900 block mb-2">
                Negative Lexical Tokens ({result.keyNegativeTokens.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {result.keyNegativeTokens.length > 0 ? (
                  result.keyNegativeTokens.map((t, i) => (
                    <span key={i} className="px-2 py-0.5 bg-red-100 text-red-800 rounded-md text-xs font-mono font-semibold">
                      -{t}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-gray-500 italic">No strong negative tokens detected</span>
                )}
              </div>
            </div>
          </div>

          {/* Sentence by Sentence Breakdown */}
          {result.sentenceBreakdown.length > 0 && (
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
              <h4 className="text-xs font-bold text-gray-800">Sentence Sentiment Timeline</h4>
              <div className="space-y-1.5 max-h-48 overflow-y-auto">
                {result.sentenceBreakdown.map((s, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-gray-200 text-xs">
                    <span className="truncate max-w-[80%] text-gray-700 font-sans">{s.sentence}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      s.sentiment === 'Positive' ? 'bg-emerald-100 text-emerald-800' : s.sentiment === 'Negative' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {s.sentiment} ({s.score > 0 ? `+${s.score}` : s.score})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
