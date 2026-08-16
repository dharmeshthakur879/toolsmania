import { ToolDefinition } from '../../types/tools';

export const SOCIAL_TOOLS: ToolDefinition[] = [
  {
    id: 'instagram-caption-generator',
    name: 'Instagram Caption Generator & Spacer',
    slug: 'instagram-caption-generator',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Generate high-engagement Instagram captions categorized by mood, niche hooks, line spacing, and call-to-actions.',
    shortDescription: 'Generate engaging Instagram captions.',
    iconName: 'Instagram',
    keywords: ['instagram caption generator', 'ig caption maker', 'instagram bio quotes', 'social captions', 'instagram copywriter'],
    inputType: 'form',
    outputType: 'text',
    processingMethod: 'client-browser',
    isPopular: true,
    seoTitle: 'Instagram Caption Generator & Spacer Online | ToolsMania',
    seoDescription: 'Generate engaging Instagram captions with clean line breaks, emojis, and hashtags. Free online caption creator.',
    howToUse: [
      'Enter your post topic or select a caption theme (Motivational, Storytelling, Behind-the-Scenes, Funny, Promotional, Travel).',
      'Select tone and target call-to-action (e.g., "Save this post", "Comment below", "Link in bio").',
      'Choose whether to append matching hashtags.',
      'Copy your formatted caption with clean line breaks.'
    ],
    features: [
      'Clean invisible whitespace spacers to prevent Instagram text collapsing',
      'Categorized by 8 popular social niches with dynamic emojis',
      'Built-in call-to-action (CTA) templates',
      'One-click instant copy'
    ],
    faq: [
      {
        question: 'Will Instagram remove my line breaks when I paste?',
        answer: 'This generator inserts zero-width space characters so your paragraph spacing stays intact on Instagram.'
      }
    ],
    relatedToolSlugs: ['instagram-bio-generator', 'hashtag-generator', 'social-media-character-counter']
  },
  {
    id: 'instagram-bio-generator',
    name: 'Instagram Bio Generator & Stylist',
    slug: 'instagram-bio-generator',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Create compelling, 150-character Instagram bios with aesthetic formatting, bullet styles, category tags, and CTA links.',
    shortDescription: 'Create aesthetic 150-character Instagram bios.',
    iconName: 'User',
    keywords: ['instagram bio generator', 'ig bio maker', 'aesthetic bio ideas', 'instagram profile bio', 'bio for instagram'],
    inputType: 'form',
    outputType: 'text',
    processingMethod: 'client-browser',
    isPopular: true,
    seoTitle: 'Instagram Bio Generator Online - Aesthetic Profile Bios | ToolsMania',
    seoDescription: 'Craft stylish, high-converting Instagram bios within the 150-character limit. Includes custom bullet icons and CTA styling.',
    howToUse: [
      'Enter your Niche / Profession, Key Credibility Hook, Offer/Mission, and Link CTA.',
      'Select a layout style (Minimalist, Aesthetic, Creator, Business, Multi-line Bullets).',
      'Check the 150-character limit counter gauge.',
      'Copy your styled bio.'
    ],
    features: [
      'Strict 150-character limit validation and warning',
      'Custom aesthetic bullet symbols (✦, ⚡, ▸, 🌿, 📍, 🔗)',
      'High-converting Bio layout templates',
      'Instant copy to clipboard'
    ],
    faq: [
      {
        question: 'What is the maximum character count for an Instagram bio?',
        answer: 'Instagram allows a maximum of 150 characters for profile bios.'
      }
    ],
    relatedToolSlugs: ['instagram-caption-generator', 'social-media-post-formatter', 'social-media-character-counter']
  },
  {
    id: 'hashtag-generator',
    name: 'Trending Hashtag Generator',
    slug: 'hashtag-generator',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Generate targeted hashtags grouped into high-competition, medium-competition, and niche tags for maximum algorithmic reach.',
    shortDescription: 'Generate targeted hashtags by niche.',
    iconName: 'Hash',
    keywords: ['hashtag generator', 'instagram hashtags', 'tiktok hashtags', 'trending hashtags', 'hashtag finder', 'youtube tags'],
    inputType: 'form',
    outputType: 'text',
    processingMethod: 'client-browser',
    isPopular: true,
    seoTitle: 'Hashtag Generator Online - Instagram, TikTok & YouTube | ToolsMania',
    seoDescription: 'Generate relevant hashtags for Instagram, TikTok, and Twitter/X. Filter by niche, volume, and copy 30 tags in one click.',
    howToUse: [
      'Enter your keyword or niche (e.g. fitness, digital marketing, photography, travel, real estate).',
      'Select platform (Instagram 30 tags, TikTok 5-8 tags, LinkedIn 3-5 tags).',
      'Pick your tag strategy (Mix of High + Niche for maximum reach).',
      'Click "Copy Hashtags".'
    ],
    features: [
      'Curated hashtag taxonomy across 20+ major niches',
      'Smart 3-tier mix (High Reach, Medium Growth, Low Competition Niche)',
      'Character and tag limit counters (e.g. max 30 for Instagram)',
      'One-click clean copy with space separation'
    ],
    faq: [
      {
        question: 'How many hashtags should I use on Instagram in 2026?',
        answer: 'Instagram recommends using 3 to 5 hyper-relevant niche hashtags for optimal semantic categorization.'
      }
    ],
    relatedToolSlugs: ['instagram-caption-generator', 'youtube-tag-generator', 'social-media-character-counter']
  },
  {
    id: 'youtube-title-generator',
    name: 'YouTube Title & Headline Generator',
    slug: 'youtube-title-generator',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Generate high-CTR YouTube video titles optimized for curiosity, numbers, how-tos, urgency, and algorithm recommendations.',
    shortDescription: 'Generate high-CTR YouTube titles.',
    iconName: 'Youtube',
    keywords: ['youtube title generator', 'viral youtube titles', 'video headline generator', 'high ctr video titles', 'youtube title ideas'],
    inputType: 'form',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    isPopular: true,
    seoTitle: 'YouTube Title Generator Online - High CTR Video Titles | ToolsMania',
    seoDescription: 'Generate viral, click-worthy YouTube video titles categorized by curiosity gap, how-to, lists, and emotional hooks.',
    howToUse: [
      'Enter your video topic or primary keyword (e.g., "Build a SaaS app", "Morning Routine", "Camera Review").',
      'Select a title angle (Curiosity, Extreme Stakes, Beginner Guide, Mistakes to Avoid, Versus Comparison).',
      'Review generated titles with character length validation (Under 70 chars for optimal mobile display).',
      'Copy your favorite title.'
    ],
    features: [
      '15+ proven YouTube creator title formulas (MrBeast style, Ali Abdaal style, Verge style)',
      'Character length counter with 70-character truncation warning',
      'Curiosity score indicator',
      'One-click copy'
    ],
    faq: [
      {
        question: 'Why should YouTube titles stay under 70 characters?',
        answer: 'Titles over 70 characters are truncated on mobile devices, hiding key emotional hooks.'
      }
    ],
    relatedToolSlugs: ['youtube-description-generator', 'youtube-tag-generator', 'social-media-character-counter']
  },
  {
    id: 'youtube-description-generator',
    name: 'YouTube Video Description Generator',
    slug: 'youtube-description-generator',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Generate structured YouTube video descriptions complete with summary hook, timestamps outline, affiliate links, and social links.',
    shortDescription: 'Build structured YouTube descriptions.',
    iconName: 'FileText',
    keywords: ['youtube description generator', 'video description template', 'youtube timestamps', 'youtube seo description'],
    inputType: 'form',
    outputType: 'text',
    processingMethod: 'client-browser',
    seoTitle: 'YouTube Video Description Generator Online | ToolsMania',
    seoDescription: 'Generate formatted YouTube video descriptions with timestamps, social links, resources, and keyword-rich summaries.',
    howToUse: [
      'Enter Video Title, Summary, Key Topics for Timestamps, and Social Handles/Affiliate Links.',
      'Select description template style (Educational, Tutorial, Vlog, Product Review).',
      'Click "Generate Description".',
      'Copy the structured description text.'
    ],
    features: [
      'Interactive timestamp builder (00:00 Intro, 01:20 Step 1...)',
      'Social links, equipment gear list, and affiliate disclaimer sections',
      'Keyword-rich summary block for YouTube SEO ranking',
      'Instant copy'
    ],
    faq: [
      {
        question: 'Do timestamps create video chapters automatically?',
        answer: 'Yes, starting with "00:00 Intro" and at least 3 timestamps will automatically generate clickable chapters on YouTube.'
      }
    ],
    relatedToolSlugs: ['youtube-title-generator', 'youtube-tag-generator', 'social-media-character-counter']
  },
  {
    id: 'youtube-tag-generator',
    name: 'YouTube Video Tag Generator',
    slug: 'youtube-tag-generator',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Generate comma-separated video tags for YouTube video uploads with real-time 500-character limit tracking.',
    shortDescription: 'Generate YouTube video tags with limit counter.',
    iconName: 'Tag',
    keywords: ['youtube tag generator', 'youtube tags maker', 'video tags generator', 'youtube seo tags', 'comma separated tags'],
    inputType: 'form',
    outputType: 'text',
    processingMethod: 'client-browser',
    seoTitle: 'YouTube Tag Generator Online - 500 Character Limit Tracker | ToolsMania',
    seoDescription: 'Generate relevant YouTube video tags with instant 500-character limit tracking and comma-separated copy button.',
    howToUse: [
      'Enter your video topic or keywords.',
      'Review generated broad, specific, and misspelling tags.',
      'Check the 500-character gauge.',
      'Click "Copy Comma-Separated Tags" and paste directly into YouTube Studio.'
    ],
    features: [
      'Formats tags with commas for 1-click paste into YouTube Studio',
      'Real-time 500-character limit counter with warning',
      'Generates broad, specific, and question tags',
      'Easy add/remove tag chips'
    ],
    faq: [
      {
        question: 'What is the character limit for YouTube video tags?',
        answer: 'YouTube allows up to 500 characters in the video tags field.'
      }
    ],
    relatedToolSlugs: ['youtube-title-generator', 'hashtag-generator', 'youtube-description-generator']
  },
  {
    id: 'social-media-character-counter',
    name: 'Social Media Multi-Platform Character Counter',
    slug: 'social-media-character-counter',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Real-time multi-platform character counter checking Twitter/X (280), LinkedIn (3,000), Instagram (2,200), TikTok (2,200), and Pinterest (500).',
    shortDescription: 'Live character counter for 6+ social networks.',
    iconName: 'CheckCircle',
    keywords: ['social media character counter', 'twitter character counter', 'linkedin post character limit', 'instagram caption length', 'tiktok character limit'],
    inputType: 'text',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    isPopular: true,
    seoTitle: 'Social Media Character Counter - Twitter, LinkedIn, IG | ToolsMania',
    seoDescription: 'Check post lengths across Twitter/X (280), LinkedIn (3,000), Instagram (2,200), TikTok (2,200), and YouTube (100) all in real time.',
    howToUse: [
      'Type or paste your post content.',
      'Review live visual progress bars for Twitter, LinkedIn, Instagram, TikTok, Threads, and Pinterest.',
      'Instantly see if your text exceeds any platform limit.'
    ],
    features: [
      'Simultaneous live gauges for 6 major social networks',
      'Shows remaining characters and percentage of limit used',
      'Highlights truncation thresholds (e.g., Twitter 280 chars, Instagram "See more" at 125 chars)',
      'One-click copy'
    ],
    faq: [
      {
        question: 'When does Instagram cut off captions with "more"?',
        answer: 'Instagram shows only the first 125 characters in the main feed before hiding the rest behind "... more".'
      }
    ],
    relatedToolSlugs: ['character-counter', 'social-media-post-formatter', 'instagram-caption-generator']
  },
  {
    id: 'social-media-post-formatter',
    name: 'Social Media Unicode Post Formatter',
    slug: 'social-media-post-formatter',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Transform regular text into Bold Unicode, Italic Unicode, Script, Monospace, Double-Struck, and Gothic fonts for Twitter, LinkedIn & IG.',
    shortDescription: 'Format Bold, Italic & Aesthetic text for social.',
    iconName: 'Type',
    keywords: ['social media post formatter', 'unicode font generator', 'bold text for linkedin', 'italic text for twitter', 'fancy font generator'],
    inputType: 'text',
    outputType: 'text',
    processingMethod: 'client-browser',
    isPopular: true,
    seoTitle: 'Social Media Unicode Post Formatter - Bold & Italic Text | ToolsMania',
    seoDescription: 'Convert plain text into Bold (𝗕𝗼𝗹𝗱), Italic (𝘐𝘵𝘢𝘭𝘪𝘤), Script (𝒮𝒸𝓇𝒾𝓅𝓉), and Monospace (𝙼𝚘𝚗𝚘) Unicode for LinkedIn, Twitter & Instagram.',
    howToUse: [
      'Type or paste text into the input box.',
      'Select your preferred Unicode font style (Bold Sans, Bold Serif, Italic, Script, Monospace, Strikethrough, Small Caps).',
      'Click "Copy" on any style to paste into your social media feed.'
    ],
    features: [
      '12+ Unicode text styling variations that work on LinkedIn, Twitter, Instagram, and Facebook',
      'Instant real-time transformation',
      '1-click copy buttons for each font variation',
      'No app or extension installation needed'
    ],
    faq: [
      {
        question: 'Will Bold Unicode text display properly on all phones?',
        answer: 'Yes! Unicode characters are universal and render across iOS, Android, macOS, and Windows.'
      }
    ],
    relatedToolSlugs: ['instagram-bio-generator', 'social-media-character-counter', 'case-converter']
  },
  {
    id: 'social-media-image-resizer',
    name: 'Social Media Image Dimension Resizer',
    slug: 'social-media-image-resizer',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Resize images with 1 click to exact social dimensions: IG Square (1080x1080), IG Story (1080x1920), Twitter Header (1500x500), LinkedIn Banner (1584x396), and YouTube Thumbnail (1280x720).',
    shortDescription: 'One-click image resizer for all social platforms.',
    iconName: 'Image',
    keywords: ['social media image resizer', 'instagram post size', 'twitter header size', 'linkedin banner resizer', 'youtube thumbnail size'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.jpg', '.jpeg', '.png', '.webp'],
    isPopular: true,
    seoTitle: 'Social Media Image Resizer - One-Click Preset Dimensions | ToolsMania',
    seoDescription: 'Resize photos for Instagram, Twitter/X, LinkedIn, Facebook, and YouTube thumbnails. Exact 2026 platform dimension presets.',
    howToUse: [
      'Upload your image.',
      'Select target platform preset (e.g., Instagram Post 1080x1080, Story 1080x1920, Twitter Header 1500x500, YouTube Thumbnail 1280x720).',
      'Choose fit mode (Cover / Crop to Fit, or Contain with background fill).',
      'Click "Download Resized Asset".'
    ],
    features: [
      'Includes up-to-date 2026 dimension presets for 7 major platforms',
      'Smart Fit Modes (Center Crop or Letterbox with blurred background)',
      'High-resolution canvas rendering',
      'Fast client-side export'
    ],
    faq: [
      {
        question: 'What is the best size for YouTube thumbnails?',
        answer: '1280 x 720 pixels (16:9 ratio) with a minimum width of 640 pixels.'
      }
    ],
    relatedToolSlugs: ['image-resizer', 'image-cropper', 'image-compressor']
  },
  {
    id: 'linkedin-post-generator',
    name: 'LinkedIn Post Creator & Hook Builder',
    slug: 'linkedin-post-generator',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Craft high-converting LinkedIn thought leadership posts structured with magnetic hooks, story body, bullet lessons, and engagement questions.',
    shortDescription: 'Craft viral LinkedIn thought leadership posts.',
    iconName: 'Linkedin',
    keywords: ['linkedin post generator', 'linkedin hook generator', 'thought leadership template', 'viral linkedin post', 'b2b social copy'],
    inputType: 'form',
    outputType: 'text',
    processingMethod: 'client-browser',
    isPopular: true,
    seoTitle: 'LinkedIn Post Creator & Hook Builder Online | ToolsMania',
    seoDescription: 'Generate viral LinkedIn post templates with scroll-stopping hooks, line-by-line pacing, and engagement questions.',
    howToUse: [
      'Enter your Key Insight / Lesson, Story Context, and Target Audience.',
      'Select a post framework (Framework Breakdown, Contrarian Take, Personal Failure to Success, Resource List, Step-by-Step Guide).',
      'Review generated post with optimized spacing.',
      'Copy your post ready for LinkedIn.'
    ],
    features: [
      '5 proven viral LinkedIn post frameworks',
      'Paced 1-2 sentence line breaks for mobile readability',
      'Includes conversation starter questions to drive comments',
      'One-click instant copy'
    ],
    faq: [
      {
        question: 'Why is line spacing important on LinkedIn?',
        answer: 'Short 1-2 line paragraphs increase dwell time and readability on the LinkedIn mobile app, boosting post reach.'
      }
    ],
    relatedToolSlugs: ['social-media-post-formatter', 'social-media-hook-generator', 'social-media-character-counter']
  },
  {
    id: 'social-media-hook-generator',
    name: 'Social Media Viral Hook Generator',
    slug: 'social-media-hook-generator',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Generate 50+ scroll-stopping opening hooks categorized by curiosity, negative bias, authority, and contrarian patterns for Reels, TikToks, and Threads.',
    shortDescription: 'Generate 50+ viral opening hooks.',
    iconName: 'Zap',
    keywords: ['social media hook generator', 'viral hooks tiktok', 'reels opening hooks', 'threads hooks', 'scroll stopping headlines'],
    inputType: 'form',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    isNew: true,
    seoTitle: 'Social Media Viral Hook Generator - Reels, TikTok & Threads | ToolsMania',
    seoDescription: 'Generate scroll-stopping video and text hooks for TikTok, Instagram Reels, and Twitter/Threads across multiple categories.',
    howToUse: [
      'Enter your topic or industry (e.g. "Coding", "Investing", "Weight Loss", "Productivity").',
      'Select hook psychology category (Curiosity Gap, High Stakes, Secret/Mistake, Contrarian, Time-Saving).',
      'Browse through 20+ customized hook variations.',
      'Click to copy any hook.'
    ],
    features: [
      'Psychology-backed opening hook formulas',
      'Categorized by video opener (0-3 seconds) and text post opener',
      'Customized with your specific topic',
      'One-click copy for every hook'
    ],
    faq: [
      {
        question: 'What makes a video hook successful?',
        answer: 'A strong hook creates an open curiosity loop within the first 3 seconds, challenging assumptions or promising a high-value insight.'
      }
    ],
    relatedToolSlugs: ['linkedin-post-generator', 'instagram-caption-generator', 'youtube-title-generator']
  },
  {
    id: 'social-post-previewer',
    name: 'Social Media Post Live Previewer',
    slug: 'social-post-previewer',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Preview exactly how your text, media, and links will look in authentic Twitter/X, LinkedIn, Facebook, and Instagram feeds.',
    shortDescription: 'Preview posts across Twitter, LinkedIn, etc.',
    iconName: 'Layout',
    keywords: ['social post previewer', 'social media simulator', 'mockup social post', 'linkedin post preview', 'twitter card preview'],
    inputType: 'form',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    isPopular: true,
    isNew: true,
    seoTitle: 'Social Media Post Live Previewer Online - Multi-Platform | ToolsMania',
    seoDescription: 'Preview your posts simultaneously for Twitter/X, LinkedIn, Facebook, and Instagram. Check truncation limits and mobile rendering.',
    howToUse: [
      'Type your caption text and upload an optional image/video preview URL.',
      'Enter author profile name and handle.',
      'Switch between Twitter/X, LinkedIn, Facebook, and Instagram tabs to test layout.',
      'Export realistic high-res mockup screenshot.'
    ],
    features: [
      'Realistic light & dark mode social feed simulations',
      'Accurate character limits and "...see more" truncation detection',
      'Supports image, video, link card, and poll previews',
      'Export mockup screenshot as PNG'
    ],
    faq: [
      {
        question: 'Where does LinkedIn cut off post text with "...see more"?',
        answer: 'LinkedIn truncates text at roughly 140 characters on mobile and 210 characters on desktop (approx. 3 lines).'
      }
    ],
    relatedToolSlugs: ['social-character-counter', 'social-media-hook-generator']
  },
  {
    id: 'thread-reader-unroller',
    name: 'Thread Reader & Unroller Formatter',
    slug: 'thread-reader-unroller',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Unroll multi-tweet Twitter/X and Threads posts into a clean, distraction-free markdown or PDF reading view.',
    shortDescription: 'Format long threads into clean articles.',
    iconName: 'BookOpen',
    keywords: ['thread reader', 'twitter thread unroller', 'unroll twitter thread', 'read threads like blog post', 'thread to pdf'],
    inputType: 'text',
    outputType: 'text',
    processingMethod: 'client-browser',
    isPopular: true,
    isNew: true,
    seoTitle: 'Twitter Thread Unroller & Reader - Convert Threads to Articles | ToolsMania',
    seoDescription: 'Unroll and format Twitter/X and Threads threads into clean articles and readable markdown documents with one click.',
    howToUse: [
      'Paste numbered tweets or multiple thread paragraphs.',
      'Click "Unroll Thread".',
      'Read in distraction-free magazine mode or copy as clean Markdown / PDF.'
    ],
    features: [
      'Auto-detects thread tweet numbers (1/10, 2/10 or 1., 2.)',
      'Eliminates repetitive reply headers and noise',
      'Formats into cohesive blog-style headings and paragraphs',
      'Export to Markdown, HTML, or Plain Text'
    ],
    faq: [
      {
        question: 'Can I format threads into a draft newsletter?',
        answer: 'Yes! The clean Markdown output can be pasted directly into Substack, Beehiiv, or WordPress.'
      }
    ],
    relatedToolSlugs: ['twitter-thread-generator', 'social-character-counter']
  },
  {
    id: 'instagram-grid-splitter',
    name: 'Instagram 3x3 Grid & Panorama Splitter',
    slug: 'instagram-grid-splitter',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Split wide panoramic images and photos into seamless 3x1, 3x2, or 3x3 grid tile sequences for aesthetic Instagram feeds.',
    shortDescription: 'Split images into 3, 6, 9 grid tiles.',
    iconName: 'Grid',
    keywords: ['instagram grid splitter', 'split photo 9 squares', 'instagram banner maker', 'giant square instagram', 'carousel panorama splitter'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-browser',
    supportedFormats: ['.jpg', '.png', '.webp'],
    isPopular: true,
    isNew: true,
    seoTitle: 'Instagram Grid Splitter Online - Split Image into 3, 6, 9 Squares | ToolsMania',
    seoDescription: 'Split images into 3x1, 3x2, or 3x3 grid tiles for Instagram feed banners and swipeable carousel panoramas for free.',
    howToUse: [
      'Upload your image.',
      'Select Grid layout (3x1 Panorama, 3x2, 3x3 Giant Grid, or 3x4).',
      'Preview cropped square tiles with numbered upload order.',
      'Download all numbered tiles in a single ZIP file.'
    ],
    features: [
      'Grid presets: 3x1 (Swipeable Carousel), 3x2 (6 posts), 3x3 (9 posts giant banner)',
      'Numbered posting order guide (Post #9 first, #1 last for correct profile grid alignment)',
      'High-resolution 1080x1080px lossless tile generation',
      'Client-side instant zip download'
    ],
    faq: [
      {
        question: 'In what order should I upload the 9 grid photos?',
        answer: 'Upload tile #9 first, then #8, down to tile #1 so the grid displays in the correct order on your Instagram profile.'
      }
    ],
    relatedToolSlugs: ['social-image-cropper', 'image-resizer']
  },
  {
    id: 'social-image-cropper',
    name: 'Social Media Image Dimensions Cropper',
    slug: 'social-image-cropper',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Crop and scale graphics to exact dimensions for Instagram (1080x1350), YouTube banners (2560x1440), LinkedIn (1200x627), and Twitter.',
    shortDescription: 'Crop images to exact dimensions for all platforms.',
    iconName: 'Crop',
    keywords: ['social image cropper', 'social media image size', 'instagram portrait cropper 4 5', 'youtube banner cropper', 'linkedin cover resizer'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-browser',
    supportedFormats: ['.jpg', '.png', '.webp'],
    isPopular: true,
    isNew: true,
    seoTitle: 'Social Media Image Cropper & Resizer Online | ToolsMania',
    seoDescription: 'Crop photos to pixel-perfect aspect ratios for Instagram Stories, Reels covers, YouTube headers, Twitter banners, and LinkedIn.',
    howToUse: [
      'Upload your photo or graphic.',
      'Select platform preset (e.g. IG Portrait 4:5, IG Story 9:16, YouTube Banner, Twitter Header).',
      'Drag and position the interactive crop box.',
      'Download your cropped image.'
    ],
    features: [
      '40+ platform presets (Instagram, TikTok, YouTube, LinkedIn, X, Facebook, Pinterest)',
      'Visual Safe Zones guides (e.g. YouTube banner mobile vs desktop viewing areas)',
      'Lossless client-side canvas crop',
      'Supports JPG, PNG, and WebP exports'
    ],
    faq: [
      {
        question: 'What is the best aspect ratio for Instagram feed photos?',
        answer: 'Portrait 4:5 (1080 x 1350 px) is recommended because it occupies the maximum vertical screen space on mobile phones.'
      }
    ],
    relatedToolSlugs: ['instagram-grid-splitter', 'image-cropper']
  },
  {
    id: 'youtube-tag-extractor',
    name: 'YouTube Tag & Keyword Extractor',
    slug: 'youtube-tag-extractor',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Extract hidden SEO tags, search keywords, category metadata, and thumbnail assets from YouTube video URLs.',
    shortDescription: 'Extract tags and keywords from video URLs.',
    iconName: 'Tag',
    keywords: ['youtube tag extractor', 'extract tags from youtube video', 'see youtube tags', 'youtube seo keywords', 'video tag finder'],
    inputType: 'form',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    isPopular: true,
    isNew: true,
    seoTitle: 'YouTube Tag Extractor Online - View Video SEO Tags Free | ToolsMania',
    seoDescription: 'Extract tags, keywords, category, and HD thumbnails from any YouTube video URL. Copy tags in comma-separated list.',
    howToUse: [
      'Paste any YouTube video link (e.g. https://www.youtube.com/watch?v=...).',
      'Click "Extract Tags".',
      'View all tags with ranking potential and one-click copy to clipboard.'
    ],
    features: [
      'Extracts hidden tags from YouTube video HTML meta tags',
      'Full-resolution HD thumbnail preview and download links',
      'One-click copy all tags as comma-separated list',
      'Instant client-side extraction'
    ],
    faq: [
      {
        question: 'Are YouTube tags still important for ranking?',
        answer: 'Tags help YouTube algorithms understand video context, misspelled queries, and related content grouping.'
      }
    ],
    relatedToolSlugs: ['youtube-title-generator', 'social-hashtag-generator']
  },
  {
    id: 'social-poll-creator',
    name: 'Social Media Poll & Quiz Creator',
    slug: 'social-poll-creator',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Generate high-engagement debate questions, 2-option vs 4-option polls, and interactive quiz templates for Twitter/X and LinkedIn.',
    shortDescription: 'Generate engaging poll questions and options.',
    iconName: 'HelpCircle',
    keywords: ['social poll creator', 'linkedin poll generator', 'twitter poll maker', 'interactive poll questions', 'social quiz generator'],
    inputType: 'form',
    outputType: 'text',
    processingMethod: 'client-browser',
    isNew: true,
    seoTitle: 'Social Media Poll Creator - Twitter & LinkedIn Polls | ToolsMania',
    seoDescription: 'Create engaging poll questions with options tailored for LinkedIn, Twitter/X, and Instagram Stories. Boost engagement.',
    howToUse: [
      'Enter your industry or niche topic.',
      'Select poll tone (Controversial/Debate, Industry Feedback, Knowledge Quiz, Product Decision).',
      'Browse 10+ custom poll templates with 2-4 balanced options.',
      'Copy poll text and options directly to your social network.'
    ],
    features: [
      'Poll formulas optimized for LinkedIn algorithm reach and Twitter debates',
      'Character-limit verified option lengths (e.g. Twitter 25 char limit per option)',
      'Includes engaging introductory post caption and follow-up question',
      'One-click copy'
    ],
    faq: [
      {
        question: 'Why do polls get high reach on LinkedIn?',
        answer: 'Voting counts as a high-intent engagement signal, causing LinkedIn\'s algorithm to distribute poll posts broadly in feed.'
      }
    ],
    relatedToolSlugs: ['social-media-hook-generator', 'linkedin-post-generator']
  },
  {
    id: 'viral-tweet-analyzer',
    name: 'Viral Tweet & Post Analyzer',
    slug: 'viral-tweet-analyzer',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Analyze social post copy for viral hook strength, readability score, line break pacing, character density, and CTA friction.',
    shortDescription: 'Score engagement potential and hook strength.',
    iconName: 'Activity',
    keywords: ['viral tweet analyzer', 'social post grader', 'tweet engagement score', 'linkedin post optimizer', 'viral score calculator'],
    inputType: 'text',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    isPopular: true,
    isNew: true,
    seoTitle: 'Viral Post Analyzer - Score Tweets & LinkedIn Posts | ToolsMania',
    seoDescription: 'Grade your tweets and LinkedIn posts with an instant Viral Potential Score (0-100). Analyzes opening hook, whitespace, and CTA.',
    howToUse: [
      'Paste your draft Tweet, Thread, or LinkedIn post.',
      'Click "Analyze Post".',
      'View Viral Score, Readability level, Hook rating, and actionable improvements.'
    ],
    features: [
      '0-100 Virality Potential Score based on top creator metrics',
      'Opening Hook clarity and curiosity loop evaluation',
      'Whitespace & line break pacing audit for mobile scanning',
      'Call-to-Action (CTA) friction check'
    ],
    faq: [
      {
        question: 'What is the optimal spacing for social posts?',
        answer: 'Short paragraphs of 1–2 sentences with empty line breaks between them increase mobile reading completion by over 40%.'
      }
    ],
    relatedToolSlugs: ['social-media-hook-generator', 'social-character-counter']
  },
  {
    id: 'social-profile-audit',
    name: 'Social Profile Bio & Header Auditor',
    slug: 'social-profile-audit',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Audit your Twitter/X, Instagram, and LinkedIn profile bio for clarity, keyword positioning, credibility proof, and CTA link urgency.',
    shortDescription: 'Review bio length, keywords, and CTA links.',
    iconName: 'User',
    keywords: ['social profile audit', 'bio optimizer', 'instagram bio checker', 'twitter bio analyzer', 'linkedin headline auditor'],
    inputType: 'form',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    isNew: true,
    seoTitle: 'Social Profile Bio Auditor - Instagram, Twitter & LinkedIn | ToolsMania',
    seoDescription: 'Score your social media bio and headline for clarity, social proof, target keywords, and conversion-focused call-to-actions.',
    howToUse: [
      'Select platform (Twitter/X, Instagram, LinkedIn Headline).',
      'Paste your current bio text and target audience.',
      'View Profile Grade, character countdown, missing elements, and 3 rewritten bio recommendations.'
    ],
    features: [
      'Character limit validation (Twitter 160, IG 150, LinkedIn Headline 220)',
      'Identifies the 4 pillars: Who you help, How you do it, Proof/Credibility, Next step CTA',
      'Keyword indexing optimization for in-app search engines',
      'Generates 3 optimized bio alternative variations'
    ],
    faq: [
      {
        question: 'What should every bio contain?',
        answer: 'A strong bio clearly states: 1) Who you help, 2) What transformation you deliver, 3) Proof/Authority, 4) A clear link call-to-action.'
      }
    ],
    relatedToolSlugs: ['social-post-previewer', 'instagram-caption-generator']
  },
  {
    id: 'comment-giveaway-picker',
    name: 'Social Media Giveaway & Winner Picker',
    slug: 'comment-giveaway-picker',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Pick provably fair random winners from lists of social media comments, handles, and giveaway entrants with anti-duplicate rules.',
    shortDescription: 'Pick random comment winners fairly.',
    iconName: 'Gift',
    keywords: ['comment giveaway picker', 'random comment picker', 'instagram giveaway picker', 'pick winner online', 'giveaway selector'],
    inputType: 'form',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    isPopular: true,
    isNew: true,
    seoTitle: 'Random Comment & Giveaway Winner Picker Online | ToolsMania',
    seoDescription: 'Pick provably fair giveaway winners from Instagram, Twitter, and YouTube comment lists. Filter duplicates and set winner count.',
    howToUse: [
      'Paste the list of usernames or comments (one per line).',
      'Select number of winners (e.g. 1, 3, 5) and substitute backup winners.',
      'Toggle "Filter Duplicate Users" and "Require minimum characters".',
      'Click "Pick Random Winner!" with celebration animation.'
    ],
    features: [
      'Cryptographically secure random selection algorithm',
      'Automatic duplicate entrant removal',
      'Select multiple winners and backup runners-up',
      'Celebratory confetti animation and shareable certificate of proof'
    ],
    faq: [
      {
        question: 'Is the winner selection completely random?',
        answer: 'Yes, it uses the browser\'s crypto.getRandomValues API for true cryptographic fairness.'
      }
    ],
    relatedToolSlugs: ['social-poll-creator', 'social-post-previewer']
  },
  {
    id: 'reels-script-generator',
    name: 'Reels & Shorts 60-Second Script Generator',
    slug: 'reels-script-generator',
    category: 'social-media-tools',
    categoryName: 'Social Media Tools',
    description: 'Generate structured 30-60 second short-form video scripts with 3-second visual hooks, pacing cues, retention bridges, and clear CTAs.',
    shortDescription: 'Generate 3-part structured video scripts.',
    iconName: 'Video',
    keywords: ['reels script generator', 'tiktok script writer', 'shorts video script', 'short form video script generator', 'viral reels template'],
    inputType: 'form',
    outputType: 'text',
    processingMethod: 'client-browser',
    isPopular: true,
    isNew: true,
    seoTitle: 'Reels & TikTok 60s Script Generator Online | ToolsMania',
    seoDescription: 'Create engaging short-form video scripts for TikTok, Instagram Reels, and YouTube Shorts. Includes on-screen text and B-roll cues.',
    howToUse: [
      'Enter your video topic or takeaway.',
      'Select video style (Educational/Tutorial, Storytime, Myth Buster, Listicle/Rankings, Product Showcase).',
      'Set target duration (30 seconds vs 60 seconds).',
      'Copy complete timestamped script with voiceover and visual B-roll directions.'
    ],
    features: [
      '3-Part Structure: 0-3s Hook, 3-45s Retention Body, 45-60s Call-To-Action',
      'Includes on-screen text caption suggestions and B-roll visual cues',
      'Word count calibrated to natural speaking speeds (130-150 words/minute)',
      'One-click script copy'
    ],
    faq: [
      {
        question: 'How many words is a 60-second video script?',
        answer: 'A comfortable 60-second spoken script is between 130 and 150 words.'
      }
    ],
    relatedToolSlugs: ['social-media-hook-generator', 'youtube-title-generator']
  }
];
