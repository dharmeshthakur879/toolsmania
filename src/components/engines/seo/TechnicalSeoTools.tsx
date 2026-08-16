import React, { useState, useMemo } from 'react';
import { 
  Copy, Check, Code, Globe, ShieldCheck, Download, Plus, Trash2,
  AlertCircle, CheckCircle2, RefreshCw, FileCode, CheckCircle, ArrowRight,
  HelpCircle, ExternalLink, Share2, Layers, Search
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { 
  validateSchemaJson, 
  parseRobotsTxt, 
  testRobotsAccess 
} from '../../../utils/seoUtils';

interface TechnicalSeoToolsProps {
  tool: ToolDefinition;
}

export const TechnicalSeoTools: React.FC<TechnicalSeoToolsProps> = ({ tool }) => {
  const [copied, setCopied] = useState<string | null>(null);

  // Robots.txt generator state
  const [defaultRobotAccess, setDefaultRobotAccess] = useState<'allow' | 'disallow'>('allow');
  const [sitemapUrl, setSitemapUrl] = useState('https://toolsmania.com/sitemap.xml');
  const [crawlDelay, setCrawlDelay] = useState('10');
  const [disallowList, setDisallowList] = useState<string[]>([
    '/admin/',
    '/api/',
    '/tmp/',
    '/cart/',
    '/checkout/'
  ]);
  const [newDisallowPath, setNewDisallowPath] = useState('');
  const [blockAiBots, setBlockAiBots] = useState(true);

  // Robots.txt tester state
  const [robotsTesterActive, setRobotsTesterActive] = useState(false);
  const [testPath, setTestPath] = useState('/admin/dashboard');
  const [testBot, setTestBot] = useState('Googlebot');

  // XML Sitemap Generator state
  const [sitemapUrlsText, setSitemapUrlsText] = useState(`https://toolsmania.com/
https://toolsmania.com/blog/
https://toolsmania.com/blog/seo-tools-guide
https://toolsmania.com/tools/pdf-converter
https://toolsmania.com/tools/image-resizer
https://toolsmania.com/contact
https://toolsmania.com/about`);
  const [changeFreq, setChangeFreq] = useState<'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly'>('weekly');
  const [priority, setPriority] = useState('0.8');

  // Schema Markup Generator state
  const [schemaType, setSchemaType] = useState<'Article' | 'Organization' | 'LocalBusiness' | 'Product' | 'WebSite' | 'BreadcrumbList'>('Article');
  const [articleHeadline, setArticleHeadline] = useState('10 Best Free SEO Tools for 2026');
  const [authorName, setAuthorName] = useState('Jane Doe');
  const [publisherName, setPublisherName] = useState('ToolsMania');
  const [productName, setProductName] = useState('Pro SEO Toolkit');
  const [productPrice, setProductPrice] = useState('29.00');
  const [productCurrency, setProductCurrency] = useState('USD');
  const [businessName, setBusinessName] = useState('ToolsMania Headquarters');
  const [businessAddress, setBusinessAddress] = useState('123 Tech Boulevard, Suite 400, San Francisco, CA');
  const [businessPhone, setBusinessPhone] = useState('+1 (555) 345-6789');

  // FAQ Schema Generator state
  const [faqItems, setFaqItems] = useState([
    { question: 'Are all SEO tools on ToolsMania completely free?', answer: 'Yes, all our SEO utilities run directly in your browser with zero subscription or login requirements.' },
    { question: 'How does the Meta Title Generator calculate character length?', answer: 'It calculates both standard character bounds (50-60 chars) and proportional pixel rendering widths (approx 580px) to prevent SERP ellipsis truncation.' },
    { question: 'Can I download the generated robots.txt and sitemap files?', answer: 'Yes, you can copy the code with one click or download the ready-to-use .txt and .xml files directly to your machine.' }
  ]);

  // Schema Markup Checker state
  const [schemaJsonInput, setSchemaJsonInput] = useState(`{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "10 Best Free SEO Tools in 2026",
  "author": {
    "@type": "Person",
    "name": "Jane Doe"
  },
  "publisher": {
    "@type": "Organization",
    "name": "ToolsMania",
    "logo": {
      "@type": "ImageObject",
      "url": "https://toolsmania.com/logo.png"
    }
  },
  "datePublished": "2026-03-15",
  "image": "https://toolsmania.com/og-banner.png"
}`);

  // Canonical Tag Generator state
  const [canonicalUrl, setCanonicalUrl] = useState('https://toolsmania.com/tools/seo-generator');
  const [stripQueryParams, setStripQueryParams] = useState(true);
  const [forceHttps, setForceHttps] = useState(true);
  const [trailingSlash, setTrailingSlash] = useState<'keep' | 'add' | 'remove'>('keep');

  // Hreflang Generator state
  const [hreflangRows, setHreflangRows] = useState([
    { lang: 'en', country: 'us', url: 'https://toolsmania.com/en-us/' },
    { lang: 'en', country: 'gb', url: 'https://toolsmania.com/en-gb/' },
    { lang: 'es', country: 'es', url: 'https://toolsmania.com/es/' },
    { lang: 'fr', country: 'fr', url: 'https://toolsmania.com/fr/' },
    { lang: 'de', country: 'de', url: 'https://toolsmania.com/de/' }
  ]);
  const [xDefaultUrl, setXDefaultUrl] = useState('https://toolsmania.com/');

  // Open Graph & Twitter Card state
  const [ogTitle, setOgTitle] = useState('ToolsMania - Free Browser Tools for Creators & Marketers');
  const [ogDescription, setOgDescription] = useState('Instant client-side tools for PDF, Image, Video, SEO, Marketing, and Text editing.');
  const [ogSiteUrl, setOgSiteUrl] = useState('https://toolsmania.com');
  const [ogImageUrl, setOgImageUrl] = useState('https://toolsmania.com/og-preview.png');
  const [twitterUser, setTwitterUser] = useState('@toolsmania');
  const [twitterCardType, setTwitterCardType] = useState<'summary' | 'summary_large_image'>('summary_large_image');

  // SEO Redirect Generator state
  const [redirectType, setRedirectType] = useState<'301' | '302' | '307' | '308'>('301');
  const [serverPlatform, setServerPlatform] = useState<'htaccess' | 'nginx' | 'cloudflare' | 'nextjs' | 'netlify' | 'vercel' | 'php'>('htaccess');
  const [oldPath, setOldPath] = useState('/old-category/old-seo-article');
  const [newPath, setNewPath] = useState('/seo-tools/complete-guide');

  // HTTP Status Code state
  const [selectedStatusCode, setSelectedStatusCode] = useState('200');

  const httpStatusDict: Record<string, { name: string; desc: string; seoImpact: string; category: string }> = {
    '200': { name: '200 OK', desc: 'Standard successful HTTP response.', seoImpact: 'Ideal: URL is fully indexable and crawlable by search bots.', category: '2xx Success' },
    '301': { name: '301 Moved Permanently', desc: 'Permanent redirection to a new target URL.', seoImpact: 'Essential for SEO: Passes ~99% of PageRank equity to the destination URL.', category: '3xx Redirection' },
    '302': { name: '302 Found (Temporary)', desc: 'Temporary redirect.', seoImpact: 'Caution: Does NOT pass PageRank equity. Use 301 for permanent domain migrations.', category: '3xx Redirection' },
    '304': { name: '304 Not Modified', desc: 'Client cached version is still valid.', seoImpact: 'Great for crawl budget: Tells Googlebot page hasn’t changed, saving server resources.', category: '3xx Redirection' },
    '400': { name: '400 Bad Request', desc: 'Server cannot understand the malformed request.', seoImpact: 'Critical error: Search bots cannot crawl or index the page.', category: '4xx Client Error' },
    '401': { name: '401 Unauthorized', desc: 'Authentication required.', seoImpact: 'Blocks bots from indexing gated or member-only areas.', category: '4xx Client Error' },
    '403': { name: '403 Forbidden', desc: 'Access denied.', seoImpact: 'Bot is rejected. Search engines will not index this page.', category: '4xx Client Error' },
    '404': { name: '404 Not Found', desc: 'Resource does not exist on server.', seoImpact: 'Page will be de-indexed over time. Ensure proper custom 404 navigation is available.', category: '4xx Client Error' },
    '410': { name: '410 Gone', desc: 'Resource permanently deleted with no forwarding address.', seoImpact: 'Fastest way to permanently remove a deleted page from Google index (faster than 404).', category: '4xx Client Error' },
    '500': { name: '500 Internal Server Error', desc: 'Server encountered an unexpected error.', seoImpact: 'Severe: Frequent 500 errors cause Google to lower crawl rate and drop rankings.', category: '5xx Server Error' },
    '503': { name: '503 Service Unavailable', desc: 'Server temporarily down for maintenance.', seoImpact: 'Safe for maintenance: Tells Googlebot to return and retry later without dropping rankings.', category: '5xx Server Error' }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleDownloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  // 1. Robots.txt Content Generation
  const robotsTxtContent = useMemo(() => {
    let lines = ['# Robots.txt generated via ToolsMania SEO Engine', ''];

    // Standard bots
    lines.push('User-agent: *');
    if (defaultRobotAccess === 'allow') {
      lines.push('Allow: /');
      disallowList.forEach(p => {
        if (p.trim()) lines.push(`Disallow: ${p.trim()}`);
      });
    } else {
      lines.push('Disallow: /');
    }

    if (crawlDelay && crawlDelay !== '0') {
      lines.push(`Crawl-delay: ${crawlDelay}`);
    }

    // AI Scraping bots block option
    if (blockAiBots) {
      lines.push('');
      lines.push('# Block AI Training Scrapers');
      lines.push('User-agent: GPTBot');
      lines.push('Disallow: /');
      lines.push('User-agent: CCBot');
      lines.push('Disallow: /');
      lines.push('User-agent: ClaudeBot');
      lines.push('Disallow: /');
    }

    // Sitemap declaration
    if (sitemapUrl.trim()) {
      lines.push('');
      lines.push(`Sitemap: ${sitemapUrl.trim()}`);
    }

    return lines.join('\n');
  }, [defaultRobotAccess, disallowList, crawlDelay, blockAiBots, sitemapUrl]);

  // Robots Test Result
  const testRobotsResult = useMemo(() => {
    return testRobotsAccess(robotsTxtContent, testPath, testBot);
  }, [robotsTxtContent, testPath, testBot]);

  // 2. XML Sitemap Generation
  const xmlSitemapContent = useMemo(() => {
    const rawUrls = sitemapUrlsText
      .split('\n')
      .map(u => u.trim())
      .filter(u => u.length > 3 && (u.startsWith('http://') || u.startsWith('https://')));

    const todayIso = new Date().toISOString().split('T')[0];

    const urlBlocks = rawUrls.map(url => {
      const escaped = url.replace(/&/g, '&amp;').replace(/'/g, '&apos;').replace(/"/g, '&quot;');
      return `  <url>
    <loc>${escaped}</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>${changeFreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
    }).join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlBlocks}
</urlset>`;
  }, [sitemapUrlsText, changeFreq, priority]);

  // 3. Schema Markup JSON-LD Generation
  const generatedSchemaJson = useMemo(() => {
    let obj: any = {
      '@context': 'https://schema.org',
      '@type': schemaType
    };

    if (schemaType === 'Article') {
      obj.headline = articleHeadline;
      obj.author = { '@type': 'Person', name: authorName };
      obj.publisher = { '@type': 'Organization', name: publisherName };
      obj.datePublished = '2026-03-15';
    } else if (schemaType === 'Product') {
      obj.name = productName;
      obj.offers = {
        '@type': 'Offer',
        price: productPrice,
        priceCurrency: productCurrency,
        availability: 'https://schema.org/InStock'
      };
    } else if (schemaType === 'LocalBusiness') {
      obj.name = businessName;
      obj.address = {
        '@type': 'PostalAddress',
        streetAddress: businessAddress
      };
      obj.telephone = businessPhone;
    } else if (schemaType === 'WebSite') {
      obj.name = publisherName;
      obj.url = 'https://toolsmania.com';
      obj.potentialAction = {
        '@type': 'SearchAction',
        target: 'https://toolsmania.com/search?q={search_term_string}',
        'query-input': 'required name=search_term_string'
      };
    } else if (schemaType === 'BreadcrumbList') {
      obj.itemListElement = [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://toolsmania.com' },
        { '@type': 'ListItem', position: 2, name: 'SEO Tools', item: 'https://toolsmania.com/seo-tools' },
        { '@type': 'ListItem', position: 3, name: articleHeadline, item: 'https://toolsmania.com/seo-tools/guide' }
      ];
    }

    return JSON.stringify(obj, null, 2);
  }, [schemaType, articleHeadline, authorName, publisherName, productName, productPrice, productCurrency, businessName, businessAddress, businessPhone]);

  // 4. FAQ Schema JSON-LD Generation
  const generatedFaqSchema = useMemo(() => {
    const faqObj = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer
        }
      }))
    };
    return JSON.stringify(faqObj, null, 2);
  }, [faqItems]);

  // 5. Schema Validator
  const schemaValidation = useMemo(() => {
    return validateSchemaJson(schemaJsonInput);
  }, [schemaJsonInput]);

  // 6. Canonical Tag Generator
  const generatedCanonicalCode = useMemo(() => {
    let clean = canonicalUrl.trim();
    if (forceHttps && clean.startsWith('http://')) {
      clean = 'https://' + clean.slice(7);
    }
    if (stripQueryParams && clean.includes('?')) {
      clean = clean.split('?')[0];
    }
    if (trailingSlash === 'add' && !clean.endsWith('/') && !clean.includes('.')) {
      clean += '/';
    } else if (trailingSlash === 'remove' && clean.endsWith('/')) {
      clean = clean.slice(0, -1);
    }

    return `<!-- HTML Canonical Tag -->
<link rel="canonical" href="${clean}">

<!-- HTTP Header Link -->
Link: <${clean}>; rel="canonical"`;
  }, [canonicalUrl, forceHttps, stripQueryParams, trailingSlash]);

  // 7. Hreflang Tag Generator
  const generatedHreflangCode = useMemo(() => {
    const tags = hreflangRows.map(row => {
      const code = row.country ? `${row.lang.toLowerCase()}-${row.country.toLowerCase()}` : row.lang.toLowerCase();
      return `<link rel="alternate" hreflang="${code}" href="${row.url}" />`;
    });

    if (xDefaultUrl.trim()) {
      tags.push(`<link rel="alternate" hreflang="x-default" href="${xDefaultUrl.trim()}" />`);
    }

    return `<!-- Multi-Language SEO Tags -->\n` + tags.join('\n');
  }, [hreflangRows, xDefaultUrl]);

  // 8. Open Graph & Twitter Tag Generator
  const generatedSocialCode = useMemo(() => {
    return `<!-- Open Graph (Facebook / LinkedIn) -->
<meta property="og:type" content="website" />
<meta property="og:site_name" content="ToolsMania" />
<meta property="og:url" content="${ogSiteUrl}" />
<meta property="og:title" content="${ogTitle}" />
<meta property="og:description" content="${ogDescription}" />
<meta property="og:image" content="${ogImageUrl}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />

<!-- Twitter Card -->
<meta name="twitter:card" content="${twitterCardType}" />
<meta name="twitter:site" content="${twitterUser}" />
<meta name="twitter:url" content="${ogSiteUrl}" />
<meta name="twitter:title" content="${ogTitle}" />
<meta name="twitter:description" content="${ogDescription}" />
<meta name="twitter:image" content="${ogImageUrl}" />`;
  }, [ogSiteUrl, ogTitle, ogDescription, ogImageUrl, twitterCardType, twitterUser]);

  // 9. SEO Redirect Rule Generator
  const generatedRedirectCode = useMemo(() => {
    const o = oldPath.trim();
    const n = newPath.trim();
    const code = redirectType;

    switch (serverPlatform) {
      case 'htaccess':
        return `# Apache .htaccess 301 Redirect Rule
RewriteEngine On
RedirectMatch ${code} ^${o}$ ${n}`;

      case 'nginx':
        return `# Nginx Server Configuration Block
location = ${o} {
    return ${code} ${n};
}`;

      case 'nextjs':
        return `// Next.js next.config.js
module.exports = {
  async redirects() {
    return [
      {
        source: '${o}',
        destination: '${n}',
        permanent: ${code === '301'},
      },
    ];
  },
};`;

      case 'netlify':
        return `# Netlify _redirects file
${o}   ${n}   ${code}!`;

      case 'vercel':
        return `// Vercel vercel.json
{
  "redirects": [
    { "source": "${o}", "destination": "${n}", "statusCode": ${code} }
  ]
}`;

      case 'cloudflare':
        return `// Cloudflare Bulk Redirect JSON Rule
{
  "source_url": "${o}",
  "target_url": "${n}",
  "status_code": ${code},
  "preserve_query_string": true
}`;

      case 'php':
        return `<?php
// PHP Header Redirect
header("Location: ${n}", true, ${code});
exit();
?>`;

      default:
        return `Redirect ${code} ${o} ${n}`;
    }
  }, [serverPlatform, redirectType, oldPath, newPath]);

  return (
    <div className="space-y-6">
      {/* 1. ROBOTS.TXT GENERATOR */}
      {tool.id === 'robots-txt-generator' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Robots.txt Generator & Simulator</h2>
              <p className="text-xs text-[#3D5A80]">Generate standard crawl instructions for Googlebot, Bingbot, and AI web crawlers.</p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => handleDownloadFile(robotsTxtContent, 'robots.txt', 'text/plain')}
                className="px-3 py-1.5 bg-[#E8F1FA] hover:bg-[#CDE1F2] text-[#1B3A6B] rounded-full text-xs font-bold transition-colors flex items-center space-x-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .txt</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopy(robotsTxtContent, 'robots')}
                className="px-3.5 py-1.5 bg-[#1B3A6B] text-white rounded-full text-xs font-bold hover:bg-[#0D1B2A] transition-colors flex items-center space-x-1"
              >
                {copied === 'robots' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copy</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Default Crawler Policy</label>
              <select
                value={defaultRobotAccess}
                onChange={(e) => setDefaultRobotAccess(e.target.value as any)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A]"
              >
                <option value="allow">Allow All Robots (Standard)</option>
                <option value="disallow">Disallow All Robots (Staging/Dev)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Crawl Delay (Seconds)</label>
              <input
                type="number"
                value={crawlDelay}
                onChange={(e) => setCrawlDelay(e.target.value)}
                placeholder="10"
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Block AI Scrapers</label>
              <label className="flex items-center space-x-2 p-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl cursor-pointer text-xs font-bold text-[#0D1B2A]">
                <input
                  type="checkbox"
                  checked={blockAiBots}
                  onChange={(e) => setBlockAiBots(e.target.checked)}
                  className="rounded text-[#1B3A6B]"
                />
                <span>Disallow GPTBot, CCBot, Claude</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Sitemap URL Location</label>
            <input
              type="text"
              value={sitemapUrl}
              onChange={(e) => setSitemapUrl(e.target.value)}
              className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A]"
            />
          </div>

          {/* Disallow Paths List */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#0D1B2A]">Blocked / Disallowed Directories</label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={newDisallowPath}
                onChange={(e) => setNewDisallowPath(e.target.value)}
                placeholder="e.g. /staging/ or /private/"
                className="flex-1 px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A]"
              />
              <button
                type="button"
                onClick={() => {
                  if (newDisallowPath.trim()) {
                    setDisallowList([...disallowList, newDisallowPath.trim()]);
                    setNewDisallowPath('');
                  }
                }}
                className="px-3 py-2 bg-[#1B3A6B] text-white rounded-xl text-xs font-bold hover:bg-[#0D1B2A]"
              >
                Add Path
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {disallowList.map((path, idx) => (
                <span key={idx} className="inline-flex items-center space-x-1.5 px-3 py-1 bg-[#FAF7F2] text-[#0D1B2A] rounded-lg text-xs font-mono border border-[#CDE1F2]">
                  <span>Disallow: {path}</span>
                  <button
                    type="button"
                    onClick={() => setDisallowList(disallowList.filter((_, i) => i !== idx))}
                    className="text-[#6B8CAE] hover:text-red-600"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Code Viewer & Live Simulator */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#0D1B2A]">Generated robots.txt File</span>
              <pre className="p-4 bg-[#0D1B2A] text-[#E8F1FA] rounded-xl text-xs font-mono overflow-x-auto h-48 border border-[#3D5A80]">
                {robotsTxtContent}
              </pre>
            </div>

            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] space-y-3">
              <span className="text-xs font-bold text-[#0D1B2A]">Live Crawler Access Tester</span>
              <div>
                <label className="block text-[11px] font-bold text-[#3D5A80] mb-1">Test URL Path</label>
                <input
                  type="text"
                  value={testPath}
                  onChange={(e) => setTestPath(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-[#CDE1F2] rounded-lg text-xs"
                />
              </div>
              <div className={`p-3 rounded-lg border text-xs font-semibold ${
                testRobotsResult.allowed ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-red-50 text-red-800 border-red-200'
              }`}>
                <div className="font-bold mb-1">
                  Status: {testRobotsResult.allowed ? '✅ ALLOWED' : '🚫 BLOCKED'}
                </div>
                <div className="text-[11px]">{testRobotsResult.explanation}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. XML SITEMAP GENERATOR */}
      {tool.id === 'xml-sitemap-generator' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">XML Sitemap Generator</h2>
              <p className="text-xs text-[#3D5A80]">Build valid sitemaps.org compliant XML sitemaps with custom change frequencies and priorities.</p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => handleDownloadFile(xmlSitemapContent, 'sitemap.xml', 'application/xml')}
                className="px-3 py-1.5 bg-[#E8F1FA] hover:bg-[#CDE1F2] text-[#1B3A6B] rounded-full text-xs font-bold transition-colors flex items-center space-x-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download sitemap.xml</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopy(xmlSitemapContent, 'sitemap')}
                className="px-3.5 py-1.5 bg-[#1B3A6B] text-white rounded-full text-xs font-bold hover:bg-[#0D1B2A] transition-colors"
              >
                {copied === 'sitemap' ? 'Copied XML!' : 'Copy XML'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Change Frequency</label>
              <select
                value={changeFreq}
                onChange={(e) => setChangeFreq(e.target.value as any)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A]"
              >
                <option value="always">Always</option>
                <option value="hourly">Hourly</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly (Standard)</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Default Priority (0.1 to 1.0)</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A]"
              >
                <option value="1.0">1.0 (Highest - Homepage)</option>
                <option value="0.8">0.8 (High - Main Tools/Pillars)</option>
                <option value="0.6">0.6 (Medium - Blog Posts)</option>
                <option value="0.4">0.4 (Low - Utility Pages)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0D1B2A] mb-1">List of Webpage URLs (One URL per line)</label>
            <textarea
              rows={6}
              value={sitemapUrlsText}
              onChange={(e) => setSitemapUrlsText(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono text-[#0D1B2A]"
            />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-[#0D1B2A]">Valid XML Output</span>
            <pre className="p-4 bg-[#0D1B2A] text-[#E8F1FA] rounded-xl text-xs font-mono overflow-x-auto max-h-60 border border-[#3D5A80]">
              {xmlSitemapContent}
            </pre>
          </div>
        </div>
      )}

      {/* 3. SCHEMA MARKUP GENERATOR */}
      {tool.id === 'schema-markup-generator' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Schema Markup Generator (JSON-LD)</h2>
              <p className="text-xs text-[#3D5A80]">Generate 100% valid Schema.org structured data for Google Rich Results.</p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(`<script type="application/ld+json">\n${generatedSchemaJson}\n</script>`, 'schema')}
              className="px-3.5 py-1.5 bg-[#1B3A6B] text-white rounded-full text-xs font-bold hover:bg-[#0D1B2A] transition-colors"
            >
              {copied === 'schema' ? 'Copied Script!' : 'Copy Script Tag'}
            </button>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Select Schema Type</label>
            <select
              value={schemaType}
              onChange={(e) => setSchemaType(e.target.value as any)}
              className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-bold text-[#0D1B2A]"
            >
              <option value="Article">Article / Blog Post</option>
              <option value="Product">Product / E-Commerce</option>
              <option value="LocalBusiness">Local Business</option>
              <option value="WebSite">WebSite / SearchAction</option>
              <option value="BreadcrumbList">Breadcrumb List</option>
            </select>
          </div>

          {schemaType === 'Article' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Headline</label>
                <input
                  type="text"
                  value={articleHeadline}
                  onChange={(e) => setArticleHeadline(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Author Name</label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Publisher</label>
                <input
                  type="text"
                  value={publisherName}
                  onChange={(e) => setPublisherName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
                />
              </div>
            </div>
          )}

          {schemaType === 'Product' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Product Name</label>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Price</label>
                <input
                  type="text"
                  value={productPrice}
                  onChange={(e) => setProductPrice(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Currency</label>
                <input
                  type="text"
                  value={productCurrency}
                  onChange={(e) => setProductCurrency(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
                />
              </div>
            </div>
          )}

          {schemaType === 'LocalBusiness' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Business Name</label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Full Address</label>
                <input
                  type="text"
                  value={businessAddress}
                  onChange={(e) => setBusinessAddress(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Phone Number</label>
                <input
                  type="text"
                  value={businessPhone}
                  onChange={(e) => setBusinessPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <span className="text-xs font-bold text-[#0D1B2A]">Generated JSON-LD Structured Data</span>
            <pre className="p-4 bg-[#0D1B2A] text-[#E8F1FA] rounded-xl text-xs font-mono overflow-x-auto max-h-64 border border-[#3D5A80]">
              {`<script type="application/ld+json">\n${generatedSchemaJson}\n</script>`}
            </pre>
          </div>
        </div>
      )}

      {/* 4. FAQ SCHEMA GENERATOR */}
      {tool.id === 'faq-schema-generator' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">FAQ Schema Markup Generator</h2>
              <p className="text-xs text-[#3D5A80]">Build dynamic FAQPage JSON-LD blocks to gain rich question accordions in Google SERP results.</p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(`<script type="application/ld+json">\n${generatedFaqSchema}\n</script>`, 'faq-schema')}
              className="px-3.5 py-1.5 bg-[#1B3A6B] text-white rounded-full text-xs font-bold hover:bg-[#0D1B2A] transition-colors"
            >
              {copied === 'faq-schema' ? 'Copied FAQ Schema!' : 'Copy FAQ Schema'}
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#0D1B2A]">Questions & Answers ({faqItems.length} items)</span>
              <button
                type="button"
                onClick={() => setFaqItems([...faqItems, { question: 'New Question?', answer: 'Detailed answer goes here.' }])}
                className="px-3 py-1 bg-[#E8F1FA] text-[#1B3A6B] hover:bg-[#CDE1F2] rounded-lg text-xs font-bold flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Q&A Item</span>
              </button>
            </div>

            {faqItems.map((item, idx) => (
              <div key={idx} className="p-4 bg-[#FAF7F2] rounded-xl border border-[#CDE1F2] space-y-3 relative">
                <button
                  type="button"
                  onClick={() => setFaqItems(faqItems.filter((_, i) => i !== idx))}
                  className="absolute top-3 right-3 text-[#6B8CAE] hover:text-red-600 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div>
                  <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Question #{idx + 1}</label>
                  <input
                    type="text"
                    value={item.question}
                    onChange={(e) => {
                      const copy = [...faqItems];
                      copy[idx].question = e.target.value;
                      setFaqItems(copy);
                    }}
                    className="w-full px-3 py-2 bg-white border border-[#CDE1F2] rounded-lg text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Answer</label>
                  <textarea
                    rows={2}
                    value={item.answer}
                    onChange={(e) => {
                      const copy = [...faqItems];
                      copy[idx].answer = e.target.value;
                      setFaqItems(copy);
                    }}
                    className="w-full px-3 py-2 bg-white border border-[#CDE1F2] rounded-lg text-xs"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-[#0D1B2A]">JSON-LD Output</span>
            <pre className="p-4 bg-[#0D1B2A] text-[#E8F1FA] rounded-xl text-xs font-mono overflow-x-auto max-h-60 border border-[#3D5A80]">
              {`<script type="application/ld+json">\n${generatedFaqSchema}\n</script>`}
            </pre>
          </div>
        </div>
      )}

      {/* 5. SCHEMA MARKUP CHECKER */}
      {tool.id === 'schema-markup-checker' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Schema Markup Validator & Checker</h2>
              <p className="text-xs text-[#3D5A80]">Inspect and validate JSON-LD structured data against official Schema.org standards.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Paste JSON-LD or &lt;script&gt; Tag</label>
              <textarea
                rows={8}
                value={schemaJsonInput}
                onChange={(e) => setSchemaJsonInput(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono text-[#0D1B2A]"
              />
            </div>

            {/* Validation Outcome Card */}
            <div className={`p-4 rounded-xl border space-y-3 ${
              schemaValidation.isValid ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {schemaValidation.isValid ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  )}
                  <span className={`text-sm font-bold ${schemaValidation.isValid ? 'text-emerald-900' : 'text-red-900'}`}>
                    {schemaValidation.isValid ? 'Valid Schema.org JSON-LD' : 'Schema Errors Detected'}
                  </span>
                </div>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white text-[#1B3A6B] border border-[#CDE1F2]">
                  Type: {schemaValidation.type}
                </span>
              </div>

              {schemaValidation.errors.length > 0 && (
                <div className="space-y-1 text-xs text-red-800 font-medium">
                  {schemaValidation.errors.map((err, idx) => (
                    <div key={idx}>❌ {err}</div>
                  ))}
                </div>
              )}

              {schemaValidation.warnings.length > 0 && (
                <div className="space-y-1 text-xs text-amber-800 font-medium">
                  {schemaValidation.warnings.map((warn, idx) => (
                    <div key={idx}>⚠️ {warn}</div>
                  ))}
                </div>
              )}

              {schemaValidation.isValid && (
                <div className="text-xs text-emerald-800 font-medium">
                  ✨ Correctly structured for Google Search Rich Results indexing.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 6. CANONICAL TAG GENERATOR */}
      {(tool.id === 'canonical-tag-generator' || tool.id === 'canonical-url-generator') && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Canonical Tag & Header Generator</h2>
              <p className="text-xs text-[#3D5A80]">Prevent duplicate content penalties by standardizing primary URL canonical links.</p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(generatedCanonicalCode, 'canonical')}
              className="px-3.5 py-1.5 bg-[#1B3A6B] text-white rounded-full text-xs font-bold hover:bg-[#0D1B2A] transition-colors"
            >
              {copied === 'canonical' ? 'Copied Canonical!' : 'Copy Code'}
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Target Webpage Canonical URL</label>
              <input
                type="text"
                value={canonicalUrl}
                onChange={(e) => setCanonicalUrl(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-semibold text-[#0D1B2A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="flex items-center space-x-2 p-3 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl cursor-pointer text-xs font-bold text-[#0D1B2A]">
                <input
                  type="checkbox"
                  checked={stripQueryParams}
                  onChange={(e) => setStripQueryParams(e.target.checked)}
                  className="rounded text-[#1B3A6B]"
                />
                <span>Strip UTM & Query Params (?ref, ?utm)</span>
              </label>

              <label className="flex items-center space-x-2 p-3 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl cursor-pointer text-xs font-bold text-[#0D1B2A]">
                <input
                  type="checkbox"
                  checked={forceHttps}
                  onChange={(e) => setForceHttps(e.target.checked)}
                  className="rounded text-[#1B3A6B]"
                />
                <span>Force HTTPS Protocol</span>
              </label>

              <div>
                <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Trailing Slash</label>
                <select
                  value={trailingSlash}
                  onChange={(e) => setTrailingSlash(e.target.value as any)}
                  className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs text-[#0D1B2A]"
                >
                  <option value="keep">Keep Original</option>
                  <option value="add">Ensure Trailing Slash (/)</option>
                  <option value="remove">Remove Trailing Slash</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-[#0D1B2A]">Generated Canonical Tags</span>
              <pre className="p-4 bg-[#0D1B2A] text-[#E8F1FA] rounded-xl text-xs font-mono overflow-x-auto border border-[#3D5A80]">
                {generatedCanonicalCode}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* 7. HREFLANG TAG GENERATOR */}
      {(tool.id === 'hreflang-generator' || tool.id === 'hreflang-tag-generator') && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Hreflang Multi-Language Tag Generator</h2>
              <p className="text-xs text-[#3D5A80]">Target international searchers with ISO 639-1 language and ISO 3166-1 region tags.</p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(generatedHreflangCode, 'hreflang')}
              className="px-3.5 py-1.5 bg-[#1B3A6B] text-white rounded-full text-xs font-bold hover:bg-[#0D1B2A] transition-colors"
            >
              {copied === 'hreflang' ? 'Copied Tags!' : 'Copy Tags'}
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">x-default Fallback URL</label>
              <input
                type="text"
                value={xDefaultUrl}
                onChange={(e) => setXDefaultUrl(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0D1B2A]">Language & Regional Variations</span>
                <button
                  type="button"
                  onClick={() => setHreflangRows([...hreflangRows, { lang: 'ja', country: 'jp', url: 'https://toolsmania.com/ja/' }])}
                  className="px-3 py-1 bg-[#E8F1FA] text-[#1B3A6B] rounded-lg text-xs font-bold flex items-center space-x-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Region</span>
                </button>
              </div>

              {hreflangRows.map((row, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={row.lang}
                    onChange={(e) => {
                      const copy = [...hreflangRows];
                      copy[idx].lang = e.target.value;
                      setHreflangRows(copy);
                    }}
                    placeholder="Lang (e.g. en)"
                    className="w-24 px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono"
                  />
                  <input
                    type="text"
                    value={row.country}
                    onChange={(e) => {
                      const copy = [...hreflangRows];
                      copy[idx].country = e.target.value;
                      setHreflangRows(copy);
                    }}
                    placeholder="Region (e.g. us)"
                    className="w-28 px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono"
                  />
                  <input
                    type="text"
                    value={row.url}
                    onChange={(e) => {
                      const copy = [...hreflangRows];
                      copy[idx].url = e.target.value;
                      setHreflangRows(copy);
                    }}
                    placeholder="https://example.com/en-us/"
                    className="flex-1 px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setHreflangRows(hreflangRows.filter((_, i) => i !== idx))}
                    className="text-[#6B8CAE] hover:text-red-600 p-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-[#0D1B2A]">Generated HTML Hreflang Tags</span>
              <pre className="p-4 bg-[#0D1B2A] text-[#E8F1FA] rounded-xl text-xs font-mono overflow-x-auto border border-[#3D5A80]">
                {generatedHreflangCode}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* 8. OPEN GRAPH & TWITTER CARDS */}
      {(tool.id === 'open-graph-generator' || tool.id === 'open-graph-meta-generator' || tool.id === 'twitter-card-generator') && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">Open Graph & Social Share Card Generator</h2>
              <p className="text-xs text-[#3D5A80]">Ensure rich visual thumbnail cards when your links are shared on Facebook, LinkedIn, Twitter, and Slack.</p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(generatedSocialCode, 'social')}
              className="px-3.5 py-1.5 bg-[#1B3A6B] text-white rounded-full text-xs font-bold hover:bg-[#0D1B2A] transition-colors"
            >
              {copied === 'social' ? 'Copied Tags!' : 'Copy Social Tags'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Open Graph Title</label>
              <input
                type="text"
                value={ogTitle}
                onChange={(e) => setOgTitle(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Canonical Webpage URL</label>
              <input
                type="text"
                value={ogSiteUrl}
                onChange={(e) => setOgSiteUrl(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">OG Image URL (1200x630px)</label>
              <input
                type="text"
                value={ogImageUrl}
                onChange={(e) => setOgImageUrl(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Twitter Handle</label>
              <input
                type="text"
                value={twitterUser}
                onChange={(e) => setTwitterUser(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Open Graph Description</label>
              <textarea
                rows={2}
                value={ogDescription}
                onChange={(e) => setOgDescription(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs"
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-[#0D1B2A]">Generated Social Meta Tags</span>
            <pre className="p-4 bg-[#0D1B2A] text-[#E8F1FA] rounded-xl text-xs font-mono overflow-x-auto border border-[#3D5A80]">
              {generatedSocialCode}
            </pre>
          </div>
        </div>
      )}

      {/* 9. SEO REDIRECT GENERATOR */}
      {tool.id === 'seo-redirect-generator' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">SEO 301 / 302 Redirect Rule Generator</h2>
              <p className="text-xs text-[#3D5A80]">Generate syntax for Apache (.htaccess), Nginx, Next.js, Cloudflare, Netlify, and Vercel.</p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(generatedRedirectCode, 'redirect')}
              className="px-3.5 py-1.5 bg-[#1B3A6B] text-white rounded-full text-xs font-bold hover:bg-[#0D1B2A] transition-colors"
            >
              {copied === 'redirect' ? 'Copied Rule!' : 'Copy Rule'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Redirect Type</label>
              <select
                value={redirectType}
                onChange={(e) => setRedirectType(e.target.value as any)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-bold text-[#0D1B2A]"
              >
                <option value="301">301 Moved Permanently (Passes SEO Equity)</option>
                <option value="302">302 Found (Temporary Redirect)</option>
                <option value="307">307 Temporary Redirect</option>
                <option value="308">308 Permanent Redirect</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Server / Hosting Platform</label>
              <select
                value={serverPlatform}
                onChange={(e) => setServerPlatform(e.target.value as any)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-bold text-[#0D1B2A]"
              >
                <option value="htaccess">Apache (.htaccess)</option>
                <option value="nginx">Nginx Server Config</option>
                <option value="nextjs">Next.js (next.config.js)</option>
                <option value="netlify">Netlify (_redirects)</option>
                <option value="vercel">Vercel (vercel.json)</option>
                <option value="cloudflare">Cloudflare Bulk Redirects</option>
                <option value="php">PHP header() Redirect</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Old Source URL / Path</label>
              <input
                type="text"
                value={oldPath}
                onChange={(e) => setOldPath(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">New Destination URL / Path</label>
              <input
                type="text"
                value={newPath}
                onChange={(e) => setNewPath(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-mono"
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-[#0D1B2A]">Generated Server Configuration</span>
            <pre className="p-4 bg-[#0D1B2A] text-[#E8F1FA] rounded-xl text-xs font-mono overflow-x-auto border border-[#3D5A80]">
              {generatedRedirectCode}
            </pre>
          </div>
        </div>
      )}

      {/* 10. HTTP STATUS CODE CHECKER */}
      {tool.id === 'http-status-code-checker' && (
        <div className="bg-white p-6 rounded-2xl border border-[#CDE1F2] shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E8F1FA]">
            <div>
              <h2 className="text-base font-serif-display font-bold text-[#0D1B2A]">HTTP Status Code Guide & SEO Impact Analyzer</h2>
              <p className="text-xs text-[#3D5A80]">Look up HTTP response codes and understand how Googlebot and search algorithms treat each status.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0D1B2A] mb-1">Select or Search HTTP Status Code</label>
              <select
                value={selectedStatusCode}
                onChange={(e) => setSelectedStatusCode(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#FAF7F2] border border-[#CDE1F2] rounded-xl text-xs font-bold text-[#0D1B2A]"
              >
                {Object.keys(httpStatusDict).map(code => (
                  <option key={code} value={code}>
                    {httpStatusDict[code].name} — {httpStatusDict[code].category}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Code Detail Box */}
            {httpStatusDict[selectedStatusCode] && (
              <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-xl font-serif-display font-black text-[#1B3A6B]">
                    {httpStatusDict[selectedStatusCode].name}
                  </div>
                  <span className="px-3 py-1 bg-white rounded-full text-xs font-bold text-[#0D1B2A] border border-[#CDE1F2]">
                    {httpStatusDict[selectedStatusCode].category}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-bold text-[#0D1B2A]">Standard Meaning: </span>
                    <span className="text-[#3D5A80]">{httpStatusDict[selectedStatusCode].desc}</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-[#CDE1F2] text-[#0D1B2A]">
                    <span className="font-bold text-[#1B3A6B]">Search Engine & SEO Impact: </span>
                    <span className="leading-relaxed">{httpStatusDict[selectedStatusCode].seoImpact}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
