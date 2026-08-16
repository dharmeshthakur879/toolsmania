import React, { useState, useMemo } from 'react';
import { 
  BarChart2, TrendingUp, DollarSign, Clock, Calendar, 
  HelpCircle, Copy, Check, RefreshCw, AlertCircle, 
  CheckCircle2, ArrowRight, Layers, Sparkles, Percent, 
  Users, Share2, Target, Link, Globe
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { 
  calculateEngagementRate, 
  calculateFollowerGrowth, 
  calculateSocialRoi, 
  calculatePostingFrequency, 
  getBestPostingTimes, 
  calculateSocialAbTest,
  buildUtmCampaignUrl
} from '../../../utils/socialUtils';

interface SocialCalculatorsProps {
  tool: ToolDefinition;
}

export const SocialCalculators: React.FC<SocialCalculatorsProps> = ({ tool }) => {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  /* --------------------------------------------------------------------------
     1. ENGAGEMENT RATE CALCULATOR
     -------------------------------------------------------------------------- */
  const [engPlatform, setEngPlatform] = useState('Instagram');
  const [engMode, setEngMode] = useState<'followers' | 'reach'>('followers');
  const [engFollowers, setEngFollowers] = useState<number>(12500);
  const [engImpressions, setEngImpressions] = useState<number>(18000);
  const [engLikes, setEngLikes] = useState<number>(540);
  const [engComments, setEngComments] = useState<number>(72);
  const [engShares, setEngShares] = useState<number>(45);
  const [engSaves, setEngSaves] = useState<number>(88);

  const engagementResult = useMemo(() => {
    return calculateEngagementRate({
      platform: engPlatform,
      followers: engFollowers,
      likes: engLikes,
      comments: engComments,
      shares: engShares,
      saves: engSaves,
      impressions: engImpressions,
      mode: engMode
    });
  }, [engPlatform, engMode, engFollowers, engImpressions, engLikes, engComments, engShares, engSaves]);

  /* --------------------------------------------------------------------------
     2. FOLLOWER GROWTH CALCULATOR
     -------------------------------------------------------------------------- */
  const [startFollowers, setStartFollowers] = useState<number>(5000);
  const [endFollowers, setEndFollowers] = useState<number>(8200);
  const [growthDays, setGrowthDays] = useState<number>(30);

  const growthResult = useMemo(() => {
    return calculateFollowerGrowth({
      startingFollowers: startFollowers,
      endingFollowers: endFollowers,
      days: growthDays
    });
  }, [startFollowers, endFollowers, growthDays]);

  /* --------------------------------------------------------------------------
     3. SOCIAL ROI CALCULATOR
     -------------------------------------------------------------------------- */
  const [directRevenue, setDirectRevenue] = useState<number>(4500);
  const [leadValue, setLeadValue] = useState<number>(50);
  const [leadsGenerated, setLeadsGenerated] = useState<number>(40);
  const [adSpend, setAdSpend] = useState<number>(1200);
  const [contentCost, setContentCost] = useState<number>(500);
  const [toolCost, setToolCost] = useState<number>(150);
  const [laborHours, setLaborHours] = useState<number>(15);
  const [hourlyRate, setHourlyRate] = useState<number>(35);
  const [customersAcquired, setCustomersAcquired] = useState<number>(25);

  const roiResult = useMemo(() => {
    return calculateSocialRoi({
      directRevenue,
      leadValue,
      leadsGenerated,
      adSpend,
      contentCreationCost: contentCost,
      toolSoftwareCost: toolCost,
      laborHours,
      hourlyRate,
      customersAcquired
    });
  }, [directRevenue, leadValue, leadsGenerated, adSpend, contentCost, toolCost, laborHours, hourlyRate, customersAcquired]);

  /* --------------------------------------------------------------------------
     4. POSTING FREQUENCY CALCULATOR
     -------------------------------------------------------------------------- */
  const [freqPlatforms, setFreqPlatforms] = useState<string[]>(['instagram', 'linkedin', 'twitter']);
  const [freqGoal, setFreqGoal] = useState<'awareness' | 'growth' | 'conversion' | 'maintenance'>('growth');
  const [freqHours, setFreqHours] = useState<number>(12);

  const togglePlatform = (p: string) => {
    if (freqPlatforms.includes(p)) {
      if (freqPlatforms.length > 1) {
        setFreqPlatforms(freqPlatforms.filter((x) => x !== p));
      }
    } else {
      setFreqPlatforms([...freqPlatforms, p]);
    }
  };

  const frequencyResult = useMemo(() => {
    return calculatePostingFrequency({
      platforms: freqPlatforms,
      goal: freqGoal,
      availableHoursPerWeek: freqHours,
      contentFormats: []
    });
  }, [freqPlatforms, freqGoal, freqHours]);

  /* --------------------------------------------------------------------------
     5. BEST POSTING TIME PLANNER
     -------------------------------------------------------------------------- */
  const [timePlatform, setTimePlatform] = useState('Instagram');
  const [timeIndustry, setTimeIndustry] = useState('SaaS & Digital Technology');
  const [timeAudience, setTimeAudience] = useState<'b2b' | 'b2c' | 'creators' | 'local'>('b2c');

  const bestTimeResult = useMemo(() => {
    return getBestPostingTimes({
      platform: timePlatform,
      industry: timeIndustry,
      audienceType: timeAudience
    });
  }, [timePlatform, timeIndustry, timeAudience]);

  /* --------------------------------------------------------------------------
     6. A/B TESTING HELPER
     -------------------------------------------------------------------------- */
  const [abImpressionsA, setAbImpressionsA] = useState<number>(2400);
  const [abConversionsA, setAbConversionsA] = useState<number>(84);
  const [abImpressionsB, setAbImpressionsB] = useState<number>(2550);
  const [abConversionsB, setAbConversionsB] = useState<number>(142);
  const [abMetricName, setAbMetricName] = useState('Link Clicks');

  const abResult = useMemo(() => {
    return calculateSocialAbTest({
      impressionsA: abImpressionsA,
      conversionsA: abConversionsA,
      impressionsB: abImpressionsB,
      conversionsB: abConversionsB,
      metricName: abMetricName
    });
  }, [abImpressionsA, abConversionsA, abImpressionsB, abConversionsB, abMetricName]);

  /* --------------------------------------------------------------------------
     7. UTM CAMPAIGN BUILDER
     -------------------------------------------------------------------------- */
  const [utmUrl, setUtmUrl] = useState('https://toolsmania.app/tools/social');
  const [utmSource, setUtmSource] = useState('linkedin');
  const [utmMedium, setUtmMedium] = useState('organic_post');
  const [utmCampaign, setUtmCampaign] = useState('q3_creator_growth');
  const [utmTerm, setUtmTerm] = useState('free_social_tools');
  const [utmContent, setUtmContent] = useState('header_link');

  const utmResult = useMemo(() => {
    return buildUtmCampaignUrl({
      websiteUrl: utmUrl,
      source: utmSource,
      medium: utmMedium,
      campaign: utmCampaign,
      term: utmTerm,
      content: utmContent
    });
  }, [utmUrl, utmSource, utmMedium, utmCampaign, utmTerm, utmContent]);

  return (
    <div className="space-y-6">
      {/* 1. ENGAGEMENT RATE CALCULATOR */}
      {tool.id === 'engagement-rate-calculator' && (
        <div className="space-y-6">
          {/* Controls */}
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center space-x-2">
                <label className="text-xs font-bold text-[#0D1B2A]">Platform:</label>
                <select
                  value={engPlatform}
                  onChange={(e) => setEngPlatform(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                >
                  <option value="Instagram">Instagram</option>
                  <option value="TikTok">TikTok</option>
                  <option value="LinkedIn">LinkedIn</option>
                  <option value="X / Twitter">X / Twitter</option>
                  <option value="YouTube">YouTube</option>
                  <option value="Facebook">Facebook</option>
                </select>
              </div>

              <div className="flex items-center space-x-1.5 bg-white p-1 rounded-xl border border-[#CDE1F2]">
                <button
                  type="button"
                  onClick={() => setEngMode('followers')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                    engMode === 'followers' ? 'bg-[#1B3A6B] text-white' : 'text-[#3D5A80] hover:text-[#0D1B2A]'
                  }`}
                >
                  By Followers
                </button>
                <button
                  type="button"
                  onClick={() => setEngMode('reach')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                    engMode === 'reach' ? 'bg-[#1B3A6B] text-white' : 'text-[#3D5A80] hover:text-[#0D1B2A]'
                  }`}
                >
                  By Reach / Impressions
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {engMode === 'followers' ? (
                <div>
                  <label className="block text-[11px] font-semibold text-[#6B8CAE] mb-1">Total Followers</label>
                  <input
                    type="number"
                    min="0"
                    value={engFollowers}
                    onChange={(e) => setEngFollowers(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-[11px] font-semibold text-[#6B8CAE] mb-1">Post Impressions</label>
                  <input
                    type="number"
                    min="0"
                    value={engImpressions}
                    onChange={(e) => setEngImpressions(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] font-semibold text-[#6B8CAE] mb-1">Likes / Reacts</label>
                <input
                  type="number"
                  min="0"
                  value={engLikes}
                  onChange={(e) => setEngLikes(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#6B8CAE] mb-1">Comments</label>
                <input
                  type="number"
                  min="0"
                  value={engComments}
                  onChange={(e) => setEngComments(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#6B8CAE] mb-1">Shares / Reposts</label>
                <input
                  type="number"
                  min="0"
                  value={engShares}
                  onChange={(e) => setEngShares(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#6B8CAE] mb-1">Saves / Bookmarks</label>
                <input
                  type="number"
                  min="0"
                  value={engSaves}
                  onChange={(e) => setEngSaves(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#6B8CAE] mb-1">Total Actions</label>
                <div className="px-3 py-2 rounded-xl border border-[#CDE1F2] bg-[#E8F1FA] text-xs font-bold text-[#1B3A6B]">
                  {engagementResult.totalEngagements}
                </div>
              </div>
            </div>
          </div>

          {/* Results Display */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-1 sm:col-span-1">
              <span className="text-[11px] font-semibold text-[#6B8CAE] uppercase tracking-wider block">Engagement Rate</span>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-serif-display font-extrabold text-[#0D1B2A]">
                  {engagementResult.engagementRate}%
                </span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  engagementResult.benchmarkVerdict === 'Exceptional' ? 'bg-emerald-100 text-emerald-800' :
                  engagementResult.benchmarkVerdict === 'Good' ? 'bg-blue-100 text-blue-800' :
                  engagementResult.benchmarkVerdict === 'Average' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                }`}>
                  {engagementResult.benchmarkVerdict}
                </span>
              </div>
              <p className="text-[11px] text-[#3D5A80] pt-2 border-t border-[#E8F1FA] mt-2">
                {engagementResult.benchmarkComparison}
              </p>
            </div>

            <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-2 sm:col-span-2">
              <span className="text-[11px] font-semibold text-[#6B8CAE] uppercase tracking-wider block">Metrics Breakdown</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                <div className="p-2 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
                  <span className="text-[10px] text-[#6B8CAE] block">Like Rate</span>
                  <span className="text-sm font-bold text-[#0D1B2A]">{engagementResult.likesRate}%</span>
                </div>
                <div className="p-2 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
                  <span className="text-[10px] text-[#6B8CAE] block">Comment Rate</span>
                  <span className="text-sm font-bold text-[#0D1B2A]">{engagementResult.commentsRate}%</span>
                </div>
                <div className="p-2 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
                  <span className="text-[10px] text-[#6B8CAE] block">Share Rate</span>
                  <span className="text-sm font-bold text-[#0D1B2A]">{engagementResult.sharesRate}%</span>
                </div>
                <div className="p-2 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60">
                  <span className="text-[10px] text-[#6B8CAE] block">Save Rate</span>
                  <span className="text-sm font-bold text-[#0D1B2A]">{engagementResult.savesRate}%</span>
                </div>
              </div>

              <div className="pt-2">
                <span className="text-[11px] font-bold text-[#1B3A6B] block mb-1">Tailored Growth Recommendations:</span>
                <ul className="space-y-1 text-xs text-[#3D5A80]">
                  {engagementResult.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. FOLLOWER GROWTH CALCULATOR */}
      {tool.id === 'follower-growth-calculator' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Starting Followers</label>
                <input
                  type="number"
                  min="1"
                  value={startFollowers}
                  onChange={(e) => setStartFollowers(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Ending Followers</label>
                <input
                  type="number"
                  min="0"
                  value={endFollowers}
                  onChange={(e) => setEndFollowers(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Time Elapsed (Days)</label>
                <input
                  type="number"
                  min="1"
                  value={growthDays}
                  onChange={(e) => setGrowthDays(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] block">Net Growth</span>
              <span className="text-xl font-serif-display font-extrabold text-[#0D1B2A]">
                {growthResult.netGrowth >= 0 ? `+${growthResult.netGrowth.toLocaleString()}` : growthResult.netGrowth.toLocaleString()}
              </span>
              <span className="text-[10px] text-emerald-600 font-bold block mt-0.5">
                {growthResult.growthPercentage >= 0 ? `+${growthResult.growthPercentage}%` : `${growthResult.growthPercentage}%`} total
              </span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] block">Daily Velocity</span>
              <span className="text-xl font-serif-display font-extrabold text-[#1B3A6B]">
                {growthResult.dailyAverage >= 0 ? `+${growthResult.dailyAverage}` : `${growthResult.dailyAverage}`}
              </span>
              <span className="text-[10px] text-[#6B8CAE] block mt-0.5">followers / day</span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] block">Monthly Run Rate</span>
              <span className="text-xl font-serif-display font-extrabold text-[#3D5A80]">
                {growthResult.monthlyAverage >= 0 ? `+${growthResult.monthlyAverage.toLocaleString()}` : growthResult.monthlyAverage}
              </span>
              <span className="text-[10px] text-[#6B8CAE] block mt-0.5">every 30 days</span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] block">Annual Projection</span>
              <span className="text-xl font-serif-display font-extrabold text-[#0D1B2A]">
                {growthResult.projectedAnnualFollowers.toLocaleString()}
              </span>
              <span className="text-[10px] text-emerald-600 font-bold block mt-0.5">in 12 months</span>
            </div>
          </div>

          {/* Milestone Forecast */}
          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3">
            <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
              <Target className="w-3.5 h-3.5 mr-1.5 text-[#1B3A6B]" /> Upcoming Milestone Projections
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {growthResult.milestones.map((m, idx) => (
                <div key={idx} className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/80 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#0D1B2A]">{m.milestone.toLocaleString()} Milestone</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 bg-[#E8F1FA] text-[#1B3A6B] rounded-full">
                      {m.daysRemaining > 0 ? `${m.daysRemaining} days` : 'N/A'}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#6B8CAE] block">Est: {m.estimatedDate}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. SOCIAL ROI CALCULATOR */}
      {tool.id === 'social-media-roi-calculator' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#3D5A80] mb-1">Direct Sales Revenue ($)</label>
                <input
                  type="number"
                  min="0"
                  value={directRevenue}
                  onChange={(e) => setDirectRevenue(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3D5A80] mb-1">Leads Generated</label>
                <input
                  type="number"
                  min="0"
                  value={leadsGenerated}
                  onChange={(e) => setLeadsGenerated(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3D5A80] mb-1">Estimated Value / Lead ($)</label>
                <input
                  type="number"
                  min="0"
                  value={leadValue}
                  onChange={(e) => setLeadValue(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3D5A80] mb-1">Customers Acquired</label>
                <input
                  type="number"
                  min="0"
                  value={customersAcquired}
                  onChange={(e) => setCustomersAcquired(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3D5A80] mb-1">Paid Ad Spend ($)</label>
                <input
                  type="number"
                  min="0"
                  value={adSpend}
                  onChange={(e) => setAdSpend(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3D5A80] mb-1">Content Creation ($)</label>
                <input
                  type="number"
                  min="0"
                  value={contentCost}
                  onChange={(e) => setContentCost(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3D5A80] mb-1">Labor Hours</label>
                <input
                  type="number"
                  min="0"
                  value={laborHours}
                  onChange={(e) => setLaborHours(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3D5A80] mb-1">Hourly Cost ($)</label>
                <input
                  type="number"
                  min="0"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] block">Total ROI</span>
              <span className="text-2xl font-serif-display font-extrabold text-[#0D1B2A]">
                {roiResult.roiPercentage}%
              </span>
              <span className={`text-[10px] font-bold block mt-0.5 ${
                roiResult.verdict === 'Loss' ? 'text-rose-600' : 'text-emerald-600'
              }`}>
                {roiResult.verdict}
              </span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] block">Net Profit</span>
              <span className={`text-2xl font-serif-display font-extrabold ${roiResult.netProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                ${roiResult.netProfit.toLocaleString()}
              </span>
              <span className="text-[10px] text-[#6B8CAE] block mt-0.5">Rev: ${roiResult.totalRevenue.toLocaleString()}</span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] block">ROAS (Ad Spend)</span>
              <span className="text-2xl font-serif-display font-extrabold text-[#1B3A6B]">
                {roiResult.roas}x
              </span>
              <span className="text-[10px] text-[#6B8CAE] block mt-0.5">Return on Ad Spend</span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] block">CPA (Per Customer)</span>
              <span className="text-2xl font-serif-display font-extrabold text-[#3D5A80]">
                ${roiResult.costPerAcquisition}
              </span>
              <span className="text-[10px] text-[#6B8CAE] block mt-0.5">Total cost / customer</span>
            </div>
          </div>
        </div>
      )}

      {/* 4. POSTING FREQUENCY CALCULATOR */}
      {tool.id === 'posting-frequency-calculator' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-2">Select Active Social Platforms:</label>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'instagram', label: 'Instagram' },
                  { id: 'linkedin', label: 'LinkedIn' },
                  { id: 'twitter', label: 'X / Twitter' },
                  { id: 'tiktok', label: 'TikTok' },
                  { id: 'youtube', label: 'YouTube' },
                  { id: 'facebook', label: 'Facebook' },
                  { id: 'pinterest', label: 'Pinterest' }
                ].map((p) => {
                  const isSelected = freqPlatforms.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => togglePlatform(p.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                        isSelected
                          ? 'bg-[#1B3A6B] text-white border-[#1B3A6B] shadow-xs'
                          : 'bg-white text-[#3D5A80] border-[#CDE1F2] hover:border-[#6B8CAE]'
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Primary Growth Goal</label>
                <select
                  value={freqGoal}
                  onChange={(e) => setFreqGoal(e.target.value as any)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                >
                  <option value="growth">Aggressive Audience Growth (Fast Pace)</option>
                  <option value="awareness">Brand Awareness & Presence</option>
                  <option value="conversion">Direct Conversions & Leads</option>
                  <option value="maintenance">Maintenance & Sustainable Cadence</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Weekly Creator Hours Available</label>
                <input
                  type="number"
                  min="1"
                  value={freqHours}
                  onChange={(e) => setFreqHours(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-bold text-[#0D1B2A]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] block">Weekly Volume</span>
              <span className="text-2xl font-serif-display font-extrabold text-[#0D1B2A]">
                {frequencyResult.totalWeeklyPosts} posts / wk
              </span>
              <span className="text-[10px] text-[#6B8CAE] block mt-0.5">~{frequencyResult.totalMonthlyPosts} posts per month</span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] block">Estimated Workload</span>
              <span className="text-2xl font-serif-display font-extrabold text-[#1B3A6B]">
                {frequencyResult.estimatedHoursPerWeek} hrs / wk
              </span>
              <span className="text-[10px] text-[#6B8CAE] block mt-0.5">Target available: {freqHours} hrs</span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] block">Burnout Risk Gauge</span>
              <span className={`text-2xl font-serif-display font-extrabold ${
                frequencyResult.burnoutRisk === 'Low' || frequencyResult.burnoutRisk === 'Balanced' ? 'text-emerald-600' : 'text-amber-600'
              }`}>
                {frequencyResult.burnoutRisk}
              </span>
              <span className="text-[10px] text-[#6B8CAE] block mt-0.5">Sustainable workflow index</span>
            </div>
          </div>

          {/* Platform Cadence Breakdown */}
          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3">
            <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
              Recommended Platform Cadence
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {frequencyResult.platformBreakdown.map((pb, idx) => (
                <div key={idx} className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/80 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0D1B2A]">{pb.platform}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-[#1B3A6B] text-white rounded-full">
                      {pb.weeklyTarget}x / week
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6B8CAE]">{pb.formats}</p>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E8F1FA]">
              <span className="text-[11px] font-bold text-[#0D1B2A] block mb-1">Batch Production Workflow:</span>
              <ul className="space-y-1 text-xs text-[#3D5A80]">
                {frequencyResult.suggestedWorkflowSchedule.map((s, idx) => (
                  <li key={idx} className="flex items-center space-x-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 5. BEST POSTING TIME PLANNER */}
      {tool.id === 'best-posting-time-planner' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Platform</label>
                <select
                  value={timePlatform}
                  onChange={(e) => setTimePlatform(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                >
                  <option value="Instagram">Instagram</option>
                  <option value="LinkedIn">LinkedIn</option>
                  <option value="TikTok">TikTok</option>
                  <option value="YouTube">YouTube</option>
                  <option value="X / Twitter">X / Twitter</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Industry / Niche</label>
                <input
                  type="text"
                  value={timeIndustry}
                  onChange={(e) => setTimeIndustry(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Audience Type</label>
                <select
                  value={timeAudience}
                  onChange={(e) => setTimeAudience(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
                >
                  <option value="b2c">B2C Consumers & Lifestyle</option>
                  <option value="b2b">B2B Decision Makers & Corporate</option>
                  <option value="creators">Creators & Digital Solopreneurs</option>
                  <option value="local">Local Community & Retail</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] uppercase tracking-wider block">Primary Peak Window</span>
              <span className="text-sm font-bold text-[#0D1B2A] block mt-1">
                {bestTimeResult.primaryWindow}
              </span>
              <span className="text-[10px] text-emerald-600 font-bold block mt-1">Top engagement conversion</span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] uppercase tracking-wider block">Secondary Window</span>
              <span className="text-sm font-bold text-[#1B3A6B] block mt-1">
                {bestTimeResult.secondaryWindow}
              </span>
              <span className="text-[10px] text-[#6B8CAE] block mt-1">Alternative afternoon slot</span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs">
              <span className="text-[11px] font-semibold text-[#6B8CAE] uppercase tracking-wider block">Weekend Best Time</span>
              <span className="text-sm font-bold text-[#3D5A80] block mt-1">
                {bestTimeResult.weekendWindow}
              </span>
              <span className="text-[10px] text-[#6B8CAE] block mt-1">High retention leisure time</span>
            </div>
          </div>

          {/* Days Ranked Matrix */}
          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3">
            <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
              Day-by-Day Engagement Efficiency
            </span>
            <div className="space-y-2">
              {bestTimeResult.daysRanked.map((d, idx) => (
                <div key={idx} className="p-3 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]/60 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="w-24 text-xs font-bold text-[#0D1B2A]">{d.day}</span>
                    <div className="w-28 sm:w-48 bg-black/10 h-2 rounded-full overflow-hidden">
                      <div className="bg-[#1B3A6B] h-full rounded-full" style={{ width: `${d.score}%` }} />
                    </div>
                    <span className="text-xs font-semibold text-[#1B3A6B]">{d.score}%</span>
                  </div>
                  <span className="text-[11px] text-[#6B8CAE] hidden sm:inline">{d.rationale}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 6. A/B TESTING HELPER */}
      {tool.id === 'social-ab-testing-helper' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="flex items-center space-x-3 mb-2">
              <label className="text-xs font-bold text-[#0D1B2A]">Testing Metric:</label>
              <input
                type="text"
                value={abMetricName}
                onChange={(e) => setAbMetricName(e.target.value)}
                placeholder="e.g. Link Clicks, Video Completes, Saves..."
                className="px-3 py-1.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Variant A */}
              <div className="p-4 bg-white rounded-xl border border-[#CDE1F2] space-y-3">
                <span className="text-xs font-bold text-[#1B3A6B] block">Variant A (Control / Original)</span>
                <div>
                  <label className="block text-[11px] text-[#6B8CAE]">Impressions / Reach</label>
                  <input
                    type="number"
                    min="1"
                    value={abImpressionsA}
                    onChange={(e) => setAbImpressionsA(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full px-3 py-2 rounded-lg border border-[#CDE1F2] text-xs font-bold text-[#0D1B2A]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[#6B8CAE]">{abMetricName} (Actions)</label>
                  <input
                    type="number"
                    min="0"
                    value={abConversionsA}
                    onChange={(e) => setAbConversionsA(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-lg border border-[#CDE1F2] text-xs font-bold text-[#0D1B2A]"
                  />
                </div>
                <div className="pt-2 border-t border-[#E8F1FA] flex justify-between items-center text-xs">
                  <span className="text-[#6B8CAE]">Conversion Rate:</span>
                  <span className="font-bold text-[#0D1B2A]">{abResult.rateA}%</span>
                </div>
              </div>

              {/* Variant B */}
              <div className="p-4 bg-white rounded-xl border border-[#CDE1F2] space-y-3">
                <span className="text-xs font-bold text-[#3D5A80] block">Variant B (Challenger)</span>
                <div>
                  <label className="block text-[11px] text-[#6B8CAE]">Impressions / Reach</label>
                  <input
                    type="number"
                    min="1"
                    value={abImpressionsB}
                    onChange={(e) => setAbImpressionsB(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full px-3 py-2 rounded-lg border border-[#CDE1F2] text-xs font-bold text-[#0D1B2A]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[#6B8CAE]">{abMetricName} (Actions)</label>
                  <input
                    type="number"
                    min="0"
                    value={abConversionsB}
                    onChange={(e) => setAbConversionsB(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-lg border border-[#CDE1F2] text-xs font-bold text-[#0D1B2A]"
                  />
                </div>
                <div className="pt-2 border-t border-[#E8F1FA] flex justify-between items-center text-xs">
                  <span className="text-[#6B8CAE]">Conversion Rate:</span>
                  <span className="font-bold text-[#0D1B2A]">{abResult.rateB}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Statistical Verdict */}
          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
                Statistical Confidence & Winner Decision
              </span>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                abResult.isSignificant ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
              }`}>
                {abResult.confidencePercentage}% Confidence
              </span>
            </div>

            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2]">
              <span className="text-sm font-bold text-[#0D1B2A] block">{abResult.verdict}</span>
              <p className="text-xs text-[#3D5A80] mt-1">{abResult.recommendation}</p>
            </div>
          </div>
        </div>
      )}

      {/* 7. UTM CAMPAIGN BUILDER */}
      {(tool.id === 'utm-campaign-builder' || tool.id === 'utm-builder') && (
        <div className="space-y-6">
          <div className="p-5 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Destination Website URL *</label>
              <input
                type="text"
                value={utmUrl}
                onChange={(e) => setUtmUrl(e.target.value)}
                placeholder="https://yourbrand.com/landing-page"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CDE1F2] bg-white text-xs font-semibold text-[#0D1B2A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#3D5A80] mb-1">Campaign Source (utm_source) *</label>
                <input
                  type="text"
                  value={utmSource}
                  onChange={(e) => setUtmSource(e.target.value)}
                  placeholder="e.g. instagram, linkedin, twitter"
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-medium text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3D5A80] mb-1">Campaign Medium (utm_medium) *</label>
                <input
                  type="text"
                  value={utmMedium}
                  onChange={(e) => setUtmMedium(e.target.value)}
                  placeholder="e.g. bio_link, organic_post, reel"
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-medium text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3D5A80] mb-1">Campaign Name (utm_campaign) *</label>
                <input
                  type="text"
                  value={utmCampaign}
                  onChange={(e) => setUtmCampaign(e.target.value)}
                  placeholder="e.g. spring_launch_2026"
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-medium text-[#0D1B2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3D5A80] mb-1">Campaign Term (utm_term)</label>
                <input
                  type="text"
                  value={utmTerm}
                  onChange={(e) => setUtmTerm(e.target.value)}
                  placeholder="Optional keywords"
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-medium text-[#0D1B2A]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-[#3D5A80] mb-1">Campaign Content (utm_content)</label>
                <input
                  type="text"
                  value={utmContent}
                  onChange={(e) => setUtmContent(e.target.value)}
                  placeholder="e.g. cta_button, carousel_slide_3"
                  className="w-full px-3 py-2 rounded-xl border border-[#CDE1F2] bg-white text-xs font-medium text-[#0D1B2A]"
                />
              </div>
            </div>
          </div>

          {/* Generated URL Display */}
          <div className="p-5 bg-white rounded-2xl border border-[#CDE1F2] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
                <Link className="w-3.5 h-3.5 mr-1.5 text-[#1B3A6B]" /> Generated Tracking URL
              </span>
              {utmResult.isValid && (
                <button
                  type="button"
                  onClick={() => handleCopy(utmResult.fullUrl, 'utm-copy')}
                  className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1B3A6B] hover:underline"
                >
                  {copied === 'utm-copy' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied === 'utm-copy' ? 'Copied' : 'Copy URL'}</span>
                </button>
              )}
            </div>

            {utmResult.isValid ? (
              <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] font-mono text-xs text-[#0D1B2A] break-all select-all">
                {utmResult.fullUrl}
              </div>
            ) : (
              <div className="p-3.5 bg-rose-50 rounded-xl border border-rose-200 text-xs text-rose-700">
                {utmResult.error}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
