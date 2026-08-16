import React, { useState } from 'react';
import { 
  Layers, Search, CheckCircle, Tag, BarChart2, 
  HelpCircle, Copy, Check, Sparkles 
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { classifyText, TextClassificationResult } from '../../../utils/aiDeterministicUtils';

export const AiClassifierView: React.FC<{ tool: ToolDefinition }> = ({ tool }) => {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<TextClassificationResult | null>(null);

  const handleClassify = () => {
    if (!inputText.trim()) return;
    const res = classifyText(inputText);
    setResult(res);
  };

  const handleSample = (domain: 'tech' | 'ecommerce' | 'medical') => {
    if (domain === 'tech') {
      setInputText("Deploying a containerized microservices architecture with Kubernetes clusters and Docker containers improves server latency, API reliability, and scalable database performance for modern cloud computing infrastructure.");
    } else if (domain === 'ecommerce') {
      setInputText("Looking for the best discount price on wireless noise cancelling headphones with free shipping, coupon codes, and 30-day refund policy to buy online today.");
    } else {
      setInputText("Clinical trial results showed significant symptom reduction among patients receiving antibody therapy compared to standard clinical diagnosis and hospital medication protocols.");
    }
  };

  return (
    <div id="ai-classifier-tool" className="w-full bg-white rounded-2xl border border-gray-200 p-6 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-gray-900 flex items-center">
            <Layers className="w-4 h-4 mr-1.5 text-blue-600" />
            Taxonomy & Search Intent Classifier
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Classifies text across 8 domain categories and detects search intent (Informational, Commercial, Transactional).
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => handleSample('tech')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-2 py-1 rounded-lg"
          >
            Tech Sample
          </button>
          <button
            type="button"
            onClick={() => handleSample('ecommerce')}
            className="text-xs font-semibold text-emerald-600 hover:text-emerald-800 bg-emerald-50 px-2 py-1 rounded-lg"
          >
            Commercial Sample
          </button>
        </div>
      </div>

      {/* Input */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
          Text / Query to Classify
        </label>
        <textarea
          rows={5}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Paste article, customer ticket, query, or statement..."
          className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white font-sans leading-relaxed"
        />
      </div>

      {/* Action */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleClassify}
          disabled={!inputText.trim()}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center space-x-2"
        >
          <Layers className="w-4 h-4" />
          <span>Classify Text & Intent</span>
        </button>
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-6 pt-4 border-t border-gray-100 animate-in fade-in duration-300">
          {/* Main Category Banner */}
          <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                <Tag className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-800 block">Primary Domain Taxonomy</span>
                <h3 className="text-xl font-black text-gray-900">{result.primaryCategory}</h3>
                <span className="text-xs text-gray-600">{result.confidencePercentage}% classification confidence</span>
              </div>
            </div>

            <div className="text-center sm:text-right shrink-0">
              <span className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-bold uppercase tracking-wider">
                {result.intentClassification.intent} Intent
              </span>
              <span className="block text-[11px] text-gray-500 mt-1">{result.intentClassification.rationale}</span>
            </div>
          </div>

          {/* Taxonomy Distribution Breakdown */}
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
            <h4 className="text-xs font-bold text-gray-800">Category Taxonomy Distribution</h4>
            <div className="space-y-2">
              {result.secondaryCategories.map((c) => (
                <div key={c.category} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-gray-700">
                    <span>{c.category}</span>
                    <span>{c.confidence}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${c.confidence > 50 ? 'bg-blue-600' : 'bg-blue-300'}`}
                      style={{ width: `${c.confidence}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Matched Domain Keywords */}
          {result.matchedKeywords.length > 0 && (
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
              <span className="text-xs font-bold text-gray-800 block mb-2">
                Matched Domain Topic Keywords ({result.matchedKeywords.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {result.matchedKeywords.map((kw, i) => (
                  <span key={i} className="px-2.5 py-1 bg-white border border-gray-200 text-gray-800 rounded-md text-xs font-mono font-medium">
                    #{kw}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
