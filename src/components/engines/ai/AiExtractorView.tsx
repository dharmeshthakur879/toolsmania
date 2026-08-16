import React, { useState } from 'react';
import { 
  Hash, Mail, Link, Phone, DollarSign, Calendar, 
  Copy, Check, FileText, Download, Sparkles, Filter 
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { extractEntities, ExtractedEntitiesResult } from '../../../utils/aiDeterministicUtils';

export const AiExtractorView: React.FC<{ tool: ToolDefinition }> = ({ tool }) => {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<ExtractedEntitiesResult | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleExtract = () => {
    if (!inputText.trim()) return;
    const res = extractEntities(inputText);
    setResult(res);
  };

  const handleCopyCategory = (items: string[], key: string) => {
    if (!items.length) return;
    navigator.clipboard.writeText(items.join('\n'));
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSample = () => {
    const sample = `Contact our executive team at contact@toolsmania.io or press@globaltech.com. For urgent support, call +1 (800) 555-0199 or (555) 234-5678. Visit our portal at https://toolsmania.io/docs or check out https://github.com/toolsmania/suite.
Pricing plans start at $29/mo or €249/yr with enterprise discounts up to £1,500. Event scheduled on 2026-09-15 and Q4 review on October 24, 2026. Join the discussion with #TechInnovation #AI #FullStack #WebDevelopment.`;
    setInputText(sample);
  };

  return (
    <div id="ai-extractor-tool" className="w-full bg-white rounded-2xl border border-gray-200 p-6 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-gray-900 flex items-center">
            <Hash className="w-4 h-4 mr-1.5 text-blue-600" />
            AI Entity, Contact & Token Extractor
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Extracts emails, URLs, phone numbers, currencies, dates, hashtags, named entities, and keyword frequencies.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSample}
          className="text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
        >
          Load Data Sample
        </button>
      </div>

      {/* Input Textarea */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
          Raw Text / Scraped Content / Document Body
        </label>
        <textarea
          rows={6}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Paste raw unformatted text containing emails, links, prices, dates, or contact info..."
          className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white font-sans leading-relaxed"
        />
      </div>

      {/* Execute Button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleExtract}
          disabled={!inputText.trim()}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center space-x-2"
        >
          <Filter className="w-4 h-4" />
          <span>Extract All Entities</span>
        </button>
      </div>

      {/* Results Cards */}
      {result && (
        <div className="space-y-6 pt-4 border-t border-gray-100 animate-in fade-in duration-300">
          {/* Quick Summary Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Emails Found', count: result.emails.length, icon: Mail, key: 'emails', data: result.emails },
              { label: 'URLs & Links', count: result.urls.length, icon: Link, key: 'urls', data: result.urls },
              { label: 'Phone Numbers', count: result.phoneNumbers.length, icon: Phone, key: 'phones', data: result.phoneNumbers },
              { label: 'Currencies / Prices', count: result.currencies.length, icon: DollarSign, key: 'currency', data: result.currencies },
              { label: 'Hashtags', count: result.hashtags.length, icon: Hash, key: 'hashtags', data: result.hashtags },
              { label: 'Dates Mentioned', count: result.dates.length, icon: Calendar, key: 'dates', data: result.dates },
              { label: 'Named Entities', count: result.capitalizedEntities.length, icon: Sparkles, key: 'entities', data: result.capitalizedEntities },
              { label: 'Top Keywords', count: result.topKeywords.length, icon: FileText, key: 'keywords', data: result.topKeywords.map(k => `${k.word} (${k.count})`) }
            ].map((cat) => {
              const Icon = cat.icon;
              return (
                <div key={cat.key} className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <Icon className="w-4 h-4 text-blue-600" />
                      <span className="text-lg font-black text-gray-900">{cat.count}</span>
                    </div>
                    <span className="text-xs font-bold text-gray-700 mt-1 block">{cat.label}</span>
                  </div>

                  {cat.count > 0 && (
                    <button
                      type="button"
                      onClick={() => handleCopyCategory(cat.data, cat.key)}
                      className="mt-2 text-[11px] font-semibold text-blue-600 hover:text-blue-800 flex items-center justify-center space-x-1 py-1 bg-white rounded border border-gray-200"
                    >
                      {copiedKey === cat.key ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span className="text-emerald-700">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy List</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Detailed Lists */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Emails & Links */}
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
              <h4 className="text-xs font-bold text-gray-800 flex items-center justify-between">
                <span>Emails & URLs</span>
                <span className="text-[10px] text-gray-500">{result.emails.length + result.urls.length} items</span>
              </h4>
              <div className="space-y-1.5 max-h-48 overflow-y-auto">
                {result.emails.map((e, i) => (
                  <div key={`em-${i}`} className="p-2 bg-white rounded border border-gray-200 text-xs font-mono text-blue-700 flex items-center justify-between">
                    <span className="truncate">{e}</span>
                    <span className="text-[9px] px-1.5 py-0.5 bg-blue-100 text-blue-800 rounded font-bold">Email</span>
                  </div>
                ))}
                {result.urls.map((u, i) => (
                  <div key={`url-${i}`} className="p-2 bg-white rounded border border-gray-200 text-xs font-mono text-emerald-700 flex items-center justify-between">
                    <span className="truncate">{u}</span>
                    <span className="text-[9px] px-1.5 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold">URL</span>
                  </div>
                ))}
                {result.emails.length === 0 && result.urls.length === 0 && (
                  <div className="p-4 text-center text-xs text-gray-400">No emails or URLs detected</div>
                )}
              </div>
            </div>

            {/* Currencies, Dates & Entities */}
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
              <h4 className="text-xs font-bold text-gray-800 flex items-center justify-between">
                <span>Named Entities & Mentions</span>
                <span className="text-[10px] text-gray-500">{result.capitalizedEntities.length} entities</span>
              </h4>
              <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto p-1">
                {result.capitalizedEntities.map((ent, i) => (
                  <span key={i} className="px-2.5 py-1 bg-white border border-gray-200 text-gray-800 rounded-md text-xs font-medium">
                    {ent}
                  </span>
                ))}
                {result.capitalizedEntities.length === 0 && (
                  <div className="p-4 text-center text-xs text-gray-400 w-full">No named entities detected</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
