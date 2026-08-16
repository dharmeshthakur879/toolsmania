import React, { useState, useMemo } from 'react';
import { 
  Sparkles, Copy, Check, RefreshCw, Hash, Layers, 
  MessageSquare, Share2, Youtube, Instagram, Twitter, 
  Linkedin, Facebook, Video, CheckCircle2, ArrowRight, 
  Tag, List, Lightbulb, User, AtSign, Compass, Edit3
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { 
  generateInstagramCaptions,
  generateLinkedInPost,
  generateTweetThread,
  generateYouTubeTitleSuite,
  generateYouTubeDescription,
  generateYouTubeTags,
  generateViralHooks,
  generateCallToActions,
  generateSmartHashtags,
  mixHashtags
} from '../../../utils/socialUtils';

interface SocialPostGeneratorsProps {
  tool: ToolDefinition;
}

export const SocialPostGenerators: React.FC<SocialPostGeneratorsProps> = ({ tool }) => {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  /* --------------------------------------------------------------------------
     STATE HOOKS FOR ALL GENERATOR TOOLS
     -------------------------------------------------------------------------- */
  // Generic inputs
  const [topic, setTopic] = useState('10 productivity systems that save 15+ hours every week');
  const [niche, setNiche] = useState('Tech & SaaS Solopreneurs');
  const [tone, setTone] = useState<'bold' | 'educational' | 'storytelling' | 'aesthetic' | 'casual'>('educational');
  const [targetAudience, setTargetAudience] = useState('Founders, creators & developers');
  const [callToAction, setCallToAction] = useState('Save this post and drop your thoughts below');

  // Instagram specific
  const [igTheme, setIgTheme] = useState<'educational' | 'storytelling' | 'behind-the-scenes' | 'promotional' | 'casual'>('educational');
  const [includeIgTags, setIncludeIgTags] = useState(true);

  // LinkedIn specific
  const [linkedInFramework, setLinkedInFramework] = useState<'contrarian' | 'framework' | 'story' | 'checklist' | 'case-study'>('contrarian');
  const [coreLesson, setCoreLesson] = useState('Simplicity scales, over-engineering fails');
  const [profession, setProfession] = useState('Full Stack Developer & AI Engineer');

  // YouTube specific
  const [videoSummary, setVideoSummary] = useState('In this video, we break down step-by-step how to build automated content workflows with zero code.');
  const [affiliateNotice, setAffiliateNotice] = useState(true);

  // Hashtag mixer specific
  const [seedList1, setSeedList1] = useState('fitness, workout, health, gym, routine');
  const [seedList2, setSeedList2] = useState('tips, daily, motivation, coach, mindset');

  // CTA specific
  const [ctaObjective, setCtaObjective] = useState<'engagement' | 'sales' | 'follows' | 'saves' | 'clicks'>('engagement');

  // Username generator specific
  const [keywordName, setKeywordName] = useState('Alex Rivera');
  const [usernameStyle, setUsernameStyle] = useState<'creator' | 'minimal' | 'tech' | 'aesthetic'>('creator');

  /* --------------------------------------------------------------------------
     COMPUTED GENERATED OUTPUTS
     -------------------------------------------------------------------------- */
  const generatedInstagramCaptions = useMemo(() => {
    return generateInstagramCaptions({
      topic,
      theme: igTheme,
      cta: callToAction,
      includeHashtags: includeIgTags
    });
  }, [topic, igTheme, callToAction, includeIgTags]);

  const generatedLinkedInPost = useMemo(() => {
    return generateLinkedInPost({
      topic,
      audience: targetAudience,
      lesson: coreLesson,
      framework: linkedInFramework
    });
  }, [topic, targetAudience, coreLesson, linkedInFramework]);

  const generatedLinkedInHeadlines = useMemo(() => {
    const prof = profession || 'Software Engineer';
    const aud = targetAudience || 'high-growth tech teams';
    return [
      `${prof} | Helping ${aud} build fast, scalable digital products | Ex-Google`,
      `Building the future of SaaS | ${prof} | 10k+ readers | Sharing daily engineering playbooks`,
      `${prof} ✦ Guiding ${aud} from 0 to 1 with modern cloud systems 🚀`,
      `Senior ${prof} & Advisor | Keynote Speaker | Helping ${aud} scale 10x without tech debt`
    ];
  }, [profession, targetAudience]);

  const generatedTweets = useMemo(() => {
    return generateTweetThread({
      topic,
      callToAction
    });
  }, [topic, callToAction]);

  const generatedYouTubeTitles = useMemo(() => {
    return generateYouTubeTitleSuite(topic);
  }, [topic]);

  const generatedYouTubeDesc = useMemo(() => {
    return generateYouTubeDescription({
      videoTitle: topic,
      summary: videoSummary,
      affiliateDisclaimer: affiliateNotice
    });
  }, [topic, videoSummary, affiliateNotice]);

  const generatedYouTubeTagsResult = useMemo(() => {
    return generateYouTubeTags(topic);
  }, [topic]);

  const generatedHooks = useMemo(() => {
    return generateViralHooks(topic, niche);
  }, [topic, niche]);

  const generatedCtas = useMemo(() => {
    return generateCallToActions(ctaObjective);
  }, [ctaObjective]);

  const generatedSmartTags = useMemo(() => {
    return generateSmartHashtags({
      keyword: topic + ' ' + niche
    });
  }, [topic, niche]);

  const mixedHashtagsResult = useMemo(() => {
    const l1 = seedList1.split(',').map((s) => s.trim()).filter(Boolean);
    const l2 = seedList2.split(',').map((s) => s.trim()).filter(Boolean);
    return mixHashtags(l1, l2);
  }, [seedList1, seedList2]);

  const generatedUsernames = useMemo(() => {
    const clean = keywordName.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (usernameStyle === 'minimal') {
      return [
        `the.${clean}`,
        `its${clean}`,
        `${clean}.co`,
        `hey${clean}`,
        `${clean}studio`,
        `${clean}labs`
      ];
    } else if (usernameStyle === 'tech') {
      return [
        `${clean}.dev`,
        `${clean}ai`,
        `${clean}_tech`,
        `buildwith${clean}`,
        `${clean}code`,
        `${clean}systems`
      ];
    } else if (usernameStyle === 'aesthetic') {
      return [
        `${clean}.daily`,
        `curatedby${clean}`,
        `${clean}notes`,
        `${clean}.visuals`,
        `${clean}mindset`,
        `studio.${clean}`
      ];
    }
    return [
      `${clean}_official`,
      `${clean}.creator`,
      `iam${clean}`,
      `${clean}growth`,
      `${clean}daily`,
      `by${clean}`
    ];
  }, [keywordName, usernameStyle]);

  const generatedReelsScript = useMemo(() => {
    return (
      `🎬 60-SECOND REELS & SHORTS SCRIPT\n\n` +
      `[0:00 - 0:03 HOOK - Fast Cut to Camera]:\n` +
      `"Stop doing ${topic.slice(0, 35)} the hard way in 2026. Here is the exact 3-step cheat code."\n\n` +
      `[0:03 - 0:18 STEP 1 - B-Roll / Screen Demo]:\n` +
      `"First: Eliminate manual setup. Set up a simple automated trigger that runs in the background."\n\n` +
      `[0:18 - 0:35 STEP 2 - Visual Framework]:\n` +
      `"Second: Batch your inputs every Monday morning instead of switching contexts every 30 minutes."\n\n` +
      `[0:35 - 0:50 STEP 3 - The Breakthrough]:\n` +
      `"Third: Track output velocity rather than hours seated at your desk."\n\n` +
      `[0:50 - 1:00 CALL TO ACTION]:\n` +
      `"Save this video 📌 and click the link in my bio for the free downloadable workflow cheat sheet!"`
    );
  }, [topic]);

  const generatedContentIdeas = useMemo(() => {
    return [
      { pillar: 'Educational / Tutorial', hook: `How to master ${topic} in under 15 minutes a day`, format: 'Carousel Guide' },
      { pillar: 'Contrarian / Debate', hook: `Why 90% of advice about ${topic} is wrong in 2026`, format: 'Single Image / X Thread' },
      { pillar: 'Behind-the-Scenes', hook: `My exact daily software stack and workflow for ${topic}`, format: 'Reel / Short Video' },
      { pillar: 'Case Study / Social Proof', hook: `How we achieved 300% growth using ${topic} frameworks`, format: 'LinkedIn Post / PDF Slide' },
      { pillar: 'Curated Resource', hook: `Top 5 free tools everyone in ${niche} needs to bookmark`, format: 'Save-Magnet Carousel' }
    ];
  }, [topic, niche]);

  return (
    <div className="space-y-6">
      {/* 1. INSTAGRAM CAPTION GENERATOR & MULTI-PLATFORM CAPTION */}
      {(tool.id === 'instagram-caption-generator' || tool.id === 'caption-generator' || tool.id === 'social-media-post-generator') && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Post Topic / Premise *</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Call to Action (CTA)</label>
                <input
                  type="text"
                  value={callToAction}
                  onChange={(e) => setCallToAction(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Caption Angle & Theme</label>
                <select
                  value={igTheme}
                  onChange={(e) => setIgTheme(e.target.value as any)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                >
                  <option value="educational">Educational & Actionable Framework</option>
                  <option value="storytelling">Storytelling & Relatable Lesson</option>
                  <option value="behind-the-scenes">Behind the Scenes & Raw Take</option>
                  <option value="promotional">Direct Value Proposition & Offer</option>
                  <option value="casual">Minimalist & Aesthetic</option>
                </select>
              </div>

              <div className="flex items-center space-x-2 pt-6">
                <input
                  type="checkbox"
                  id="include-tags"
                  checked={includeIgTags}
                  onChange={(e) => setIncludeIgTags(e.target.checked)}
                  className="w-4 h-4 rounded text-[#1B3A6B]"
                />
                <label htmlFor="include-tags" className="text-xs font-semibold text-[#0D1B2A] cursor-pointer">
                  Include Clean Hashtag Spacer Block
                </label>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
                Generated Captions ({generatedInstagramCaptions.length} Variations)
              </span>
            </div>

            {generatedInstagramCaptions.map((cap, idx) => (
              <div key={idx} className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0D1B2A]">
                    {idx === 0 ? 'Variation 1: Step-by-Step Educational' : idx === 1 ? 'Variation 2: Contrarian Story Angle' : 'Variation 3: Minimalist High-Conversion'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(cap, `cap-${idx}`)}
                    className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline"
                  >
                    {copied === `cap-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied === `cap-${idx}` ? 'Copied' : 'Copy Caption'}</span>
                  </button>
                </div>
                <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60 text-xs text-[#0D1B2A] whitespace-pre-wrap leading-relaxed">
                  {cap}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. LINKEDIN POST GENERATOR & FACEBOOK POST */}
      {(tool.id === 'linkedin-post-generator' || tool.id === 'facebook-post-generator') && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Topic / Core Insight *</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Target Audience</label>
                <input
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Core Takeaway / Axiom</label>
                <input
                  type="text"
                  value={coreLesson}
                  onChange={(e) => setCoreLesson(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Framework Format</label>
                <select
                  value={linkedInFramework}
                  onChange={(e) => setLinkedInFramework(e.target.value as any)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                >
                  <option value="contrarian">Contrarian Perspective (High Dwell Time)</option>
                  <option value="framework">4-Step Actionable Playbook</option>
                </select>
              </div>
            </div>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
                Optimized LinkedIn Post
              </span>
              <button
                type="button"
                onClick={() => handleCopy(generatedLinkedInPost, 'linkedin-copy')}
                className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline"
              >
                {copied === 'linkedin-copy' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied === 'linkedin-copy' ? 'Copied' : 'Copy Post'}</span>
              </button>
            </div>
            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-xs text-[#0D1B2A] whitespace-pre-wrap leading-relaxed">
              {generatedLinkedInPost}
            </div>
          </div>
        </div>
      )}

      {/* 3. LINKEDIN HEADLINE GENERATOR */}
      {tool.id === 'linkedin-headline-generator' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Your Role / Profession *</label>
                <input
                  type="text"
                  value={profession}
                  onChange={(e) => setProfession(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Target Clients / Employers</label>
                <input
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
              High-CTR LinkedIn Headlines
            </span>
            {generatedLinkedInHeadlines.map((hl, idx) => (
              <div key={idx} className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0D1B2A] pr-4">{hl}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(hl, `hl-${idx}`)}
                  className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline shrink-0"
                >
                  {copied === `hl-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied === `hl-${idx}` ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. TWEET / X POST GENERATOR */}
      {tool.id === 'tweet-generator' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Thread Topic *</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Call to Action (CTA)</label>
                <input
                  type="text"
                  value={callToAction}
                  onChange={(e) => setCallToAction(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
                Viral Thread Sequence ({generatedTweets.length} Tweets)
              </span>
              <button
                type="button"
                onClick={() => handleCopy(generatedTweets.join('\n\n---\n\n'), 'all-tweets')}
                className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline"
              >
                {copied === 'all-tweets' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied === 'all-tweets' ? 'Copied' : 'Copy Entire Thread'}</span>
              </button>
            </div>

            {generatedTweets.map((t, idx) => (
              <div key={idx} className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#1B3A6B]">Tweet {idx + 1} of {generatedTweets.length}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-[11px] text-[#6B8CAE]">{t.length} / 280 chars</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(t, `tweet-${idx}`)}
                      className="text-xs font-semibold text-[#1B3A6B] hover:underline"
                    >
                      {copied === `tweet-${idx}` ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
                <p className="text-xs text-[#0D1B2A] whitespace-pre-wrap leading-relaxed bg-[#FAF7F2] p-3 rounded-xl border border-[#CDE1F2]/60">
                  {t}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. YOUTUBE TITLE GENERATOR */}
      {tool.id === 'youtube-title-generator' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Video Topic / Premise *</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
              />
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
              High-CTR YouTube Video Titles
            </span>
            {generatedYouTubeTitles.map((t, idx) => (
              <div key={idx} className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#0D1B2A] block">{t.title}</span>
                  <span className="text-[10px] text-[#6B8CAE]">{t.angle} • {t.charCount} chars {t.isUnder70 ? '✓ (Optimal under 70 chars)' : '⚠ (May truncate on mobile)'}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(t.title, `yt-title-${idx}`)}
                  className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline shrink-0 ml-4"
                >
                  {copied === `yt-title-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied === `yt-title-${idx}` ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. YOUTUBE DESCRIPTION GENERATOR */}
      {tool.id === 'youtube-description-generator' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Video Title *</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Video Summary</label>
              <textarea
                rows={3}
                value={videoSummary}
                onChange={(e) => setVideoSummary(e.target.value)}
                className="w-full p-3 rounded-xl border border-[#CDE1F2] bg-white text-xs font-medium text-[#0D1B2A]"
              />
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="affiliate-check"
                checked={affiliateNotice}
                onChange={(e) => setAffiliateNotice(e.target.checked)}
                className="w-4 h-4 rounded text-[#1B3A6B]"
              />
              <label htmlFor="affiliate-check" className="text-xs font-semibold text-[#0D1B2A] cursor-pointer">
                Include FTC Affiliate Disclaimer
              </label>
            </div>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
                Optimized YouTube Description
              </span>
              <button
                type="button"
                onClick={() => handleCopy(generatedYouTubeDesc, 'yt-desc-copy')}
                className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline"
              >
                {copied === 'yt-desc-copy' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied === 'yt-desc-copy' ? 'Copied' : 'Copy Description'}</span>
              </button>
            </div>
            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-xs text-[#0D1B2A] whitespace-pre-wrap leading-relaxed font-mono">
              {generatedYouTubeDesc}
            </div>
          </div>
        </div>
      )}

      {/* 7. YOUTUBE TAG GENERATOR & HASHTAG GENERATOR */}
      {(tool.id === 'youtube-tag-generator' || tool.id === 'youtube-hashtag-generator') && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Target Keyword / Topic *</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
              />
            </div>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] block">
                  YouTube Tags ({generatedYouTubeTagsResult.tags.length} Tags)
                </span>
                <span className="text-[10px] text-[#6B8CAE]">
                  {generatedYouTubeTagsResult.charCount} / 500 characters used
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(generatedYouTubeTagsResult.commaSeparated, 'yt-tags-copy')}
                className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline"
              >
                {copied === 'yt-tags-copy' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied === 'yt-tags-copy' ? 'Copied' : 'Copy Comma-Separated'}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {generatedYouTubeTagsResult.tags.map((t, idx) => (
                <span
                  key={idx}
                  onClick={() => handleCopy(t, `tag-${idx}`)}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-[#E8F1FA] text-[#1B3A6B] border border-[#CDE1F2] cursor-pointer hover:bg-white transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 8. REELS & SHORTS SCRIPT GENERATOR */}
      {tool.id === 'reels-script-generator' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Short-Form Video Topic *</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
              />
            </div>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
                <Video className="w-3.5 h-3.5 mr-1.5 text-[#1B3A6B]" /> 60-Second Video Script Blueprint
              </span>
              <button
                type="button"
                onClick={() => handleCopy(generatedReelsScript, 'reels-copy')}
                className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline"
              >
                {copied === 'reels-copy' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied === 'reels-copy' ? 'Copied' : 'Copy Script'}</span>
              </button>
            </div>
            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-xs text-[#0D1B2A] whitespace-pre-wrap leading-relaxed font-mono">
              {generatedReelsScript}
            </div>
          </div>
        </div>
      )}

      {/* 9. VIRAL HOOK GENERATOR */}
      {tool.id === 'social-media-hook-generator' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Topic / Subject *</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Niche Category</label>
                <input
                  type="text"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
              High-CTR Viral Opening Hooks
            </span>
            {generatedHooks.map((h, idx) => (
              <div key={idx} className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0D1B2A] pr-4">{h}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(h, `hook-${idx}`)}
                  className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline shrink-0"
                >
                  {copied === `hook-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied === `hook-${idx}` ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 10. CTA GENERATOR */}
      {tool.id === 'cta-generator' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Primary Conversion Goal</label>
              <select
                value={ctaObjective}
                onChange={(e) => setCtaObjective(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
              >
                <option value="engagement">Maximize Comment Replies & Discussion</option>
                <option value="saves">Drive Post Saves & Bookmarks</option>
                <option value="sales">Drive Direct Sales / Leads</option>
                <option value="follows">Grow Account Followers</option>
                <option value="clicks">Bio Link / Website Clicks</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
              High-Conversion Call-To-Action Phrases
            </span>
            {generatedCtas.map((cta, idx) => (
              <div key={idx} className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0D1B2A] pr-4">{cta}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(cta, `cta-${idx}`)}
                  className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline shrink-0"
                >
                  {copied === `cta-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied === `cta-${idx}` ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 11. CONTENT IDEAS GENERATOR */}
      {tool.id === 'social-content-ideas-generator' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Niche / Industry *</label>
                <input
                  type="text"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Core Topic Focus</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
              Multi-Pillar Content Angles
            </span>
            <div className="grid grid-cols-1 gap-3">
              {generatedContentIdeas.map((idea, idx) => (
                <div key={idx} className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-[#E8F1FA] text-[#1B3A6B] rounded-full border border-[#CDE1F2]">
                        {idea.pillar}
                      </span>
                      <span className="text-[10px] text-[#6B8CAE] font-medium">{idea.format}</span>
                    </div>
                    <span className="text-xs font-bold text-[#0D1B2A] mt-1 block">{idea.hook}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(idea.hook, `idea-${idx}`)}
                    className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline shrink-0"
                  >
                    {copied === `idea-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied === `idea-${idx}` ? 'Copied' : 'Copy Hook'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 12. INSTAGRAM USERNAME IDEAS */}
      {tool.id === 'instagram-username-ideas' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Your Name or Brand Keyword *</label>
                <input
                  type="text"
                  value={keywordName}
                  onChange={(e) => setKeywordName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Username Aesthetic</label>
                <select
                  value={usernameStyle}
                  onChange={(e) => setUsernameStyle(e.target.value as any)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                >
                  <option value="creator">Creator & Personal Brand</option>
                  <option value="minimal">Minimal & Clean</option>
                  <option value="tech">Tech & Engineering</option>
                  <option value="aesthetic">Aesthetic & Studio</option>
                </select>
              </div>
            </div>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3">
            <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
              <AtSign className="w-3.5 h-3.5 mr-1.5 text-[#1B3A6B]" /> Available Username Formats
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {generatedUsernames.map((u, idx) => (
                <div
                  key={idx}
                  onClick={() => handleCopy(`@${u}`, `user-${idx}`)}
                  className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] flex items-center justify-between cursor-pointer hover:border-[#1B3A6B] transition-colors"
                >
                  <span className="text-xs font-bold text-[#0D1B2A]">@{u}</span>
                  <span className="text-[10px] text-[#1B3A6B] font-semibold">{copied === `user-${idx}` ? 'Copied' : 'Copy'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 13. HASHTAG MIXER & HASHTAG GENERATORS */}
      {(tool.id === 'instagram-hashtag-mixer' || tool.id === 'hashtag-generator' || tool.id === 'hashtag-group-generator') && (
        <div className="space-y-6">
          {tool.id === 'instagram-hashtag-mixer' ? (
            <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Seed List 1 (Primary keywords)</label>
                  <textarea
                    rows={3}
                    value={seedList1}
                    onChange={(e) => setSeedList1(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#CDE1F2] bg-white text-xs font-mono text-[#0D1B2A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Seed List 2 (Modifiers / Niche terms)</label>
                  <textarea
                    rows={3}
                    value={seedList2}
                    onChange={(e) => setSeedList2(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#CDE1F2] bg-white text-xs font-mono text-[#0D1B2A]"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Niche Keyword / Topic *</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
            </div>
          )}

          {/* Results */}
          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
                <Hash className="w-3.5 h-3.5 mr-1.5 text-[#1B3A6B]" />
                {tool.id === 'instagram-hashtag-mixer' ? `Permutation Combinations (${mixedHashtagsResult.length})` : `Categorized Hashtag Sets (${generatedSmartTags.allCombined.length})`}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(
                  tool.id === 'instagram-hashtag-mixer' ? mixedHashtagsResult.join(' ') : generatedSmartTags.allCombined.join(' '),
                  'tags-all'
                )}
                className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline"
              >
                {copied === 'tags-all' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied === 'tags-all' ? 'Copied' : 'Copy All'}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {(tool.id === 'instagram-hashtag-mixer' ? mixedHashtagsResult : generatedSmartTags.allCombined).map((tag, idx) => (
                <span
                  key={idx}
                  onClick={() => handleCopy(tag, `mixed-${idx}`)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#E8F1FA] text-[#1B3A6B] border border-[#CDE1F2] cursor-pointer hover:bg-white transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
