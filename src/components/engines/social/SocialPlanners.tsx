import React, { useState, useMemo } from 'react';
import { 
  Calendar, Clock, Copy, Check, RefreshCw, FileText, 
  Layers, Plus, Trash2, ArrowRight, Share2, Sparkles, 
  HelpCircle, MessageSquare, BookOpen, Download
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { 
  generateContentCalendar, 
  repurposeLongformContent, 
  unrollTwitterThread 
} from '../../../utils/socialUtils';

interface SocialPlannersProps {
  tool: ToolDefinition;
}

export const SocialPlanners: React.FC<SocialPlannersProps> = ({ tool }) => {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  /* --------------------------------------------------------------------------
     1. CONTENT CALENDAR & POST PLANNER
     -------------------------------------------------------------------------- */
  const [calendarNiche, setCalendarNiche] = useState('AI Workflows & SaaS Solopreneurship');
  const [calendarDays, setCalendarDays] = useState<7 | 14 | 30>(14);
  const [calendarPillarFilter, setCalendarPillarFilter] = useState<string>('all');
  const [calendarStartDate, setCalendarStartDate] = useState(() => new Date().toISOString().split('T')[0]);

  const generatedCalendar = useMemo(() => {
    return generateContentCalendar({
      startDate: calendarStartDate,
      totalDays: calendarDays,
      primaryNiche: calendarNiche,
      platforms: ['Instagram', 'LinkedIn', 'X / Twitter'],
      goal: 'growth'
    });
  }, [calendarStartDate, calendarDays, calendarNiche]);

  const filteredCalendar = useMemo(() => {
    if (calendarPillarFilter === 'all') return generatedCalendar;
    return generatedCalendar.filter((d) => d.pillar.toLowerCase().includes(calendarPillarFilter.toLowerCase()));
  }, [generatedCalendar, calendarPillarFilter]);

  const handleExportCsv = () => {
    const headers = 'Day,Date,Weekday,Pillar,Format,Topic Hook,Call to Action\n';
    const rows = generatedCalendar.map((d) =>
      `"${d.dayNumber}","${d.dateString}","${d.dayOfWeek}","${d.pillar}","${d.format}","${d.topicHook.replace(/"/g, '""')}","${d.callToAction.replace(/"/g, '""')}"`
    ).join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `content-calendar-${calendarDays}-days.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  /* --------------------------------------------------------------------------
     2. CONTENT REPURPOSING TOOL
     -------------------------------------------------------------------------- */
  const [repurposeSourceText, setRepurposeSourceText] = useState(
    `Mastering deep focus in a distracted world requires 3 essential habits. First, establish clear time blocks where Slack and notifications are completely disabled. Second, automate your morning prep so decisions don't deplete your cognitive energy before 10 AM. Third, measure your weekly output in completed shipped projects rather than hours spent seated at your desk. When you optimize for leverage over volume, your creative velocity multiplies naturally.`
  );
  const [repurposeTopic, setRepurposeTopic] = useState('Deep Work & High-Leverage Systems');
  const [repurposeTab, setRepurposeTab] = useState<'x' | 'linkedin' | 'instagram' | 'video' | 'newsletter'>('linkedin');

  const repurposedSuite = useMemo(() => {
    return repurposeLongformContent(repurposeSourceText, repurposeTopic);
  }, [repurposeSourceText, repurposeTopic]);

  /* --------------------------------------------------------------------------
     3. THREAD UNROLLER & READER
     -------------------------------------------------------------------------- */
  const [rawThreadText, setRawThreadText] = useState(
    `1/10 Managing state across separate components is a fundamental aspect of modern web development. 🧵👇\n\n2/10 Consider evaluating whether local component state is sufficient before reaching for complex global stores.\n\n3/10 Rule of thumb: If state is only used by 2 sibling components, lift it to their immediate common parent.\n\n4/10 Client-side utilities execute quickly within browser memory without additional server latency.\n\n5/10 Summary: Simplify state architecture, favor pure functions, and keep UI responsive.`
  );

  const unrolledThreadResult = useMemo(() => {
    return unrollTwitterThread(rawThreadText);
  }, [rawThreadText]);

  /* --------------------------------------------------------------------------
     4. SOCIAL POLL & QUIZ CREATOR
     -------------------------------------------------------------------------- */
  const [pollQuestion, setPollQuestion] = useState('What is your primary AI workflow bottleneck in 2026?');
  const [pollPlatform, setPollPlatform] = useState<'linkedin' | 'twitter' | 'instagram'>('linkedin');
  const [pollOptions, setPollOptions] = useState<string[]>([
    'Context window limits',
    'Hallucinations & accuracy',
    'Latency & response speed',
    'Tool integration complexity'
  ]);

  const handleUpdateOption = (idx: number, val: string) => {
    const updated = [...pollOptions];
    updated[idx] = val;
    setPollOptions(updated);
  };

  const handleAddOption = () => {
    if (pollOptions.length < 5) {
      setPollOptions([...pollOptions, `Option ${pollOptions.length + 1}`]);
    }
  };

  const handleRemoveOption = (idx: number) => {
    if (pollOptions.length > 2) {
      setPollOptions(pollOptions.filter((_, i) => i !== idx));
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. CONTENT CALENDAR & POST PLANNER */}
      {(tool.id === 'social-media-content-calendar' || tool.id === 'social-media-post-planner') && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Primary Brand / Niche *</label>
                <input
                  type="text"
                  value={calendarNiche}
                  onChange={(e) => setCalendarNiche(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Schedule Horizon</label>
                <div className="flex space-x-2">
                  {[7, 14, 30].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setCalendarDays(d as any)}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition-colors border ${
                        calendarDays === d ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
                      }`}
                    >
                      {d} Days
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Start Date</label>
                <input
                  type="date"
                  value={calendarStartDate}
                  onChange={(e) => setCalendarStartDate(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>
            </div>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1.5 text-[#1B3A6B]" /> {calendarDays}-Day Content Schedule ({filteredCalendar.length} Posts)
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="px-3 py-1.5 bg-[#E8F1FA] hover:bg-[#CDE1F2] text-[#1B3A6B] rounded-full text-xs font-semibold flex items-center space-x-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Pillar Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              {['all', 'Educational', 'Storytelling', 'Promotional', 'Behind-the-Scenes', 'Case Study'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setCalendarPillarFilter(p)}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors ${
                    calendarPillarFilter === p
                      ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                      : 'bg-[#FAF7F2] text-[#3D5A80] border-[#CDE1F2] hover:bg-white'
                  }`}
                >
                  {p === 'all' ? 'All Content Pillars' : p}
                </button>
              ))}
            </div>

            {/* List of Days */}
            <div className="space-y-3">
              {filteredCalendar.map((item) => (
                <div key={item.dayNumber} className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2]/80 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center space-x-2">
                      <span className="w-6 h-6 rounded-full bg-[#1B3A6B] text-white text-[10px] font-bold flex items-center justify-center">
                        {item.dayNumber}
                      </span>
                      <span className="text-xs font-bold text-[#0D1B2A]">{item.dayOfWeek}, {item.dateString}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-[#E8F1FA] text-[#1B3A6B] rounded-full border border-[#CDE1F2]">
                        {item.pillar}
                      </span>
                      <span className="text-[10px] text-[#6B8CAE] font-medium hidden sm:inline">{item.format}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(`${item.topicHook}\n\n${item.callToAction}`, `cal-${item.dayNumber}`)}
                      className="text-xs font-semibold text-[#1B3A6B] hover:underline flex items-center space-x-1"
                    >
                      {copied === `cal-${item.dayNumber}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied === `cal-${item.dayNumber}` ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-[#CDE1F2]/60 space-y-1">
                    <span className="text-xs font-semibold text-[#0D1B2A] block">{item.topicHook}</span>
                    <span className="text-[11px] text-[#6B8CAE] block">{item.callToAction}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. CONTENT REPURPOSING TOOL */}
      {tool.id === 'content-repurposing-tool' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Source Article / Transcript / Notes *</label>
              <textarea
                rows={5}
                value={repurposeSourceText}
                onChange={(e) => setRepurposeSourceText(e.target.value)}
                placeholder="Paste your blog post, podcast notes, newsletter, or longform text here..."
                className="w-full p-3.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-sans text-[#0D1B2A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Core Topic Focus</label>
              <input
                type="text"
                value={repurposeTopic}
                onChange={(e) => setRepurposeTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
              />
            </div>
          </div>

          {/* Repurposed Output Tabs */}
          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-4">
            <div className="flex flex-wrap gap-2 border-b border-[#E8F1FA] pb-3">
              {[
                { id: 'linkedin', label: 'LinkedIn Post' },
                { id: 'x', label: 'Twitter / X Thread' },
                { id: 'instagram', label: 'Instagram Caption' },
                { id: 'video', label: 'Shorts Video Script' },
                { id: 'newsletter', label: 'Email Newsletter' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRepurposeTab(tab.id as any)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                    repurposeTab === tab.id
                      ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                      : 'bg-[#FAF7F2] text-[#3D5A80] border-[#CDE1F2] hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {repurposeTab === 'linkedin' && (
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-[#0D1B2A]">LinkedIn Thought Leadership Draft</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(repurposedSuite.linkedInPost, 'rep-li')}
                    className="text-xs font-semibold text-[#1B3A6B] hover:underline flex items-center space-x-1"
                  >
                    {copied === 'rep-li' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied === 'rep-li' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-xs text-[#0D1B2A] whitespace-pre-wrap leading-relaxed">
                  {repurposedSuite.linkedInPost}
                </div>
              </div>
            )}

            {repurposeTab === 'x' && (
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-[#0D1B2A]">5-Tweet Thread Breakdown</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(repurposedSuite.xThread.join('\n\n---\n\n'), 'rep-x')}
                    className="text-xs font-semibold text-[#1B3A6B] hover:underline flex items-center space-x-1"
                  >
                    {copied === 'rep-x' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied === 'rep-x' ? 'Copied' : 'Copy Thread'}</span>
                  </button>
                </div>
                <div className="space-y-2">
                  {repurposedSuite.xThread.map((t, idx) => (
                    <div key={idx} className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/80 text-xs text-[#0D1B2A] whitespace-pre-wrap">
                      <span className="text-[10px] font-bold text-[#1B3A6B] block mb-1">Tweet {idx + 1}</span>
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {repurposeTab === 'instagram' && (
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-[#0D1B2A]">Instagram Caption with Spacers</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(repurposedSuite.instagramCaption, 'rep-ig')}
                    className="text-xs font-semibold text-[#1B3A6B] hover:underline flex items-center space-x-1"
                  >
                    {copied === 'rep-ig' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied === 'rep-ig' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-xs text-[#0D1B2A] whitespace-pre-wrap leading-relaxed">
                  {repurposedSuite.instagramCaption}
                </div>
              </div>
            )}

            {repurposeTab === 'video' && (
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-[#0D1B2A]">30-60s Vertical Video Script</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(repurposedSuite.videoScript, 'rep-vid')}
                    className="text-xs font-semibold text-[#1B3A6B] hover:underline flex items-center space-x-1"
                  >
                    {copied === 'rep-vid' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied === 'rep-vid' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-xs text-[#0D1B2A] whitespace-pre-wrap leading-relaxed font-mono">
                  {repurposedSuite.videoScript}
                </div>
              </div>
            )}

            {repurposeTab === 'newsletter' && (
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-[#0D1B2A]">Email Newsletter Digest</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(`Subject: ${repurposedSuite.emailNewsletter.subject}\n\n${repurposedSuite.emailNewsletter.body}`, 'rep-nl')}
                    className="text-xs font-semibold text-[#1B3A6B] hover:underline flex items-center space-x-1"
                  >
                    {copied === 'rep-nl' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied === 'rep-nl' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-xs text-[#0D1B2A] whitespace-pre-wrap leading-relaxed">
                  <span className="font-bold block mb-2 text-[#1B3A6B]">Subject: {repurposedSuite.emailNewsletter.subject}</span>
                  {repurposedSuite.emailNewsletter.body}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. THREAD UNROLLER & READER */}
      {tool.id === 'thread-reader-unroller' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Paste Numbered Tweets / Thread Draft *</label>
              <textarea
                rows={6}
                value={rawThreadText}
                onChange={(e) => setRawThreadText(e.target.value)}
                placeholder="Paste thread with 1/, 2/, 3/ or Tweet 1, Tweet 2..."
                className="w-full p-3.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-mono text-[#0D1B2A]"
              />
            </div>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] block">
                  Unrolled Clean Article
                </span>
                <span className="text-[10px] text-[#6B8CAE]">
                  {unrolledThreadResult.wordCount} words • {unrolledThreadResult.readingTimeMinutes} min read
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(unrolledThreadResult.formattedArticle, 'thread-copy')}
                className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline"
              >
                {copied === 'thread-copy' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied === 'thread-copy' ? 'Copied' : 'Copy Article'}</span>
              </button>
            </div>
            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] text-xs text-[#0D1B2A] whitespace-pre-wrap leading-relaxed font-sans">
              {unrolledThreadResult.formattedArticle}
            </div>
          </div>
        </div>
      )}

      {/* 4. SOCIAL POLL & QUIZ CREATOR */}
      {tool.id === 'social-poll-creator' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Poll Question *</label>
                <input
                  type="text"
                  value={pollQuestion}
                  onChange={(e) => setPollQuestion(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Target Platform</label>
                <select
                  value={pollPlatform}
                  onChange={(e) => setPollPlatform(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                >
                  <option value="linkedin">LinkedIn Poll (Max 4 Options)</option>
                  <option value="twitter">X / Twitter Poll (Max 4 Options)</option>
                  <option value="instagram">Instagram Story Poll / Quiz</option>
                </select>
              </div>
            </div>

            {/* Poll Options Inputs */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-[#3D5A80]">Poll Options ({pollOptions.length}/4)</label>
              {pollOptions.map((opt, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  <span className="w-5 text-xs font-bold text-[#6B8CAE]">{idx + 1}.</span>
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) => handleUpdateOption(idx, e.target.value)}
                    className="flex-1 px-3 py-1.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                  />
                  {pollOptions.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveOption(idx)}
                      className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}

              {pollOptions.length < 4 && (
                <button
                  type="button"
                  onClick={handleAddOption}
                  className="px-3 py-1.5 bg-white border border-[#CDE1F2] hover:border-[#1B3A6B] rounded-xl text-xs font-semibold text-[#1B3A6B] flex items-center space-x-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Option</span>
                </button>
              )}
            </div>
          </div>

          {/* Interactive Live Poll Simulation */}
          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-4">
            <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
              Live Feed Poll Preview
            </span>
            <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] max-w-lg space-y-3">
              <span className="text-sm font-bold text-[#0D1B2A] block">{pollQuestion}</span>
              <div className="space-y-2">
                {pollOptions.map((opt, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-white rounded-xl border border-[#CDE1F2] flex items-center justify-between text-xs font-semibold text-[#0D1B2A] hover:border-[#1B3A6B] transition-colors cursor-pointer"
                  >
                    <span>{opt}</span>
                    <span className="text-[10px] text-[#6B8CAE]">Vote</span>
                  </div>
                ))}
              </div>
              <span className="text-[10px] text-[#6B8CAE] block pt-2 border-t border-[#E8F1FA]">
                Active on {pollPlatform.toUpperCase()} • 1,240 total votes • 6 days left
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
