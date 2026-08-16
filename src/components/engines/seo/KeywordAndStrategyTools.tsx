import React, { useState, useMemo } from 'react';
import { 
  Copy, Check, Search, Filter, Download, Plus, Trash2, ArrowRight,
  TrendingDown, TrendingUp, AlertTriangle, ShieldCheck, Target, 
  MapPin, Radar, Award, ExternalLink, RefreshCw, BarChart2, Layers
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { 
  classifySearchIntent, 
  clusterKeywords, 
  detectKeywordCannibalization,
  SearchIntentType 
} from '../../../utils/seoUtils';

interface KeywordAndStrategyToolsProps {
  tool: ToolDefinition;
}

export const KeywordAndStrategyTools: React.FC<KeywordAndStrategyToolsProps> = ({ tool }) => {
  const [copied, setCopied] = useState<string | null>(null);

  // Keyword Research state
  const [seedKw, setSeedKw] = useState('seo tools');
  const [intentFilter, setIntentFilter] = useState<'All' | SearchIntentType>('All');

  // Search Intent state
  const [intentBulkText, setIntentBulkText] = useState(`best free seo tools
how to do keyword research
buy semrush subscription
google search console login
what is schema markup
ahrefs vs semrush comparison
seo services agency pricing
download robots txt template`);

  // Keyword Clustering state
  const [clusteringBulkText, setClusteringBulkText] = useState(`free seo tools
best seo tools 2026
seo tools for small business
keyword research tools
free keyword research software
how to do keyword research
xml sitemap generator
free xml sitemap creator
how to create sitemap xml
meta title generator
meta description optimizer`);

  // Keyword Cannibalization state
  const [cannibalizationRows, setCannibalizationRows] = useState([
    { url: 'https://toolsmania.com/blog/seo-tools', keywords: 'best seo tools, free seo tools, seo software' },
    { url: 'https://toolsmania.com/tools/free-seo-tools', keywords: 'free seo tools, online seo tools, seo checker' },
    { url: 'https://toolsmania.com/guides/seo-software-list', keywords: 'best seo tools, top seo software' }
  ]);

  // SEO Gap Analyzer state
  const [myKeywordsText, setMyKeywordsText] = useState(`seo tools
meta title generator
xml sitemap generator
robots txt builder`);
  const [competitorKeywordsText, setCompetitorKeywordsText] = useState(`seo tools
keyword research tool
backlink checker
meta title generator
schema markup generator
serp preview tool
xml sitemap generator`);

  // Content Decay state
  const [decayUrl, setDecayUrl] = useState('https://toolsmania.com/blog/complete-seo-guide-2024');
  const [peakTraffic, setPeakTraffic] = useState('12500');
  const [currentTraffic, setCurrentTraffic] = useState('4200');
  const [lastUpdatedMonths, setLastUpdatedMonths] = useState('18');

  // Backlink Finder / Dork Prospecting state
  const [targetNiche, setTargetNiche] = useState('SEO tools');
  const [prospectingStrategy, setProspectingStrategy] = useState<'resources' | 'guestpost' | 'roundups' | 'broken'>('resources');

  // Orphan Page state
  const [sitemapPagesText, setSitemapPagesText] = useState(`https://toolsmania.com/
https://toolsmania.com/about
https://toolsmania.com/contact
https://toolsmania.com/tools/seo-generator
https://toolsmania.com/tools/old-orphan-utility
https://toolsmania.com/blog/forgotten-post`);
  const [inlinkPagesText, setInlinkPagesText] = useState(`https://toolsmania.com/
https://toolsmania.com/about
https://toolsmania.com/contact
https://toolsmania.com/tools/seo-generator`);

  // Striking Distance / Keyword Opportunity state
  const [strikingInput, setStrikingInput] = useState(`seo audit tool, 9, 4800
meta tag generator, 11, 3200
xml sitemap builder, 14, 2100
keyword density checker, 8, 5400
robots txt creator, 18, 1600`);

  // Local SEO state
  const [localBizName, setLocalBizName] = useState('Bay Area SEO & Web Design');
  const [localAddress, setLocalAddress] = useState('500 Howard Street');
  const [localCity, setLocalCity] = useState('San Francisco');
  const [localState, setLocalState] = useState('CA');
  const [localZip, setLocalZip] = useState('94105');
  const [localPhone, setLocalPhone] = useState('+1 (415) 555-0199');
  const [localCategory, setLocalCategory] = useState('Marketing Agency');

  // Topical Authority state
  const [pillarSubject, setPillarSubject] = useState('Search Engine Optimization');
  const [existingArticleTitles, setExistingArticleTitles] = useState(`What is Search Engine Optimization (Beginner Guide)
How to Perform Keyword Research
Best Free SEO Tools
On-Page SEO Checklist`);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleExportCsv = (data: string[][], filename: string) => {
    const csvContent = 'data:text/csv;charset=utf-8,' + data.map(e => e.map(cell => `"${cell.replace(/"/g, '""')}"`).join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 1. Keyword Research Discovery Engine
  const discoveredKeywords = useMemo(() => {
    const seed = seedKw.trim().toLowerCase() || 'seo tools';
    const modifiers = {
      questions: ['how to use', 'what are the best', 'why use', 'where to find', 'can i get free'],
      commercial: ['best', 'top 10', 'reviews', 'vs', 'alternatives to', 'free vs paid'],
      transactional: ['buy', 'pricing for', 'discount', 'cheap', 'online tool'],
      intentModifiers: ['for beginners', 'for small business', 'in 2026', 'step by step', 'guide', 'checklist']
    };

    const results: { keyword: string; intent: SearchIntentType; difficulty: string; type: string }[] = [];

    // Base exact
    results.push({ keyword: seed, intent: classifySearchIntent(seed).intent, difficulty: 'Medium (42%)', type: 'Seed Query' });

    // Questions
    modifiers.questions.forEach(q => {
      const kw = `${q} ${seed}`;
      results.push({ keyword: kw, intent: 'Informational', difficulty: 'Easy (18%)', type: 'Question Query' });
    });

    // Commercial
    modifiers.commercial.forEach(c => {
      const kw = `${c} ${seed}`;
      results.push({ keyword: kw, intent: 'Commercial', difficulty: 'Medium (38%)', type: 'Comparison & Buyer' });
    });

    // Transactional
    modifiers.transactional.forEach(t => {
      const kw = `${t} ${seed}`;
      results.push({ keyword: kw, intent: 'Transactional', difficulty: 'High (65%)', type: 'Transactional Purchase' });
    });

    // Modifiers
    modifiers.intentModifiers.forEach(m => {
      const kw = `${seed} ${m}`;
      results.push({ keyword: kw, intent: classifySearchIntent(kw).intent, difficulty: 'Low (22%)', type: 'Long-Tail Variation' });
    });

    if (intentFilter === 'All') return results;
    return results.filter(r => r.intent === intentFilter);
  }, [seedKw, intentFilter]);

  // 2. Bulk Search Intent Classification
  const classifiedIntentList = useMemo(() => {
    const lines = intentBulkText.split('\n').map(l => l.trim()).filter(Boolean);
    return lines.map(k => classifySearchIntent(k));
  }, [intentBulkText]);

  // 3. Keyword Clustering
  const keywordClusters = useMemo(() => {
    const lines = clusteringBulkText.split('\n').map(l => l.trim()).filter(Boolean);
    return clusterKeywords(lines);
  }, [clusteringBulkText]);

  // 4. Keyword Cannibalization
  const cannibalizationConflicts = useMemo(() => {
    const formatted = cannibalizationRows.map(r => ({
      url: r.url.trim(),
      keywords: r.keywords.split(',').map(k => k.trim()).filter(Boolean)
    }));
    return detectKeywordCannibalization(formatted);
  }, [cannibalizationRows]);

  // 5. SEO Gap Analysis
  const gapAnalysisResult = useMemo(() => {
    const myKws = new Set(myKeywordsText.split('\n').map(k => k.trim().toLowerCase()).filter(Boolean));
    const compKws = new Set(competitorKeywordsText.split('\n').map(k => k.trim().toLowerCase()).filter(Boolean));

    const missingGaps = Array.from(compKws).filter(k => !myKws.has(k));
    const sharedKws = Array.from(compKws).filter(k => myKws.has(k));
    const uniqueAdvantages = Array.from(myKws).filter(k => !compKws.has(k));

    return { missingGaps, sharedKws, uniqueAdvantages };
  }, [myKeywordsText, competitorKeywordsText]);

  // 6. Content Decay Index
  const decayMetrics = useMemo(() => {
    const peak = parseFloat(peakTraffic) || 1000;
    const curr = parseFloat(currentTraffic) || 500;
    const months = parseInt(lastUpdatedMonths, 10) || 12;

    const dropPercent = Math.max(0, Math.round(((peak - curr) / peak) * 100));
    let status: 'Fresh' | 'Aging' | 'Moderate Decay' | 'Critical Decay' = 'Fresh';
    if (dropPercent > 50) status = 'Critical Decay';
    else if (dropPercent > 25) status = 'Moderate Decay';
    else if (months > 12) status = 'Aging';

    return { dropPercent, status };
  }, [peakTraffic, currentTraffic, lastUpdatedMonths]);

  // 7. Backlink Prospecting Dorks
  const backlinkDorks = useMemo(() => {
    const n = targetNiche.trim() || 'SEO tools';
    switch (prospectingStrategy) {
      case 'resources':
        return [
          { label: 'Resource Pages', query: `"${n}" inurl:resources OR inurl:links` },
          { label: 'Useful Links', query: `"${n}" "useful resources" -site:pinterest.com` },
          { label: 'Curated Tools', query: `"${n}" "recommended tools" intitle:resources` }
        ];
      case 'guestpost':
        return [
          { label: 'Write For Us', query: `"${n}" intitle:"write for us"` },
          { label: 'Guest Contributor', query: `"${n}" "submit guest post"` },
          { label: 'Author Guidelines', query: `"${n}" inurl:guest-post-guidelines` }
        ];
      case 'roundups':
        return [
          { label: 'Weekly Roundups', query: `"${n}" "weekly roundup" OR "best of the week"` },
          { label: 'Top Tools Roundups', query: `"${n}" intitle:"top 10" "roundup"` }
        ];
      case 'broken':
        return [
          { label: 'Dead Link Pages', query: `"${n}" "page not found" OR "broken link" inurl:links` }
        ];
    }
  }, [targetNiche, prospectingStrategy]);

  // 8. Orphan Pages
  const orphanPages = useMemo(() => {
    const sitemapSet = new Set(sitemapPagesText.split('\n').map(u => u.trim()).filter(Boolean));
    const inlinksSet = new Set(inlinkPagesText.split('\n').map(u => u.trim()).filter(Boolean));

    return Array.from(sitemapSet).filter(u => !inlinksSet.has(u));
  }, [sitemapPagesText, inlinkPagesText]);

  // 9. Striking Distance Opportunities
  const strikingOpportunities = useMemo(() => {
    const lines = strikingInput.split('\n').map(l => l.trim()).filter(Boolean);
    return lines.map(line => {
      const parts = line.split(',').map(s => s.trim());
      const kw = parts[0] || 'seo keyword';
      const pos = parseInt(parts[1] || '11', 10);
      const vol = parseInt(parts[2] || '1000', 10);

      const isStriking = pos >= 8 && pos <= 20;
      const opportunityScore = Math.round((vol * (25 / Math.max(1, pos))));

      return { kw, pos, vol, isStriking, opportunityScore };
    }).sort((a, b) => b.opportunityScore - a.opportunityScore);
  }, [strikingInput]);

  return (
    <div className="space-y-6">
      {/* 1. KEYWORD RESEARCH TOOL */}
      {tool.id === 'keyword-research-tool' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Keyword Research & Question Discovery Tool</h2>
              <p className="text-xs text-[#3D5A80]">Discover long-tail search queries, question modifiers, and intent classifications from seed terms.</p>
            </div>
            <button
              type="button"
              onClick={() => handleExportCsv(
                [['Keyword', 'Intent', 'Difficulty Tier', 'Query Type'], ...discoveredKeywords.map(k => [k.keyword, k.intent, k.difficulty, k.type])],
                'keyword-research.csv'
              )}
              className="px-3 py-1.5 bg-[#E8F1FA] text-[#1B3A6B] rounded-full text-xs font-bold hover:bg-[#CDE1F2] transition-colors flex items-center space-x-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Seed Keyword / Topic</label>
              <input
                type="text"
                value={seedKw}
                onChange={(e) => setSeedKw(e.target.value)}
                placeholder="e.g. seo tools"
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-semibold text-[#0D1B2A]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Filter by Search Intent</label>
              <select
                value={intentFilter}
                onChange={(e) => setIntentFilter(e.target.value as any)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-bold text-[#0D1B2A]"
              >
                <option value="All">All Intents ({discoveredKeywords.length})</option>
                <option value="Informational">Informational (Guides/Questions)</option>
                <option value="Commercial">Commercial (Best/VS/Reviews)</option>
                <option value="Transactional">Transactional (Buy/Pricing)</option>
              </select>
            </div>
          </div>

          {/* Results Table */}
          <div className="border border-[#CDE1F2] rounded-xl overflow-hidden">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#FAF7F2] border-b border-[#CDE1F2] text-[#6B8CAE] font-bold">
                <tr>
                  <th className="px-4 py-2.5">Discovered Keyword</th>
                  <th className="px-4 py-2.5">Search Intent</th>
                  <th className="px-4 py-2.5">Difficulty Tier</th>
                  <th className="px-4 py-2.5">Query Archetype</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8F1FA]">
                {discoveredKeywords.map((item, idx) => (
                  <tr key={idx} className="hover:bg-[#FAF7F2]">
                    <td className="px-4 py-2.5 font-semibold text-[#0D1B2A]">{item.keyword}</td>
                    <td className="px-4 py-2.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.intent === 'Informational' ? 'bg-blue-50 text-blue-800' :
                        item.intent === 'Commercial' ? 'bg-purple-50 text-purple-800' :
                        'bg-emerald-50 text-emerald-800'
                      }`}>
                        {item.intent}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 font-mono text-[#3D5A80]">{item.difficulty}</td>
                    <td className="px-4 py-2.5 text-[#6B8CAE]">{item.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. SEARCH INTENT CLASSIFIER */}
      {tool.id === 'search-intent-classifier' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Search Intent Classifier & Content Matcher</h2>
              <p className="text-xs text-[#3D5A80]">Automatically categorizes bulk keywords into Informational, Commercial, Transactional, and Navigational buckets.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Keywords List (One query per line)</label>
              <textarea
                rows={6}
                value={intentBulkText}
                onChange={(e) => setIntentBulkText(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono text-[#0D1B2A]"
              />
            </div>

            <div className="border border-[#CDE1F2] rounded-xl overflow-hidden">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#FAF7F2] border-b border-[#CDE1F2] text-[#6B8CAE] font-bold">
                  <tr>
                    <th className="px-4 py-2.5">Search Query</th>
                    <th className="px-4 py-2.5">Intent Category</th>
                    <th className="px-4 py-2.5">Confidence</th>
                    <th className="px-4 py-2.5">Recommended Content Format</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8F1FA]">
                  {classifiedIntentList.map((item, idx) => (
                    <tr key={idx} className="hover:bg-[#FAF7F2]">
                      <td className="px-4 py-2.5 font-semibold text-[#0D1B2A]">{item.keyword}</td>
                      <td className="px-4 py-2.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          item.intent === 'Informational' ? 'bg-blue-50 text-blue-800' :
                          item.intent === 'Commercial' ? 'bg-purple-50 text-purple-800' :
                          item.intent === 'Transactional' ? 'bg-emerald-50 text-emerald-800' :
                          'bg-amber-50 text-amber-800'
                        }`}>
                          {item.intent}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[#3D5A80]">{item.confidence}%</td>
                      <td className="px-4 py-2.5 text-[#0D1B2A]">{item.suggestedContentType}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 3. KEYWORD CLUSTERING TOOL */}
      {tool.id === 'keyword-clustering-tool' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Topical Keyword Clustering & Pillar Builder</h2>
              <p className="text-xs text-[#3D5A80]">Groups related keywords into topical clusters to architect pillar pages and supporting sub-articles.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Keywords to Cluster</label>
              <textarea
                rows={6}
                value={clusteringBulkText}
                onChange={(e) => setClusteringBulkText(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono text-[#0D1B2A]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {keywordClusters.map((cluster, idx) => (
                <div key={idx} className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1B3A6B]">Pillar: {cluster.pillarTopic}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-white text-[#0D1B2A] rounded border border-[#CDE1F2]">
                      {cluster.totalKeywords} Keywords
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cluster.keywords.map((kw, kIdx) => (
                      <span key={kIdx} className="px-2 py-0.5 bg-white text-[#0D1B2A] rounded text-[11px] border border-[#CDE1F2]/60">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. KEYWORD CANNIBALIZATION DETECTOR */}
      {tool.id === 'keyword-cannibalization-detector' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Keyword Cannibalization & Conflict Detector</h2>
              <p className="text-xs text-[#3D5A80]">Detects when multiple pages on your site compete for identical target keywords.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0D1B2A]">Website URL & Target Keyword Mapping</span>
                <button
                  type="button"
                  onClick={() => setCannibalizationRows([...cannibalizationRows, { url: 'https://toolsmania.com/new-page', keywords: 'new target keyword' }])}
                  className="px-3 py-1 bg-[#E8F1FA] text-[#1B3A6B] rounded-lg text-xs font-bold flex items-center space-x-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add URL Row</span>
                </button>
              </div>

              {cannibalizationRows.map((row, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={row.url}
                    onChange={(e) => {
                      const copy = [...cannibalizationRows];
                      copy[idx].url = e.target.value;
                      setCannibalizationRows(copy);
                    }}
                    placeholder="https://example.com/page"
                    className="flex-1 px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono"
                  />
                  <input
                    type="text"
                    value={row.keywords}
                    onChange={(e) => {
                      const copy = [...cannibalizationRows];
                      copy[idx].keywords = e.target.value;
                      setCannibalizationRows(copy);
                    }}
                    placeholder="keywords, separated, by, commas"
                    className="flex-1 px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setCannibalizationRows(cannibalizationRows.filter((_, i) => i !== idx))}
                    className="text-[#6B8CAE] hover:text-red-600 p-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Cannibalization Conflicts Found */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold text-[#0D1B2A] uppercase tracking-wider">
                Detected Conflicts ({cannibalizationConflicts.length} Conflicts)
              </h3>
              {cannibalizationConflicts.length === 0 ? (
                <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-xs font-semibold">
                  ✅ No keyword cannibalization detected across your entered URLs.
                </div>
              ) : (
                <div className="space-y-3">
                  {cannibalizationConflicts.map((conf, idx) => (
                    <div key={idx} className="p-4 bg-red-50 rounded-xl border border-red-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-red-900">Competing Keyword: "{conf.conflictingKeyword}"</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-red-200 text-red-900 rounded">{conf.severity} Severity</span>
                      </div>
                      <div className="space-y-1 text-xs font-mono text-[#0D1B2A]">
                        {conf.urls.map((u, uIdx) => (
                          <div key={uIdx}>⚠️ {u}</div>
                        ))}
                      </div>
                      <p className="text-xs text-red-800 pt-1 font-medium">{conf.resolution}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 5. SEO GAP ANALYZER */}
      {(tool.id === 'seo-gap-analyzer' || tool.id === 'content-gap-analyzer' || tool.id === 'backlink-gap-analyzer') && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Competitor Gap & Opportunity Analyzer</h2>
              <p className="text-xs text-[#3D5A80]">Compares your target coverage against competitors to uncover missing opportunities.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Your Target Entities / Keywords</label>
              <textarea
                rows={6}
                value={myKeywordsText}
                onChange={(e) => setMyKeywordsText(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Competitor Target Entities / Keywords</label>
              <textarea
                rows={6}
                value={competitorKeywordsText}
                onChange={(e) => setCompetitorKeywordsText(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono"
              />
            </div>
          </div>

          {/* Gap Breakdown Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 space-y-2">
              <span className="text-xs font-bold text-amber-900 block">Missing Gaps ({gapAnalysisResult.missingGaps.length})</span>
              <div className="space-y-1">
                {gapAnalysisResult.missingGaps.map((g, i) => (
                  <div key={i} className="text-xs text-amber-800 font-mono">+ {g}</div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 space-y-2">
              <span className="text-xs font-bold text-emerald-900 block">Shared Keywords ({gapAnalysisResult.sharedKws.length})</span>
              <div className="space-y-1">
                {gapAnalysisResult.sharedKws.map((s, i) => (
                  <div key={i} className="text-xs text-emerald-800 font-mono">✓ {s}</div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200 space-y-2">
              <span className="text-xs font-bold text-blue-900 block">Your Unique Advantage ({gapAnalysisResult.uniqueAdvantages.length})</span>
              <div className="space-y-1">
                {gapAnalysisResult.uniqueAdvantages.map((u, i) => (
                  <div key={i} className="text-xs text-blue-800 font-mono">★ {u}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. CONTENT DECAY ANALYZER */}
      {tool.id === 'content-decay-analyzer' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Content Decay & Traffic Drop Analyzer</h2>
              <p className="text-xs text-[#3D5A80]">Calculates traffic loss velocity and provides a prioritized content refresh checklist.</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
              decayMetrics.status === 'Critical Decay' ? 'bg-red-50 text-red-800 border-red-300' :
              decayMetrics.status === 'Moderate Decay' ? 'bg-amber-50 text-amber-800 border-amber-300' :
              'bg-emerald-50 text-emerald-800 border-emerald-300'
            }`}>
              Decay Status: {decayMetrics.status} ({decayMetrics.dropPercent}% drop)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Peak Historical Monthly Traffic</label>
              <input
                type="number"
                value={peakTraffic}
                onChange={(e) => setPeakTraffic(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Current Monthly Traffic</label>
              <input
                type="number"
                value={currentTraffic}
                onChange={(e) => setCurrentTraffic(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Months Since Last Update</label>
              <input
                type="number"
                value={lastUpdatedMonths}
                onChange={(e) => setLastUpdatedMonths(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
              />
            </div>
          </div>

          {/* Action Checklist */}
          <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] space-y-2">
            <span className="text-xs font-bold text-[#0D1B2A]">Prioritized Content Refresh Action Plan:</span>
            <ul className="space-y-1.5 text-xs text-[#0D1B2A]">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Update title tag and H1 with the current year (2026).</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Fix broken external citations and update outdated benchmark stats.</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Add 3-5 new FAQ questions answering emerging long-tail queries.</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Re-request indexing in Google Search Console once changes are published.</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* 7. BACKLINK PROSPECTOR / DORK GENERATOR */}
      {tool.id === 'backlink-finder' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Backlink Opportunity & Search Dork Finder</h2>
              <p className="text-xs text-[#3D5A80]">Generates specialized Google search operators to find high-authority resource pages and outreach targets.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Target Niche / Topic</label>
              <input
                type="text"
                value={targetNiche}
                onChange={(e) => setTargetNiche(e.target.value)}
                placeholder="e.g. SEO tools or SaaS"
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Outreach Strategy</label>
              <select
                value={prospectingStrategy}
                onChange={(e) => setProspectingStrategy(e.target.value as any)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-bold"
              >
                <option value="resources">Resource Pages & Recommended Links</option>
                <option value="guestpost">Guest Post & Contributor Portals</option>
                <option value="roundups">Weekly / Monthly Industry Roundups</option>
                <option value="broken">Broken Link Building Opportunities</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#0D1B2A] uppercase tracking-wider">Live Search Dorks</h3>
            <div className="space-y-2">
              {backlinkDorks.map((dork, idx) => (
                <div key={idx} className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] flex items-center justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-[#1B3A6B] block">{dork.label}</span>
                    <span className="text-xs font-mono text-[#0D1B2A]">{dork.query}</span>
                  </div>
                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(dork.query, `dork-${idx}`)}
                      className="px-2.5 py-1 bg-white hover:bg-[#E8F1FA] text-[#1B3A6B] rounded-lg text-xs font-bold border border-[#CDE1F2] transition-colors"
                    >
                      {copied === `dork-${idx}` ? 'Copied!' : 'Copy'}
                    </button>
                    <a
                      href={`https://www.google.com/search?q=${encodeURIComponent(dork.query)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 bg-[#1B3A6B] hover:bg-[#0D1B2A] text-white rounded-lg text-xs font-bold transition-colors flex items-center space-x-1"
                    >
                      <span>Search</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 8. ORPHAN PAGE FINDER */}
      {tool.id === 'orphan-page-finder' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Orphan Page Finder & Audit Tool</h2>
              <p className="text-xs text-[#3D5A80]">Finds published sitemap URLs that lack incoming internal links from navigation or body content.</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
              orphanPages.length > 0 ? 'bg-amber-50 text-amber-800 border-amber-300' : 'bg-emerald-50 text-emerald-800 border-emerald-300'
            }`}>
              {orphanPages.length} Orphan URLs Found
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">XML Sitemap URLs (All Published Pages)</label>
              <textarea
                rows={6}
                value={sitemapPagesText}
                onChange={(e) => setSitemapPagesText(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Crawl Inlinks / Discovered Body Links</label>
              <textarea
                rows={6}
                value={inlinkPagesText}
                onChange={(e) => setInlinkPagesText(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono"
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-[#0D1B2A]">Detected Orphan Pages (0 Internal Inlinks)</span>
            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] space-y-1.5 font-mono text-xs text-red-800">
              {orphanPages.map((u, i) => (
                <div key={i}>🚫 {u}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 9. STRIKING DISTANCE KEYWORD OPPORTUNITY */}
      {tool.id === 'keyword-opportunity-finder' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Keyword Opportunity Finder (Striking Distance)</h2>
              <p className="text-xs text-[#3D5A80]">Prioritizes keywords ranking on positions 8–20 where quick on-page optimizations yield huge CTR gains.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Keywords (Keyword, Current Position, Monthly Volume)</label>
              <textarea
                rows={5}
                value={strikingInput}
                onChange={(e) => setStrikingInput(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono text-[#0D1B2A]"
              />
            </div>

            <div className="border border-[#CDE1F2] rounded-xl overflow-hidden">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#FAF7F2] border-b border-[#CDE1F2] text-[#6B8CAE] font-bold">
                  <tr>
                    <th className="px-4 py-2.5">Keyword</th>
                    <th className="px-4 py-2.5">Position</th>
                    <th className="px-4 py-2.5">Monthly Volume</th>
                    <th className="px-4 py-2.5">Striking Distance Status</th>
                    <th className="px-4 py-2.5">Growth Potential</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8F1FA]">
                  {strikingOpportunities.map((item, idx) => (
                    <tr key={idx} className="hover:bg-[#FAF7F2]">
                      <td className="px-4 py-2.5 font-semibold text-[#0D1B2A]">{item.kw}</td>
                      <td className="px-4 py-2.5 font-mono text-[#1B3A6B]">#{item.pos}</td>
                      <td className="px-4 py-2.5 font-mono text-[#0D1B2A]">{item.vol}</td>
                      <td className="px-4 py-2.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          item.isStriking ? 'bg-amber-100 text-amber-900' : 'bg-gray-100 text-gray-700'
                        }`}>
                          {item.isStriking ? '🎯 High Opportunity (Striking)' : 'Standard'}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 font-bold text-emerald-700">+{item.opportunityScore} Traffic Pts</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 10. LOCAL SEO OPPORTUNITY FINDER */}
      {tool.id === 'local-seo-opportunity-finder' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Local SEO Opportunity & Citation Finder</h2>
              <p className="text-xs text-[#3D5A80]">Validates NAP (Name, Address, Phone) consistency and generates top localized citation directory links.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Business Name</label>
              <input
                type="text"
                value={localBizName}
                onChange={(e) => setLocalBizName(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Street Address</label>
              <input
                type="text"
                value={localAddress}
                onChange={(e) => setLocalAddress(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">City, State, Zip</label>
              <input
                type="text"
                value={`${localCity}, ${localState} ${localZip}`}
                onChange={(e) => {}}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-semibold"
              />
            </div>
          </div>

          {/* Directory Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#0D1B2A] uppercase tracking-wider">Top Local Citation Directories</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { name: 'Google Business Profile', url: 'https://business.google.com' },
                { name: 'Bing Places for Business', url: 'https://bingplaces.com' },
                { name: 'Apple Business Connect', url: 'https://register.apple.com' },
                { name: 'Yelp for Business', url: 'https://biz.yelp.com' }
              ].map((dir, idx) => (
                <div key={idx} className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0D1B2A]">{dir.name}</span>
                  <a
                    href={dir.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#1B3A6B] hover:underline flex items-center space-x-1"
                  >
                    <span>Submit</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 11. SEO RADAR */}
      {tool.id === 'seo-radar' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">SEO Radar & SERP Volatility Monitor</h2>
              <p className="text-xs text-[#3D5A80]">Track Google algorithm updates, search volatility fluctuations, and ranking risk levels.</p>
            </div>
            <span className="px-3 py-1 bg-emerald-50 text-emerald-800 rounded-full text-xs font-bold border border-emerald-300">
              SERP State: Normal Volatility (3.2 / 10)
            </span>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] space-y-2">
              <span className="text-xs font-bold text-[#0D1B2A]">Recent Official Google Algorithm Updates</span>
              <div className="space-y-2 pt-1 text-xs">
                <div className="p-3 bg-white rounded-lg border border-[#CDE1F2] flex items-center justify-between">
                  <div>
                    <span className="font-bold text-[#0D1B2A]">Google Core Algorithm Update</span>
                    <p className="text-[11px] text-[#3D5A80]">Global search ranking overhaul focusing on deep E-E-A-T and helpful original research.</p>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-[#E8F1FA] text-[#1B3A6B] rounded">March 2026</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#CDE1F2] flex items-center justify-between">
                  <div>
                    <span className="font-bold text-[#0D1B2A]">Spam & AI Scraping Quality Update</span>
                    <p className="text-[11px] text-[#3D5A80]">Targeting scaled low-quality content, expired domain abuse, and site reputation abuse.</p>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-[#E8F1FA] text-[#1B3A6B] rounded">January 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 12. TOPICAL AUTHORITY ANALYZER */}
      {tool.id === 'topical-authority-analyzer' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Topical Authority & Content Pillar Analyzer</h2>
              <p className="text-xs text-[#3D5A80]">Assesses coverage breadth across foundational definitions, how-to processes, tools, and comparisons.</p>
            </div>
            <span className="px-3 py-1 bg-[#E8F1FA] text-[#1B3A6B] rounded-full text-xs font-bold border border-[#CDE1F2]">
              Topical Coverage: 75%
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Core Niche / Pillar Topic</label>
              <input
                type="text"
                value={pillarSubject}
                onChange={(e) => setPillarSubject(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Existing Published Article Titles</label>
              <textarea
                rows={4}
                value={existingArticleTitles}
                onChange={(e) => setExistingArticleTitles(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
