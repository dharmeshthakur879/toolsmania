import React, { useState } from 'react';
import { 
  User, CheckCircle, Sparkles, Copy, Check, 
  RefreshCw, ArrowRight, ShieldCheck, AlertCircle 
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { humanizeTextLocally, HumanizeResult } from '../../../utils/aiDeterministicUtils';

export const AiHumanizerView: React.FC<{ tool: ToolDefinition }> = ({ tool }) => {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<HumanizeResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [aiOutput, setAiOutput] = useState<string | null>(null);

  const handleHumanizeLocal = () => {
    if (!inputText.trim()) return;
    const res = humanizeTextLocally(inputText);
    setResult(res);
    setAiOutput(null);
  };

  const handleHumanizeWithGemini = async () => {
    if (!inputText.trim() || isAiProcessing) return;
    setIsAiProcessing(true);
    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Humanize the following AI-generated text. Completely remove robotic tropes, uniform sentence cadences, and formulaic transition words ("delve", "testament", "tapestry", "furthermore", "moreover"). Inject varied sentence lengths (burstiness), natural conversational rhythm, active voice, and authentic human pacing while preserving all core facts:\n\n${inputText}`,
          systemInstruction: 'You are a master human editor specializing in natural prose, varied syntactic cadences, and eliminating AI artifacts.',
          temperature: 0.8
        })
      });
      const data = await res.json();
      if (data.result) {
        setAiOutput(data.result);
        const localStats = humanizeTextLocally(inputText);
        setResult(localStats);
      }
    } catch (err) {
      console.error('Humanizer AI error:', err);
      handleHumanizeLocal();
    } finally {
      setIsAiProcessing(false);
    }
  };

  const activeText = aiOutput || (result ? result.humanizedText : '');

  const handleCopy = () => {
    if (!activeText) return;
    navigator.clipboard.writeText(activeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSample = () => {
    const sample = `In today's fast-paced digital ecosystem, artificial intelligence plays a pivotal role in streamlining operational workflows. Furthermore, organizations must delve into modern data frameworks to ensure seamless integration. It is crucial to remember that this technological tapestry represents a testament to innovation and long-term sustainability. Moreover, understanding these nuances sheds light on future paradigms.`;
    setInputText(sample);
  };

  return (
    <div id="ai-humanizer-tool" className="w-full bg-white rounded-2xl border border-gray-200 p-6 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-gray-900 flex items-center">
            <User className="w-4 h-4 mr-1.5 text-blue-600" />
            AI Text Humanizer & Cadence Polisher
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Strips overused AI buzzwords, balances sentence length burstiness, and restores natural human conversational cadence.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSample}
          className="text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
        >
          Load Robotic Sample
        </button>
      </div>

      {/* Input */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
          Robotic AI Draft to Humanize
        </label>
        <textarea
          rows={6}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Paste AI-generated text to remove cliches and vary sentence cadence..."
          className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white font-sans leading-relaxed"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-end gap-3">
        <button
          type="button"
          onClick={handleHumanizeLocal}
          disabled={!inputText.trim()}
          className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 disabled:opacity-40 text-gray-800 font-bold text-xs rounded-xl transition-colors flex items-center space-x-2"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Deterministic Cliche Stripper</span>
        </button>

        <button
          type="button"
          onClick={handleHumanizeWithGemini}
          disabled={!inputText.trim() || isAiProcessing}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center space-x-2"
        >
          {isAiProcessing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          <span>{isAiProcessing ? 'Humanizing with Gemini...' : 'Humanize with Gemini AI'}</span>
        </button>
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-6 pt-4 border-t border-gray-100 animate-in fade-in duration-300">
          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200">
              <span className="text-[11px] font-bold uppercase text-gray-500 block">Original AI Score</span>
              <span className="text-lg font-black text-amber-600 mt-1 block">{result.originalAiScore}%</span>
            </div>
            <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200">
              <span className="text-[11px] font-bold uppercase text-gray-500 block">Polished AI Score</span>
              <span className="text-lg font-black text-emerald-600 mt-1 block">{result.humanizedAiScore}%</span>
            </div>
            <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200">
              <span className="text-[11px] font-bold uppercase text-gray-500 block">Transformations</span>
              <span className="text-lg font-black text-blue-600 mt-1 block">{result.transformationsCount}</span>
            </div>
            <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200">
              <span className="text-[11px] font-bold uppercase text-gray-500 block">Mode Used</span>
              <span className="text-xs font-bold text-gray-800 mt-1 block">
                {aiOutput ? 'Gemini 3.7 Flash' : 'Deterministic Engine'}
              </span>
            </div>
          </div>

          {/* Polished Output Box */}
          <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center">
                <CheckCircle className="w-4 h-4 mr-1 text-emerald-600" />
                Humanized & Polished Result
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center space-x-1 shadow-xs"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied!' : 'Copy Humanized Text'}</span>
              </button>
            </div>

            <div className="p-4 bg-white rounded-xl border border-emerald-200 text-xs text-gray-900 font-sans leading-relaxed whitespace-pre-wrap">
              {activeText}
            </div>
          </div>

          {/* Transformations List */}
          {result.transformationsMade.length > 0 && (
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
              <h4 className="text-xs font-bold text-gray-800">Transformations & Replacements Made</h4>
              <div className="space-y-1.5 max-h-40 overflow-y-auto">
                {result.transformationsMade.map((t, idx) => (
                  <div key={idx} className="p-2 bg-white rounded border border-gray-200 text-xs flex items-center justify-between">
                    <span className="font-mono text-amber-800">{t.original}</span>
                    <ArrowRight className="w-3 h-3 text-gray-400 mx-2" />
                    <span className="font-mono text-emerald-700 font-bold">{t.replacedWith || '(Removed)'}</span>
                    <span className="text-[10px] text-gray-400 ml-auto">{t.reason}</span>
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
