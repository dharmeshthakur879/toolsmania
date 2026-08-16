import React, { useState, useMemo } from 'react';
import { 
  ShieldCheck, CheckCircle2, AlertCircle, Copy, Check, 
  Sparkles, Award, ArrowRight, User, TrendingUp, Hash,
  BarChart2, HelpCircle, RefreshCw, Layers
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { 
  auditSocialProfile, 
  analyzePostVirality 
} from '../../../utils/socialUtils';

interface SocialAuditorsProps {
  tool: ToolDefinition;
}

export const SocialAuditors: React.FC<SocialAuditorsProps> = ({ tool }) => {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  /* --------------------------------------------------------------------------
     1. SOCIAL PROFILE AUDIT & BIO GRADER
     -------------------------------------------------------------------------- */
  const [auditPlatform, setAuditPlatform] = useState<'instagram' | 'twitter' | 'linkedin' | 'tiktok'>('instagram');
  const [auditName, setAuditName] = useState('Alex Rivera | SaaS & AI Growth');
  const [auditHandle, setAuditHandle] = useState('@alexrivera_ai');
  const [auditBio, setAuditBio] = useState(
    `✦ Helping creators scale to $10k/mo with automated systems\n✦ Built 3 SaaS tools & 25k+ community\n👇 Grab the free workflow toolkit\nhttps://toolsmania.app/free`
  );
  const [auditUrl, setAuditUrl] = useState('https://toolsmania.app/free');
  const [auditAudience, setAuditAudience] = useState('SaaS founders and creators');
  const [auditNiche, setAuditNiche] = useState('AI productivity tools');

  const profileAuditResult = useMemo(() => {
    return auditSocialProfile({
      platform: auditPlatform,
      fullName: auditName,
      handle: auditHandle,
      bioText: auditBio,
      websiteUrl: auditUrl,
      targetAudience: auditAudience,
      niche: auditNiche
    });
  }, [auditPlatform, auditName, auditHandle, auditBio, auditUrl, auditAudience, auditNiche]);

  /* --------------------------------------------------------------------------
     2. VIRAL TWEET & POST ANALYZER
     -------------------------------------------------------------------------- */
  const [viralDraftText, setViralDraftText] = useState(
    `Most people waste 15+ hours every week on manual busywork.\n\nHere are 3 simple frameworks top 1% creators use to automate their output in 2026:\n\n1. Zero-context switching: Group all deep work into 90-minute blocks.\n\n2. Reusable templates: Never write a cold post or email from scratch.\n\n3. Client-side tools: Eliminate slow cloud roundtrips.\n\nWhat is one system you rely on every day? Drop your take below 👇`
  );

  const viralAnalysisResult = useMemo(() => {
    return analyzePostVirality(viralDraftText);
  }, [viralDraftText]);

  /* --------------------------------------------------------------------------
     3. HASHTAG DENSITY & QUALITY ANALYZER
     -------------------------------------------------------------------------- */
  const [tagAnalyzeInput, setTagAnalyzeInput] = useState(
    `#productivity #saas #growth #marketing #solopreneur #software #viral #motivation #buildinpublic #tech2026`
  );

  const hashtagAnalysisResult = useMemo(() => {
    const rawTags: string[] = (tagAnalyzeInput.match(/#[a-zA-Z0-9_]+/g) || []).map((t) => t.toLowerCase());
    const uniqueTags: string[] = Array.from(new Set(rawTags));
    const duplicates = rawTags.length - uniqueTags.length;

    let score = 85;
    const notes: string[] = [];

    if (uniqueTags.length === 0) {
      return { count: 0, uniqueCount: 0, duplicates: 0, score: 0, verdict: 'No Hashtags Found', notes: ['Enter hashtags to analyze.'] };
    }

    if (uniqueTags.length > 15) {
      score -= 20;
      notes.push('Exceeds modern recommended cap of 3-8 targeted tags. Algorithms may treat excessive tags as spam.');
    } else if (uniqueTags.length >= 3 && uniqueTags.length <= 8) {
      score += 10;
      notes.push('Optimal hashtag density (3-8 tags) for modern semantic search indexing.');
    }

    if (duplicates > 0) {
      score -= 15;
      notes.push(`Found ${duplicates} duplicate tags. Deduplication applied.`);
    }

    const bannedKeywords = ['followforfollow', 'likeforlike', 'f4f', 'l4l', 'gaintrick', 'sub4sub'];
    const hasBanned = uniqueTags.some((t: string) => bannedKeywords.some((b) => t.includes(b)));
    if (hasBanned) {
      score -= 30;
      notes.push('Detected low-quality engagement pods/follow-for-follow tags that harm account trust score.');
    }

    return {
      count: rawTags.length,
      uniqueCount: uniqueTags.length,
      duplicates,
      score: Math.max(10, Math.min(100, score)),
      verdict: score >= 80 ? 'Healthy Targeted Tag Set' : score >= 60 ? 'Moderate Quality' : 'Needs Optimization',
      notes
    };
  }, [tagAnalyzeInput]);

  return (
    <div className="space-y-6">
      {/* 1. SOCIAL PROFILE AUDIT & PROFILE OPTIMIZATION CHECKER */}
      {(tool.id === 'social-profile-audit' || tool.id === 'profile-optimization-checker') && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Platform</label>
                <select
                  value={auditPlatform}
                  onChange={(e) => setAuditPlatform(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                >
                  <option value="instagram">Instagram</option>
                  <option value="twitter">X / Twitter</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="tiktok">TikTok</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Full Name & Keyword Title *</label>
                <input
                  type="text"
                  value={auditName}
                  onChange={(e) => setAuditName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Handle / Username</label>
                <input
                  type="text"
                  value={auditHandle}
                  onChange={(e) => setAuditHandle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-[#3D5A80]">Current Bio Text *</label>
                <span className={`text-[11px] font-bold ${
                  profileAuditResult.characterCount > profileAuditResult.characterLimit ? 'text-rose-600' : 'text-[#6B8CAE]'
                }`}>
                  {profileAuditResult.characterCount} / {profileAuditResult.characterLimit} chars
                </span>
              </div>
              <textarea
                rows={4}
                value={auditBio}
                onChange={(e) => setAuditBio(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-sans text-[#0D1B2A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Website / Bio Link</label>
                <input
                  type="text"
                  value={auditUrl}
                  onChange={(e) => setAuditUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Target Audience</label>
                <input
                  type="text"
                  value={auditAudience}
                  onChange={(e) => setAuditAudience(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Core Niche / Topic</label>
                <input
                  type="text"
                  value={auditNiche}
                  onChange={(e) => setAuditNiche(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
            </div>
          </div>

          {/* Audit Results */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-2 sm:col-span-1 text-center sm:text-left">
              <span className="text-[11px] font-semibold text-[#6B8CAE] uppercase tracking-wider block">Profile Score</span>
              <div className="flex items-baseline justify-center sm:justify-start space-x-2">
                <span className="text-4xl font-serif-display font-black text-[#0D1B2A]">
                  {profileAuditResult.overallScore}
                </span>
                <span className="text-lg font-bold text-[#6B8CAE]">/ 100</span>
                <span className="text-sm font-bold px-2 py-0.5 bg-[#E8F1FA] text-[#1B3A6B] rounded-full ml-2">
                  Grade {profileAuditResult.grade}
                </span>
              </div>

              <div className="pt-3 border-t border-[#E8F1FA] space-y-2">
                {Object.entries(profileAuditResult.categoryScores).map(([key, cat]: [string, any]) => (
                  <div key={key} className="flex justify-between items-center text-xs">
                    <span className="text-[#3D5A80] capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                    <span className="font-bold text-[#0D1B2A]">{cat.score}/{cat.max}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3 sm:col-span-2">
              <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] block">
                Audited Strengths & Actionable Fixes
              </span>
              <div className="space-y-2">
                {profileAuditResult.detectedStrengths.map((s, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-xs text-emerald-800 bg-emerald-50/70 p-2 rounded-xl border border-emerald-100">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </div>
                ))}
                {profileAuditResult.actionableImprovements.map((imp, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-xs text-amber-800 bg-amber-50/70 p-2 rounded-xl border border-amber-100">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <span>{imp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3 High-Converting Bio Rewrites */}
          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3">
            <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
              Tailored Bio Rewrites for Higher Conversion
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {profileAuditResult.rewrittenBioOptions.map((bio, idx) => (
                <div key={idx} className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] flex flex-col justify-between space-y-3">
                  <div className="text-xs text-[#0D1B2A] whitespace-pre-wrap leading-relaxed">
                    {bio}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(bio, `audit-bio-${idx}`)}
                    className="text-xs font-semibold text-[#1B3A6B] hover:underline flex items-center space-x-1"
                  >
                    {copied === `audit-bio-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied === `audit-bio-${idx}` ? 'Copied' : 'Use Bio'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. VIRAL TWEET & POST ANALYZER */}
      {tool.id === 'viral-tweet-analyzer' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Post Draft to Analyze *</label>
              <textarea
                rows={6}
                value={viralDraftText}
                onChange={(e) => setViralDraftText(e.target.value)}
                placeholder="Paste your post or tweet draft..."
                className="w-full p-3.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-sans text-[#0D1B2A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-2 sm:col-span-1">
              <span className="text-[11px] font-semibold text-[#6B8CAE] uppercase tracking-wider block">Virality Potential</span>
              <div className="flex items-baseline space-x-2">
                <span className="text-4xl font-serif-display font-black text-[#0D1B2A]">
                  {viralAnalysisResult.viralScore}
                </span>
                <span className="text-xs text-[#6B8CAE]">/ 100</span>
              </div>
              <span className="text-xs font-bold text-[#1B3A6B] block">
                {viralAnalysisResult.verdict}
              </span>
              <div className="pt-2 border-t border-[#E8F1FA] text-[11px] text-[#3D5A80] space-y-1">
                <div>Readability: <strong className="text-[#0D1B2A]">{viralAnalysisResult.readabilityGrade}</strong></div>
                <div>Word Count: <strong className="text-[#0D1B2A]">{viralAnalysisResult.metrics.wordCount}</strong></div>
                <div>Characters: <strong className="text-[#0D1B2A]">{viralAnalysisResult.metrics.characterCount}</strong></div>
              </div>
            </div>

            <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3 sm:col-span-2">
              <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
                Algorithmic Evaluation Factors
              </span>
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/80">
                  <div className="flex justify-between font-bold text-[#0D1B2A] mb-1">
                    <span>Hook Quality</span>
                    <span className="text-[#1B3A6B]">{viralAnalysisResult.hookEvaluation.hookStrength}</span>
                  </div>
                  <p className="text-[#3D5A80]">{viralAnalysisResult.hookEvaluation.feedback}</p>
                </div>

                <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/80">
                  <div className="flex justify-between font-bold text-[#0D1B2A] mb-1">
                    <span>Spacing & Mobile Pacing</span>
                    <span className="text-[#1B3A6B]">{viralAnalysisResult.pacingEvaluation.spacingScore}/25 pts</span>
                  </div>
                  <p className="text-[#3D5A80]">{viralAnalysisResult.pacingEvaluation.feedback}</p>
                </div>

                <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/80">
                  <div className="flex justify-between font-bold text-[#0D1B2A] mb-1">
                    <span>Call-to-Action Driver</span>
                    <span className="text-[#1B3A6B]">{viralAnalysisResult.ctaEvaluation.ctaDetected ? 'Detected' : 'Missing'}</span>
                  </div>
                  <p className="text-[#3D5A80]">{viralAnalysisResult.ctaEvaluation.feedback}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. HASHTAG ANALYZER */}
      {tool.id === 'hashtag-analyzer' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Hashtag Set to Analyze *</label>
              <textarea
                rows={4}
                value={tagAnalyzeInput}
                onChange={(e) => setTagAnalyzeInput(e.target.value)}
                placeholder="Paste hashtags e.g. #productivity #saas #creator..."
                className="w-full p-3.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-mono text-[#0D1B2A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] block">Tag Set Quality</span>
              <span className="text-2xl font-serif-display font-extrabold text-[#0D1B2A]">
                {hashtagAnalysisResult.score} / 100
              </span>
              <span className="text-[10px] text-emerald-600 font-bold block mt-0.5">{hashtagAnalysisResult.verdict}</span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] block">Unique Hashtags</span>
              <span className="text-2xl font-serif-display font-extrabold text-[#1B3A6B]">
                {hashtagAnalysisResult.uniqueCount} tags
              </span>
              <span className="text-[10px] text-[#6B8CAE] block mt-0.5">{hashtagAnalysisResult.duplicates} duplicates removed</span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] block">Target Density</span>
              <span className="text-2xl font-serif-display font-extrabold text-[#3D5A80]">
                {hashtagAnalysisResult.uniqueCount <= 8 ? 'Optimal' : 'High Density'}
              </span>
              <span className="text-[10px] text-[#6B8CAE] block mt-0.5">3-8 tags recommended</span>
            </div>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-2">
            <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
              Algorithmic Feedback
            </span>
            <ul className="space-y-1.5 text-xs text-[#3D5A80]">
              {hashtagAnalysisResult.notes.map((note, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1B3A6B] shrink-0 mt-0.5" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
