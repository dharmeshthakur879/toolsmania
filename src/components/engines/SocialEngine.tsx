import React from 'react';
import { ToolDefinition } from '../../types/tools';
import { SocialCalculators } from './social/SocialCalculators';
import { SocialPostGenerators } from './social/SocialPostGenerators';
import { SocialPlanners } from './social/SocialPlanners';
import { SocialAuditors } from './social/SocialAuditors';
import { SocialToolsMedia } from './social/SocialToolsMedia';

interface SocialEngineProps {
  tool: ToolDefinition;
}

export const SocialEngine: React.FC<SocialEngineProps> = ({ tool }) => {
  const toolId = tool.id || tool.slug;

  /* --------------------------------------------------------------------------
     1. CALCULATORS & METRICS
     -------------------------------------------------------------------------- */
  const isCalculatorTool = [
    'engagement-rate-calculator',
    'follower-growth-calculator',
    'social-media-roi-calculator',
    'posting-frequency-calculator',
    'best-posting-time-planner',
    'social-ab-testing-helper',
    'utm-campaign-builder',
    'utm-builder'
  ].includes(toolId);

  /* --------------------------------------------------------------------------
     2. POST GENERATORS & COPYWRITING
     -------------------------------------------------------------------------- */
  const isGeneratorTool = [
    'instagram-caption-generator',
    'caption-generator',
    'social-media-post-generator',
    'facebook-post-generator',
    'linkedin-post-generator',
    'linkedin-headline-generator',
    'tweet-generator',
    'youtube-title-generator',
    'youtube-description-generator',
    'youtube-tag-generator',
    'youtube-hashtag-generator',
    'reels-script-generator',
    'social-media-hook-generator',
    'cta-generator',
    'social-content-ideas-generator',
    'instagram-bio-generator',
    'instagram-username-ideas',
    'instagram-hashtag-mixer',
    'hashtag-generator',
    'hashtag-group-generator'
  ].includes(toolId);

  /* --------------------------------------------------------------------------
     3. PLANNERS & CONTENT STRUCTURING
     -------------------------------------------------------------------------- */
  const isPlannerTool = [
    'social-media-content-calendar',
    'social-media-post-planner',
    'content-repurposing-tool',
    'thread-reader-unroller',
    'social-poll-creator'
  ].includes(toolId);

  /* --------------------------------------------------------------------------
     4. AUDITORS & ANALYZERS
     -------------------------------------------------------------------------- */
  const isAuditorTool = [
    'social-profile-audit',
    'profile-optimization-checker',
    'viral-tweet-analyzer',
    'hashtag-analyzer'
  ].includes(toolId);

  return (
    <div id="social-tool-engine" className="w-full bg-white rounded-2xl border border-[#CDE1F2] p-6 sm:p-8 shadow-xs space-y-6">
      {isCalculatorTool ? (
        <SocialCalculators tool={tool} />
      ) : isGeneratorTool ? (
        <SocialPostGenerators tool={tool} />
      ) : isPlannerTool ? (
        <SocialPlanners tool={tool} />
      ) : isAuditorTool ? (
        <SocialAuditors tool={tool} />
      ) : (
        <SocialToolsMedia tool={tool} />
      )}
    </div>
  );
};
