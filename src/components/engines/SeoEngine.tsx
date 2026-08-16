import React from 'react';
import { ToolDefinition } from '../../types/tools';
import { MetaAndSerpTools } from './seo/MetaAndSerpTools';
import { TechnicalSeoTools } from './seo/TechnicalSeoTools';
import { ContentAndAuditTools } from './seo/ContentAndAuditTools';
import { KeywordAndStrategyTools } from './seo/KeywordAndStrategyTools';

interface SeoEngineProps {
  tool: ToolDefinition;
}

export const SeoEngine: React.FC<SeoEngineProps> = ({ tool }) => {
  // 1. Meta, Title, and SERP Tools
  const metaAndSerpToolIds = [
    'meta-title-generator',
    'meta-description-generator',
    'serp-preview',
    'seo-slug-generator',
    'image-alt-text-generator',
    'seo-title-lab',
    'meta-tag-generator',
    'meta-tag-fixer'
  ];

  // 2. Technical SEO, Schema, Robots, Sitemap & Redirect Tools
  const technicalSeoToolIds = [
    'robots-txt-generator',
    'xml-sitemap-generator',
    'schema-markup-generator',
    'faq-schema-generator',
    'schema-markup-checker',
    'canonical-tag-generator',
    'canonical-url-generator',
    'hreflang-generator',
    'hreflang-tag-generator',
    'open-graph-generator',
    'open-graph-meta-generator',
    'twitter-card-generator',
    'seo-redirect-generator',
    'http-status-code-checker'
  ];

  // 3. Content, Audits & Readability Tools
  const contentAndAuditToolIds = [
    'seo-audit-tool',
    'keyword-density-checker',
    'heading-analyzer',
    'content-readability-analyzer',
    'content-overlap-analyzer',
    'internal-link-suggestion-tool',
    'eeat-signal-checker',
    'ai-search-readiness-analyzer'
  ];

  // 4. Keyword Research, Clustering & Strategy Tools
  const keywordAndStrategyToolIds = [
    'keyword-research-tool',
    'search-intent-classifier',
    'keyword-clustering-tool',
    'keyword-cannibalization-detector',
    'seo-gap-analyzer',
    'content-gap-analyzer',
    'backlink-gap-analyzer',
    'keyword-mapping-tool',
    'content-decay-analyzer',
    'backlink-finder',
    'orphan-page-finder',
    'keyword-opportunity-finder',
    'seo-radar',
    'topical-authority-analyzer',
    'local-seo-opportunity-finder'
  ];

  if (metaAndSerpToolIds.includes(tool.id)) {
    return <MetaAndSerpTools tool={tool} />;
  }

  if (technicalSeoToolIds.includes(tool.id)) {
    return <TechnicalSeoTools tool={tool} />;
  }

  if (contentAndAuditToolIds.includes(tool.id)) {
    return <ContentAndAuditTools tool={tool} />;
  }

  if (keywordAndStrategyToolIds.includes(tool.id)) {
    return <KeywordAndStrategyTools tool={tool} />;
  }

  // Fallback defaults to Meta and SERP tools
  return <MetaAndSerpTools tool={tool} />;
};
