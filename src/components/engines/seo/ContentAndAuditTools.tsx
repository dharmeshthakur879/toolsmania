import React, { useState, useMemo } from 'react';
import { 
  Copy, Check, Search, AlertCircle, CheckCircle2, AlertTriangle, 
  BarChart2, FileText, Sparkles, HelpCircle, Layers, Award,
  ShieldCheck, RefreshCw, List, AlignLeft, ExternalLink, ArrowRight,
  Globe, Loader2
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { 
  calculateNGrams, 
  analyzeReadability, 
  parseHeadings, 
  performFullSeoAudit,
  calculateTextSimilarity,
  analyzeEeatSignals,
  analyzeAiSearchReadiness
} from '../../../utils/seoUtils';

interface ContentAndAuditToolsProps {
  tool: ToolDefinition;
}

export const ContentAndAuditTools: React.FC<ContentAndAuditToolsProps> = ({ tool }) => {
  const [copied, setCopied] = useState<string | null>(null);

  // SEO Audit inputs
  const [auditMode, setAuditMode] = useState<'html' | 'url'>('url');
  const [auditUrl, setAuditUrl] = useState('https://toolsmania.com/blog/seo-tools-guide');
  const [isFetchingUrl, setIsFetchingUrl] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [fetchMeta, setFetchMeta] = useState<{ status?: number; responseTimeMs?: number; url?: string } | null>(null);
  const [auditHtml, setAuditHtml] = useState(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>10 Best Free SEO Tools for 2026 [Expert Tested & Ranked]</title>
  <meta name="description" content="Discover the best free SEO tools in 2026 to boost keyword research, meta tag generation, and on-page technical optimization. Complete step-by-step guide.">
  <link rel="canonical" href="https://toolsmania.com/blog/seo-tools-guide">
  <meta property="og:title" content="10 Best Free SEO Tools for 2026">
  <meta property="og:image" content="https://toolsmania.com/og-banner.png">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "10 Best Free SEO Tools for 2026",
    "author": { "@type": "Person", "name": "Jane Doe" }
  }
  </script>
</head>
<body>
  <h1>10 Best Free SEO Tools for Small Businesses in 2026</h1>
  <p>Search engine optimization in 2026 requires understanding user search intent, performing thorough keyword research, and ensuring your site has impeccable technical health. In our hands-on testing of over 45 free SEO utilities, we evaluated indexability, schema validation speed, and readability insights.</p>
  
  <h2>1. Meta Tag and SERP Simulators</h2>
  <p>Title tags remain one of the strongest on-page ranking signals. Ensuring your page titles stay under 60 characters prevents truncation on Google SERPs. Furthermore, meta descriptions should provide clear value propositions to maximize organic click-through rates.</p>
  <img src="https://toolsmania.com/serp-preview.png" alt="Google SERP Snippet Preview Tool Screenshot" />

  <h2>2. Keyword Density and Content Readability</h2>
  <p>Over-optimizing content with unnatural keyword stuffing will trigger Google Helpful Content and spam algorithm penalties. Maintain a natural keyword density between 1.0% and 2.5%, and aim for a Flesch Reading Ease score of 60 or higher.</p>
  
  <h2>3. Technical Schema and XML Sitemaps</h2>
  <p>Structured data allows search engines to generate rich snippets such as FAQ accordions, product review stars, and breadcrumbs. According to industry studies, rich results can increase organic search CTR by up to 30%.</p>
</body>
</html>`);

  // Keyword density inputs
  const [densityText, setDensityText] = useState(`Search engine optimization requires understanding search intent, building high authority backlinks, and publishing comprehensive content pillars. When optimizing your website for Google search, focus on high-quality keyword research and technical SEO health. Free SEO tools help marketers analyze keyword density, audit HTML headings, and generate schema markup without expensive software subscriptions.`);
  const [densityNgram, setDensityNgram] = useState<1 | 2 | 3>(1);
  const [excludeStopWords, setExcludeStopWords] = useState(true);

  // Heading analyzer inputs
  const [headingInput, setHeadingInput] = useState(`<h1>Complete Guide to On-Page SEO in 2026</h1>
<p>Introductory paragraph explaining the fundamentals of search rankings...</p>

<h2>1. Keyword Research & Search Intent</h2>
<p>Detailed analysis of commercial and informational intent...</p>
<h3>Long-Tail Keyword Strategies</h3>
<p>How to target zero-volume queries...</p>
<h3>Competitor Gap Analysis</h3>
<p>Finding keyword opportunities your competitors miss...</p>

<h2>2. Technical Site Architecture</h2>
<p>Ensuring crawlability and fast page speeds...</p>
<h3>XML Sitemaps and Robots.txt</h3>
<p>Setting proper crawler directives...</p>
<h3>Internal Link Distribution</h3>
<p>Building strong topical clusters...</p>

<h2>3. Structured Data & Schema.org</h2>
<p>Implementing JSON-LD for rich snippets in SERP results...</p>`);

  // Readability analyzer inputs
  const [readabilityInput, setReadabilityInput] = useState(`Search engine optimization has evolved significantly over the past several years. Today, Google's ranking algorithms prioritize helpful, people-first content that directly satisfies search intent. 

To improve your organic visibility, you must produce clear, accessible writing that audiences can understand quickly. In addition, using concise sentences, active voice, and descriptive subheadings keeps readers engaged on your page for longer durations. 

Furthermore, structured formatting such as bulleted lists, summary tables, and definition callouts helps both human readers and AI search engines extract key factual takeaways effortlessly.`);

  // Text overlap / similarity inputs
  const [textA, setTextA] = useState(`Search engine optimization requires understanding user search intent, performing thorough keyword research, and ensuring your site has strong technical health. When optimizing for Google, avoid keyword stuffing and build clean internal link structures.`);
  const [textB, setTextB] = useState(`To rank well in search engines, you must understand search intent, conduct comprehensive keyword research, and maintain good technical website health. When optimizing for search, avoid keyword stuffing and develop solid internal linking.`);

  // Internal link suggestions inputs
  const [articleDraft, setArticleDraft] = useState(`When building a digital marketing strategy, mastering search engine optimization is essential for driving organic traffic. You should also create an XML sitemap to help search engine crawlers index all your priority URLs. Furthermore, writing compelling meta descriptions will dramatically increase your search click-through rates on Google.`);
  const [siteIndexEntries, setSiteIndexEntries] = useState(`https://toolsmania.com/seo-tools, search engine optimization
https://toolsmania.com/sitemap-generator, XML sitemap
https://toolsmania.com/meta-description, meta descriptions
https://toolsmania.com/keyword-research, keyword research`);

  // E-E-A-T Signal inputs
  const [eeatText, setEeatText] = useState(`In our hands-on testing of over 45 free SEO tools over a three-month period, our editorial team evaluated each platform for calculation accuracy, schema validation compliance, and server response times. 

According to data published by search engine research studies, websites implementing structured JSON-LD data observed a 28% higher CTR in Google SERPs.

This guide was written by Jane Doe, a certified digital marketing specialist with 10 years of SEO experience, and fact-checked by our technical review board. For inquiries, view our editorial policy and contact our editorial office.`);
  const [isYmylTopic, setIsYmylTopic] = useState(false);

  // AI Search Readiness inputs
  const [geoInputText, setGeoInputText] = useState(`What is Schema Markup? Schema markup is code written in JSON-LD format that search engines use to understand page content and display rich snippets in search results.

In 2026, pages utilizing structured data achieved an average organic CTR increase of 30% across 5,000 analyzed e-commerce websites.

Key benefits of schema markup include:
- Enhanced SERP visibility with review stars and FAQ accordions.
- Direct-answer indexing in Google AI Overviews and Search Generative Experience.
- Improved entity association within knowledge graphs.`);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleFetchLiveUrl = async () => {
    if (!auditUrl.trim()) return;
    setIsFetchingUrl(true);
    setFetchError(null);
    try {
      const response = await fetch('/api/seo/fetch-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: auditUrl.trim() }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to fetch webpage source.');
      }
      setAuditHtml(data.html || '');
      setFetchMeta({
        status: data.status,
        responseTimeMs: data.responseTimeMs,
        url: data.url,
      });
    } catch (err: any) {
      console.error('Fetch error:', err);
      setFetchError(err.message || 'Could not fetch target URL. You can paste raw HTML source code below.');
    } finally {
      setIsFetchingUrl(false);
    }
  };

  // 1. Full SEO Audit Calculation
  const auditResult = useMemo(() => {
    return performFullSeoAudit(auditHtml, auditUrl);
  }, [auditHtml, auditUrl]);

  // 2. Keyword Density Calculation
  const densityResult = useMemo(() => {
    return calculateNGrams(densityText, densityNgram, excludeStopWords);
  }, [densityText, densityNgram, excludeStopWords]);

  // 3. Heading Analysis Calculation
  const headingResult = useMemo(() => {
    return parseHeadings(headingInput);
  }, [headingInput]);

  // 4. Readability Metrics Calculation
  const readabilityResult = useMemo(() => {
    return analyzeReadability(readabilityInput);
  }, [readabilityInput]);

  // 5. Text Overlap Similarity Calculation
  const similarityResult = useMemo(() => {
    return calculateTextSimilarity(textA, textB);
  }, [textA, textB]);

  // 6. Internal Link Suggestions
  const internalLinkSuggestions = useMemo(() => {
    const lines = siteIndexEntries.split('\n').filter(l => l.includes(','));
    const suggestions: { url: string; topic: string; matchesFound: number; snippet: string }[] = [];

    const lowerDraft = articleDraft.toLowerCase();

    lines.forEach(line => {
      const [url, topic] = line.split(',').map(s => s.trim());
      if (!url || !topic) return;

      const topicLower = topic.toLowerCase();
      const matchIndex = lowerDraft.indexOf(topicLower);
      if (matchIndex !== -1) {
        // extract snippet
        const start = Math.max(0, matchIndex - 30);
        const end = Math.min(articleDraft.length, matchIndex + topic.length + 30);
        const snippet = '...' + articleDraft.slice(start, end) + '...';
        suggestions.push({
          url,
          topic,
          matchesFound: 1,
          snippet
        });
      }
    });

    return suggestions;
  }, [articleDraft, siteIndexEntries]);

  // 7. E-E-A-T Signals Calculation
  const eeatResult = useMemo(() => {
    return analyzeEeatSignals(eeatText, isYmylTopic);
  }, [eeatText, isYmylTopic]);

  // 8. AI Search Readiness Calculation
  const geoResult = useMemo(() => {
    return analyzeAiSearchReadiness(geoInputText);
  }, [geoInputText]);

  return (
    <div className="space-y-6">
      {/* 1. SEO AUDIT TOOL */}
      {tool.id === 'seo-audit-tool' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Comprehensive On-Page SEO Audit Tool</h2>
              <p className="text-xs text-[#3D5A80]">Performs 25+ automated checks on Meta tags, Headings, Images, Links, and Structured Data.</p>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                auditResult.score >= 80 ? 'bg-emerald-50 text-emerald-800 border-emerald-300' :
                auditResult.score >= 60 ? 'bg-amber-50 text-amber-800 border-amber-300' :
                'bg-red-50 text-red-800 border-red-300'
              }`}>
                SEO Health Score: {auditResult.score} / 100
              </span>
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center space-x-2 bg-[#FAF7F2] p-1 rounded-xl border border-[#CDE1F2] w-fit">
            <button
              type="button"
              onClick={() => setAuditMode('url')}
              className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-colors ${
                auditMode === 'url' ? 'bg-[#1B3A6B] text-white' : 'text-[#3D5A80] hover:text-[#1B3A6B]'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Live URL Audit</span>
            </button>
            <button
              type="button"
              onClick={() => setAuditMode('html')}
              className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-colors ${
                auditMode === 'html' ? 'bg-[#1B3A6B] text-white' : 'text-[#3D5A80] hover:text-[#1B3A6B]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>HTML Source Code</span>
            </button>
          </div>

          <div className="space-y-4">
            {auditMode === 'url' ? (
              <div className="space-y-3">
                <label className="block text-xs font-bold text-[#0D1B2A]">Target Webpage URL to Fetch & Audit</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="url"
                    value={auditUrl}
                    onChange={(e) => setAuditUrl(e.target.value)}
                    placeholder="https://example.com/blog/article"
                    className="flex-1 px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
                  />
                  <button
                    type="button"
                    onClick={handleFetchLiveUrl}
                    disabled={isFetchingUrl || !auditUrl.trim()}
                    className="px-4 py-2 bg-[#1B3A6B] text-white rounded-xl text-xs font-bold hover:bg-[#0D1B2A] disabled:opacity-50 transition-colors flex items-center justify-center space-x-2 shrink-0"
                  >
                    {isFetchingUrl ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Fetching Source...</span>
                      </>
                    ) : (
                      <>
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Fetch & Audit URL</span>
                      </>
                    )}
                  </button>
                </div>

                {fetchError && (
                  <div className="p-3 bg-red-50 text-red-800 rounded-xl border border-red-200 text-xs flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>{fetchError}</span>
                  </div>
                )}

                {fetchMeta && (
                  <div className="p-2.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] flex items-center justify-between text-xs text-[#3D5A80]">
                    <span>Status: <strong className="text-emerald-700 font-mono">{fetchMeta.status} OK</strong></span>
                    <span>Response Time: <strong className="text-[#1B3A6B] font-mono">{fetchMeta.responseTimeMs} ms</strong></span>
                    <span className="truncate max-w-xs font-mono text-[11px]">{fetchMeta.url}</span>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Webpage HTML Source Code to Audit</label>
                <textarea
                  rows={7}
                  value={auditHtml}
                  onChange={(e) => setAuditHtml(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono text-[#0D1B2A]"
                />
              </div>
            )}

            {/* Audit Summary Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-center">
                <span className="text-xs text-[#6B8CAE] block">Passed Checks</span>
                <span className="text-lg font-bold text-emerald-700">{auditResult.passedCount}</span>
              </div>
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-center">
                <span className="text-xs text-[#6B8CAE] block">Warnings</span>
                <span className="text-lg font-bold text-amber-600">{auditResult.warningCount}</span>
              </div>
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-center">
                <span className="text-xs text-[#6B8CAE] block">Critical Errors</span>
                <span className="text-lg font-bold text-red-600">{auditResult.errorCount}</span>
              </div>
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-center">
                <span className="text-xs text-[#6B8CAE] block">Word Count</span>
                <span className="text-lg font-bold text-[#1B3A6B]">{auditResult.metadata.wordCount}</span>
              </div>
            </div>

            {/* Detailed Checks Breakdown */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-[#0D1B2A] uppercase tracking-wider">Detailed Audit Checklist</h3>
              <div className="space-y-2">
                {auditResult.checks.map((c, idx) => (
                  <div key={idx} className="p-3 bg-white rounded-xl border border-[#CDE1F2] flex items-start justify-between gap-3">
                    <div className="flex items-start space-x-3">
                      {c.status === 'passed' && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                      {c.status === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />}
                      {c.status === 'error' && <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />}
                      <div className="space-y-0.5">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-bold text-[#0D1B2A]">{c.name}</span>
                          <span className="text-[10px] font-bold px-1.5 py-0.2 bg-[#E8F1FA] text-[#1B3A6B] rounded">{c.category}</span>
                        </div>
                        <p className="text-xs text-[#3D5A80]">{c.message}</p>
                        {c.status !== 'passed' && (
                          <p className="text-[11px] text-[#1B3A6B] font-semibold">💡 Recommendation: {c.recommendation}</p>
                        )}
                      </div>
                    </div>
                    {c.value && (
                      <span className="text-[11px] font-mono text-[#6B8CAE] bg-[#FAF7F2] px-2 py-1 rounded border border-[#CDE1F2] shrink-0">
                        {c.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. KEYWORD DENSITY CHECKER */}
      {tool.id === 'keyword-density-checker' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Keyword Density & N-Gram Analyzer</h2>
              <p className="text-xs text-[#3D5A80]">Calculate exact 1-word, 2-word, and 3-word phrase frequencies to avoid keyword stuffing.</p>
            </div>
            <span className="px-3 py-1 bg-[#E8F1FA] text-[#1B3A6B] rounded-full text-xs font-bold border border-[#CDE1F2]">
              Ideal Density: 1.0% – 2.5%
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Article or Webpage Text</label>
              <textarea
                rows={6}
                value={densityText}
                onChange={(e) => setDensityText(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-[#0D1B2A]">Phrase Length:</span>
                <button
                  type="button"
                  onClick={() => setDensityNgram(1)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                    densityNgram === 1 ? 'bg-[#1B3A6B] text-white' : 'bg-white text-[#3D5A80] border border-[#CDE1F2]'
                  }`}
                >
                  1-Word
                </button>
                <button
                  type="button"
                  onClick={() => setDensityNgram(2)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                    densityNgram === 2 ? 'bg-[#1B3A6B] text-white' : 'bg-white text-[#3D5A80] border border-[#CDE1F2]'
                  }`}
                >
                  2-Word (Bigrams)
                </button>
                <button
                  type="button"
                  onClick={() => setDensityNgram(3)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                    densityNgram === 3 ? 'bg-[#1B3A6B] text-white' : 'bg-white text-[#3D5A80] border border-[#CDE1F2]'
                  }`}
                >
                  3-Word (Trigrams)
                </button>
              </div>

              <label className="flex items-center space-x-2 cursor-pointer text-xs font-bold text-[#0D1B2A]">
                <input
                  type="checkbox"
                  checked={excludeStopWords}
                  onChange={(e) => setExcludeStopWords(e.target.checked)}
                  className="rounded text-[#1B3A6B]"
                />
                <span>Exclude Stop Words</span>
              </label>
            </div>

            {/* Density Table */}
            <div className="border border-[#CDE1F2] rounded-xl overflow-hidden">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#FAF7F2] border-b border-[#CDE1F2] text-[#6B8CAE] font-bold">
                  <tr>
                    <th className="px-4 py-2.5">Keyword Phrase</th>
                    <th className="px-4 py-2.5">Occurrences</th>
                    <th className="px-4 py-2.5">Density %</th>
                    <th className="px-4 py-2.5">SEO Evaluation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8F1FA]">
                  {densityResult.items.slice(0, 10).map((item, idx) => {
                    const isHigh = item.density > 3.0;
                    const isOptimal = item.density >= 1.0 && item.density <= 3.0;
                    return (
                      <tr key={idx} className="hover:bg-[#FAF7F2]">
                        <td className="px-4 py-2 font-semibold text-[#0D1B2A]">{item.phrase}</td>
                        <td className="px-4 py-2 font-mono text-[#1B3A6B]">{item.count}</td>
                        <td className="px-4 py-2 font-mono font-bold text-[#0D1B2A]">{item.density}%</td>
                        <td className="px-4 py-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            isHigh ? 'bg-amber-100 text-amber-800' :
                            isOptimal ? 'bg-emerald-100 text-emerald-800' :
                            'bg-blue-50 text-blue-800'
                          }`}>
                            {isHigh ? '⚠️ Potential Stuffing' : isOptimal ? '✅ Optimal Density' : 'ℹ️ Natural Mention'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 3. HEADING ANALYZER */}
      {tool.id === 'heading-analyzer' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Heading Structure & H1–H6 Analyzer</h2>
              <p className="text-xs text-[#3D5A80]">Audits heading hierarchy, single H1 requirements, and skipped heading levels.</p>
            </div>
            <span className="px-3 py-1 bg-[#E8F1FA] text-[#1B3A6B] rounded-full text-xs font-bold border border-[#CDE1F2]">
              Heading Score: {headingResult.overallScore} / 100
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Paste HTML Headings or Markdown</label>
              <textarea
                rows={7}
                value={headingInput}
                onChange={(e) => setHeadingInput(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono text-[#0D1B2A]"
              />
            </div>

            {/* Heading Counts Ribbon */}
            <div className="grid grid-cols-6 gap-2 text-center">
              {[1, 2, 3, 4, 5, 6].map(lvl => (
                <div key={lvl} className="p-2.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]">
                  <span className="text-[11px] font-bold text-[#6B8CAE] block">H{lvl}</span>
                  <span className={`text-base font-black ${
                    lvl === 1 && headingResult.counts[1] === 1 ? 'text-emerald-700' :
                    lvl === 1 && headingResult.counts[1] !== 1 ? 'text-red-600' :
                    'text-[#1B3A6B]'
                  }`}>
                    {headingResult.counts[lvl] || 0}
                  </span>
                </div>
              ))}
            </div>

            {/* Diagnostic Alerts */}
            {headingResult.skippedLevels.length > 0 && (
              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-800 space-y-1">
                <div className="font-bold flex items-center space-x-1">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>Skipped Hierarchy Detected</span>
                </div>
                {headingResult.skippedLevels.map((msg, i) => (
                  <div key={i} className="text-[11px]">{msg}</div>
                ))}
              </div>
            )}

            {/* Visual Heading Tree */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#0D1B2A]">Visual Hierarchy Tree</span>
              <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] space-y-2">
                {headingResult.headings.map((h, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center space-x-2 text-xs"
                    style={{ paddingLeft: `${(h.level - 1) * 16}px` }}
                  >
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                      h.level === 1 ? 'bg-[#1B3A6B] text-white' :
                      h.level === 2 ? 'bg-[#3D5A80] text-white' :
                      'bg-[#CDE1F2] text-[#0D1B2A]'
                    }`}>
                      H{h.level}
                    </span>
                    <span className="font-semibold text-[#0D1B2A]">{h.text}</span>
                    <span className="text-[10px] text-[#6B8CAE]">({h.charCount} chars)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. CONTENT READABILITY ANALYZER */}
      {tool.id === 'content-readability-analyzer' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">SEO Content Readability & Grade Analyzer</h2>
              <p className="text-xs text-[#3D5A80]">Calculates Flesch Reading Ease, Flesch-Kincaid Grade Level, sentence length, and transition words.</p>
            </div>
            <span className="px-3 py-1 bg-[#E8F1FA] text-[#1B3A6B] rounded-full text-xs font-bold border border-[#CDE1F2]">
              Readability Score: {readabilityResult.overallScore} / 100
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Article Draft Copy</label>
              <textarea
                rows={6}
                value={readabilityInput}
                onChange={(e) => setReadabilityInput(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A]"
              />
            </div>

            {/* Readability Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-center">
                <span className="text-[11px] font-bold text-[#6B8CAE] block">Flesch Reading Ease</span>
                <span className="text-xl font-serif-display font-black text-[#1B3A6B]">{readabilityResult.fleschReadingEase}</span>
                <span className="text-[10px] text-[#3D5A80] block font-semibold">{readabilityResult.readingEaseLabel}</span>
              </div>

              <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-center">
                <span className="text-[11px] font-bold text-[#6B8CAE] block">Flesch-Kincaid Grade</span>
                <span className="text-xl font-serif-display font-black text-[#0D1B2A]">{readabilityResult.fleschKincaidGrade}</span>
                <span className="text-[10px] text-[#3D5A80] block font-semibold">{readabilityResult.readingEaseGrade}</span>
              </div>

              <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-center">
                <span className="text-[11px] font-bold text-[#6B8CAE] block">Transition Words</span>
                <span className="text-xl font-serif-display font-black text-emerald-700">{readabilityResult.transitionWordsPercent}%</span>
                <span className="text-[10px] text-[#3D5A80] block font-semibold">Recommended &gt;20%</span>
              </div>

              <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-center">
                <span className="text-[11px] font-bold text-[#6B8CAE] block">Long Sentences (&gt;20w)</span>
                <span className="text-xl font-serif-display font-black text-amber-600">{readabilityResult.longSentencesPercent}%</span>
                <span className="text-[10px] text-[#3D5A80] block font-semibold">Target &lt;25%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. CONTENT OVERLAP & DUPLICATE DETECTOR */}
      {tool.id === 'content-overlap-analyzer' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Content Overlap & Duplicate Content Detector</h2>
              <p className="text-xs text-[#3D5A80]">Compares two articles using Jaccard and n-gram similarity algorithms to diagnose duplicate content risks.</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
              similarityResult.similarityPercent > 50 ? 'bg-red-50 text-red-800 border-red-300' :
              similarityResult.similarityPercent > 25 ? 'bg-amber-50 text-amber-800 border-amber-300' :
              'bg-emerald-50 text-emerald-800 border-emerald-300'
            }`}>
              Similarity: {similarityResult.similarityPercent}% ({similarityResult.riskRating})
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Article A (Source Content)</label>
              <textarea
                rows={6}
                value={textA}
                onChange={(e) => setTextA(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Article B (Comparison Content)</label>
              <textarea
                rows={6}
                value={textB}
                onChange={(e) => setTextB(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
              />
            </div>
          </div>

          <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] space-y-2">
            <span className="text-xs font-bold text-[#0D1B2A]">Duplicate Risk Diagnosis:</span>
            <p className="text-xs text-[#3D5A80] leading-relaxed">{similarityResult.recommendation}</p>
          </div>
        </div>
      )}

      {/* 6. INTERNAL LINK SUGGESTIONS */}
      {tool.id === 'internal-link-suggestion-tool' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Internal Link Suggestion & Anchor Tool</h2>
              <p className="text-xs text-[#3D5A80]">Scans your article draft against your site's target URLs to suggest natural in-text link placements.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Article Draft Text</label>
              <textarea
                rows={6}
                value={articleDraft}
                onChange={(e) => setArticleDraft(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Target Pages (URL, Target Keyword)</label>
              <textarea
                rows={6}
                value={siteIndexEntries}
                onChange={(e) => setSiteIndexEntries(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono"
              />
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#0D1B2A] uppercase tracking-wider">Identified Internal Linking Opportunities</h3>
            <div className="space-y-2">
              {internalLinkSuggestions.map((item, idx) => (
                <div key={idx} className="p-3 bg-white rounded-xl border border-[#CDE1F2] flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 bg-[#E8F1FA] text-[#1B3A6B] font-bold text-[10px] rounded">Anchor: "{item.topic}"</span>
                      <span className="text-[11px] text-[#6B8CAE] font-mono">{item.url}</span>
                    </div>
                    <p className="text-xs text-[#0D1B2A] italic">{item.snippet}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(`<a href="${item.url}">${item.topic}</a>`, `link-${idx}`)}
                    className="px-2.5 py-1 bg-[#E8F1FA] hover:bg-[#CDE1F2] text-[#1B3A6B] rounded-lg text-xs font-bold transition-colors"
                  >
                    {copied === `link-${idx}` ? 'Copied HTML!' : 'Copy <a href>'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 7. E-E-A-T QUALITY RATER CHECKER */}
      {tool.id === 'eeat-signal-checker' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">E-E-A-T Signal & Trustworthiness Checker</h2>
              <p className="text-xs text-[#3D5A80]">Evaluates Experience, Expertise, Authoritativeness, and Trustworthiness based on Google Search Rater Guidelines.</p>
            </div>
            <span className="px-3 py-1 bg-[#E8F1FA] text-[#1B3A6B] rounded-full text-xs font-bold border border-[#CDE1F2]">
              E-E-A-T Score: {eeatResult.overallScore} / 100
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-[#0D1B2A]">Article Content or Author Bio</label>
                <label className="flex items-center space-x-1.5 text-xs font-bold text-[#3D5A80] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isYmylTopic}
                    onChange={(e) => setIsYmylTopic(e.target.checked)}
                    className="rounded text-[#1B3A6B]"
                  />
                  <span>YMYL Content (Finance / Medical)</span>
                </label>
              </div>
              <textarea
                rows={6}
                value={eeatText}
                onChange={(e) => setEeatText(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
              />
            </div>

            {/* E-E-A-T 4 Pillars Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-center">
                <span className="text-[11px] font-bold text-[#6B8CAE] block">Experience</span>
                <span className="text-lg font-bold text-[#1B3A6B]">{eeatResult.experienceScore} / 100</span>
              </div>
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-center">
                <span className="text-[11px] font-bold text-[#6B8CAE] block">Expertise</span>
                <span className="text-lg font-bold text-[#1B3A6B]">{eeatResult.expertiseScore} / 100</span>
              </div>
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-center">
                <span className="text-[11px] font-bold text-[#6B8CAE] block">Authoritativeness</span>
                <span className="text-lg font-bold text-[#1B3A6B]">{eeatResult.authorityScore} / 100</span>
              </div>
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-center">
                <span className="text-[11px] font-bold text-[#6B8CAE] block">Trustworthiness</span>
                <span className="text-lg font-bold text-[#1B3A6B]">{eeatResult.trustScore} / 100</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 8. AI SEARCH READINESS (GEO / SGE) */}
      {tool.id === 'ai-search-readiness-analyzer' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">AI Search Readiness & Generative Engine Optimizer (GEO)</h2>
              <p className="text-xs text-[#3D5A80]">Optimize content structure for Google AI Overviews, Search Generative Experience, and citation inclusion.</p>
            </div>
            <span className="px-3 py-1 bg-[#E8F1FA] text-[#1B3A6B] rounded-full text-xs font-bold border border-[#CDE1F2]">
              GEO Readiness: {geoResult.geoScore} / 100
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Webpage Content / Documentation</label>
              <textarea
                rows={6}
                value={geoInputText}
                onChange={(e) => setGeoInputText(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
              />
            </div>

            {/* Extracted AI Overview Direct Answer */}
            {geoResult.extractedDirectAnswer && (
              <div className="p-4 bg-[#E8F1FA] rounded-xl border border-[#CDE1F2] space-y-1.5">
                <div className="flex items-center space-x-1.5 text-xs font-bold text-[#1B3A6B]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Extracted AI Overview Snippet Candidate</span>
                </div>
                <p className="text-xs text-[#0D1B2A] font-medium leading-relaxed italic">
                  "{geoResult.extractedDirectAnswer}"
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
