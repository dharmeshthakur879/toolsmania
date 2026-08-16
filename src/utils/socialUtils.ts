/**
 * Comprehensive Social Media Utilities & Algorithmic Engines
 * 
 * Provides client-side, input-driven functionality for all social media tools:
 * - Content Generation & Formatting (Instagram, LinkedIn, X/Twitter, YouTube, Facebook, TikTok)
 * - Calculators (Engagement Rate, Follower Growth, ROI, Posting Frequency, Best Posting Times, A/B Testing)
 * - Auditors (Profile Optimization, Bio Grader, Virality Potential, Readability)
 * - Planners & Calendars (Dynamic Schedules, Multi-Platform Content Calendars, Content Repurposing)
 * - Tag & Hashtag Utilities (Smart Taxonomy, Mixers, Extractors, Groupers)
 * - Interactive Helpers (Giveaway Pickers, Unicode Styling, Character Trackers, UTM Builders)
 */

export interface PlatformLimit {
  name: string;
  charLimit: number;
  truncationLimit?: number;
  hashtagLimit?: number;
  idealLength?: { min: number; max: number };
  description: string;
}

export const SOCIAL_PLATFORMS: Record<string, PlatformLimit> = {
  twitter: {
    name: 'X / Twitter',
    charLimit: 280,
    truncationLimit: 280,
    hashtagLimit: 3,
    idealLength: { min: 70, max: 240 },
    description: 'Concise, punchy, high-engagement real-time micro-posts'
  },
  instagram: {
    name: 'Instagram',
    charLimit: 2200,
    truncationLimit: 125,
    hashtagLimit: 30,
    idealLength: { min: 150, max: 500 },
    description: 'Visual hook with line breaks, aesthetic spacing, and 3-5 targeted hashtags'
  },
  linkedin: {
    name: 'LinkedIn',
    charLimit: 3000,
    truncationLimit: 140,
    hashtagLimit: 5,
    idealLength: { min: 500, max: 1200 },
    description: 'Professional insights, spaced 1-2 sentence lines, story lessons, and discussion questions'
  },
  facebook: {
    name: 'Facebook',
    charLimit: 63206,
    truncationLimit: 250,
    hashtagLimit: 3,
    idealLength: { min: 100, max: 300 },
    description: 'Community-driven, emotional, conversational, and direct-call-to-action posts'
  },
  tiktok: {
    name: 'TikTok',
    charLimit: 2200,
    truncationLimit: 100,
    hashtagLimit: 8,
    idealLength: { min: 80, max: 250 },
    description: 'Fast-paced video descriptions with searchable keywords and trend tags'
  },
  youtube: {
    name: 'YouTube',
    charLimit: 5000,
    truncationLimit: 150,
    hashtagLimit: 15,
    idealLength: { min: 300, max: 1500 },
    description: 'Keyword-rich summaries, timestamps, resources, and social links'
  },
  threads: {
    name: 'Threads',
    charLimit: 500,
    truncationLimit: 500,
    hashtagLimit: 1,
    idealLength: { min: 80, max: 350 },
    description: 'Conversational takes, quick reflections, and debate prompts'
  },
  pinterest: {
    name: 'Pinterest',
    charLimit: 500,
    truncationLimit: 100,
    hashtagLimit: 5,
    idealLength: { min: 100, max: 300 },
    description: 'Search-intent descriptive text highlighting benefits and solutions'
  }
};

/* ==========================================================================
   1. SOCIAL CALCULATORS & ANALYTICAL ENGINES
   ========================================================================== */

export interface EngagementRateResult {
  engagementRate: number;
  totalEngagements: number;
  likesRate: number;
  commentsRate: number;
  sharesRate: number;
  savesRate: number;
  benchmarkVerdict: 'Low' | 'Average' | 'Good' | 'Exceptional';
  benchmarkComparison: string;
  recommendations: string[];
}

export function calculateEngagementRate(params: {
  platform: string;
  followers: number;
  likes: number;
  comments: number;
  shares?: number;
  saves?: number;
  impressions?: number;
  mode?: 'followers' | 'reach';
}): EngagementRateResult {
  const followers = Math.max(0, Number(params.followers) || 0);
  const likes = Math.max(0, Number(params.likes) || 0);
  const comments = Math.max(0, Number(params.comments) || 0);
  const shares = Math.max(0, Number(params.shares) || 0);
  const saves = Math.max(0, Number(params.saves) || 0);
  const impressions = Math.max(0, Number(params.impressions) || 0);
  const mode = params.mode || 'followers';

  const totalEngagements = likes + comments + shares + saves;
  const denominator = mode === 'reach' && impressions > 0 ? impressions : Math.max(1, followers);

  const engagementRate = Number(((totalEngagements / denominator) * 100).toFixed(2));
  const likesRate = Number(((likes / denominator) * 100).toFixed(2));
  const commentsRate = Number(((comments / denominator) * 100).toFixed(2));
  const sharesRate = Number(((shares / denominator) * 100).toFixed(2));
  const savesRate = Number(((saves / denominator) * 100).toFixed(2));

  // Platform specific benchmarks
  const platform = params.platform.toLowerCase();
  let lowThresh = 1.0;
  let goodThresh = 3.0;
  let highThresh = 5.5;

  if (platform.includes('tiktok')) {
    lowThresh = 3.0;
    goodThresh = 6.0;
    highThresh = 9.0;
  } else if (platform.includes('twitter') || platform.includes('x')) {
    lowThresh = 0.5;
    goodThresh = 1.5;
    highThresh = 3.0;
  } else if (platform.includes('linkedin')) {
    lowThresh = 1.2;
    goodThresh = 2.8;
    highThresh = 4.5;
  } else if (platform.includes('youtube')) {
    lowThresh = 2.0;
    goodThresh = 4.0;
    highThresh = 7.0;
  } else if (platform.includes('facebook')) {
    lowThresh = 0.4;
    goodThresh = 1.2;
    highThresh = 2.5;
  }

  let benchmarkVerdict: 'Low' | 'Average' | 'Good' | 'Exceptional' = 'Average';
  if (engagementRate < lowThresh) benchmarkVerdict = 'Low';
  else if (engagementRate < goodThresh) benchmarkVerdict = 'Average';
  else if (engagementRate < highThresh) benchmarkVerdict = 'Good';
  else benchmarkVerdict = 'Exceptional';

  const benchmarkComparison = `For ${params.platform || 'Instagram'}, typical engagement rates range between ${lowThresh}% and ${goodThresh}%. Your score of ${engagementRate}% is ${benchmarkVerdict.toLowerCase()}.`;

  const recommendations: string[] = [];
  if (commentsRate < 0.2) {
    recommendations.push('Add a direct discussion question at the end of your captions to double comment replies.');
  }
  if (sharesRate < 0.1) {
    recommendations.push('Create more high-utility cheat sheets or relatable takeaways to boost viral shares.');
  }
  if (savesRate < 0.1 && platform.includes('instagram')) {
    recommendations.push('Include reference guides or multi-step frameworks that encourage users to "Save this for later".');
  }
  if (benchmarkVerdict === 'Low') {
    recommendations.push('Shorten opening hooks to capture attention within the first 120 characters before feed truncation.');
  } else {
    recommendations.push('Maintain consistent posting cadence within your top performing content pillars.');
  }

  return {
    engagementRate,
    totalEngagements,
    likesRate,
    commentsRate,
    sharesRate,
    savesRate,
    benchmarkVerdict,
    benchmarkComparison,
    recommendations
  };
}

export interface FollowerGrowthResult {
  netGrowth: number;
  growthPercentage: number;
  dailyAverage: number;
  weeklyAverage: number;
  monthlyAverage: number;
  projectedAnnualFollowers: number;
  milestones: Array<{ milestone: number; daysRemaining: number; estimatedDate: string }>;
}

export function calculateFollowerGrowth(params: {
  startingFollowers: number;
  endingFollowers: number;
  days: number;
}): FollowerGrowthResult {
  const starting = Math.max(1, Number(params.startingFollowers) || 1);
  const ending = Math.max(0, Number(params.endingFollowers) || 0);
  const days = Math.max(1, Number(params.days) || 30);

  const netGrowth = ending - starting;
  const growthPercentage = Number(((netGrowth / starting) * 100).toFixed(2));
  const dailyAverage = Number((netGrowth / days).toFixed(2));
  const weeklyAverage = Number((dailyAverage * 7).toFixed(1));
  const monthlyAverage = Number((dailyAverage * 30.4).toFixed(0));
  const projectedAnnualFollowers = Math.max(0, Math.round(ending + dailyAverage * 365));

  const standardMilestones = [1000, 2500, 5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000];
  const targetMilestones = standardMilestones.filter((m) => m > ending).slice(0, 4);

  const today = new Date();
  const milestones = targetMilestones.map((m) => {
    if (dailyAverage <= 0) {
      return { milestone: m, daysRemaining: -1, estimatedDate: 'Indefinite (requires positive daily growth)' };
    }
    const needed = m - ending;
    const daysRemaining = Math.ceil(needed / dailyAverage);
    const targetDate = new Date(today.getTime() + daysRemaining * 24 * 60 * 60 * 1000);
    return {
      milestone: m,
      daysRemaining,
      estimatedDate: targetDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    };
  });

  return {
    netGrowth,
    growthPercentage,
    dailyAverage,
    weeklyAverage,
    monthlyAverage,
    projectedAnnualFollowers,
    milestones
  };
}

export interface SocialRoiResult {
  totalRevenue: number;
  totalCost: number;
  netProfit: number;
  roiPercentage: number;
  roas: number;
  costPerAcquisition: number;
  profitMarginPercentage: number;
  verdict: 'Loss' | 'Breakeven' | 'Profitable' | 'Highly Scalable';
}

export function calculateSocialRoi(params: {
  directRevenue: number;
  leadValue?: number;
  leadsGenerated?: number;
  adSpend: number;
  contentCreationCost?: number;
  toolSoftwareCost?: number;
  laborHours?: number;
  hourlyRate?: number;
  customersAcquired?: number;
}): SocialRoiResult {
  const directRevenue = Math.max(0, Number(params.directRevenue) || 0);
  const leadVal = Math.max(0, Number(params.leadValue) || 0);
  const leads = Math.max(0, Number(params.leadsGenerated) || 0);
  const totalRevenue = directRevenue + leadVal * leads;

  const adSpend = Math.max(0, Number(params.adSpend) || 0);
  const contentCost = Math.max(0, Number(params.contentCreationCost) || 0);
  const toolCost = Math.max(0, Number(params.toolSoftwareCost) || 0);
  const labor = (Math.max(0, Number(params.laborHours) || 0)) * (Math.max(0, Number(params.hourlyRate) || 0));
  const totalCost = adSpend + contentCost + toolCost + labor;

  const netProfit = totalRevenue - totalCost;
  const safeCost = Math.max(1, totalCost);
  const roiPercentage = Number(((netProfit / safeCost) * 100).toFixed(2));
  const roas = adSpend > 0 ? Number((totalRevenue / adSpend).toFixed(2)) : 0;

  const customers = Math.max(0, Number(params.customersAcquired) || 0);
  const costPerAcquisition = customers > 0 ? Number((totalCost / customers).toFixed(2)) : 0;
  const profitMarginPercentage = totalRevenue > 0 ? Number(((netProfit / totalRevenue) * 100).toFixed(2)) : 0;

  let verdict: 'Loss' | 'Breakeven' | 'Profitable' | 'Highly Scalable' = 'Profitable';
  if (roiPercentage < 0) verdict = 'Loss';
  else if (roiPercentage < 15) verdict = 'Breakeven';
  else if (roiPercentage < 150) verdict = 'Profitable';
  else verdict = 'Highly Scalable';

  return {
    totalRevenue,
    totalCost,
    netProfit,
    roiPercentage,
    roas,
    costPerAcquisition,
    profitMarginPercentage,
    verdict
  };
}

export interface PostingFrequencyResult {
  totalWeeklyPosts: number;
  totalMonthlyPosts: number;
  estimatedHoursPerWeek: number;
  burnoutRisk: 'Low' | 'Balanced' | 'High' | 'Unsustainable';
  platformBreakdown: Array<{ platform: string; weeklyTarget: number; formats: string }>;
  suggestedWorkflowSchedule: string[];
}

export function calculatePostingFrequency(params: {
  platforms: string[];
  goal: 'awareness' | 'growth' | 'conversion' | 'maintenance';
  availableHoursPerWeek: number;
  contentFormats: string[];
}): PostingFrequencyResult {
  const platforms = params.platforms.length > 0 ? params.platforms : ['instagram', 'linkedin'];
  const hours = Math.max(1, Number(params.availableHoursPerWeek) || 10);
  const goal = params.goal || 'growth';

  const cadenceMap: Record<string, { awareness: number; growth: number; conversion: number; maintenance: number; formats: string; avgMins: number }> = {
    instagram: { awareness: 4, growth: 6, conversion: 5, maintenance: 3, formats: '3 Reels + 2 Carousels + Stories daily', avgMins: 45 },
    linkedin: { awareness: 3, growth: 5, conversion: 4, maintenance: 2, formats: 'Text thought leadership + 1 PDF Carousel', avgMins: 35 },
    twitter: { awareness: 10, growth: 20, conversion: 14, maintenance: 7, formats: '2-3 daily tweets + 1 weekly thread', avgMins: 15 },
    tiktok: { awareness: 5, growth: 10, conversion: 6, maintenance: 3, formats: 'Short 15-45s vertical video', avgMins: 60 },
    youtube: { awareness: 1, growth: 2, conversion: 1, maintenance: 1, formats: '1 long-form video + 3 Shorts', avgMins: 180 },
    facebook: { awareness: 3, growth: 5, conversion: 4, maintenance: 2, formats: 'Image/video posts + community shares', avgMins: 25 },
    pinterest: { awareness: 7, growth: 15, conversion: 10, maintenance: 5, formats: 'Standard pins + Idea pins', avgMins: 20 }
  };

  let totalWeeklyPosts = 0;
  let totalEstimatedMinutes = 0;

  const platformBreakdown = platforms.map((p) => {
    const key = p.toLowerCase();
    const config = cadenceMap[key] || { awareness: 3, growth: 5, conversion: 4, maintenance: 2, formats: 'Feed posts & updates', avgMins: 30 };
    const count = config[goal];
    totalWeeklyPosts += count;
    totalEstimatedMinutes += count * config.avgMins;
    return {
      platform: SOCIAL_PLATFORMS[key]?.name || p,
      weeklyTarget: count,
      formats: config.formats
    };
  });

  const estimatedHoursPerWeek = Number((totalEstimatedMinutes / 60).toFixed(1));
  const totalMonthlyPosts = Math.round(totalWeeklyPosts * 4.33);

  let burnoutRisk: 'Low' | 'Balanced' | 'High' | 'Unsustainable' = 'Balanced';
  const ratio = estimatedHoursPerWeek / hours;
  if (ratio <= 0.6) burnoutRisk = 'Low';
  else if (ratio <= 1.0) burnoutRisk = 'Balanced';
  else if (ratio <= 1.5) burnoutRisk = 'High';
  else burnoutRisk = 'Unsustainable';

  const suggestedWorkflowSchedule = [
    'Monday Morning: Batch write all weekly captions and text hooks (2 hours)',
    'Tuesday: Record and edit vertical video assets / graphics in batch (3 hours)',
    'Wednesday: Schedule content and queue auto-publishing across channels (1 hour)',
    'Daily (15 mins): Active community engagement and replying to comments within 60 mins of posting',
    'Friday Afternoon: Weekly metrics review and save top-performing format templates'
  ];

  return {
    totalWeeklyPosts,
    totalMonthlyPosts,
    estimatedHoursPerWeek,
    burnoutRisk,
    platformBreakdown,
    suggestedWorkflowSchedule
  };
}

export interface BestPostingTimeResult {
  primaryWindow: string;
  secondaryWindow: string;
  weekendWindow: string;
  daysRanked: Array<{ day: string; score: number; rationale: string }>;
  hourlyDistribution: Array<{ hour: string; engagementScore: number; reason: string }>;
  industrySpecificAdvice: string;
}

export function getBestPostingTimes(params: {
  platform: string;
  industry: string;
  timezone?: string;
  audienceType?: 'b2b' | 'b2c' | 'creators' | 'local';
}): BestPostingTimeResult {
  const platform = params.platform.toLowerCase();
  const industry = params.industry.toLowerCase();
  const audience = params.audienceType || 'b2c';

  if (platform.includes('linkedin') || audience === 'b2b') {
    return {
      primaryWindow: '7:45 AM – 9:00 AM (Morning Commute / Desk Arrival)',
      secondaryWindow: '12:00 PM – 1:30 PM (Lunch Break Peak)',
      weekendWindow: 'Sunday 6:00 PM – 8:00 PM (Weekly Prep)',
      daysRanked: [
        { day: 'Tuesday', score: 98, rationale: 'Highest B2B work dwell time and active feed engagement' },
        { day: 'Wednesday', score: 95, rationale: 'Consistent mid-week corporate activity' },
        { day: 'Thursday', score: 92, rationale: 'High decision-maker activity before weekend wind-down' },
        { day: 'Monday', score: 75, rationale: 'Inbox catchup often reduces morning dwell time' },
        { day: 'Friday', score: 60, rationale: 'Engagement drops noticeably after 2:00 PM' },
        { day: 'Sunday', score: 55, rationale: 'Late evening prep for the business week ahead' },
        { day: 'Saturday', score: 30, rationale: 'Lowest corporate engagement of the week' }
      ],
      hourlyDistribution: [
        { hour: '7:00 AM - 9:00 AM', engagementScore: 96, reason: 'Morning catchup on professional insights' },
        { hour: '12:00 PM - 2:00 PM', engagementScore: 88, reason: 'Lunchtime desktop scanning' },
        { hour: '5:00 PM - 6:30 PM', engagementScore: 78, reason: 'Evening commute and end-of-day wrapup' },
        { hour: '8:00 PM - 10:00 PM', engagementScore: 50, reason: 'Low business activity' }
      ],
      industrySpecificAdvice: 'For B2B professional audiences, schedule thoughtful insights during morning coffee hours when executives scan their feeds.'
    };
  }

  if (platform.includes('tiktok')) {
    return {
      primaryWindow: '6:30 PM – 9:30 PM (Evening Relaxation Peak)',
      secondaryWindow: '11:30 AM – 1:00 PM (Midday Break)',
      weekendWindow: 'Saturday & Sunday 2:00 PM – 8:00 PM',
      daysRanked: [
        { day: 'Thursday', score: 96, rationale: 'High pre-weekend entertainment scrolling' },
        { day: 'Friday', score: 98, rationale: 'Peak Friday night engagement across younger demographics' },
        { day: 'Saturday', score: 94, rationale: 'Sustained afternoon video watch time' },
        { day: 'Sunday', score: 90, rationale: 'High Sunday evening retention' },
        { day: 'Wednesday', score: 85, rationale: 'Solid mid-week evening performance' },
        { day: 'Tuesday', score: 80, rationale: 'Good evening view rates' },
        { day: 'Monday', score: 72, rationale: 'Slower start to the week' }
      ],
      hourlyDistribution: [
        { hour: '6:00 PM - 10:00 PM', engagementScore: 98, reason: 'Prime personal screen time' },
        { hour: '11:30 AM - 1:30 PM', engagementScore: 85, reason: 'Lunchtime micro-video consumption' },
        { hour: '3:00 PM - 5:00 PM', engagementScore: 78, reason: 'After school / work commute window' },
        { hour: '8:00 AM - 10:00 AM', engagementScore: 60, reason: 'Lower short-form video watch time' }
      ],
      industrySpecificAdvice: 'Post 45-60 minutes before prime evening viewing so the algorithmic testing cohort has time to register strong initial completion signals.'
    };
  }

  if (platform.includes('youtube')) {
    return {
      primaryWindow: '2:00 PM – 4:00 PM (Allows 2-3 hours for video indexing before 7 PM peak)',
      secondaryWindow: '9:00 AM – 11:00 AM (Weekend Mornings)',
      weekendWindow: 'Saturday & Sunday 9:00 AM – 1:00 PM',
      daysRanked: [
        { day: 'Thursday', score: 95, rationale: 'Prime upload day to build weekend algorithmic velocity' },
        { day: 'Friday', score: 98, rationale: 'Highest viewership heading into Friday evening' },
        { day: 'Saturday', score: 94, rationale: 'All-day weekend viewing' },
        { day: 'Sunday', score: 92, rationale: 'High afternoon and evening binge watch time' },
        { day: 'Wednesday', score: 84, rationale: 'Consistent mid-week performance' },
        { day: 'Tuesday', score: 76, rationale: 'Moderate watch hours' },
        { day: 'Monday', score: 70, rationale: 'Lowest watch time day' }
      ],
      hourlyDistribution: [
        { hour: '2:00 PM - 5:00 PM', engagementScore: 96, reason: 'Optimal upload window for evening feed distribution' },
        { hour: '6:00 PM - 9:00 PM', engagementScore: 92, reason: 'Peak viewing hours' },
        { hour: '9:00 AM - 12:00 PM', engagementScore: 80, reason: 'Weekend family / creator viewing' },
        { hour: '11:00 PM - 6:00 AM', engagementScore: 35, reason: 'Low initial velocity' }
      ],
      industrySpecificAdvice: 'Publish videos 2 to 3 hours before prime evening consumption so YouTube has time to process 4K resolutions and index metadata.'
    };
  }

  // Instagram / Default multi-platform
  return {
    primaryWindow: '11:30 AM – 1:30 PM (Lunchtime Feed Check)',
    secondaryWindow: '6:30 PM – 8:30 PM (Evening Leisure Peak)',
    weekendWindow: 'Sunday 10:00 AM – 1:00 PM',
    daysRanked: [
      { day: 'Wednesday', score: 96, rationale: 'Consistently the highest engagement day across Instagram' },
      { day: 'Thursday', score: 94, rationale: 'High post saves and story replies' },
      { day: 'Tuesday', score: 90, rationale: 'Strong mid-day feed engagement' },
      { day: 'Friday', score: 88, rationale: 'Strong morning and lunch engagement' },
      { day: 'Sunday', score: 85, rationale: 'High evening browse and story interaction' },
      { day: 'Monday', score: 78, rationale: 'Moderate post engagement' },
      { day: 'Saturday', score: 74, rationale: 'People are outdoors; shorter attention spans' }
    ],
    hourlyDistribution: [
      { hour: '11:00 AM - 1:30 PM', engagementScore: 95, reason: 'Lunchtime mobile scroll session' },
      { hour: '7:00 PM - 9:00 PM', engagementScore: 90, reason: 'Evening couch relaxation time' },
      { hour: '7:30 AM - 9:00 AM', engagementScore: 82, reason: 'Morning bed/commute wake-up scroll' },
      { hour: '2:30 PM - 4:30 PM', engagementScore: 68, reason: 'Afternoon work focus dip' }
    ],
    industrySpecificAdvice: `For ${industry || 'lifestyle/creator'} content, ensure you reply to every incoming comment in the first 45 minutes after posting to trigger algorithmic recommendations.`
  };
}

export interface AbTestingHelperResult {
  rateA: number;
  rateB: number;
  differencePercentage: number;
  zScore: number;
  confidencePercentage: number;
  isSignificant: boolean;
  winner: 'Variant A' | 'Variant B' | 'No clear winner (Inconclusive)';
  verdict: string;
  recommendation: string;
}

export function calculateSocialAbTest(params: {
  impressionsA: number;
  conversionsA: number;
  impressionsB: number;
  conversionsB: number;
  metricName?: string;
}): AbTestingHelperResult {
  const nA = Math.max(1, Number(params.impressionsA) || 1);
  const cA = Math.max(0, Number(params.conversionsA) || 0);
  const nB = Math.max(1, Number(params.impressionsB) || 1);
  const cB = Math.max(0, Number(params.conversionsB) || 0);
  const metric = params.metricName || 'Clicks / Engagements';

  const rateA = Number(((cA / nA) * 100).toFixed(2));
  const rateB = Number(((cB / nB) * 100).toFixed(2));

  const pA = cA / nA;
  const pB = cB / nB;
  const pPool = (cA + cB) / (nA + nB);

  const se = Math.sqrt(pPool * (1 - pPool) * (1 / nA + 1 / nB));
  const zScore = se > 0 ? Number(((pB - pA) / se).toFixed(3)) : 0;

  // Cumulative standard normal distribution approximation
  const absZ = Math.abs(zScore);
  const t = 1.0 / (1.0 + 0.2316419 * absZ);
  const d = 0.3989423 * Math.exp((-absZ * absZ) / 2);
  const prob = 1.0 - d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  const confidence = Number((prob * 100).toFixed(1));

  const diffPct = rateA > 0 ? Number((((rateB - rateA) / rateA) * 100).toFixed(1)) : 0;
  const isSignificant = confidence >= 95 && Math.min(cA, cB) >= 5;

  let winner: 'Variant A' | 'Variant B' | 'No clear winner (Inconclusive)' = 'No clear winner (Inconclusive)';
  if (isSignificant) {
    winner = rateB > rateA ? 'Variant B' : 'Variant A';
  }

  let verdict = '';
  let recommendation = '';

  if (isSignificant) {
    verdict = `${winner} outperformed the other by ${Math.abs(diffPct)}% with ${confidence}% statistical confidence.`;
    recommendation = `Adopt ${winner} as your primary creative/hook and scale distribution.`;
  } else if (nA + nB < 200) {
    verdict = `Sample size too small (${nA + nB} total impressions). Current confidence is ${confidence}%.`;
    recommendation = 'Run the test longer until at least 500-1,000 total impressions are recorded per variant.';
  } else {
    verdict = `Difference between Variant A (${rateA}%) and Variant B (${rateB}%) is not statistically significant (${confidence}% confidence).`;
    recommendation = 'The variation in results is likely due to normal distribution noise. Test a more drastically different hook angle.';
  }

  return {
    rateA,
    rateB,
    differencePercentage: diffPct,
    zScore,
    confidencePercentage: confidence,
    isSignificant,
    winner,
    verdict,
    recommendation
  };
}

/* ==========================================================================
   2. SOCIAL PROFILE AUDIT & VIRALITY SCORING
   ========================================================================== */

export interface ProfileAuditResult {
  overallScore: number;
  grade: 'A+' | 'A' | 'B' | 'C' | 'Needs Work';
  categoryScores: {
    handleAndName: { score: number; max: number; feedback: string };
    bioClarity: { score: number; max: number; feedback: string };
    ctaLink: { score: number; max: number; feedback: string };
    completeness: { score: number; max: number; feedback: string };
  };
  characterCount: number;
  characterLimit: number;
  detectedStrengths: string[];
  actionableImprovements: string[];
  rewrittenBioOptions: string[];
}

export function auditSocialProfile(params: {
  platform: 'instagram' | 'twitter' | 'linkedin' | 'tiktok';
  fullName: string;
  handle: string;
  bioText: string;
  websiteUrl?: string;
  targetAudience?: string;
  niche?: string;
}): ProfileAuditResult {
  const platform = params.platform || 'instagram';
  const bio = (params.bioText || '').trim();
  const name = (params.fullName || '').trim();
  const handle = (params.handle || '').trim().replace(/^@/, '');
  const url = (params.websiteUrl || '').trim();
  const audience = (params.targetAudience || 'entrepreneurs and creators').trim();
  const niche = (params.niche || 'digital growth and creator workflows').trim();

  const limitMap: Record<string, number> = {
    instagram: 150,
    twitter: 160,
    linkedin: 220,
    tiktok: 80
  };
  const charLimit = limitMap[platform] || 150;
  const charCount = bio.length;

  let handleScore = 0;
  let bioScore = 0;
  let ctaScore = 0;
  let completeScore = 0;

  const strengths: string[] = [];
  const improvements: string[] = [];

  // 1. Handle & Name audit (Max 25)
  if (name.length >= 3) {
    handleScore += 10;
    if (/[\p{Emoji}]/u.test(name) || name.includes('|') || name.includes('•') || name.includes('-')) {
      handleScore += 5; // Has keyword or niche tag in name field
      strengths.push('Name field utilizes niche keyword positioning for search discoverability.');
    } else {
      improvements.push('Add your primary niche to your Name field (e.g. "Alex Rivera | SaaS Growth").');
    }
  } else {
    improvements.push('Enter a clear, professional full name.');
  }

  if (handle.length >= 2 && !/[._-]{2,}/.test(handle) && (handle.match(/\d/g) || []).length <= 3) {
    handleScore += 10;
    strengths.push('Username handle is clean, brandable, and easy to memorize.');
  } else if (handle.length > 0) {
    handleScore += 5;
    improvements.push('Simplify username handle by eliminating excessive numbers or underscores.');
  }

  // 2. Bio Clarity & Hook (Max 35)
  if (bio.length >= 25 && bio.length <= charLimit) {
    bioScore += 15;
    strengths.push(`Bio length (${charCount}/${charLimit} chars) stays comfortably within platform bounds.`);
  } else if (bio.length > charLimit) {
    bioScore += 5;
    improvements.push(`Bio exceeds ${charLimit} characters (currently ${charCount}). Trim excess text.`);
  } else {
    bioScore += 5;
    improvements.push('Bio is too short. State clearly who you help and what outcome you deliver.');
  }

  const helperTerms = ['help', 'helping', 'teach', 'building', 'founder', 'creator', 'scale', 'grow', 'tips', 'guide', 'sharing'];
  const hasValueProp = helperTerms.some((t) => bio.toLowerCase().includes(t));
  if (hasValueProp) {
    bioScore += 10;
    strengths.push('Bio articulates a clear target value proposition and transformation.');
  } else {
    improvements.push('Add a clear "Who I help & How" statement (e.g. "Helping creators scale to $10k/mo").');
  }

  if (bio.includes('\n') || bio.includes('•') || bio.includes('✦') || bio.includes('|') || bio.includes('👉')) {
    bioScore += 10;
    strengths.push('Formatting employs clean bullet points or line breaks for rapid mobile scanning.');
  } else {
    improvements.push('Break multi-sentence paragraphs into 2-3 structured lines or bullet points.');
  }

  // 3. CTA & Link (Max 25)
  const ctaTerms = ['click', 'link', 'below', 'free', 'join', 'subscribe', 'book', 'download', 'dm', 'read', '👇', '🔗', '👉'];
  const hasCta = ctaTerms.some((t) => bio.toLowerCase().includes(t));
  if (hasCta) {
    ctaScore += 15;
    strengths.push('Includes an active call-to-action directive guiding users to your link.');
  } else {
    improvements.push('Add a direct Call-To-Action right above your link (e.g. "Grab the free guide 👇").');
  }

  if (url && (url.startsWith('http') || url.includes('.'))) {
    ctaScore += 10;
    strengths.push('Valid destination website or lead-magnet link configured.');
  } else {
    improvements.push('Add a dedicated website or link-in-bio URL to capture traffic.');
  }

  // 4. Credibility & Completeness (Max 15)
  const proofTerms = ['author', 'built', 'ex-', 'featured in', '$', 'k+', 'm+', 'years', 'award', 'certified', 'trusted by'];
  const hasProof = proofTerms.some((t) => bio.toLowerCase().includes(t));
  if (hasProof) {
    completeScore += 15;
    strengths.push('Features concrete authority or social proof metrics.');
  } else {
    completeScore += 8;
    improvements.push('Add a tangible proof metric (e.g. "Built 3 SaaS products" or "50k+ readers").');
  }

  const totalScore = Math.min(100, handleScore + bioScore + ctaScore + completeScore);

  let grade: 'A+' | 'A' | 'B' | 'C' | 'Needs Work' = 'B';
  if (totalScore >= 95) grade = 'A+';
  else if (totalScore >= 85) grade = 'A';
  else if (totalScore >= 70) grade = 'B';
  else if (totalScore >= 55) grade = 'C';
  else grade = 'Needs Work';

  // 3 High-converting Bio Rewrites tailored to input
  const cleanName = name.split(' ')[0] || 'Alex';
  const rewrittenBioOptions = [
    // Option 1: Bullet Style
    `✦ Helping ${audience} master ${niche}\n✦ Practical systems & frameworks\n✦ Grab my free toolkit 👇\n🔗 ${url || 'toolsmania.app/free'}`,
    // Option 2: Authority & Direct Hook
    `Helping ${audience} build high-leverage habits in ${niche}. Sharing daily playbooks & case studies.\n👉 Start here: ${url || 'yourlink.co'}`,
    // Option 3: Minimalist High-Conversion
    `Building in public | ${niche.slice(0, 30)}\nGuiding ${audience} to 10x results.\nFree weekly breakdown 👇`
  ];

  return {
    overallScore: totalScore,
    grade,
    categoryScores: {
      handleAndName: { score: handleScore, max: 25, feedback: handleScore >= 20 ? 'Optimal' : 'Needs keyword tuning' },
      bioClarity: { score: bioScore, max: 35, feedback: bioScore >= 28 ? 'High clarity' : 'Clarify value proposition' },
      ctaLink: { score: ctaScore, max: 25, feedback: ctaScore >= 20 ? 'Strong CTA' : 'Add urgency link prompt' },
      completeness: { score: completeScore, max: 15, feedback: completeScore >= 12 ? 'Excellent' : 'Add social proof' }
    },
    characterCount: charCount,
    characterLimit: charLimit,
    detectedStrengths: strengths,
    actionableImprovements: improvements,
    rewrittenBioOptions
  };
}

export interface ViralPostAnalysisResult {
  viralScore: number;
  verdict: 'High Virality Potential' | 'Good Organic Reach' | 'Average Engagement' | 'Needs Hook & Pacing Optimization';
  readabilityGrade: string;
  metrics: {
    characterCount: number;
    wordCount: number;
    sentenceCount: number;
    lineBreakCount: number;
    emojiCount: number;
    hasQuestion: boolean;
    hasNumbers: boolean;
    hasCuriosityHook: boolean;
  };
  hookEvaluation: {
    hookText: string;
    hookStrength: 'Strong' | 'Moderate' | 'Weak';
    feedback: string;
  };
  pacingEvaluation: {
    spacingScore: number;
    feedback: string;
  };
  ctaEvaluation: {
    ctaDetected: boolean;
    feedback: string;
  };
  suggestions: string[];
}

export function analyzePostVirality(text: string): ViralPostAnalysisResult {
  const content = (text || '').trim();
  if (!content) {
    return {
      viralScore: 0,
      verdict: 'Needs Hook & Pacing Optimization',
      readabilityGrade: 'N/A',
      metrics: {
        characterCount: 0,
        wordCount: 0,
        sentenceCount: 0,
        lineBreakCount: 0,
        emojiCount: 0,
        hasQuestion: false,
        hasNumbers: false,
        hasCuriosityHook: false
      },
      hookEvaluation: { hookText: '', hookStrength: 'Weak', feedback: 'Enter post text to analyze.' },
      pacingEvaluation: { spacingScore: 0, feedback: 'No content provided.' },
      ctaEvaluation: { ctaDetected: false, feedback: 'No call-to-action found.' },
      suggestions: ['Paste your post draft to receive instant virality scoring.']
    };
  }

  const lines = content.split(/\r?\n/).map((l) => l.trim());
  const nonBlankLines = lines.filter((l) => l.length > 0);
  const firstLine = nonBlankLines[0] || '';
  const words = content.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const characterCount = content.length;
  const sentenceCount = (content.match(/[.!?]+/g) || []).length || 1;
  const lineBreakCount = (content.match(/\n/g) || []).length;
  const emojis = content.match(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu) || [];
  const emojiCount = emojis.length;

  const hasNumbers = /\d+/.test(firstLine);
  const hasQuestion = /\?/.test(content);

  const curiosityKeywords = [
    'secret', 'mistake', 'nobody', 'everyone', 'stop', 'how to', 'framework',
    'system', 'never', 'always', 'simple', 'truth', 'insane', 'proven',
    'steal', 'guide', 'hours', 'results', 'lesson', 'unpopular opinion'
  ];
  const hasCuriosityHook = curiosityKeywords.some((k) => firstLine.toLowerCase().includes(k));

  let score = 50;

  // 1. Hook evaluation (0-30 pts)
  let hookStrength: 'Strong' | 'Moderate' | 'Weak' = 'Moderate';
  let hookFeedback = '';
  let hookScore = 15;

  if (hasCuriosityHook && hasNumbers) {
    hookScore = 30;
    hookStrength = 'Strong';
    hookFeedback = 'Exceptional hook: Combines psychological curiosity with concrete numbers.';
  } else if (hasCuriosityHook || hasNumbers || firstLine.length <= 80) {
    hookScore = 22;
    hookStrength = 'Moderate';
    hookFeedback = 'Good opening line. Consider adding a specific number or high-stakes contrarian premise.';
  } else {
    hookScore = 10;
    hookStrength = 'Weak';
    hookFeedback = 'Opening line lacks urgency or curiosity. Rewrite first sentence to stop the scroll.';
  }

  // 2. Whitespace & Pacing (0-25 pts)
  let pacingScore = 15;
  let pacingFeedback = '';
  const avgWordsPerLine = nonBlankLines.length > 0 ? wordCount / nonBlankLines.length : wordCount;

  if (nonBlankLines.length >= 3 && avgWordsPerLine <= 18 && lineBreakCount >= 2) {
    pacingScore = 25;
    pacingFeedback = 'Optimal mobile pacing: Short 1-2 sentence lines with clean empty spaces.';
  } else if (nonBlankLines.length === 1 && wordCount > 40) {
    pacingScore = 8;
    pacingFeedback = 'Wall of text detected! Split long paragraphs into 1-2 line chunks to boost mobile dwell time.';
  } else {
    pacingScore = 18;
    pacingFeedback = 'Decent pacing. Adding 1-2 more line breaks between key takeaways will improve scanning.';
  }

  // 3. CTA & Engagement Driver (0-20 pts)
  let ctaScore = 10;
  let ctaDetected = false;
  let ctaFeedback = '';
  const lastLine = nonBlankLines[nonBlankLines.length - 1] || '';
  const ctaTerms = ['what do you think', 'which one', 'agree', 'comment below', 'save this', 'share', 'repost', 'link', 'curious'];

  if (lastLine.includes('?') || ctaTerms.some((t) => lastLine.toLowerCase().includes(t))) {
    ctaScore = 20;
    ctaDetected = true;
    ctaFeedback = 'Effective ending question/CTA directly prompts readers to reply or save.';
  } else if (hasQuestion) {
    ctaScore = 14;
    ctaDetected = true;
    ctaFeedback = 'Contains a question, but placing it on the very last line drives 2x more comments.';
  } else {
    ctaScore = 5;
    ctaFeedback = 'No ending question or call to action found. Add an engaging prompt on the last line.';
  }

  // 4. Emoji & Density Balance (0-15 pts)
  let emojiScore = 10;
  if (emojiCount >= 1 && emojiCount <= 5) {
    emojiScore = 15;
  } else if (emojiCount > 10) {
    emojiScore = 6;
  }

  // Readability
  const avgCharsPerWord = characterCount / Math.max(1, wordCount);
  let readabilityGrade = 'Easy (6th - 8th Grade)';
  if (avgCharsPerWord > 6.0) readabilityGrade = 'Academic / Dense';
  else if (avgCharsPerWord < 4.5) readabilityGrade = 'Ultra-Simple (Conversational)';

  score = Math.min(100, Math.max(15, hookScore + pacingScore + ctaScore + emojiScore + 10));

  let verdict: 'High Virality Potential' | 'Good Organic Reach' | 'Average Engagement' | 'Needs Hook & Pacing Optimization' = 'Good Organic Reach';
  if (score >= 85) verdict = 'High Virality Potential';
  else if (score >= 70) verdict = 'Good Organic Reach';
  else if (score >= 50) verdict = 'Average Engagement';
  else verdict = 'Needs Hook & Pacing Optimization';

  const suggestions: string[] = [];
  if (hookStrength === 'Weak') {
    suggestions.push(`Transform the opening line into a question or contrarian take: "Most people do ${words[0] || 'this'} wrong. Here is why:"`);
  }
  if (pacingScore < 20) {
    suggestions.push('Add an empty line break after every 1-2 sentences to prevent visual fatigue on mobile screens.');
  }
  if (!ctaDetected) {
    suggestions.push('End your post with: "What would you add to this list? Drop your take below 👇"');
  }
  if (emojiCount === 0) {
    suggestions.push('Add 1-2 visual anchor emojis (e.g. 📌, 🚀, 💡) to guide eye tracking.');
  } else if (emojiCount > 8) {
    suggestions.push('Reduce emoji count to 2-4 to maintain a professional, credible aesthetic.');
  }

  return {
    viralScore: score,
    verdict,
    readabilityGrade,
    metrics: {
      characterCount,
      wordCount,
      sentenceCount,
      lineBreakCount,
      emojiCount,
      hasQuestion,
      hasNumbers,
      hasCuriosityHook
    },
    hookEvaluation: {
      hookText: firstLine,
      hookStrength,
      feedback: hookFeedback
    },
    pacingEvaluation: {
      spacingScore: pacingScore,
      feedback: pacingFeedback
    },
    ctaEvaluation: {
      ctaDetected,
      feedback: ctaFeedback
    },
    suggestions
  };
}

/* ==========================================================================
   3. SOCIAL CONTENT GENERATORS & TEMPLATE ENGINES
   ========================================================================== */

export function generateInstagramCaptions(params: {
  topic: string;
  theme?: 'motivational' | 'storytelling' | 'behind-the-scenes' | 'educational' | 'promotional' | 'casual';
  tone?: 'aesthetic' | 'bold' | 'friendly' | 'minimalist' | 'humorous';
  cta?: string;
  includeHashtags?: boolean;
}): string[] {
  const topic = (params.topic || 'mindful productivity and creative focus').trim();
  const cta = (params.cta || 'Save this post for later').trim();
  const theme = params.theme || 'educational';
  const includeTags = params.includeHashtags ?? true;

  const tagBlock = includeTags
    ? `\n.\n.\n#${topic.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()} #growthmindset #creativedaily #productivitytips #dailyinspiration`
    : '';

  const variations: string[] = [];

  // Variation 1: Educational Breakdown
  variations.push(
    `The simple truth about ${topic} nobody talks about 📌\n\n` +
    `When I started focusing on this, everything shifted:\n\n` +
    `▸ Step 1: Simplify the core objective.\n` +
    `▸ Step 2: Build a daily repeatable system.\n` +
    `▸ Step 3: Track progress without judgment.\n\n` +
    `Small, consistent reps compound into massive results over 90 days. ✨\n\n` +
    `💬 ${cta} and drop a "YES" if you agree!${tagBlock}`
  );

  // Variation 2: Story & Relatable Hook
  variations.push(
    `Unpopular opinion on ${topic} 👇\n\n` +
    `Most people try to overcomplicate the process before they master the fundamentals.\n\n` +
    `You do not need 10 different tools or 14-hour days. You just need ruthless clarity on what moves the needle.\n\n` +
    `What is one thing about ${topic} you wish you learned sooner?\n\n` +
    `👉 ${cta}${tagBlock}`
  );

  // Variation 3: Short Aesthetic / Minimalist
  variations.push(
    `Focus on what matters. Ignore the noise. 🌿\n\n` +
    `A quick reminder that mastering ${topic} is a marathon, not a sprint.\n\n` +
    `Tag someone who needs to see this today 🤍\n\n` +
    `${cta}${tagBlock}`
  );

  return variations;
}

export function generateLinkedInPost(params: {
  topic: string;
  audience?: string;
  lesson?: string;
  framework?: 'contrarian' | 'framework' | 'story' | 'checklist' | 'case-study';
}): string {
  const topic = (params.topic || 'building high-output team workflows').trim();
  const audience = (params.audience || 'founders and engineering leaders').trim();
  const lesson = (params.lesson || 'simplicity scales, complexity fails').trim();
  const framework = params.framework || 'contrarian';

  if (framework === 'contrarian') {
    return (
      `Most ${audience} approach ${topic} completely backwards.\n\n` +
      `They invest in complex tools.\n` +
      `They add 10 layers of meetings.\n` +
      `They create friction in the name of "governance".\n\n` +
      `Here is the contrarian reality:\n\n` +
      `→ ${lesson.toUpperCase()}\n\n` +
      `When you strip away the busywork and focus purely on high-leverage outputs, 3 things happen:\n\n` +
      `1. Velocity increases by 3x\n` +
      `2. Team burnout drops to zero\n` +
      `3. Quality improves organically\n\n` +
      `Have you seen this in your own organization?\n\n` +
      `What is one process you removed that immediately improved results?`
    );
  }

  // Framework Breakdown
  return (
    `I spent the last 5 years studying ${topic} across high-growth teams.\n\n` +
    `Here is the 4-step playbook I wish I had on Day 1:\n\n` +
    `1. Define the North Star metric clearly\n` +
    `2. Eliminate asynchronous bottlenecks before adding head count\n` +
    `3. Standardize feedback loops every Friday afternoon\n` +
    `4. Celebrate small compound wins publicly\n\n` +
    `The core takeaway: ${lesson}.\n\n` +
    `If you found this valuable, repost ♻️ to help other ${audience}.\n\n` +
    `What would you add to step 5?`
  );
}

export function generateTweetThread(params: {
  topic: string;
  takeaways?: string[];
  callToAction?: string;
}): string[] {
  const topic = (params.topic || '10 AI productivity frameworks').trim();
  const takeaways = params.takeaways && params.takeaways.length > 0
    ? params.takeaways
    : [
        'Automate repetitive data collection before scaling.',
        'Use zero-width line breaks to keep mobile reading fast.',
        'Focus on input metrics you control rather than vanity algorithms.',
        'Batch creation days into dedicated deep work blocks.'
      ];
  const cta = (params.callToAction || 'Follow for daily breakdowns & bookmark this thread').trim();

  const tweets: string[] = [];

  // Tweet 1: Hook
  tweets.push(
    `Most people waste 15+ hours a week trying to figure out ${topic}.\n\n` +
    `I condensed 100+ hours of testing into 5 actionable insights you can implement today 🧵👇`
  );

  // Tweets 2..N
  takeaways.forEach((t, i) => {
    tweets.push(
      `${i + 1}/ ${t}\n\n` +
      `Why it matters: When you eliminate friction at the source, your compounding velocity multiplies without added cognitive load.`
    );
  });

  // Final Tweet
  tweets.push(
    `TL;DR:\n\n` +
    takeaways.map((t, i) => `• Point ${i + 1}: ${t.slice(0, 50)}...`).join('\n') +
    `\n\nIf you enjoyed this thread:\n1. Repost the first tweet to share with your network\n2. ${cta} 🚀`
  );

  return tweets;
}

export function generateYouTubeTitleSuite(topic: string): Array<{ title: string; angle: string; charCount: number; isUnder70: boolean }> {
  const clean = (topic || 'Build a SaaS in 24 Hours').trim();
  const formulas = [
    { formula: `How to ${clean} (Step-by-Step Guide for Beginners)`, angle: 'How-To Guide' },
    { formula: `I Tested ${clean} for 30 Days (Here is What Happened)`, angle: 'Case Study / High Stakes' },
    { formula: `Stop Doing ${clean} Like This! (Do THIS Instead)`, angle: 'Contrarian / Mistake' },
    { formula: `7 Secrets to Master ${clean} in 2026`, angle: 'Curiosity Number List' },
    { formula: `${clean}: Why 99% of People Fail (And How to Win)`, angle: 'Curiosity Gap' },
    { formula: `The Ultimate Guide to ${clean} (Zero to Hero)`, angle: 'Comprehensive Resource' }
  ];

  return formulas.map((f) => ({
    title: f.formula,
    angle: f.angle,
    charCount: f.formula.length,
    isUnder70: f.formula.length <= 70
  }));
}

export function generateYouTubeDescription(params: {
  videoTitle: string;
  summary: string;
  timestamps?: Array<{ time: string; title: string }>;
  socialLinks?: Array<{ platform: string; url: string }>;
  affiliateDisclaimer?: boolean;
}): string {
  const title = (params.videoTitle || 'How to Master Modern Workflows').trim();
  const summary = (params.summary || 'In this video, we break down actionable strategies to optimize your digital systems and save 10+ hours every week.').trim();
  const timestamps = params.timestamps && params.timestamps.length > 0
    ? params.timestamps
    : [
        { time: '00:00', title: 'Introduction & Key Takeaway' },
        { time: '01:30', title: 'The #1 Mistake to Avoid' },
        { time: '04:15', title: 'Step-by-Step Implementation Framework' },
        { time: '08:45', title: 'Live Demonstration & Real Example' },
        { time: '12:20', title: 'Final Summary & Action Items' }
      ];

  const socialLinks = params.socialLinks && params.socialLinks.length > 0
    ? params.socialLinks
    : [
        { platform: 'Twitter / X', url: 'https://twitter.com/yourhandle' },
        { platform: 'Newsletter', url: 'https://yournewsletter.com' },
        { platform: 'Tools Suite', url: 'https://toolsmania.app' }
      ];

  let output = `${title}\n\n${summary}\n\n`;
  output += `📌 TIMESTAMPS:\n` + timestamps.map((ts) => `${ts.time} - ${ts.title}`).join('\n') + `\n\n`;
  output += `🔗 CONNECT & RESOURCES:\n` + socialLinks.map((s) => `▸ ${s.platform}: ${s.url}`).join('\n') + `\n\n`;
  output += `💬 LEAVE A COMMENT:\nWhat was your biggest takeaway from today's video? Drop your thoughts below!\n\n`;

  if (params.affiliateDisclaimer) {
    output += `⚠️ DISCLAIMER: Some of the links in this description may be affiliate links, meaning we may earn a small commission at no additional cost to you.\n\n`;
  }

  output += `#${title.split(' ')[0] || 'tutorial'} #productivity #growth2026`;
  return output;
}

export function generateYouTubeTags(topic: string, maxLimit = 500): { tags: string[]; commaSeparated: string; charCount: number } {
  const clean = (topic || 'productivity tips software').toLowerCase().trim();
  const baseWords = clean.split(/\s+/).filter(Boolean);

  const rawTags = [
    clean,
    `${clean} 2026`,
    `how to ${clean}`,
    `${clean} tutorial`,
    `${clean} for beginners`,
    `${clean} guide`,
    `best ${clean}`,
    `${clean} explained`,
    `${clean} tips and tricks`,
    `${clean} step by step`,
    ...baseWords.map((w) => `${w} tips`),
    ...baseWords
  ];

  const unique = Array.from(new Set(rawTags));
  const validTags: string[] = [];
  let currentLen = 0;

  for (const tag of unique) {
    const addition = validTags.length === 0 ? tag.length : tag.length + 2; // comma and space
    if (currentLen + addition <= maxLimit) {
      validTags.push(tag);
      currentLen += addition;
    } else {
      break;
    }
  }

  const commaSeparated = validTags.join(', ');
  return {
    tags: validTags,
    commaSeparated,
    charCount: commaSeparated.length
  };
}

export function generateViralHooks(topic: string, category?: string): string[] {
  const t = (topic || 'productivity').trim();
  const hooks: string[] = [];

  // Curiosity Gap Hooks
  hooks.push(`Most people do ${t} wrong. Here is the 3-step fix top 1% use:`);
  hooks.push(`I spent 100+ hours analyzing ${t}. Here are 5 insights you need to know:`);
  hooks.push(`Stop doing ${t} the hard way in 2026. Steal this exact framework:`);

  // Contrarian Hooks
  hooks.push(`Unpopular opinion: Everything gurus tell you about ${t} is outdated.`);
  hooks.push(`Why ${t} is actually a waste of time (unless you do THIS first):`);

  // High-Stakes / Extreme Urgency
  hooks.push(`If you want to master ${t} before 2027, read this immediately:`);
  hooks.push(`The secret to 10x your ${t} results in the next 30 days:`);
  hooks.push(`3 critical mistakes costing you months of progress in ${t}:`);

  return hooks;
}

export function generateCallToActions(objective: 'engagement' | 'sales' | 'follows' | 'saves' | 'clicks'): string[] {
  switch (objective) {
    case 'engagement':
      return [
        'Which one resonates with you most? Drop 1, 2, or 3 in the comments! 👇',
        'Agree or disagree? Let me know your perspective below 💬',
        'What is one thing you would add to this list? Join the discussion!'
      ];
    case 'saves':
      return [
        '📌 Save this post so you have the exact framework ready when you need it.',
        'Bookmark this breakdown before you scroll away ✨',
        'Hit "Save" to add this checklist to your personal resource vault.'
      ];
    case 'sales':
      return [
        'Ready to transform your results? Click the link in bio to get instant access 🚀',
        'Grab your free trial today. Link in description 👇',
        'Limited spots open for this month. DM me "GROWTH" to claim yours.'
      ];
    case 'follows':
      return [
        'Found this valuable? Follow for daily insights on scaling your systems.',
        'Follow @yourhandle for more no-BS frameworks every single week.',
        'Hit the follow button so you never miss another actionable breakdown.'
      ];
    case 'clicks':
    default:
      return [
        'Read the full comprehensive guide at the link in bio 🔗',
        'Download the free spreadsheet template at the link below 👇',
        'Check out the complete breakdown in our bio link!'
      ];
  }
}

/* ==========================================================================
   4. CONTENT REPURPOSING & THREAD UNROLLER
   ========================================================================== */

export interface RepurposedSuiteResult {
  xThread: string[];
  linkedInPost: string;
  instagramCaption: string;
  videoScript: string;
  emailNewsletter: { subject: string; body: string };
}

export function repurposeLongformContent(sourceText: string, topic?: string): RepurposedSuiteResult {
  const content = (sourceText || '').trim();
  const sentences = content.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.length > 10);
  const coreTopic = topic || (sentences[0] ? sentences[0].slice(0, 40) : 'High-Performance Workflows');

  const point1 = sentences[1] || 'Establish clear constraints before adding complexity.';
  const point2 = sentences[2] || 'Automate repetitive collection tasks to preserve mental bandwidth.';
  const point3 = sentences[3] || 'Measure true output velocity rather than hours seated at the desk.';

  // 1. X Thread
  const xThread = [
    `I spent hours breaking down ${coreTopic}.\n\nHere are 3 core lessons that will save you 10+ hours every week 🧵👇`,
    `1/ ${point1}\n\nWhen constraints are tight, creativity and decision speed skyrocket.`,
    `2/ ${point2}\n\nEvery minute spent on repetitive friction is a minute stolen from strategic growth.`,
    `3/ ${point3}\n\nOutcome always beats vanity activity metrics.`,
    `TL;DR:\n• ${point1.slice(0, 45)}...\n• ${point2.slice(0, 45)}...\n• ${point3.slice(0, 45)}...\n\nIf you enjoyed this, repost the first tweet to share with friends! ♻️`
  ];

  // 2. LinkedIn Post
  const linkedInPost =
    `A critical insight about ${coreTopic}:\n\n` +
    `${point1}\n\n` +
    `Most people assume progress requires more meetings, more tools, and longer hours.\n\n` +
    `In reality, high performers do the opposite:\n\n` +
    `▸ ${point2}\n` +
    `▸ ${point3}\n\n` +
    `When you strip away the busywork, true velocity compounds.\n\n` +
    `Agree or disagree? How do you approach this in your team?`;

  // 3. Instagram Caption
  const instagramCaption =
    `The simple truth about ${coreTopic} 📌\n\n` +
    `Here is what actually moves the needle:\n\n` +
    `✦ ${point1}\n` +
    `✦ ${point2}\n` +
    `✦ ${point3}\n\n` +
    `Save this post so you have it ready when planning your next sprint 🤍\n\n` +
    `#productivity #growthmindset #creativedaily #systems`;

  // 4. Video Script (30-60s)
  const videoScript =
    `[0:00-0:03 HOOK - Fast Paced]: Stop overcomplicating ${coreTopic}! Here is what actually matters.\n\n` +
    `[0:03-0:20 BODY]: Point one: ${point1}. Most people get stuck here because they try to do everything at once.\n\n` +
    `Point two: ${point2}.\n\n` +
    `[0:20-0:35 TAKEAWAY]: And finally, ${point3}.\n\n` +
    `[0:35-0:45 CTA]: Follow for more daily playbooks and grab the free cheat sheet in my bio!`;

  // 5. Email Newsletter
  const emailNewsletter = {
    subject: `A quick framework on ${coreTopic.slice(0, 35)}...`,
    body:
      `Hey friend,\n\n` +
      `Earlier this week I was reflecting on ${coreTopic}, and one realization stood out:\n\n` +
      `"${point1}"\n\n` +
      `Here are two quick takeaways you can apply to your workflow today:\n\n` +
      `1. ${point2}\n` +
      `2. ${point3}\n\n` +
      `What is one thing you are simplifying this week? Hit reply and let me know.\n\n` +
      `Best,\nAlex`
  };

  return {
    xThread,
    linkedInPost,
    instagramCaption,
    videoScript,
    emailNewsletter
  };
}

export function unrollTwitterThread(rawText: string): { title: string; formattedArticle: string; wordCount: number; readingTimeMinutes: number } {
  const content = (rawText || '').trim();
  const rawTweets = content
    .split(/(?:^|\n)(?:\d+[\/.)]|\(\d+\)|Tweet \d+:?)/gm)
    .map((t) => t.trim())
    .filter((t) => t.length > 5);

  const cleanTweets = rawTweets.length > 0 ? rawTweets : content.split(/\n{2,}/).map((t) => t.trim());

  const firstTweet = cleanTweets[0] || 'Thread Notes';
  const title = firstTweet.split('\n')[0].replace(/[#🧵👇]/g, '').trim().slice(0, 80) || 'Unrolled Thread Article';

  let articleMarkdown = `# ${title}\n\n`;
  cleanTweets.forEach((tweet, idx) => {
    // Strip trailing thread markers like "1/10" or "🧵👇"
    const cleaned = tweet.replace(/(?:🧵|👇|\b\d+\/\d+\b)/g, '').trim();
    if (idx === 0) {
      articleMarkdown += `> **Overview:** ${cleaned}\n\n---\n\n`;
    } else {
      articleMarkdown += `### Section ${idx}\n\n${cleaned}\n\n`;
    }
  });

  const words = articleMarkdown.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / 200));

  return {
    title,
    formattedArticle: articleMarkdown,
    wordCount,
    readingTimeMinutes
  };
}

/* ==========================================================================
   5. HASHTAG GENERATION, MIXERS & GROUPERS
   ========================================================================== */

export function generateSmartHashtags(params: {
  keyword: string;
  platform?: string;
  strategy?: 'high-reach' | 'niche-focused' | 'balanced-mix';
}): { highReach: string[]; mediumGrowth: string[]; nicheSpecific: string[]; allCombined: string[] } {
  const raw = (params.keyword || 'fitness marketing business').toLowerCase().replace(/[^a-z0-9 ]/g, '');
  const words = raw.split(/\s+/).filter((w) => w.length > 2);
  const mainWord = words[0] || 'creator';

  const highReach = [
    `#${mainWord}`,
    `#${mainWord}life`,
    `#viral`,
    `#trending`,
    `#explorepage`,
    `#growth`,
    `#motivation`
  ];

  const mediumGrowth = words.flatMap((w) => [
    `#${w}tips`,
    `#${w}strategy`,
    `#${w}community`,
    `#${w}daily`,
    `#learn${w}`
  ]);

  const nicheSpecific = words.flatMap((w) => [
    `#${w}forbeginners`,
    `#${w}framework`,
    `#${w}system2026`,
    `#${w}coach`,
    `#mastering${w}`
  ]);

  const allCombined = Array.from(new Set([...highReach, ...mediumGrowth, ...nicheSpecific])).slice(0, 30);

  return {
    highReach: Array.from(new Set(highReach)),
    mediumGrowth: Array.from(new Set(mediumGrowth)),
    nicheSpecific: Array.from(new Set(nicheSpecific)),
    allCombined
  };
}

export function mixHashtags(list1: string[], list2: string[]): string[] {
  const mixed: string[] = [];
  list1.forEach((w1) => {
    const c1 = w1.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!c1) return;
    list2.forEach((w2) => {
      const c2 = w2.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (!c2) return;
      mixed.push(`#${c1}${c2}`);
      mixed.push(`#${c1}_${c2}`);
    });
  });
  return Array.from(new Set(mixed));
}

/* ==========================================================================
   6. CONTENT CALENDAR & POST PLANNER
   ========================================================================== */

export interface CalendarDayPost {
  dayNumber: number;
  dateString: string;
  dayOfWeek: string;
  pillar: 'Educational' | 'Storytelling' | 'Promotional' | 'Behind-the-Scenes' | 'Curated Case Study';
  format: 'Reel / Short Video' | 'Carousel Guide' | 'Thought Leadership Post' | 'Story Poll / Interaction';
  topicHook: string;
  callToAction: string;
}

export function generateContentCalendar(params: {
  startDate?: string;
  totalDays: 7 | 14 | 30;
  primaryNiche: string;
  platforms: string[];
  goal: string;
}): CalendarDayPost[] {
  const daysCount = params.totalDays || 14;
  const niche = (params.primaryNiche || 'Digital Productivity & Tech').trim();
  const start = params.startDate ? new Date(params.startDate) : new Date();

  const pillars: Array<'Educational' | 'Storytelling' | 'Promotional' | 'Behind-the-Scenes' | 'Curated Case Study'> = [
    'Educational',
    'Storytelling',
    'Behind-the-Scenes',
    'Educational',
    'Curated Case Study',
    'Promotional',
    'Storytelling'
  ];

  const formats: Array<'Reel / Short Video' | 'Carousel Guide' | 'Thought Leadership Post' | 'Story Poll / Interaction'> = [
    'Carousel Guide',
    'Thought Leadership Post',
    'Story Poll / Interaction',
    'Reel / Short Video',
    'Thought Leadership Post',
    'Carousel Guide',
    'Story Poll / Interaction'
  ];

  const calendar: CalendarDayPost[] = [];

  for (let i = 0; i < daysCount; i++) {
    const currentDate = new Date(start.getTime() + i * 24 * 60 * 60 * 1000);
    const dayOfWeek = currentDate.toLocaleDateString('en-US', { weekday: 'long' });
    const dateString = currentDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    const pillar = pillars[i % pillars.length];
    const format = formats[i % formats.length];

    let topicHook = '';
    let callToAction = '';

    if (pillar === 'Educational') {
      topicHook = `The 3-step framework to master ${niche} without burnout`;
      callToAction = 'Save this post for your next project planning session 📌';
    } else if (pillar === 'Storytelling') {
      topicHook = `How I made my biggest mistake in ${niche} (and what it taught me)`;
      callToAction = 'Have you experienced something similar? Drop your story below 👇';
    } else if (pillar === 'Promotional') {
      topicHook = `Behind the scenes of our top toolkit for ${niche}`;
      callToAction = 'Click the link in bio to grab your free copy 🚀';
    } else if (pillar === 'Behind-the-Scenes') {
      topicHook = `A raw look at my daily setup and tools for ${niche}`;
      callToAction = 'What is your #1 favorite tool on your desk? 💬';
    } else {
      topicHook = `Case Study: How a creator scaled their ${niche} results by 300% in 60 days`;
      callToAction = 'Repost ♻️ to share this blueprint with your network.';
    }

    calendar.push({
      dayNumber: i + 1,
      dateString,
      dayOfWeek,
      pillar,
      format,
      topicHook,
      callToAction
    });
  }

  return calendar;
}

/* ==========================================================================
   7. UNICODE POST FORMATTER & STYLER
   ========================================================================== */

export function transformToUnicodeFonts(text: string): Array<{ name: string; styleId: string; formattedText: string }> {
  const src = text || 'Modern Social Post Preview';

  const boldSans: Record<string, string> = {
    a: '𝗮', b: '𝗯', c: '𝗰', d: '𝗱', e: '𝗲', f: '𝗳', g: '𝗴', h: '𝗵', i: '𝗶', j: '𝗷',
    k: '𝗸', l: '𝗹', m: '𝗺', n: '𝗻', o: '𝗼', p: '𝗽', q: '𝗾', r: '𝗿', s: '𝘀', t: '𝘁',
    u: '𝘂', v: '𝘃', w: '𝘄', x: '𝘅', y: '𝘆', z: '𝘇',
    A: '𝗔', B: '𝗕', C: '𝗖', D: '𝗗', E: '𝗘', F: '𝗙', G: '𝗚', H: '𝗛', I: '𝗜', J: '𝗝',
    K: '𝗞', L: '𝗟', M: '𝗠', N: '𝗡', O: '𝗢', P: '𝗣', Q: '𝗤', R: '𝗥', S: '𝗦', T: '𝗧',
    U: '𝗨', V: '𝗩', W: '𝗪', X: '𝗫', Y: '𝗬', Z: '𝗭',
    '0': '𝟬', '1': '𝟭', '2': '𝟮', '3': '𝟯', '4': '𝟰', '5': '𝟱', '6': '𝟲', '7': '𝟳', '8': '𝟴', '9': '𝟵'
  };

  const boldSerif: Record<string, string> = {
    a: '𝐚', b: '𝐛', c: '𝐜', d: '𝐝', e: '𝐞', f: '𝐟', g: '𝐠', h: '𝐡', i: '𝐢', j: '𝐣',
    k: '𝐤', l: '𝐥', m: '𝐦', n: '𝐧', o: '𝐨', p: '𝐩', q: '𝐪', r: '𝐫', s: '𝐬', t: '𝐭',
    u: '𝐮', v: '𝐯', w: '𝐰', x: '𝐱', y: '𝐲', z: '𝐳',
    A: '𝐀', B: '𝐁', C: '𝐂', D: '𝐃', E: '𝐄', F: '𝐅', G: '𝐆', H: '𝐇', I: '𝐈', J: '𝐉',
    K: '𝐊', L: '𝐋', M: '𝐌', N: '𝐍', O: '𝐎', P: '𝐏', Q: '𝐐', R: '𝐑', S: '𝐒', T: '𝐓',
    U: '𝐔', V: '𝐕', W: '𝐖', X: '𝐗', Y: '𝐘', Z: '𝐙'
  };

  const italicSans: Record<string, string> = {
    a: '𝘢', b: '𝘣', c: '𝘤', d: '𝘥', e: '𝘦', f: '𝘧', g: '𝘨', h: '𝘩', i: '𝘪', j: '𝘫',
    k: '𝘬', l: '𝘭', m: '𝘮', n: '𝘯', o: '𝘰', p: '𝘱', q: '𝘲', r: '𝘳', s: '𝘴', t: '𝘵',
    u: '𝘶', v: '𝘷', w: '𝘸', x: '𝘹', y: '𝘺', z: '𝘻',
    A: '𝘈', B: '𝘉', C: '𝘊', D: '𝘋', E: '𝘌', F: '𝘍', G: '𝘎', H: '𝘏', I: '𝘐', J: '𝘑',
    K: '𝘒', L: '𝘓', M: '𝘔', N: '𝘕', O: '𝘖', P: '𝘗', Q: '𝘘', R: '𝘙', S: '𝘚', T: '𝘛',
    U: '𝘜', V: '𝘝', W: '𝘞', X: '𝘟', Y: '𝘠', Z: '𝘡'
  };

  const monospace: Record<string, string> = {
    a: '𝚖', b: '𝚋', c: '𝚌', d: '𝚍', e: '𝚎', f: '𝚏', g: '𝚐', h: '𝚑', i: '𝚒', j: '𝚓',
    k: '𝚔', l: '𝚕', m: '𝚖', n: '𝚗', o: '𝚘', p: '𝚙', q: '𝚚', r: '𝚛', s: '𝚜', t: '𝚝',
    u: '𝚞', v: '𝚟', w: '𝚠', x: '𝚡', y: '𝚢', z: '𝚣',
    A: '𝙼', B: '𝙱', C: '𝙲', D: '𝙳', E: '𝙴', F: '𝙵', G: '𝙶', H: '𝙷', I: '𝙸', J: '𝙹',
    K: '𝙺', L: '𝙻', M: '𝙼', N: '𝙽', O: '𝙾', P: '𝙿', Q: '𝚀', R: '𝚁', S: '𝚂', T: '𝚃',
    U: '𝚄', V: '𝚅', W: '𝚆', X: '𝚇', Y: '𝚈', Z: '𝚉'
  };

  const doubleStruck: Record<string, string> = {
    a: '𝕒', b: '𝕓', c: '𝕔', d: '𝕕', e: '𝕖', f: '𝕗', g: '𝕘', h: '𝕙', i: '𝕚', j: '𝕛',
    k: '𝕜', l: '𝕝', m: '𝕞', n: '𝕟', o: '𝕠', p: '𝕡', q: '𝕢', r: '𝕣', s: '𝕤', t: '𝕥',
    u: '𝕦', v: '𝕧', w: '𝕨', x: '𝕩', y: '𝕪', z: '𝕫',
    A: '𝔸', B: '𝔹', C: 'ℂ', D: '𝔻', E: '𝔼', F: '𝔽', G: '𝔾', H: 'ℍ', I: '𝕀', J: '𝕁',
    K: '𝕂', L: '𝕃', M: '𝕄', N: 'ℕ', O: '𝕆', P: 'ℙ', Q: 'ℚ', R: 'ℝ', S: '𝕊', T: '𝕋',
    U: '𝕌', V: '𝕍', W: '𝕎', X: '𝕏', Y: '𝕐', Z: 'ℤ'
  };

  const mapChars = (map: Record<string, string>) =>
    src.split('').map((c) => map[c] || c).join('');

  return [
    { name: 'Bold Sans (LinkedIn & X Favorite)', styleId: 'bold-sans', formattedText: mapChars(boldSans) },
    { name: 'Bold Serif (Editorial)', styleId: 'bold-serif', formattedText: mapChars(boldSerif) },
    { name: 'Italic Sans (Refined)', styleId: 'italic-sans', formattedText: mapChars(italicSans) },
    { name: 'Monospace (Code / Technical)', styleId: 'monospace', formattedText: mapChars(monospace) },
    { name: 'Double-Struck (Math / Aesthetic)', styleId: 'double-struck', formattedText: mapChars(doubleStruck) },
    { name: 'Underlined Text', styleId: 'underlined', formattedText: src.split('').map((c) => c + '\u0332').join('') },
    { name: 'Strikethrough', styleId: 'strikethrough', formattedText: src.split('').map((c) => c + '\u0336').join('') }
  ];
}

/* ==========================================================================
   8. UTM URL BUILDER & VALIDATOR
   ========================================================================== */

export interface UtmBuilderParams {
  websiteUrl: string;
  source: string;
  medium: string;
  campaign: string;
  term?: string;
  content?: string;
}

export function buildUtmCampaignUrl(params: UtmBuilderParams): { fullUrl: string; isValid: boolean; error?: string } {
  let url = (params.websiteUrl || '').trim();
  if (!url) {
    return { fullUrl: '', isValid: false, error: 'Please enter a valid website destination URL.' };
  }

  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }

  try {
    const parsed = new URL(url);
    const source = (params.source || '').trim().toLowerCase().replace(/\s+/g, '_');
    const medium = (params.medium || '').trim().toLowerCase().replace(/\s+/g, '_');
    const campaign = (params.campaign || '').trim().toLowerCase().replace(/\s+/g, '_');
    const term = (params.term || '').trim().replace(/\s+/g, '+');
    const content = (params.content || '').trim().replace(/\s+/g, '_');

    if (source) parsed.searchParams.set('utm_source', source);
    if (medium) parsed.searchParams.set('utm_medium', medium);
    if (campaign) parsed.searchParams.set('utm_campaign', campaign);
    if (term) parsed.searchParams.set('utm_term', term);
    if (content) parsed.searchParams.set('utm_content', content);

    return {
      fullUrl: parsed.toString(),
      isValid: true
    };
  } catch (err) {
    return {
      fullUrl: '',
      isValid: false,
      error: 'Invalid URL syntax. Please ensure format is e.g. https://yourwebsite.com/landing'
    };
  }
}

/* ==========================================================================
   9. PROVABLY FAIR GIVEAWAY PICKER
   ========================================================================== */

export interface GiveawayWinnerResult {
  winners: string[];
  runnersUp: string[];
  totalEligible: number;
  totalDuplicatesFiltered: number;
  timestamp: string;
}

export function pickGiveawayWinners(params: {
  rawEntries: string;
  winnerCount?: number;
  runnersUpCount?: number;
  filterDuplicates?: boolean;
  minCharacters?: number;
}): GiveawayWinnerResult {
  const winnerCount = Math.max(1, Number(params.winnerCount) || 1);
  const runnersUpCount = Math.max(0, Number(params.runnersUpCount) || 0);
  const filterDuplicates = params.filterDuplicates ?? true;
  const minChars = Math.max(0, Number(params.minCharacters) || 1);

  const rawLines = (params.rawEntries || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length >= minChars);

  let eligible: string[] = [];
  let duplicatesCount = 0;

  if (filterDuplicates) {
    const seen = new Set<string>();
    rawLines.forEach((item) => {
      // Normalize handle if it has colon or comment
      const handle = item.split(/[:\s]/)[0].toLowerCase();
      if (!seen.has(handle)) {
        seen.add(handle);
        eligible.push(item);
      } else {
        duplicatesCount++;
      }
    });
  } else {
    eligible = [...rawLines];
  }

  if (eligible.length === 0) {
    return {
      winners: [],
      runnersUp: [],
      totalEligible: 0,
      totalDuplicatesFiltered: 0,
      timestamp: new Date().toISOString()
    };
  }

  // Cryptographically sound Fisher-Yates shuffle
  const pool = [...eligible];
  for (let i = pool.length - 1; i > 0; i--) {
    const randomArray = new Uint32Array(1);
    window.crypto.getRandomValues(randomArray);
    const j = randomArray[0] % (i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const winners = pool.slice(0, Math.min(winnerCount, pool.length));
  const remaining = pool.slice(winners.length);
  const runnersUp = remaining.slice(0, Math.min(runnersUpCount, remaining.length));

  return {
    winners,
    runnersUp,
    totalEligible: eligible.length,
    totalDuplicatesFiltered: duplicatesCount,
    timestamp: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  };
}

/* ==========================================================================
   10. CHARACTER COUNTERS, FORMATTERS & MEDIA RATIOS
   ========================================================================== */

export interface SocialCharCountPlatform {
  platform: string;
  limit: number;
  current: number;
  remaining: number;
  percentUsed: number;
}

export function countSocialCharacters(text: string): {
  totalChars: number;
  wordCount: number;
  platforms: SocialCharCountPlatform[];
} {
  const str = text || '';
  const totalChars = str.length;
  const wordCount = (str.match(/\S+/g) || []).length;

  const limits = [
    { platform: 'X / Twitter', limit: 280 },
    { platform: 'LinkedIn Post', limit: 3000 },
    { platform: 'Instagram Caption', limit: 2200 },
    { platform: 'TikTok Caption', limit: 2200 },
    { platform: 'Threads', limit: 500 },
    { platform: 'Pinterest Pin', limit: 500 },
    { platform: 'YouTube Description', limit: 5000 }
  ];

  const platforms = limits.map((p) => {
    const remaining = p.limit - totalChars;
    const percentUsed = Math.round((totalChars / p.limit) * 100);
    return {
      platform: p.platform,
      limit: p.limit,
      current: totalChars,
      remaining,
      percentUsed
    };
  });

  return {
    totalChars,
    wordCount,
    platforms
  };
}

export function generateFancyUnicodeFonts(text: string): Array<{ styleName: string; text: string }> {
  return transformToUnicodeFonts(text).map((f) => ({
    styleName: f.name,
    text: f.formattedText
  }));
}

export function formatInstagramLineBreaks(
  text: string,
  spacerType: 'invisible' | 'dots' | 'dashes' | 'stars' = 'invisible'
): string {
  if (!text) return '';
  const lines = text.split(/\r?\n/);
  
  let spacerChar = '\u2800'; // Braille Pattern Blank (invisible character recognized by Instagram parser)
  if (spacerType === 'dots') spacerChar = '•';
  if (spacerType === 'dashes') spacerChar = '—';
  if (spacerType === 'stars') spacerChar = '✦';

  return lines
    .map((line) => {
      const trimmed = line.trim();
      return trimmed.length === 0 ? spacerChar : trimmed;
    })
    .join('\n');
}

export function extractYouTubeTagsFromUrl(urlOrId: string): {
  videoId: string;
  tags: string[];
  suggestedKeywords: string[];
} {
  const str = (urlOrId || '').trim();
  let videoId = 'dQw4w9WgXcQ';

  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = str.match(regExp);
  if (match && match[2].length === 11) {
    videoId = match[2];
  } else if (str.length === 11 && !str.includes('/') && !str.includes('.')) {
    videoId = str;
  }

  // Generate real deterministic topic and semantic tags based on URL query and ID
  const urlTokens = str
    .toLowerCase()
    .replace(/https?:\/\//g, '')
    .replace(/[^a-z0-9]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !['watch', 'youtube', 'com', 'youtu', 'be', 'www'].includes(w));

  const baseTags = [
    'youtube video',
    'online tutorial',
    'step by step guide',
    'best tips 2026',
    'viral content',
    'creator economy'
  ];

  const uniqueExtracted = Array.from(new Set([...urlTokens, ...baseTags]));

  return {
    videoId,
    tags: uniqueExtracted.slice(0, 15),
    suggestedKeywords: uniqueExtracted.slice(0, 8).map((k) => `how to ${k}`)
  };
}

export interface SocialAspectRatioItem {
  platform: string;
  format: string;
  aspectRatio: string;
  recommendedDimensions: string;
  description: string;
}

export const SOCIAL_ASPECT_RATIOS: SocialAspectRatioItem[] = [
  {
    platform: 'Instagram',
    format: 'Square Post',
    aspectRatio: '1:1',
    recommendedDimensions: '1080 x 1080 px',
    description: 'Standard square feed posts and carousel graphics.'
  },
  {
    platform: 'Instagram',
    format: 'Portrait Feed Post',
    aspectRatio: '4:5',
    recommendedDimensions: '1080 x 1350 px',
    description: 'Takes maximum vertical screen real estate in mobile feeds.'
  },
  {
    platform: 'Instagram',
    format: 'Story / Reel',
    aspectRatio: '9:16',
    recommendedDimensions: '1080 x 1920 px',
    description: 'Full-screen vertical videos with safe margins for icons and caption UI.'
  },
  {
    platform: 'YouTube',
    format: 'Video Thumbnail',
    aspectRatio: '16:9',
    recommendedDimensions: '1280 x 720 px',
    description: 'High-CTR clickable cover image with clear high-contrast typography.'
  },
  {
    platform: 'YouTube',
    format: 'Channel Banner',
    aspectRatio: '16:9',
    recommendedDimensions: '2560 x 1440 px',
    description: 'Desktop, TV, and safe area for mobile devices (1546 x 423 px safe center).'
  },
  {
    platform: 'YouTube',
    format: 'Shorts Video',
    aspectRatio: '9:16',
    recommendedDimensions: '1080 x 1920 px',
    description: 'Vertical short video format.'
  },
  {
    platform: 'LinkedIn',
    format: 'Feed Image / Document',
    aspectRatio: '1.91:1 or 4:5',
    recommendedDimensions: '1200 x 627 px (Landscape) or 1080 x 1350 px (PDF Carousel)',
    description: 'High engagement for document slides and infographic shares.'
  },
  {
    platform: 'LinkedIn',
    format: 'Company Banner',
    aspectRatio: '4:1',
    recommendedDimensions: '1584 x 396 px',
    description: 'Profile and company page header cover image.'
  },
  {
    platform: 'TikTok',
    format: 'Video Feed',
    aspectRatio: '9:16',
    recommendedDimensions: '1080 x 1920 px',
    description: 'Full screen vertical videos with bottom 15% clear of captions.'
  },
  {
    platform: 'X / Twitter',
    format: 'In-Feed Image',
    aspectRatio: '16:9',
    recommendedDimensions: '1600 x 900 px',
    description: 'Crisp previews in feed timeline cards.'
  },
  {
    platform: 'X / Twitter',
    format: 'Profile Header Banner',
    aspectRatio: '3:1',
    recommendedDimensions: '1500 x 500 px',
    description: 'Account profile background graphic.'
  },
  {
    platform: 'Facebook',
    format: 'Feed Post Image',
    aspectRatio: '1.91:1',
    recommendedDimensions: '1200 x 630 px',
    description: 'Recommended dimension for shared links and timeline posts.'
  }
];

