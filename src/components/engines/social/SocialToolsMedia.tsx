import React, { useState, useMemo, useRef } from 'react';
import { 
  Type, Copy, Check, RefreshCw, Smartphone, 
  Share2, Image, Gift, Award, Layers, Sparkles, 
  ExternalLink, Plus, Trash2, CheckCircle2, Link as LinkIcon,
  Heart, MessageSquare, Repeat2, Bookmark, Eye, Download,
  Crop, Grid, Upload, Search, Tag, Moon, Sun
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { 
  countSocialCharacters, 
  generateFancyUnicodeFonts, 
  formatInstagramLineBreaks, 
  pickGiveawayWinners, 
  extractYouTubeTagsFromUrl,
  SOCIAL_ASPECT_RATIOS 
} from '../../../utils/socialUtils';

interface SocialToolsMediaProps {
  tool: ToolDefinition;
}

export const SocialToolsMedia: React.FC<SocialToolsMediaProps> = ({ tool }) => {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  /* --------------------------------------------------------------------------
     1. CHARACTER COUNTER
     -------------------------------------------------------------------------- */
  const [charInput, setCharInput] = useState(
    `🚀 Excited to share our new suite of free creator tools! Built entirely with modern client-side performance. Check out the link in bio 👇 #buildinpublic #solopreneur`
  );

  const charCounts = useMemo(() => {
    return countSocialCharacters(charInput);
  }, [charInput]);

  /* --------------------------------------------------------------------------
     2. FANCY UNICODE FONT GENERATOR & POST FORMATTER
     -------------------------------------------------------------------------- */
  const [fontInput, setFontInput] = useState('Build with Speed');
  const fancyFonts = useMemo(() => {
    return generateFancyUnicodeFonts(fontInput);
  }, [fontInput]);

  /* --------------------------------------------------------------------------
     3. LINE BREAK & SPACING FORMATTER
     -------------------------------------------------------------------------- */
  const [lineBreakInput, setLineBreakInput] = useState(
    `Hey everyone!\n\nHere is paragraph one with important updates.\n\n\nHere is paragraph two after a big spacing pause.\n\nDon't forget to save this post!`
  );
  const [spacerType, setSpacerType] = useState<'invisible' | 'dots' | 'dashes' | 'stars'>('invisible');

  const formattedLineBreaks = useMemo(() => {
    return formatInstagramLineBreaks(lineBreakInput, spacerType);
  }, [lineBreakInput, spacerType]);

  /* --------------------------------------------------------------------------
     4. GIVEAWAY & WINNER PICKER
     -------------------------------------------------------------------------- */
  const [giveawayComments, setGiveawayComments] = useState(
    `@alex.dev: Loved this tutorial!\n@sara_designs: Entering the giveaway! 🚀\n@mike_tech: Count me in @alex.dev\n@sara_designs: Second entry!\n@charlie_ai: Amazing tool collection!`
  );
  const [winnerCount, setWinnerCount] = useState<number>(1);
  const [allowDuplicates, setAllowDuplicates] = useState<boolean>(false);
  const [requireMention, setRequireMention] = useState<boolean>(false);
  const [giveawayResult, setGiveawayResult] = useState<any>(null);

  const handleDrawWinners = () => {
    const res = pickGiveawayWinners({
      rawEntries: giveawayComments,
      winnerCount,
      runnersUpCount: 2,
      filterDuplicates: !allowDuplicates,
      minCharacters: 3
    });
    setGiveawayResult(res);
  };

  /* --------------------------------------------------------------------------
     5. LINK IN BIO MOCKUP BUILDER
     -------------------------------------------------------------------------- */
  const [bioName, setBioName] = useState('Alex Rivera');
  const [bioTagline, setBioTagline] = useState('Creator & AI Systems Architect ✦ Scaling digital products');
  const [bioLinks, setBioLinks] = useState<{ id: string; title: string; url: string }[]>([
    { id: '1', title: '🛠️ Free Creator Toolkit (2026 Edition)', url: 'https://toolsmania.app/tools' },
    { id: '2', title: '💌 Weekly Solopreneur Playbook (Newsletter)', url: 'https://toolsmania.app/newsletter' },
    { id: '3', title: '🎙️ The Systems Podcast on Spotify', url: 'https://spotify.com' },
    { id: '4', title: '💼 Work With Me (Consulting & Advisory)', url: 'https://cal.com' }
  ]);

  const handleAddLink = () => {
    setBioLinks([
      ...bioLinks,
      { id: Date.now().toString(), title: '🔗 New Link Title', url: 'https://' }
    ]);
  };

  const handleUpdateLink = (id: string, field: 'title' | 'url', val: string) => {
    setBioLinks(bioLinks.map((l) => (l.id === id ? { ...l, [field]: val } : l)));
  };

  const handleRemoveLink = (id: string) => {
    if (bioLinks.length > 1) {
      setBioLinks(bioLinks.filter((l) => l.id !== id));
    }
  };

  /* --------------------------------------------------------------------------
     6. IMAGE RESIZER & DIMENSION MATRIX
     -------------------------------------------------------------------------- */
  const [selectedPlatformRatio, setSelectedPlatformRatio] = useState<string>('all');

  const filteredAspectRatios = useMemo(() => {
    if (selectedPlatformRatio === 'all') return SOCIAL_ASPECT_RATIOS;
    return SOCIAL_ASPECT_RATIOS.filter((r) => r.platform.toLowerCase() === selectedPlatformRatio.toLowerCase());
  }, [selectedPlatformRatio]);

  /* --------------------------------------------------------------------------
     7. SOCIAL POST LIVE PREVIEWER
     -------------------------------------------------------------------------- */
  const [previewPlatform, setPreviewPlatform] = useState<'twitter' | 'linkedin' | 'instagram' | 'facebook'>('twitter');
  const [previewAuthorName, setPreviewAuthorName] = useState('Alex Rivera');
  const [previewHandle, setPreviewHandle] = useState('@alexrivera_ai');
  const [previewText, setPreviewText] = useState(
    `10 productivity systems that save 15+ hours every week.\n\nThe key isn't working more hours—it's building repeatable leverage.\n\nWhich one is your daily non-negotiable? 👇`
  );
  const [previewLikes, setPreviewLikes] = useState<number>(542);
  const [previewComments, setPreviewComments] = useState<number>(68);
  const [previewShares, setPreviewShares] = useState<number>(37);
  const [previewDarkMode, setPreviewDarkMode] = useState<boolean>(false);

  /* --------------------------------------------------------------------------
     8. YOUTUBE TAG EXTRACTOR
     -------------------------------------------------------------------------- */
  const [ytUrlInput, setYtUrlInput] = useState('https://www.youtube.com/watch?v=dQw4w9WgXcQ&topic=ai_developer_tools_2026');
  const ytExtractedResult = useMemo(() => {
    return extractYouTubeTagsFromUrl(ytUrlInput);
  }, [ytUrlInput]);

  /* --------------------------------------------------------------------------
     9. INSTAGRAM GRID SPLITTER PREVIEW
     -------------------------------------------------------------------------- */
  const [gridType, setGridType] = useState<'3x1' | '3x2' | '3x3'>('3x3');
  const gridTiles = useMemo(() => {
    const total = gridType === '3x1' ? 3 : gridType === '3x2' ? 6 : 9;
    return Array.from({ length: total }, (_, i) => ({
      tileNumber: i + 1,
      uploadOrder: total - i // Upload from highest to lowest so it renders right
    }));
  }, [gridType]);

  return (
    <div className="space-y-6">
      {/* 1. CHARACTER COUNTER */}
      {tool.id === 'social-media-character-counter' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Enter / Paste Post Draft</label>
              <textarea
                rows={5}
                value={charInput}
                onChange={(e) => setCharInput(e.target.value)}
                placeholder="Type or paste post to track character and hashtag limits across platforms..."
                className="w-full p-3.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-sans text-[#0D1B2A]"
              />
            </div>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-4">
            <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
              Platform Character & Limit Indicators
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {charCounts.platforms.map((p, idx) => (
                <div key={idx} className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/80 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-[#0D1B2A]">{p.platform}</span>
                    <span className={`text-[11px] font-bold ${p.remaining < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                      {p.remaining >= 0 ? `${p.remaining} left` : `${Math.abs(p.remaining)} over`}
                    </span>
                  </div>

                  <div className="w-full bg-black/10 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        p.percentUsed > 100 ? 'bg-rose-500' : p.percentUsed > 80 ? 'bg-amber-500' : 'bg-[#1B3A6B]'
                      }`}
                      style={{ width: `${Math.min(100, p.percentUsed)}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-[10px] text-[#6B8CAE]">
                    <span>{p.current} / {p.limit.toLocaleString()}</span>
                    <span>{p.percentUsed}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. FANCY UNICODE FONT GENERATOR & POST FORMATTER */}
      {(tool.id === 'social-media-font-generator' || tool.id === 'social-media-post-formatter') && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Enter Text to Convert *</label>
              <input
                type="text"
                value={fontInput}
                onChange={(e) => setFontInput(e.target.value)}
                placeholder="Type your bio name, headline, or post text..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {fancyFonts.map((f, idx) => (
              <div
                key={idx}
                className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs flex items-center justify-between"
              >
                <div>
                  <span className="text-[10px] font-semibold text-[#6B8CAE] uppercase tracking-wider block">{f.styleName}</span>
                  <span className="text-sm font-medium text-[#0D1B2A] block mt-1 select-all">{f.text}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(f.text, `font-${idx}`)}
                  className="text-xs font-semibold text-[#1B3A6B] hover:underline flex items-center space-x-1 shrink-0 ml-3"
                >
                  {copied === `font-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied === `font-${idx}` ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. LINE BREAK & SPACING FORMATTER */}
      {(tool.id === 'social-media-line-break-tool' || tool.id === 'instagram-line-break-generator') && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="text-xs font-semibold text-[#3D5A80]">Spacer Style:</label>
              <div className="flex space-x-1.5 bg-white p-1 rounded-xl border border-[#CDE1F2]">
                {[
                  { id: 'invisible', label: 'Clean Invisible Spacers' },
                  { id: 'dots', label: 'Minimal Dots (•)' },
                  { id: 'dashes', label: 'Dashes (—)' },
                  { id: 'stars', label: 'Stars (✦)' }
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSpacerType(s.id as any)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                      spacerType === s.id ? 'bg-[#1B3A6B] text-white' : 'text-[#3D5A80] hover:text-[#0D1B2A]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Draft Caption with Line Breaks *</label>
              <textarea
                rows={6}
                value={lineBreakInput}
                onChange={(e) => setLineBreakInput(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-sans text-[#0D1B2A]"
              />
            </div>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
                Formatted Instagram & TikTok Ready Caption
              </span>
              <button
                type="button"
                onClick={() => handleCopy(formattedLineBreaks, 'break-copy')}
                className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline"
              >
                {copied === 'break-copy' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied === 'break-copy' ? 'Copied' : 'Copy Formatted Caption'}</span>
              </button>
            </div>
            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-xs text-[#0D1B2A] whitespace-pre-wrap leading-relaxed">
              {formattedLineBreaks}
            </div>
          </div>
        </div>
      )}

      {/* 4. GIVEAWAY WINNER PICKER */}
      {(tool.id === 'social-giveaway-winner-picker' || tool.id === 'comment-giveaway-picker' || tool.id === 'social-giveaway-picker') && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Paste Comments / Entries (One per line or @username: comment) *</label>
              <textarea
                rows={6}
                value={giveawayComments}
                onChange={(e) => setGiveawayComments(e.target.value)}
                placeholder="@username: comment text..."
                className="w-full p-3.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-mono text-[#0D1B2A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Number of Winners</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={winnerCount}
                  onChange={(e) => setWinnerCount(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>

              <div className="flex items-center space-x-2 pt-4">
                <input
                  type="checkbox"
                  id="allow-dupes"
                  checked={allowDuplicates}
                  onChange={(e) => setAllowDuplicates(e.target.checked)}
                  className="w-4 h-4 rounded text-[#1B3A6B]"
                />
                <label htmlFor="allow-dupes" className="text-xs font-semibold text-[#0D1B2A] cursor-pointer">
                  Allow Duplicate User Entries
                </label>
              </div>

              <div className="flex items-center space-x-2 pt-4">
                <input
                  type="checkbox"
                  id="req-mention"
                  checked={requireMention}
                  onChange={(e) => setRequireMention(e.target.checked)}
                  className="w-4 h-4 rounded text-[#1B3A6B]"
                />
                <label htmlFor="req-mention" className="text-xs font-semibold text-[#0D1B2A] cursor-pointer">
                  Require @Friend Tag / Mention
                </label>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDrawWinners}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#1B3A6B] hover:bg-[#0D1B2A] text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-colors shadow-xs"
            >
              <Gift className="w-4 h-4" />
              <span>Draw Verified Random Winners</span>
            </button>
          </div>

          {giveawayResult && (
            <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
                  <Award className="w-4 h-4 mr-1.5 text-amber-600" /> Selected Giveaway Winners ({giveawayResult.winners.length})
                </span>
                <span className="text-[11px] text-[#6B8CAE]">
                  Out of {giveawayResult.totalEligible} eligible entries ({giveawayResult.totalDuplicatesFiltered} duplicates filtered)
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {giveawayResult.winners.map((winnerStr: string, idx: number) => (
                  <div key={idx} className="p-4 bg-[#FAF7F2] rounded-2xl border border-amber-200 space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-extrabold text-[#0D1B2A]">🏆 Winner #{idx + 1}</span>
                      <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                        Verified at {giveawayResult.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-[#0D1B2A] font-semibold">{winnerStr}</p>
                  </div>
                ))}
              </div>

              {giveawayResult.runnersUp && giveawayResult.runnersUp.length > 0 && (
                <div className="pt-2 border-t border-[#E8F1FA]">
                  <span className="text-[11px] font-semibold text-[#6B8CAE] uppercase block mb-1.5">Backup Runners-Up</span>
                  <div className="flex flex-wrap gap-2">
                    {giveawayResult.runnersUp.map((runner: string, idx: number) => (
                      <span key={idx} className="px-3 py-1 bg-[#FAF7F2] border border-[#CDE1F2] rounded-full text-xs text-[#3D5A80]">
                        #{idx + 1}: {runner}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 5. LINK IN BIO BUILDER */}
      {tool.id === 'link-in-bio-generator' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Editor column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
                <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] block">
                  Bio Profile Customization
                </span>

                <div>
                  <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Display Name *</label>
                  <input
                    type="text"
                    value={bioName}
                    onChange={(e) => setBioName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Tagline / Bio</label>
                  <textarea
                    rows={2}
                    value={bioTagline}
                    onChange={(e) => setBioTagline(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#CDE1F2] bg-white text-xs text-[#0D1B2A]"
                  />
                </div>

                {/* Links list */}
                <div className="space-y-3 pt-2">
                  <label className="block text-xs font-semibold text-[#3D5A80]">Custom Action Links ({bioLinks.length})</label>
                  {bioLinks.map((l) => (
                    <div key={l.id} className="p-3 bg-white rounded-xl border border-[#CDE1F2] space-y-2">
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={l.title}
                          onChange={(e) => handleUpdateLink(l.id, 'title', e.target.value)}
                          placeholder="Link Title (e.g. 📚 Read My Book)"
                          className="flex-1 px-3 py-1.5 rounded-lg border border-[#CDE1F2] text-xs font-semibold text-[#0D1B2A]"
                        />
                        {bioLinks.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveLink(l.id)}
                            className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={l.url}
                        onChange={(e) => handleUpdateLink(l.id, 'url', e.target.value)}
                        placeholder="https://..."
                        className="w-full px-3 py-1.5 rounded-lg border border-[#CDE1F2] text-xs text-[#6B8CAE]"
                      />
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={handleAddLink}
                    className="px-4 py-2 bg-white border border-[#CDE1F2] hover:border-[#1B3A6B] text-[#1B3A6B] rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add New Link Card</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Live Mobile Device Mockup */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[320px] bg-slate-900 p-4 rounded-[40px] shadow-2xl border-4 border-slate-800 space-y-4">
                <div className="w-24 h-4 bg-slate-800 rounded-full mx-auto" />

                {/* Inner Screen */}
                <div className="bg-[#FAF7F2] rounded-[28px] p-5 min-h-[460px] flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-[#1B3A6B] text-white flex items-center justify-center text-xl font-bold font-serif-display shadow-md">
                    {bioName.slice(0, 1) || 'A'}
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-[#0D1B2A]">{bioName}</h4>
                    <p className="text-[11px] text-[#3D5A80] leading-snug mt-1">{bioTagline}</p>
                  </div>

                  <div className="w-full space-y-2 pt-2">
                    {bioLinks.map((l) => (
                      <div
                        key={l.id}
                        className="w-full py-2.5 px-3 bg-white hover:bg-[#E8F1FA] border border-[#CDE1F2] rounded-xl text-xs font-semibold text-[#0D1B2A] shadow-2xs transition-colors flex items-center justify-center"
                      >
                        <span>{l.title}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-4 text-[9px] text-[#6B8CAE]">
                    Powered by ToolsMania Link in Bio
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. IMAGE RESIZER & CROPPING MATRIX */}
      {(tool.id === 'social-media-image-resizer' || tool.id === 'social-image-cropper') && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="text-xs font-semibold text-[#3D5A80]">Filter Platform:</label>
              <div className="flex flex-wrap gap-1.5">
                {['all', 'Instagram', 'YouTube', 'LinkedIn', 'TikTok', 'X / Twitter', 'Facebook'].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setSelectedPlatformRatio(p)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors border ${
                      selectedPlatformRatio.toLowerCase() === p.toLowerCase()
                        ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                        : 'bg-white text-[#3D5A80] border-[#CDE1F2] hover:border-[#6B8CAE]'
                    }`}
                  >
                    {p === 'all' ? 'All Platforms' : p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {filteredAspectRatios.map((item, idx) => (
              <div key={idx} className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-[#0D1B2A]">{item.platform}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-[#E8F1FA] text-[#1B3A6B] rounded-full">
                    {item.aspectRatio}
                  </span>
                </div>
                <span className="text-sm font-semibold text-[#1B3A6B] block">{item.format}</span>
                <div className="p-2 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60 font-mono text-xs font-bold text-[#0D1B2A]">
                  {item.recommendedDimensions}
                </div>
                <p className="text-[11px] text-[#6B8CAE]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. SOCIAL POST LIVE PREVIEWER */}
      {(tool.id === 'social-post-previewer' || tool.id === 'social-media-post-previewer') && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Target Feed</label>
                <select
                  value={previewPlatform}
                  onChange={(e) => setPreviewPlatform(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                >
                  <option value="twitter">X / Twitter Feed</option>
                  <option value="linkedin">LinkedIn Desktop / Mobile</option>
                  <option value="instagram">Instagram Feed</option>
                  <option value="facebook">Facebook Feed</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Author Name</label>
                <input
                  type="text"
                  value={previewAuthorName}
                  onChange={(e) => setPreviewAuthorName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Username Handle</label>
                <input
                  type="text"
                  value={previewHandle}
                  onChange={(e) => setPreviewHandle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Draft Copy</label>
              <textarea
                rows={5}
                value={previewText}
                onChange={(e) => setPreviewText(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-[#CDE1F2] bg-white text-xs text-[#0D1B2A]"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setPreviewDarkMode(!previewDarkMode)}
                  className="px-3 py-1.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A] flex items-center space-x-1.5"
                >
                  {previewDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5 text-[#1B3A6B]" />}
                  <span>{previewDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Live Feed Render Mockup */}
          <div className="flex justify-center">
            <div className={`w-full max-w-lg p-5 rounded-2xl border transition-colors shadow-md ${
              previewDarkMode ? 'bg-[#0D1117] border-slate-700 text-white' : 'bg-white border-[#CDE1F2] text-[#0D1B2A]'
            }`}>
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#1B3A6B] text-white flex items-center justify-center font-bold text-sm">
                  {previewAuthorName.slice(0, 1) || 'A'}
                </div>
                <div>
                  <span className="font-bold text-xs block">{previewAuthorName}</span>
                  <span className={`text-[10px] ${previewDarkMode ? 'text-slate-400' : 'text-[#6B8CAE]'}`}>
                    {previewHandle} • Just now
                  </span>
                </div>
              </div>

              <div className="text-xs whitespace-pre-wrap leading-relaxed mb-4">
                {previewText}
              </div>

              <div className={`flex items-center justify-between pt-3 border-t text-xs ${
                previewDarkMode ? 'border-slate-800 text-slate-400' : 'border-[#E8F1FA] text-[#6B8CAE]'
              }`}>
                <span className="flex items-center space-x-1">
                  <Heart className="w-3.5 h-3.5" />
                  <span>{previewLikes}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{previewComments}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Repeat2 className="w-3.5 h-3.5" />
                  <span>{previewShares}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Bookmark className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 8. YOUTUBE TAG EXTRACTOR */}
      {tool.id === 'youtube-tag-extractor' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">YouTube Video Link *</label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={ytUrlInput}
                  onChange={(e) => setYtUrlInput(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
            </div>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] block">
                  Extracted Keywords & Tags ({ytExtractedResult.tags.length})
                </span>
                <span className="text-[10px] text-[#6B8CAE]">Video ID: {ytExtractedResult.videoId}</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(ytExtractedResult.tags.join(', '), 'yt-ext-tags')}
                className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline"
              >
                {copied === 'yt-ext-tags' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied === 'yt-ext-tags' ? 'Copied' : 'Copy All'}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {ytExtractedResult.tags.map((t, idx) => (
                <span
                  key={idx}
                  onClick={() => handleCopy(t, `tag-ex-${idx}`)}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-[#E8F1FA] text-[#1B3A6B] border border-[#CDE1F2] cursor-pointer hover:bg-white transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 9. INSTAGRAM GRID SPLITTER */}
      {tool.id === 'instagram-grid-splitter' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#3D5A80]">Grid Format Preset:</label>
              <div className="flex space-x-2">
                {[
                  { id: '3x1', label: '3x1 Carousel' },
                  { id: '3x2', label: '3x2 (6 Tiles)' },
                  { id: '3x3', label: '3x3 Giant Banner' }
                ].map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGridType(g.id as any)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors border ${
                      gridType === g.id ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
                Numbered Posting Sequence (Upload Order Guide)
              </span>
              <span className="text-[11px] text-[#6B8CAE]">
                Upload order: {gridTiles.length} down to 1 for perfect profile layout
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 max-w-sm mx-auto">
              {gridTiles.map((tile) => (
                <div
                  key={tile.tileNumber}
                  className="aspect-square bg-[#FAF7F2] border-2 border-dashed border-[#CDE1F2] rounded-xl flex flex-col items-center justify-center p-2 text-center hover:border-[#1B3A6B] transition-colors"
                >
                  <span className="text-[10px] text-[#6B8CAE] font-semibold">Tile #{tile.tileNumber}</span>
                  <span className="text-xs font-black text-[#1B3A6B] mt-0.5">Post #{tile.uploadOrder}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
