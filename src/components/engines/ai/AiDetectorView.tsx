import React, { useState } from 'react';
import { 
  Shield, AlertTriangle, CheckCircle, HelpCircle, Copy, Check, 
  BarChart2, RefreshCw, Layers, FileText, ArrowRight
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { detectAiStylometry, AiDetectionResult } from '../../../utils/aiDeterministicUtils';

export const AiDetectorView: React.FC<{ tool: ToolDefinition }> = ({ tool }) => {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<AiDetectionResult | null>(null);
  const [copied, setCopied] = useState(false);

  const handleAnalyze = () => {
    if (!inputText.trim()) return;
    const res = detectAiStylometry(inputText);
    setResult(res);
  };

  const handleSample = () => {
    const sample = `In today's fast-paced digital ecosystem, artificial intelligence plays a pivotal role in streamlining operational workflows. Furthermore, organizations must delve into modern data frameworks to ensure seamless integration. It is crucial to remember that this technological tapestry represents a testament to innovation and long-term sustainability. Moreover, understanding these nuances sheds light on future paradigms.`;
    setInputText(sample);
  };

  return (
    <div id="ai-detector-tool" className="w-full bg-white rounded-2xl border border-gray-200 p-6 shadow-xs space-y-6">
      {/* Header & Quick Action */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-gray-900 flex items-center">
            <Shield className="w-4 h-4 mr-1.5 text-blue-600" />
            Linguistic Stylometry & AI Perplexity Analyzer
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Calculates sentence burstiness, Type-Token Ratio (TTR), N-gram repetition entropy, and identifies formulaic AI markers.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSample}
          className="text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
        >
          Load AI Sample
        </button>
      </div>

      {/* Textarea Input */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
          Source Text to Analyze (Minimum 25 words recommended)
        </label>
        <textarea
          rows={6}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Paste essays, articles, or generated copy to check for AI vs Human authorship characteristics..."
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
          <BarChart2 className="w-4 h-4" />
          <span>Analyze Stylometry & Markers</span>
        </button>
      </div>

      {/* Results Section */}
      {result && (
        <div className="space-y-6 pt-4 border-t border-gray-100 animate-in fade-in duration-300">
          {/* Main Verdict Gauge */}
          <div className={`p-5 rounded-2xl border flex flex-col md:flex-row items-center justify-between gap-4 ${
            result.classificationVerdict === 'High AI Probability'
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : result.classificationVerdict === 'Mixed / Edited'
              ? 'bg-blue-50 border-blue-200 text-blue-900'
              : 'bg-emerald-50 border-emerald-200 text-emerald-900'
          }`}>
            <div className="flex items-center space-x-3.5">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                result.classificationVerdict === 'High AI Probability' ? 'bg-amber-500 text-white' : 'bg-emerald-600 text-white'
              }`}>
                {result.classificationVerdict === 'High AI Probability' ? <AlertTriangle className="w-6 h-6" /> : <CheckCircle className="w-6 h-6" />}
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider block opacity-75">Classification Verdict</span>
                <h3 className="text-lg font-extrabold">{result.classificationVerdict}</h3>
                <p className="text-xs mt-0.5 max-w-xl opacity-90">{result.explanation}</p>
              </div>
            </div>

            <div className="flex items-center space-x-6 text-center shrink-0">
              <div>
                <span className="text-2xl font-black text-amber-700 block">{result.aiProbabilityPercentage}%</span>
                <span className="text-[10px] font-bold uppercase text-gray-500">AI Probability</span>
              </div>
              <div className="w-px h-8 bg-gray-300" />
              <div>
                <span className="text-2xl font-black text-emerald-700 block">{result.humanProbabilityPercentage}%</span>
                <span className="text-[10px] font-bold uppercase text-gray-500">Human Cadence</span>
              </div>
            </div>
          </div>

          {/* Core Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200">
              <span className="text-[11px] font-bold uppercase text-gray-500 block">Burstiness Score</span>
              <span className="text-lg font-black text-gray-900 mt-1 block">{result.metrics.burstinessScore}%</span>
              <span className="text-[10px] text-gray-500">Sentence length variance</span>
            </div>

            <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200">
              <span className="text-[11px] font-bold uppercase text-gray-500 block">Lexical Diversity (TTR)</span>
              <span className="text-lg font-black text-gray-900 mt-1 block">{result.metrics.lexicalDiversityTTR}%</span>
              <span className="text-[10px] text-gray-500">Unique vs total word ratio</span>
            </div>

            <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200">
              <span className="text-[11px] font-bold uppercase text-gray-500 block">Avg Sentence Length</span>
              <span className="text-lg font-black text-gray-900 mt-1 block">{result.metrics.averageSentenceLength}</span>
              <span className="text-[10px] text-gray-500">Words per sentence</span>
            </div>

            <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200">
              <span className="text-[11px] font-bold uppercase text-gray-500 block">AI Marker Matches</span>
              <span className="text-lg font-black text-amber-600 mt-1 block">{result.metrics.aiMarkerMatchesCount}</span>
              <span className="text-[10px] text-gray-500">Overused AI transition words</span>
            </div>
          </div>

          {/* Detected AI Marker Phrases */}
          {result.detectedAiMarkers.length > 0 && (
            <div className="p-4 bg-amber-50/60 rounded-xl border border-amber-200">
              <h4 className="text-xs font-bold text-amber-900 mb-2 flex items-center">
                <AlertTriangle className="w-3.5 h-3.5 mr-1 text-amber-600" />
                Detected Formulaic AI Marker Phrases ({result.detectedAiMarkers.length})
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.detectedAiMarkers.map((marker, i) => (
                  <span key={i} className="px-2.5 py-1 bg-amber-100 border border-amber-300 text-amber-900 rounded-lg text-xs font-mono font-semibold">
                    "{marker}"
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Sentence Length Heatmap */}
          {result.sentenceVarianceMap.length > 0 && (
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
              <h4 className="text-xs font-bold text-gray-800 flex items-center justify-between">
                <span>Sentence Cadence & Uniformity Breakdown</span>
                <span className="text-[10px] text-gray-500 font-normal">Uniform lengths = typical AI signature</span>
              </h4>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {result.sentenceVarianceMap.map((s, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 bg-white rounded-lg border border-gray-200 text-xs">
                    <span className="truncate max-w-[80%] text-gray-700 font-sans">{s.sentence}</span>
                    <div className="flex items-center space-x-2 shrink-0">
                      <span className="text-[11px] font-mono font-bold text-gray-500">{s.wordCount} words</span>
                      {s.isUniform && (
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-100 text-amber-800">Uniform</span>
                      )}
                    </div>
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
