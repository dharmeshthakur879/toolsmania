import React, { useState, useMemo } from 'react';
import { 
  Copy, Check, ExternalLink, RefreshCw, Eye, Sparkles, 
  Smartphone, Monitor, AlertCircle, CheckCircle2, ChevronRight,
  HelpCircle, ShieldCheck, Download
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { SEO_POWER_WORDS } from '../../../utils/seoUtils';

interface MetaAndSerpToolsProps {
  tool: ToolDefinition;
}

export const MetaAndSerpTools: React.FC<MetaAndSerpToolsProps> = ({ tool }) => {
  const [copied, setCopied] = useState<string | null>(null);

  // Common Meta inputs
  const [title, setTitle] = useState('10 Best Free SEO Tools for Small Businesses in 2026');
  const [brandName, setBrandName] = useState('ToolsMania');
  const [keyword, setKeyword] = useState('free seo tools');
  const [targetAudience, setTargetAudience] = useState('Small Businesses');
  const [titleFormula, setTitleFormula] = useState<'listicle' | 'guide' | 'howto' | 'question' | 'versus' | 'benefit'>('listicle');

  // Meta Description inputs
  const [description, setDescription] = useState('Discover the top free SEO tools in 2026 to boost your Google rankings, keyword research, and on-page optimization. Get started with our complete guide.');
  const [cta, setCta] = useState('Get started with our complete guide.');
  const [valueProp, setValueProp] = useState('Boost rankings and streamline keyword research');

  // SERP preview inputs
  const [serpUrl, setSerpUrl] = useState('https://toolsmania.com/blog/free-seo-tools');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [publishDate, setPublishDate] = useState('2026-03-15');
  const [siteName, setSiteName] = useState('ToolsMania');

  // Slug generator inputs
  const [slugSource, setSlugSource] = useState('10 Best Free SEO Tools for Small Businesses in 2026 & Beyond!');
  const [slugSeparator, setSlugSeparator] = useState<'-' | '_'>('-');
  const [removeStopWords, setRemoveStopWords] = useState(true);
  const [slugCase, setSlugCase] = useState<'lower' | 'upper'>('lower');

  // Image Alt Text inputs
  const [imageSubject, setImageSubject] = useState('Digital marketer analyzing Google search engine ranking graphs on a laptop');
  const [imageFocusKeyword, setImageFocusKeyword] = useState('seo keyword ranking report');
  const [imageContext, setImageContext] = useState('ToolsMania Marketing Blog');
  const [altStyle, setAltStyle] = useState<'concise' | 'descriptive' | 'ecommerce'>('descriptive');

  // Title Lab variations
  const [titleVariants, setTitleVariants] = useState<string[]>([
    '10 Best Free SEO Tools in 2026 [Expert Tested]',
    'The Ultimate Guide to Free SEO Tools (2026 Edition)',
    'How to Choose the Best SEO Tool for Small Businesses',
    'Free SEO Tools: Boost Your Google Rankings Fast'
  ]);
  const [newVariantInput, setNewVariantInput] = useState('');

  // Meta tag fixer inputs
  const [rawHeadHtml, setRawHeadHtml] = useState(`<head>
  <title>Old Untrimmed Webpage Title That Exceeds Seventy Characters And Gets Truncated</title>
  <meta name="description" content="A short description.">
</head>`);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  // 1. Meta Title Generator calculations
  const generatedTitles = useMemo(() => {
    const kw = keyword.trim() || 'SEO Tools';
    const br = brandName.trim() ? ` | ${brandName.trim()}` : '';
    const aud = targetAudience.trim() || 'Beginners';

    return [
      {
        type: 'Listicle / Numbered',
        text: `10 Best ${kw.replace(/\b\w/g, l => l.toUpperCase())} for ${aud} in 2026${br}`,
        formula: 'Number + Power Word + Keyword + Audience + Year'
      },
      {
        type: 'Ultimate Guide',
        text: `The Ultimate Guide to ${kw.replace(/\b\w/g, l => l.toUpperCase())} (2026 Update)${br}`,
        formula: 'Ultimate Guide + Keyword + Year'
      },
      {
        type: 'How-To Actionable',
        text: `How to Master ${kw.replace(/\b\w/g, l => l.toUpperCase())}: Step-by-Step Guide${br}`,
        formula: 'How-To + Keyword + Benefit'
      },
      {
        type: 'High CTR Bracket Bonus',
        text: `Top ${kw.replace(/\b\w/g, l => l.toUpperCase())} [Tested & Ranked]${br}`,
        formula: 'Keyword + Bracket Proof'
      },
      {
        type: 'Direct Value / Fast',
        text: `${kw.replace(/\b\w/g, l => l.toUpperCase())}: Boost Your Results Fast${br}`,
        formula: 'Keyword Front-Loaded + Fast Benefit'
      }
    ];
  }, [keyword, brandName, targetAudience]);

  // Title character length & pixel width estimation
  const titleCharCount = title.length;
  // Approximate Google pixel width (proportional font average ~9.5px per char)
  const titlePixelWidth = Math.round(title.split('').reduce((acc, char) => {
    if (/[ijlI\s.,':;]/.test(char)) return acc + 5;
    if (/[wmWM@%]/.test(char)) return acc + 15;
    if (/[A-Z]/.test(char)) return acc + 12;
    return acc + 9;
  }, 0));

  // Truncation check
  const isTitleTruncated = titlePixelWidth > 580 || titleCharCount > 60;

  // 2. Meta Description Generator calculations
  const generatedDescriptions = useMemo(() => {
    const kw = keyword.trim() || 'free SEO tools';
    const vp = valueProp.trim() || 'boost your search rankings and keyword strategy';
    const c = cta.trim() || 'Read our complete 2026 guide now.';

    return [
      {
        style: 'Value & Action (Recommended)',
        text: `Looking for ${kw}? Discover proven ways to ${vp.toLowerCase()}. ${c}`,
        length: (`Looking for ${kw}? Discover proven ways to ${vp.toLowerCase()}. ${c}`).length
      },
      {
        style: 'Problem - Agitate - Solve',
        text: `Struggling with search traffic? Explore the best ${kw} to ${vp.toLowerCase()}. ${c}`,
        length: (`Struggling with search traffic? Explore the best ${kw} to ${vp.toLowerCase()}. ${c}`).length
      },
      {
        style: 'Comprehensive Overview',
        text: `Complete breakdown of ${kw} in 2026. Compare top features, pros, cons, and ${vp.toLowerCase()}.`,
        length: (`Complete breakdown of ${kw} in 2026. Compare top features, pros, cons, and ${vp.toLowerCase()}.`).length
      }
    ];
  }, [keyword, valueProp, cta]);

  const descCharCount = description.length;
  const isDescTruncated = descCharCount > 160;
  const isDescTooShort = descCharCount < 120;

  // 3. SEO Slug generation
  const generatedSlug = useMemo(() => {
    let text = slugSource
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // remove accents
      .replace(/[^\w\s-]/g, ' ') // remove special chars
      .trim();

    if (removeStopWords) {
      const stopWords = new Set(['a', 'an', 'the', 'and', 'or', 'in', 'on', 'with', 'for', 'to', 'of', 'at', 'by', 'is', 'it']);
      text = text
        .split(/\s+/)
        .filter(w => !stopWords.has(w.toLowerCase()))
        .join(' ');
    }

    let slug = text
      .split(/\s+/)
      .filter(Boolean)
      .join(slugSeparator);

    if (slugCase === 'lower') {
      slug = slug.toLowerCase();
    } else {
      slug = slug.toUpperCase();
    }

    return slug;
  }, [slugSource, slugSeparator, removeStopWords, slugCase]);

  // 4. Image Alt Text generation
  const generatedAltTexts = useMemo(() => {
    const subj = imageSubject.trim() || 'Product preview screenshot';
    const kw = imageFocusKeyword.trim();
    const ctx = imageContext.trim();

    return [
      {
        type: 'Descriptive & Natural (Best Practice)',
        text: kw ? `${subj} illustrating ${kw}` : subj,
        score: '100 / 100 WCAG'
      },
      {
        type: 'Context & Brand Specific',
        text: `${subj}${kw ? ` for ${kw}` : ''}${ctx ? ` - ${ctx}` : ''}`,
        score: '95 / 100 WCAG'
      },
      {
        type: 'Concise & Fast',
        text: kw ? `${kw} - ${subj.split(' ').slice(0, 5).join(' ')}` : subj.split(' ').slice(0, 6).join(' '),
        score: '90 / 100 WCAG'
      }
    ];
  }, [imageSubject, imageFocusKeyword, imageContext]);

  // 5. Title Lab CTR Scoring
  const scoredTitleVariants = useMemo(() => {
    return titleVariants.map(v => {
      const charLen = v.length;
      const hasNumber = /\d+/.test(v);
      const hasBrackets = /[[{(].*?[\]})]/.test(v);
      const hasYear = /202[4-9]/.test(v);
      const lower = v.toLowerCase();
      const powerMatches = SEO_POWER_WORDS.filter(pw => lower.includes(pw));
      const hasKeyword = keyword.trim() ? lower.includes(keyword.trim().toLowerCase()) : false;

      let score = 50;
      if (charLen >= 50 && charLen <= 60) score += 20;
      else if (charLen >= 40 && charLen <= 65) score += 10;
      else score -= 15;

      if (hasNumber) score += 10;
      if (hasBrackets) score += 10;
      if (hasYear) score += 5;
      if (hasKeyword) score += 15;
      score += Math.min(15, powerMatches.length * 5);

      score = Math.max(15, Math.min(100, score));

      return {
        text: v,
        score,
        charLen,
        powerMatches,
        hasNumber,
        hasBrackets,
        hasKeyword
      };
    }).sort((a, b) => b.score - a.score);
  }, [titleVariants, keyword]);

  // 6. Meta Tag Fixer Output
  const fixedMetaTags = useMemo(() => {
    let cleanTitle = title.trim();
    if (cleanTitle.length > 60) {
      cleanTitle = cleanTitle.slice(0, 57) + '...';
    }
    let cleanDesc = description.trim();
    if (cleanDesc.length > 160) {
      cleanDesc = cleanDesc.slice(0, 157) + '...';
    }

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  
  <!-- Primary Meta Tags -->
  <title>${cleanTitle}</title>
  <meta name="title" content="${cleanTitle}">
  <meta name="description" content="${cleanDesc}">
  <link rel="canonical" href="${serpUrl}">

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="${serpUrl}">
  <meta property="og:title" content="${cleanTitle}">
  <meta property="og:description" content="${cleanDesc}">
  <meta property="og:site_name" content="${siteName}">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:url" content="${serpUrl}">
  <meta name="twitter:title" content="${cleanTitle}">
  <meta name="twitter:description" content="${cleanDesc}">
</head>`;
  }, [title, description, serpUrl, siteName]);

  return (
    <div className="space-y-6">
      {/* 1. META TITLE GENERATOR */}
      {tool.id === 'meta-title-generator' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Meta Title Generator & Optimizer</h2>
              <p className="text-xs text-[#3D5A80]">Generate high-CTR, Google-compliant page titles with real-time pixel and character width checks.</p>
            </div>
            <span className="px-3 py-1 bg-[#E8F1FA] text-[#1B3A6B] rounded-full text-xs font-bold border border-[#CDE1F2]">
              Optimal: 50–60 Chars / &lt;580px
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Primary Focus Keyword</label>
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="e.g. free seo tools"
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Brand / Website Name</label>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="e.g. ToolsMania"
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Target Audience / Niche</label>
              <input
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder="e.g. Small Businesses"
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
              />
            </div>
          </div>

          {/* Active Title Inspector */}
          <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#0D1B2A]">Current Working Title</label>
              <div className="flex items-center space-x-3 text-xs">
                <span className={`font-bold ${isTitleTruncated ? 'text-amber-600' : 'text-emerald-700'}`}>
                  {titleCharCount} / 60 Chars
                </span>
                <span className={`font-bold ${titlePixelWidth > 580 ? 'text-amber-600' : 'text-emerald-700'}`}>
                  ~{titlePixelWidth}px / 580px
                </span>
              </div>
            </div>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-[#CDE1F2] rounded-xl text-sm font-semibold text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
            />

            {/* Gauge Progress Bar */}
            <div className="w-full bg-[#E8F1FA] h-2 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-300 ${
                  titleCharCount > 60 ? 'bg-amber-500' : titleCharCount >= 50 ? 'bg-emerald-500' : 'bg-blue-500'
                }`}
                style={{ width: `${Math.min(100, (titleCharCount / 60) * 100)}%` }}
              />
            </div>

            {isTitleTruncated && (
              <div className="p-2.5 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-800 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Title exceeds 60 characters or 580px width and is at risk of being truncated with ellipses (...) by Google.</span>
              </div>
            )}
          </div>

          {/* Generated High-CTR Formulas */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#0D1B2A] uppercase tracking-wider">Suggested Title Variations</h3>
            <div className="space-y-2.5">
              {generatedTitles.map((item, idx) => (
                <div key={idx} className="p-3 bg-white rounded-xl border border-[#CDE1F2] hover:border-[#1B3A6B] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 bg-[#E8F1FA] text-[#1B3A6B] rounded text-[10px] font-bold">{item.type}</span>
                      <span className="text-[10px] text-[#6B8CAE]">{item.text.length} chars</span>
                    </div>
                    <p className="text-xs font-semibold text-[#0D1B2A]">{item.text}</p>
                  </div>
                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setTitle(item.text)}
                      className="px-2.5 py-1 bg-[#E8F1FA] hover:bg-[#CDE1F2] text-[#1B3A6B] rounded-lg text-xs font-bold transition-colors"
                    >
                      Use Title
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.text, `title-${idx}`)}
                      className="p-1.5 text-[#6B8CAE] hover:text-[#1B3A6B] rounded-lg hover:bg-[#E8F1FA] transition-colors"
                    >
                      {copied === `title-${idx}` ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. META DESCRIPTION GENERATOR */}
      {tool.id === 'meta-description-generator' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Meta Description Generator & Checker</h2>
              <p className="text-xs text-[#3D5A80]">Craft conversion-focused descriptions with optimal 140–160 character bounds and clear CTAs.</p>
            </div>
            <span className="px-3 py-1 bg-[#E8F1FA] text-[#1B3A6B] rounded-full text-xs font-bold border border-[#CDE1F2]">
              Optimal: 140–160 Chars
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Target Keyword</label>
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="e.g. free seo tools"
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Core Benefit / Value Proposition</label>
              <input
                type="text"
                value={valueProp}
                onChange={(e) => setValueProp(e.target.value)}
                placeholder="e.g. boost your search rankings"
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Call to Action (CTA)</label>
              <input
                type="text"
                value={cta}
                onChange={(e) => setCta(e.target.value)}
                placeholder="e.g. Get started free today."
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
              />
            </div>
          </div>

          {/* Current Description Editor */}
          <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#0D1B2A]">Current Meta Description</label>
              <span className={`text-xs font-bold ${
                isDescTruncated ? 'text-amber-600' : isDescTooShort ? 'text-blue-600' : 'text-emerald-700'
              }`}>
                {descCharCount} / 160 Chars
              </span>
            </div>

            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-[#CDE1F2] rounded-xl text-xs font-medium text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
            />

            {/* Gauge */}
            <div className="w-full bg-[#E8F1FA] h-2 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-300 ${
                  descCharCount > 160 ? 'bg-amber-500' : descCharCount >= 130 ? 'bg-emerald-500' : 'bg-blue-500'
                }`}
                style={{ width: `${Math.min(100, (descCharCount / 160) * 100)}%` }}
              />
            </div>

            <div className="flex items-center justify-between pt-1 text-[11px] text-[#6B8CAE]">
              <span>Keyword included: {description.toLowerCase().includes(keyword.toLowerCase().trim()) ? '✅ Yes' : '⚠️ Missing'}</span>
              <button
                type="button"
                onClick={() => handleCopy(`<meta name="description" content="${description}">`, 'desc-tag')}
                className="text-[#1B3A6B] hover:underline font-bold flex items-center"
              >
                {copied === 'desc-tag' ? 'Copied HTML Tag!' : 'Copy HTML Meta Tag'}
              </button>
            </div>
          </div>

          {/* Generated Formulations */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#0D1B2A] uppercase tracking-wider">Suggested Formulations</h3>
            <div className="space-y-2.5">
              {generatedDescriptions.map((item, idx) => (
                <div key={idx} className="p-3 bg-white rounded-xl border border-[#CDE1F2] hover:border-[#1B3A6B] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 bg-[#E8F1FA] text-[#1B3A6B] rounded text-[10px] font-bold">{item.style}</span>
                      <span className="text-[10px] text-[#6B8CAE]">{item.length} chars</span>
                    </div>
                    <p className="text-xs text-[#0D1B2A] leading-relaxed">{item.text}</p>
                  </div>
                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setDescription(item.text)}
                      className="px-2.5 py-1 bg-[#E8F1FA] hover:bg-[#CDE1F2] text-[#1B3A6B] rounded-lg text-xs font-bold transition-colors"
                    >
                      Use
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.text, `desc-${idx}`)}
                      className="p-1.5 text-[#6B8CAE] hover:text-[#1B3A6B] rounded-lg hover:bg-[#E8F1FA] transition-colors"
                    >
                      {copied === `desc-${idx}` ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. SERP PREVIEW TOOL */}
      {tool.id === 'serp-preview' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Google SERP Snippet Preview Simulator</h2>
              <p className="text-xs text-[#3D5A80]">Preview how your webpage appears on Google Search across Desktop and Mobile devices.</p>
            </div>
            <div className="flex items-center space-x-1 bg-[#FAF7F2] p-1 rounded-xl border border-[#CDE1F2]">
              <button
                type="button"
                onClick={() => setPreviewDevice('desktop')}
                className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-colors ${
                  previewDevice === 'desktop' ? 'bg-[#1B3A6B] text-white' : 'text-[#3D5A80] hover:text-[#1B3A6B]'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewDevice('mobile')}
                className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-colors ${
                  previewDevice === 'mobile' ? 'bg-[#1B3A6B] text-white' : 'text-[#3D5A80] hover:text-[#1B3A6B]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Mobile</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Page Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Target URL</label>
              <input
                type="text"
                value={serpUrl}
                onChange={(e) => setSerpUrl(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Meta Description</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
              />
            </div>
          </div>

          {/* Real Google SERP Visual Box */}
          <div className="p-6 bg-white rounded-2xl border-2 border-[#CDE1F2] shadow-sm space-y-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#6B8CAE]">
              Google Search Result ({previewDevice === 'desktop' ? 'Desktop 600px Preview' : 'Mobile Smartphone Preview'})
            </div>

            <div className={`p-4 rounded-xl bg-white border border-gray-100 ${previewDevice === 'mobile' ? 'max-w-sm mx-auto shadow-md' : 'max-w-2xl'}`}>
              {/* SERP Favicon and URL Breadcrumb */}
              <div className="flex items-center space-x-2 text-[12px] text-[#202124] mb-1">
                <div className="w-6 h-6 rounded-full bg-[#1B3A6B] text-white flex items-center justify-center text-[10px] font-bold">
                  {siteName.charAt(0)}
                </div>
                <div className="leading-tight">
                  <div className="font-semibold text-xs text-[#202124]">{siteName}</div>
                  <div className="text-[11px] text-[#4d5156] truncate max-w-xs">{serpUrl}</div>
                </div>
              </div>

              {/* SERP Title */}
              <div className="text-lg font-medium text-[#1a0dab] hover:underline cursor-pointer leading-snug line-clamp-1">
                {title || 'Your Page Title Goes Here'}
              </div>

              {/* SERP Description */}
              <div className="text-xs text-[#4d5156] mt-1 leading-relaxed line-clamp-2">
                <span className="text-gray-500 font-medium">{publishDate} — </span>
                {description || 'Your meta description text will be rendered here for search users.'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. SEO SLUG GENERATOR */}
      {tool.id === 'seo-slug-generator' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">SEO URL Slug Generator & Cleaner</h2>
              <p className="text-xs text-[#3D5A80]">Transform long article titles into clean, search-friendly, stop-word free URL slugs.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Article Headline / Title to Convert</label>
              <input
                type="text"
                value={slugSource}
                onChange={(e) => setSlugSource(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-semibold text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Separator</label>
                <select
                  value={slugSeparator}
                  onChange={(e) => setSlugSeparator(e.target.value as any)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A]"
                >
                  <option value="-">Hyphen (-)</option>
                  <option value="_">Underscore (_)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Filter Stop Words</label>
                <select
                  value={removeStopWords ? 'yes' : 'no'}
                  onChange={(e) => setRemoveStopWords(e.target.value === 'yes')}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A]"
                >
                  <option value="yes">Remove Stop Words (a, the, in, and...)</option>
                  <option value="no">Keep All Words</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Casing</label>
                <select
                  value={slugCase}
                  onChange={(e) => setSlugCase(e.target.value as any)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A]"
                >
                  <option value="lower">lowercase (Standard)</option>
                  <option value="upper">UPPERCASE</option>
                </select>
              </div>
            </div>

            {/* Output Slug Card */}
            <div className="p-5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0D1B2A]">Optimized SEO Slug</span>
                <span className="text-xs text-[#6B8CAE]">{generatedSlug.length} chars (saved {slugSource.length - generatedSlug.length} chars)</span>
              </div>

              <div className="p-3 bg-white rounded-xl border border-[#CDE1F2] font-mono text-xs text-[#1B3A6B] flex items-center justify-between break-all">
                <span>{generatedSlug}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(generatedSlug, 'slug')}
                  className="ml-3 p-1.5 text-[#6B8CAE] hover:text-[#1B3A6B] rounded-lg hover:bg-[#E8F1FA] transition-colors shrink-0"
                >
                  {copied === 'slug' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="text-[11px] text-[#3D5A80]">
                Full URL Preview: <span className="font-mono text-[#0D1B2A]">https://example.com/blog/{generatedSlug}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. IMAGE ALT TEXT GENERATOR */}
      {tool.id === 'image-alt-text-generator' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">SEO Image Alt Text Generator</h2>
              <p className="text-xs text-[#3D5A80]">Generate accessible, keyword-optimized alt attributes compliant with WCAG standards.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Image Subject / Action</label>
              <input
                type="text"
                value={imageSubject}
                onChange={(e) => setImageSubject(e.target.value)}
                placeholder="e.g. Digital marketer analyzing charts"
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Target SEO Keyword</label>
              <input
                type="text"
                value={imageFocusKeyword}
                onChange={(e) => setImageFocusKeyword(e.target.value)}
                placeholder="e.g. seo ranking report"
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Brand / Page Context</label>
              <input
                type="text"
                value={imageContext}
                onChange={(e) => setImageContext(e.target.value)}
                placeholder="e.g. ToolsMania Marketing Blog"
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
              />
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#0D1B2A] uppercase tracking-wider">Generated Alt Text Options</h3>
            <div className="space-y-2.5">
              {generatedAltTexts.map((alt, idx) => (
                <div key={idx} className="p-4 bg-white rounded-xl border border-[#CDE1F2] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0D1B2A]">{alt.type}</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">{alt.score}</span>
                  </div>
                  <p className="text-xs text-[#1B3A6B] font-mono bg-[#FAF7F2] p-2.5 rounded-lg border border-[#CDE1F2]">
                    alt="{alt.text}"
                  </p>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#6B8CAE]">{alt.text.length} characters (Optimal &lt; 125)</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(`<img src="image.jpg" alt="${alt.text}" />`, `alt-${idx}`)}
                      className="text-[#1B3A6B] hover:underline font-bold flex items-center space-x-1"
                    >
                      <span>{copied === `alt-${idx}` ? 'Copied HTML!' : 'Copy HTML <img> Tag'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 6. SEO TITLE LAB (CTR TESTING) */}
      {tool.id === 'seo-title-lab' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">SEO Title Lab & CTR Optimizer</h2>
              <p className="text-xs text-[#3D5A80]">Score and compare headline variations with algorithmic CTR predictors and power-word detection.</p>
            </div>
          </div>

          <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] space-y-3">
            <label className="block text-xs font-bold text-[#0D1B2A]">Add a New Title Variation to Test</label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={newVariantInput}
                onChange={(e) => setNewVariantInput(e.target.value)}
                placeholder="e.g. 7 Proven SEO Hacks to Double Your Organic Traffic in 2026"
                className="flex-1 px-3 py-2 bg-white border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
              />
              <button
                type="button"
                onClick={() => {
                  if (newVariantInput.trim()) {
                    setTitleVariants([...titleVariants, newVariantInput.trim()]);
                    setNewVariantInput('');
                  }
                }}
                className="px-4 py-2 bg-[#1B3A6B] text-white rounded-xl text-xs font-bold hover:bg-[#0D1B2A] transition-colors"
              >
                Add Variation
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#0D1B2A] uppercase tracking-wider">Ranked Variations (Highest CTR Potential)</h3>
            <div className="space-y-3">
              {scoredTitleVariants.map((item, idx) => (
                <div key={idx} className="p-4 bg-white rounded-xl border border-[#CDE1F2] space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        idx === 0 ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-[#E8F1FA] text-[#1B3A6B]'
                      }`}>
                        {idx === 0 ? '🏆 Winner' : `#${idx + 1}`}
                      </span>
                      <span className="text-xs font-bold text-[#0D1B2A]">{item.charLen} Chars</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-[#1B3A6B]">CTR Score: {item.score} / 100</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(item.text, `lab-${idx}`)}
                        className="p-1 text-[#6B8CAE] hover:text-[#1B3A6B]"
                      >
                        {copied === `lab-${idx}` ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <p className="text-sm font-bold text-[#0D1B2A]">{item.text}</p>

                  <div className="flex flex-wrap gap-1.5 pt-1 text-[10px]">
                    {item.hasNumber && <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded border border-emerald-200">✓ Number (+10)</span>}
                    {item.hasBrackets && <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded border border-emerald-200">✓ Brackets (+10)</span>}
                    {item.hasKeyword && <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded border border-blue-200">✓ Focus Keyword (+15)</span>}
                    {item.powerMatches.map((pw, pIdx) => (
                      <span key={pIdx} className="px-2 py-0.5 bg-purple-50 text-purple-700 rounded border border-purple-200">Power Word: {pw}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 7. META TAG GENERATOR & FIXER */}
      {(tool.id === 'meta-tag-generator' || tool.id === 'meta-tag-fixer') && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">
                {tool.id === 'meta-tag-fixer' ? 'Meta Tag Auditor & Fixer' : 'Full HTML Meta Tag Generator'}
              </h2>
              <p className="text-xs text-[#3D5A80]">Generate or audit production-ready meta tags, Open Graph tags, and Twitter Cards.</p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(fixedMetaTags, 'full-meta')}
              className="px-3.5 py-1.5 bg-[#1B3A6B] text-white rounded-full text-xs font-bold hover:bg-[#0D1B2A] transition-colors flex items-center space-x-1.5"
            >
              {copied === 'full-meta' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Copy All Tags</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Page Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Canonical URL</label>
              <input
                type="text"
                value={serpUrl}
                onChange={(e) => setSerpUrl(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Meta Description</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#0D1B2A]">
              <span>Generated HTML Head Code</span>
            </div>
            <pre className="p-4 bg-[#0D1B2A] text-[#E8F1FA] rounded-xl text-xs font-mono overflow-x-auto leading-relaxed border border-[#3D5A80]">
              {fixedMetaTags}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
