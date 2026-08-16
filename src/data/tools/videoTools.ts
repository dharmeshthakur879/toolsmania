import { ToolDefinition } from '../../types/tools';

export const VIDEO_TOOLS: ToolDefinition[] = [
  {
    id: 'video-compressor',
    name: 'Video Compressor',
    slug: 'video-compressor',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Compress MP4, WebM, and MOV videos by adjusting video bitrate and resolution directly in your browser with real size reduction metrics.',
    shortDescription: 'Reduce video file size with bitrate control.',
    iconName: 'Minimize2',
    keywords: ['video compressor', 'compress video', 'reduce video size', 'shrink mp4', 'make video smaller', 'discord video compressor'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov', '.ogg', '.mkv'],
    isPopular: true,
    seoTitle: 'Video Compressor Online - Reduce Video Size Free | ToolsMania',
    seoDescription: 'Compress MP4, WebM, and MOV videos online. Reduce video weight for Discord, email, and social media with client-side privacy.',
    howToUse: [
      'Upload your video file.',
      'Select compression level (Maximum Compression, Balanced, or Custom Bitrate).',
      'Optionally downscale resolution to 720p or 480p for extra savings.',
      'Click "Execute Video Compressor" to process, then download your compressed video.'
    ],
    features: [
      'Configurable bitrate (300 kbps to 4000 kbps)',
      'Exact side-by-side file size savings comparison',
      'Maintains audio clarity with stereo sync',
      '100% private in-browser transcoding'
    ],
    faq: [
      {
        question: 'Are my videos uploaded to a server?',
        answer: 'No! Processing runs locally inside your browser using HTML5 Media APIs and canvas encoding.'
      },
      {
        question: 'How much can I reduce my video size?',
        answer: 'You can typically achieve 40% to 80% file size reduction depending on your selected bitrate and resolution.'
      }
    ],
    relatedToolSlugs: ['video-converter', 'video-resizer', 'video-trimmer']
  },
  {
    id: 'video-converter',
    name: 'Video Format Converter',
    slug: 'video-converter',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Convert video files between WebM, MP4, and standard video containers with high audio and visual synchronization.',
    shortDescription: 'Convert video formats smoothly.',
    iconName: 'RefreshCw',
    keywords: ['video converter', 'convert mp4 to webm', 'webm to mp4', 'convert video format', 'mov to mp4'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov', '.ogg', '.avi', '.mkv'],
    isPopular: true,
    seoTitle: 'Video Format Converter Online - Fast & Free | ToolsMania',
    seoDescription: 'Convert video files to WebM or MP4 format directly in your browser. Free, no watermark, and secure.',
    howToUse: [
      'Upload the video you want to convert.',
      'Choose target format (WebM or MP4 container).',
      'Click "Execute Video Format Converter".',
      'Download your converted video.'
    ],
    features: [
      'Universal browser playback compatibility',
      'Maintains original audio synchronization',
      'Clean WebM/VP8/VP9 and MP4 H.264 rendering',
      'No watermarks or artificial limits'
    ],
    faq: [
      {
        question: 'Which format is best for web sharing?',
        answer: 'WebM offers incredible compression for web browsers, while MP4 offers maximum compatibility with older devices.'
      }
    ],
    relatedToolSlugs: ['video-compressor', 'extract-audio-from-video', 'video-to-gif']
  },
  {
    id: 'video-trimmer',
    name: 'Video Trimmer & Cutter',
    slug: 'video-trimmer',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Cut and trim video clips to exact start and end timestamps with visual scrub controls and real-time live preview.',
    shortDescription: 'Trim and cut video clips with precision.',
    iconName: 'Scissors',
    keywords: ['video trimmer', 'cut video', 'shorten video', 'trim mp4', 'clip video online', 'video cutter'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov', '.ogg'],
    isPopular: true,
    seoTitle: 'Video Trimmer Online - Cut & Shorten Video Clips | ToolsMania',
    seoDescription: 'Trim unwanted parts from videos online with precision slider and timestamp inputs.',
    howToUse: [
      'Upload your video.',
      'Drag the start and end sliders or type exact time codes (e.g. 00:05 to 00:30).',
      'Click "Execute Video Trimmer & Cutter" to extract the selected clip.',
      'Download the trimmed video.'
    ],
    features: [
      'Interactive dual-handle range slider with millisecond precision',
      'Live video preview of selected time window',
      'Instant client-side extraction',
      'Preserves original audio tracks'
    ],
    faq: [
      {
        question: 'Can I preview just the trimmed section before downloading?',
        answer: 'Yes, you can scrub through and preview the exact start and end points in the video player.'
      }
    ],
    relatedToolSlugs: ['video-compressor', 'video-cropper', 'video-frame-extractor']
  },
  {
    id: 'video-merger',
    name: 'Video Merger & Joiner',
    slug: 'video-merger',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Combine and stitch multiple video clips sequentially into a single continuous video with smooth transitions.',
    shortDescription: 'Merge and combine multiple video clips.',
    iconName: 'Layers',
    keywords: ['video merger', 'join videos', 'combine video clips', 'stitch videos together', 'merge mp4'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov'],
    isPopular: true,
    isNew: true,
    seoTitle: 'Video Merger Online - Combine & Join Video Clips | ToolsMania',
    seoDescription: 'Merge multiple video files into one seamless video. Reorder clips and export directly in your browser.',
    howToUse: [
      'Upload 2 or more video clips.',
      'Reorder clips using the Up/Down buttons.',
      'Click "Execute Video Merger & Joiner".',
      'Download your merged video file.'
    ],
    features: [
      'Multi-file queue with reordering controls',
      'Automatic frame dimension matching',
      'Sequential audio stream blending',
      'Zero server upload requirement'
    ],
    faq: [
      {
        question: 'Can I merge videos with different resolutions?',
        answer: 'Yes! The merger automatically fits all clips into a unified canvas standard resolution.'
      }
    ],
    relatedToolSlugs: ['video-trimmer', 'video-splitter', 'video-converter']
  },
  {
    id: 'video-splitter',
    name: 'Video Splitter & Segmenter',
    slug: 'video-splitter',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Split long videos into equal-length story clips (15s for Instagram Stories, 30s for WhatsApp/TikTok) and download bundled in a ZIP.',
    shortDescription: 'Split video into equal length clips in a ZIP.',
    iconName: 'Scissors',
    keywords: ['video splitter', 'split video for whatsapp status', 'instagram story splitter', 'cut video into parts'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov'],
    isNew: true,
    seoTitle: 'Video Splitter Online - Split Video for Stories & Status | ToolsMania',
    seoDescription: 'Split long video files into 15-second or 30-second clips for social media stories and download in a ZIP archive.',
    howToUse: [
      'Upload your video file.',
      'Select segment length preset (15s Stories, 30s WhatsApp, 60s Shorts, or Custom).',
      'Click "Execute Video Splitter".',
      'Download the ZIP archive containing all video segments.'
    ],
    features: [
      'Presets tailored for WhatsApp Status, IG Stories, and TikTok',
      'Accurate time-slice chunking',
      'Bundled into a single fast ZIP archive',
      'Maintains audio sync across all segments'
    ],
    faq: [
      {
        question: 'How are the split video files named in the ZIP?',
        answer: 'They are cleanly formatted as segment_01_0.0s-15.0s.webm, segment_02_15.0s-30.0s.webm, etc.'
      }
    ],
    relatedToolSlugs: ['video-trimmer', 'video-merger', 'video-compressor']
  },
  {
    id: 'video-cropper',
    name: 'Video Aspect Cropper',
    slug: 'video-cropper',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Crop video dimensions into popular social ratios (1:1 Square, 9:16 Vertical Reels/Shorts/TikTok, 16:9 Landscape, 4:5 Portrait).',
    shortDescription: 'Crop video to 1:1, 9:16, 16:9, or 4:5 ratios.',
    iconName: 'Crop',
    keywords: ['video cropper', 'crop video aspect ratio', 'convert video to 9:16', 'make video square 1:1', 'tiktok video cropper'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov', '.ogg'],
    seoTitle: 'Video Cropper Online - Crop Aspect Ratio Free | ToolsMania',
    seoDescription: 'Crop video dimensions for Instagram, TikTok, YouTube Shorts, and Reels with live visual framing.',
    howToUse: [
      'Upload your video.',
      'Select aspect ratio preset (1:1 Square, 9:16 Vertical, 16:9 Landscape, 4:5 Portrait).',
      'Select horizontal/vertical alignment (Center, Left, Right).',
      'Click "Execute Video Aspect Cropper" and download.'
    ],
    features: [
      'Presets tailored for TikTok, IG Reels, Shorts, and Feed posts',
      'Canvas video stream recorder pipeline',
      'Maintains crisp audio track',
      'No watermarks'
    ],
    faq: [
      {
        question: 'Will cropping video retain audio?',
        answer: 'Yes! The audio track is captured through Web Audio and re-multiplexed into the cropped video.'
      }
    ],
    relatedToolSlugs: ['video-resizer', 'video-trimmer', 'video-aspect-ratio-converter']
  },
  {
    id: 'video-resizer',
    name: 'Video Resizer & Scaler',
    slug: 'video-resizer',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Scale video resolution down to 1080p, 720p, 480p, or 360p to meet upload limits and reduce bandwidth usage.',
    shortDescription: 'Resize video resolution (1080p, 720p, 480p).',
    iconName: 'Maximize2',
    keywords: ['video resizer', 'scale video', 'downscale 4k to 1080p', 'change video resolution', 'resize video dimensions'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov', '.ogg'],
    seoTitle: 'Video Resizer Online - Change Resolution Free | ToolsMania',
    seoDescription: 'Resize video resolution to 1080p, 720p, 480p, or 360p. Fast browser-based scaling.',
    howToUse: [
      'Upload your video.',
      'Select target resolution preset (1080p Full HD, 720p HD, 480p SD, 360p).',
      'Click "Execute Video Resizer & Scaler".',
      'Download your scaled video.'
    ],
    features: [
      'Standard high-definition and standard-definition presets',
      'Proportional scaling to prevent stretching',
      'High frame rate preservation',
      'Local canvas stream transcoding'
    ],
    faq: [
      {
        question: 'Will downscaling from 4K to 1080p speed up playback?',
        answer: 'Yes, 1080p uses much less CPU and memory on mobile and embedded players.'
      }
    ],
    relatedToolSlugs: ['video-compressor', 'video-cropper', 'video-converter']
  },
  {
    id: 'video-rotator',
    name: 'Video Rotator & Flipper',
    slug: 'video-rotator',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Rotate sideways or upside-down videos by 90°, 180°, 270° or flip horizontally/vertically with real video transcoding.',
    shortDescription: 'Rotate 90°, 180°, 270° or flip video.',
    iconName: 'RefreshCw',
    keywords: ['video rotator', 'rotate video 90 degrees', 'flip video horizontally', 'fix sideways video', 'mirror video'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov'],
    isNew: true,
    seoTitle: 'Video Rotator Online - Rotate 90° 180° 270° & Flip | ToolsMania',
    seoDescription: 'Rotate and flip video files online. Fix orientation issues for mobile videos with in-browser transcoding.',
    howToUse: [
      'Upload your video file.',
      'Choose rotation angle (90° CW, 180°, 270° CCW) or Flip (Horizontal / Vertical).',
      'Preview rotated orientation in the video player.',
      'Click "Execute Video Rotator" and download.'
    ],
    features: [
      '90° Clockwise, 180° Inversion, and 270° Counter-Clockwise rotations',
      'Horizontal mirror and vertical flip modes',
      'Proper width/height dimension swapping',
      'Lossless audio preservation'
    ],
    faq: [
      {
        question: 'Does rotating swap width and height?',
        answer: 'Yes! For 90° and 270° rotations, portrait and landscape dimensions are correctly swapped.'
      }
    ],
    relatedToolSlugs: ['video-cropper', 'video-resizer', 'video-converter']
  },
  {
    id: 'video-speed-changer',
    name: 'Video Speed Changer',
    slug: 'video-speed-changer',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Speed up (2x, 4x timelapse/hyperlapse) or slow down (0.25x, 0.5x slow-motion) video playback smoothly.',
    shortDescription: 'Speed up or slow down video playback.',
    iconName: 'FastForward',
    keywords: ['video speed changer', 'speed up video', 'slow motion video', 'timelapse maker', 'change video speed online'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov'],
    isPopular: true,
    isNew: true,
    seoTitle: 'Video Speed Changer Online - Slow Motion & Fast Forward | ToolsMania',
    seoDescription: 'Change video speed online from 0.25x to 4x. Create slow-motion clips or fast timelapse videos directly in your browser.',
    howToUse: [
      'Upload your video file.',
      'Select speed multiplier (0.25x, 0.5x, 0.75x, 1.25x, 1.5x, 2x, 4x).',
      'Preview playback at new speed.',
      'Export and download the modified video.'
    ],
    features: [
      'Multi-speed options from 0.25x to 4x',
      'Audio pitch correction support',
      'Real-time preview player',
      'Client-side hardware acceleration'
    ],
    faq: [
      {
        question: 'Does the audio speed up/slow down along with the video?',
        answer: 'Yes, audio timing is synchronized with the new video frame rate.'
      }
    ],
    relatedToolSlugs: ['video-trimmer', 'video-compressor', 'video-reverse']
  },
  {
    id: 'video-reverse',
    name: 'Video Reverser & Rewind Effect',
    slug: 'video-reverse',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Reverse video playback to create boomerang rewind effects with backward frame rendering and reversed audio tracks.',
    shortDescription: 'Play and export video backwards.',
    iconName: 'RefreshCw',
    keywords: ['video reverse', 'reverse video online', 'backward video maker', 'rewind video effect', 'reverse mp4'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov'],
    isNew: true,
    seoTitle: 'Video Reverser Online - Rewind Video Backwards Free | ToolsMania',
    seoDescription: 'Reverse any video clip backwards online. Create fun magic rewind tricks and boomerang loops directly in your browser.',
    howToUse: [
      'Upload a short video clip (1 to 15 seconds recommended).',
      'Select whether to reverse audio or mute sound.',
      'Click "Execute Video Reverser".',
      'Download your reversed video.'
    ],
    features: [
      'Frame-by-frame backwards timeline synthesis',
      'Web Audio PCM channel reversal',
      'Great for magic tricks and social media loops',
      '100% private in-browser rendering'
    ],
    faq: [
      {
        question: 'What is the recommended video length for reversing?',
        answer: 'Clips under 20 seconds work fastest and smoothest in memory.'
      }
    ],
    relatedToolSlugs: ['video-speed-changer', 'video-to-gif', 'video-trimmer']
  },
  {
    id: 'video-watermark',
    name: 'Video Watermark & Logo Overlay',
    slug: 'video-watermark',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Burn text copyright watermarks or PNG image logos onto video frames with customizable position, opacity, font size, and background padding.',
    shortDescription: 'Add text watermark or logo to video.',
    iconName: 'Shield',
    keywords: ['video watermark', 'add logo to video', 'copyright video watermark', 'brand video overlay', 'text watermark video'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov'],
    isNew: true,
    seoTitle: 'Video Watermark Online - Add Text & Logo Overlays | ToolsMania',
    seoDescription: 'Add custom text watermarks or brand logos to your videos. Protect your content against unauthorized copying.',
    howToUse: [
      'Upload your video file.',
      'Type watermark text or upload a PNG brand logo.',
      'Choose position (Bottom-Right, Top-Right, Bottom-Left, Top-Left, Center) and opacity.',
      'Click "Execute Video Watermark" and download.'
    ],
    features: [
      'Supports text watermark and PNG image logos',
      'Corner positioning presets (Top-Left, Top-Right, Bottom-Left, Bottom-Right)',
      'Adjustable opacity (10% to 100%) and font styling',
      'Burns directly into output video stream'
    ],
    faq: [
      {
        question: 'Can I upload a transparent PNG logo?',
        answer: 'Yes! Transparent PNG logos are supported with customizable scale and opacity.'
      }
    ],
    relatedToolSlugs: ['video-subtitle-adder', 'video-thumbnail-extractor']
  },
  {
    id: 'video-fps-changer',
    name: 'Video FPS & Frame Rate Changer',
    slug: 'video-fps-changer',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Change video frame rate to 15 FPS (cinematic/vintage), 24 FPS (film), 30 FPS (standard), or 60 FPS (ultra-smooth).',
    shortDescription: 'Change video frame rate (15, 24, 30, 60 FPS).',
    iconName: 'Sliders',
    keywords: ['video fps changer', 'change video frame rate', 'convert 60fps to 30fps', 'cinematic 24fps converter', 'change video fps'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov'],
    isNew: true,
    seoTitle: 'Video FPS Changer Online - Change Frame Rate | ToolsMania',
    seoDescription: 'Change video frame rate to 24, 30, or 60 FPS online. Downscale high frame rate videos for faster rendering.',
    howToUse: [
      'Upload your video file.',
      'Select desired frame rate (15 FPS, 24 FPS Cinematic, 30 FPS Standard, 60 FPS Smooth).',
      'Click "Execute Video FPS Changer".',
      'Download your video at the new frame rate.'
    ],
    features: [
      'Precise frame cadence recording',
      'Reduces bandwidth when downscaling 60fps to 30fps',
      'Preserves original audio pitch and sync',
      'Zero server upload'
    ],
    faq: [
      {
        question: 'Does changing FPS alter video speed?',
        answer: 'No, the total video duration and playback speed remain identical while the frame sampling rate changes.'
      }
    ],
    relatedToolSlugs: ['video-compressor', 'video-resizer', 'video-speed-changer']
  },
  {
    id: 'video-to-gif',
    name: 'Video to Animated GIF',
    slug: 'video-to-gif',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Convert short video segments into true looping animated GIF (.gif) files with color quantization and custom frame rate.',
    shortDescription: 'Convert video clips into looping .gif files.',
    iconName: 'Film',
    keywords: ['video to gif', 'make gif from video', 'convert mp4 to gif', 'video gif maker', 'animated gif converter'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov', '.ogg'],
    isPopular: true,
    seoTitle: 'Video to GIF Converter Online - Free GIF Maker | ToolsMania',
    seoDescription: 'Convert short video clips into high quality looping GIFs online. Select time range, frame rate, and dimensions.',
    howToUse: [
      'Upload a short video clip.',
      'Set start/end time and desired animation FPS (10, 15, or 20 FPS).',
      'Click "Execute Video to Animated GIF".',
      'Download your looping animated .gif file.'
    ],
    features: [
      'Encodes true standard GIF89a binary files',
      'Smooth color quantization palette generation',
      'Live animation preview with looping playback',
      'Works completely in the browser'
    ],
    faq: [
      {
        question: 'What is the recommended video length for GIFs?',
        answer: 'Clips between 2 to 8 seconds provide the smoothest looping experience with lightweight file sizes.'
      }
    ],
    relatedToolSlugs: ['gif-to-video', 'video-frame-extractor', 'video-trimmer']
  },
  {
    id: 'gif-to-video',
    name: 'GIF to Video (MP4 / WebM)',
    slug: 'gif-to-video',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Convert heavy animated GIFs into lightweight, ultra-smooth MP4 / WebM video files for 90%+ bandwidth savings.',
    shortDescription: 'Convert animated GIF into MP4 video.',
    iconName: 'PlaySquare',
    keywords: ['gif to video', 'convert gif to mp4', 'gif to webm', 'reduce gif size with video'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.gif', '.webp'],
    seoTitle: 'GIF to Video Converter Online - Convert GIF to MP4 | ToolsMania',
    seoDescription: 'Convert animated GIF images into modern MP4/WebM videos. Reduce bandwidth by 90% and support hardware acceleration.',
    howToUse: [
      'Upload an animated GIF file.',
      'Select loop duration (e.g. 5s or 10s video length).',
      'Click "Execute GIF to Video".',
      'Download your high-efficiency video file.'
    ],
    features: [
      'Up to 10x smaller file size than the original GIF',
      'Hardware-accelerated video playback on all smartphones',
      'Option to set video loop duration',
      'Fast client-side transcoding'
    ],
    faq: [
      {
        question: 'Why convert GIF to MP4?',
        answer: 'GIF is a 35-year-old uncompressed format. Converting to MP4 dramatically reduces loading times on social media and websites.'
      }
    ],
    relatedToolSlugs: ['video-to-gif', 'video-compressor', 'image-converter']
  },
  {
    id: 'extract-audio-from-video',
    name: 'Extract Audio from Video (Video to Audio)',
    slug: 'extract-audio-from-video',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Extract the sound and music track from any video file and save as lossless 16-bit PCM WAV or WebM audio.',
    shortDescription: 'Extract soundtrack/audio from video.',
    iconName: 'Volume2',
    keywords: ['extract audio from video', 'video to mp3', 'rip audio from video', 'video soundtrack extractor', 'mp4 to audio', 'video to audio'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov', '.avi', '.mkv'],
    isPopular: true,
    seoTitle: 'Extract Audio from Video Online - Video to Audio Free | ToolsMania',
    seoDescription: 'Extract audio tracks from MP4, WebM, and MOV videos online. Fast in-browser audio extraction.',
    howToUse: [
      'Upload your video file.',
      'Click "Execute Extract Audio Track".',
      'Download your lossless WAV audio file.'
    ],
    features: [
      'Lossless 16-bit PCM audio extraction using Web Audio API',
      'Full sample rate preservation (44.1kHz / 48kHz stereo)',
      'Instant client-side decoding',
      'No file size restrictions'
    ],
    faq: [
      {
        question: 'Can I extract audio from long webinar or lecture videos?',
        answer: 'Yes! Audio extraction processes quickly even for lengthy recorded presentations.'
      }
    ],
    relatedToolSlugs: ['audio-to-video', 'video-converter', 'video-trimmer']
  },
  {
    id: 'audio-to-video',
    name: 'Audio to Video Generator (Visualizer)',
    slug: 'audio-to-video',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Turn MP3 and WAV audio tracks or podcasts into MP4/WebM videos with animated audio wave visualizers and album cover backgrounds.',
    shortDescription: 'Generate video from audio with visualizer.',
    iconName: 'Music',
    keywords: ['audio to video', 'convert mp3 to mp4', 'podcast video maker', 'audio visualizer video', 'music video generator'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp3', '.wav', '.m4a', '.ogg', '.aac'],
    isNew: true,
    seoTitle: 'Audio to Video Generator - Create Video from MP3 | ToolsMania',
    seoDescription: 'Convert MP3 audio tracks and podcast clips into video files with animated real-time audio visualizers.',
    howToUse: [
      'Upload your audio file (.mp3, .wav, .m4a).',
      'Select visualizer theme (Neon Blue, Purple Glow, Amber Flame) and aspect ratio (16:9 or 9:16).',
      'Click "Execute Audio to Video Generator".',
      'Download your animated video file.'
    ],
    features: [
      'Real-time frequency bar and waveform animation',
      'Synchronized Web Audio capture',
      'Social media presets (16:9 YouTube / 9:16 Reels)',
      'Fast client-side rendering'
    ],
    faq: [
      {
        question: 'Can I upload this to YouTube or Instagram?',
        answer: 'Yes! The output is a standard video file ready for YouTube, Instagram, or TikTok.'
      }
    ],
    relatedToolSlugs: ['extract-audio-from-video', 'video-audio-replacer']
  },
  {
    id: 'video-frame-extractor',
    name: 'Video Frame Extractor',
    slug: 'video-frame-extractor',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Capture high-resolution still image screenshots (PNG/JPG) at exact timestamps or batch extract sequential frames into a ZIP.',
    shortDescription: 'Capture high-res still frames from video.',
    iconName: 'Camera',
    keywords: ['video frame extractor', 'video screenshot', 'capture frame from video', 'thumbnail extractor', 'extract frames to zip'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov', '.ogg'],
    seoTitle: 'Video Frame Extractor Online - Capture Still Frames | ToolsMania',
    seoDescription: 'Capture high-resolution still photos and frames from any video at exact timestamps. Download as PNG or JPG.',
    howToUse: [
      'Upload your video.',
      'Scrub to the exact frame or use step forward/backward buttons.',
      'Click "Snap Single Frame" for instant image or "Batch Extract Frames to ZIP".',
      'Download your high-resolution frame image or ZIP.'
    ],
    features: [
      'Full native video resolution frame capture (up to 4K)',
      'Frame-by-frame forward and backward stepping',
      'Option to capture multiple sequential frames into a ZIP',
      'Lossless PNG output support'
    ],
    faq: [
      {
        question: 'Is the extracted photo the full resolution of the video?',
        answer: 'Yes, the frame is captured at the video\'s 100% native pixel dimensions.'
      }
    ],
    relatedToolSlugs: ['video-to-gif', 'video-thumbnail-extractor', 'video-contact-sheet']
  },
  {
    id: 'video-thumbnail-extractor',
    name: 'Video Thumbnail & Cover Extractor',
    slug: 'video-thumbnail-extractor',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Extract, design, and save engaging high-resolution YouTube, TikTok, and Instagram cover thumbnails from video scenes with banner overlays.',
    shortDescription: 'Generate attractive thumbnail covers.',
    iconName: 'Sparkles',
    keywords: ['video thumbnail extractor', 'youtube cover maker', 'video cover image', 'extract thumbnail from mp4'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov'],
    isNew: true,
    seoTitle: 'Video Thumbnail Extractor - Create Video Cover Images | ToolsMania',
    seoDescription: 'Capture high-res cover photos and design custom thumbnail images from video scenes with text overlays and badges.',
    howToUse: [
      'Upload your video file.',
      'Scrub to select the best still frame.',
      'Add headline banner text, subtitle, or badge tags.',
      'Download high-res thumbnail in PNG or JPG.'
    ],
    features: [
      'Full resolution frame capture (1080p / 4K)',
      'Thumbnail presets for YouTube (1280x720) and Instagram (1080x1080)',
      'Optional banner text and badge sticker overlays',
      'Instant download'
    ],
    faq: [
      {
        question: 'What is the recommended YouTube thumbnail resolution?',
        answer: '1280 x 720 pixels (16:9 aspect ratio) with a minimum width of 640 pixels.'
      }
    ],
    relatedToolSlugs: ['video-frame-extractor', 'video-contact-sheet']
  },
  {
    id: 'video-metadata-viewer',
    name: 'Video Metadata & Codec Inspector',
    slug: 'video-metadata-viewer',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Inspect exact video duration, aspect ratio, frame dimensions, audio channels, bitrate, and container specifications.',
    shortDescription: 'Inspect video dimensions, duration & codecs.',
    iconName: 'Info',
    keywords: ['video metadata viewer', 'check video resolution', 'video duration calculator', 'inspect video codec', 'video specs'],
    inputType: 'file',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov', '.ogg'],
    isNew: true,
    seoTitle: 'Video Metadata & Codec Inspector Online | ToolsMania',
    seoDescription: 'Inspect video dimensions, exact duration, frame rate, aspect ratio, audio tracks, and container specs.',
    howToUse: [
      'Upload any video file.',
      'Instantly view resolution (Width x Height), aspect ratio, duration, audio channels, and bitrate.',
      'Copy technical inspection report in JSON or Markdown.'
    ],
    features: [
      'Detailed video & audio stream diagnostics',
      'Exact duration down to the millisecond',
      'Calculates average video bitrate (kbps / Mbps)',
      '100% private in-browser analysis'
    ],
    faq: [
      {
        question: 'Are my private videos uploaded anywhere during inspection?',
        answer: 'No, all metadata is parsed locally within your web browser using HTML5 media elements.'
      }
    ],
    relatedToolSlugs: ['video-compressor', 'video-duration-calculator']
  },
  {
    id: 'video-volume-changer',
    name: 'Video Volume Changer & Booster',
    slug: 'video-volume-changer',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Increase video volume up to 300% to boost quiet audio tracks or decrease volume to balance sound levels with peak limiting.',
    shortDescription: 'Boost or adjust audio volume in video.',
    iconName: 'Volume2',
    keywords: ['video volume changer', 'boost video volume', 'increase video sound', 'make video louder online', 'video audio amplifier'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov', '.ogg'],
    isNew: true,
    seoTitle: 'Video Volume Booster Online - Increase Sound Volume | ToolsMania',
    seoDescription: 'Boost quiet video audio or adjust volume levels up to 300% online for free without quality distortion.',
    howToUse: [
      'Upload your video.',
      'Adjust volume gain slider (0% to 300%).',
      'Listen to live audio preview.',
      'Click "Execute Video Volume Booster" and download your amplified video.'
    ],
    features: [
      'Audio gain boost up to +300%',
      'Web Audio API dynamic range compression to avoid clipping',
      'Real-time audio player preview',
      'Runs completely in browser'
    ],
    faq: [
      {
        question: 'Will boosting volume cause crackling distortion?',
        answer: 'The built-in peak limiter compresses audio peaks to minimize clipping artifacts when amplified.'
      }
    ],
    relatedToolSlugs: ['mute-video', 'extract-audio-from-video']
  },
  {
    id: 'mute-video',
    name: 'Mute Video (Remove Audio)',
    slug: 'mute-video',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Strip and completely remove audio tracks from MP4, WebM, and MOV videos for silent sharing or background loops.',
    shortDescription: 'Remove audio tracks from video.',
    iconName: 'VolumeX',
    keywords: ['mute video', 'remove audio from video', 'silence video online', 'strip video sound', 'make video mute'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov'],
    isPopular: true,
    isNew: true,
    seoTitle: 'Mute Video Online - Remove Audio from Video Free | ToolsMania',
    seoDescription: 'Remove sound from any video online in seconds. Download silent MP4 videos without server uploads.',
    howToUse: [
      'Upload your video file.',
      'Click "Execute Mute Video (Remove Audio)".',
      'Download your silent video file.'
    ],
    features: [
      'Instant audio track elimination',
      'Preserves 100% original video resolution and bitrate',
      'Reduces total file size',
      'Private in-browser processing'
    ],
    faq: [
      {
        question: 'Does removing audio reduce file size?',
        answer: 'Yes! Removing the audio stream reduces the overall video file size by 10% to 30%.'
      }
    ],
    relatedToolSlugs: ['video-audio-replacer', 'video-volume-changer']
  },
  {
    id: 'video-subtitle-adder',
    name: 'Video Subtitle & Caption Adder',
    slug: 'video-subtitle-adder',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Add SRT/VTT subtitle tracks or burn styled closed captions directly onto video frames with customizable font, background box, and positioning.',
    shortDescription: 'Add custom subtitles or captions to video.',
    iconName: 'Subtitles',
    keywords: ['video subtitle adder', 'add captions to video', 'srt to mp4', 'hardcode subtitles online', 'burn subtitles video'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov', '.srt', '.vtt'],
    isPopular: true,
    isNew: true,
    seoTitle: 'Add Subtitles to Video Online - Hardcode SRT/VTT Free | ToolsMania',
    seoDescription: 'Add styled captions and subtitles to videos online. Upload SRT files or type captions with customizable fonts and backgrounds.',
    howToUse: [
      'Upload your video and optional .srt / .vtt subtitle file (or edit captions manually).',
      'Customize font size, color, background box, and vertical alignment.',
      'Click "Execute Video Subtitle Adder".',
      'Download captioned video.'
    ],
    features: [
      'SRT and WebVTT subtitle parser',
      'Customizable caption styling (Yellow/White text, shadow, dark background box)',
      'Bottom, middle, or top caption placement',
      'In-browser rendering'
    ],
    faq: [
      {
        question: 'Can I write subtitles manually without an SRT file?',
        answer: 'Yes! You can type captions with timestamp ranges directly in the editor.'
      }
    ],
    relatedToolSlugs: ['video-trimmer', 'video-aspect-ratio-converter']
  },
  {
    id: 'video-aspect-ratio-converter',
    name: 'Video Aspect Ratio Converter',
    slug: 'video-aspect-ratio-converter',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Convert landscape 16:9 videos to 9:16 vertical (Reels/TikTok/Shorts), 1:1 square (Instagram), or 4:5 portrait with blurred video padding or solid letterboxes.',
    shortDescription: 'Convert video aspect ratio for social media.',
    iconName: 'Maximize2',
    keywords: ['video aspect ratio converter', '16:9 to 9:16 video', 'convert video to vertical', 'tiktok video converter', 'square video maker'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov'],
    isPopular: true,
    isNew: true,
    seoTitle: 'Video Aspect Ratio Converter - 16:9 to 9:16 / 1:1 Online | ToolsMania',
    seoDescription: 'Convert video proportions for TikTok, Instagram Reels, and YouTube Shorts with center fit or blurred background bars.',
    howToUse: [
      'Upload your video.',
      'Select target aspect ratio (9:16 Vertical, 1:1 Square, 16:9 Landscape, 4:5 Portrait).',
      'Choose background fill (Blurred video background, Solid Black, or White).',
      'Export and download converted video.'
    ],
    features: [
      'Social media aspect ratio presets (TikTok, Reels, Shorts, Feed)',
      'Modern blurred background video fill effect',
      'Smart center crop or letterbox fit options',
      'Lossless client-side video synthesis'
    ],
    faq: [
      {
        question: 'How does blurred padding work?',
        answer: 'It places a blurred, zoomed copy of your video in the background bars to create a seamless vertical video experience.'
      }
    ],
    relatedToolSlugs: ['video-cropper', 'video-resizer']
  },
  {
    id: 'video-fade-in-out',
    name: 'Video Fade In / Out Effect',
    slug: 'video-fade-in-out',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Add smooth cinematic black or white fade-in intro and fade-out outro transitions to video and audio tracks.',
    shortDescription: 'Add video & audio fade transitions.',
    iconName: 'Sliders',
    keywords: ['video fade in out', 'fade video to black', 'video intro fade', 'video audio fade transition'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov'],
    isNew: true,
    seoTitle: 'Video Fade In & Fade Out Online - Cinematic Transitions | ToolsMania',
    seoDescription: 'Apply smooth fade from black at the beginning and fade to black at the end of any video with audio crossfade.',
    howToUse: [
      'Upload your video.',
      'Set Fade-In duration (e.g. 1.5 seconds) and Fade-Out duration.',
      'Select fade color (Black or White) and audio fade option.',
      'Click "Execute Video Fade In / Out" and download.'
    ],
    features: [
      'Adjustable fade duration from 0.5s to 5.0s',
      'Synchronized video opacity and audio volume curve',
      'Black or White cinematic fade styles',
      'Fast client-side rendering'
    ],
    faq: [
      {
        question: 'Does the audio fade out smoothly along with the video?',
        answer: 'Yes! Audio volume is ramped linearly with the video brightness curve.'
      }
    ],
    relatedToolSlugs: ['video-trimmer', 'video-speed-changer']
  },
  {
    id: 'video-audio-replacer',
    name: 'Video Audio Replacer & Background Music',
    slug: 'video-audio-replacer',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Replace original video audio or mix background soundtrack / voiceover MP3 to your video clips with independent volume control.',
    shortDescription: 'Replace or add background audio to video.',
    iconName: 'Music',
    keywords: ['video audio replacer', 'add music to video', 'replace sound in video', 'video background music online', 'dub video audio'],
    inputType: 'file',
    outputType: 'file',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov', '.mp3', '.wav', '.ogg', '.m4a'],
    isPopular: true,
    isNew: true,
    seoTitle: 'Add Music to Video Online - Video Audio Replacer | ToolsMania',
    seoDescription: 'Add MP3 music or voiceover to video clips online. Replace original audio or mix audio tracks seamlessly in your browser.',
    howToUse: [
      'Upload your video file.',
      'Upload your new audio track (.mp3, .wav, .m4a).',
      'Adjust audio balance (Replace completely or Mix with original).',
      'Click "Execute Video Audio Replacer" and download.'
    ],
    features: [
      'Supports MP3, WAV, and AAC audio tracks',
      'Audio looping if audio is shorter than video duration',
      'Independent volume balance sliders',
      'Zero server upload'
    ],
    faq: [
      {
        question: 'What happens if the audio track is longer than the video?',
        answer: 'The audio is automatically trimmed to match the exact end timestamp of your video.'
      }
    ],
    relatedToolSlugs: ['mute-video', 'video-volume-changer', 'extract-audio-from-video']
  },
  {
    id: 'video-contact-sheet',
    name: 'Video Contact Sheet & Storyboard Generator',
    slug: 'video-contact-sheet',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Generate a grid-based contact sheet storyboard capturing evenly spaced scene thumbnails across the entire video timeline with technical specs.',
    shortDescription: 'Generate multi-frame visual timeline storyboard.',
    iconName: 'Grid',
    keywords: ['video contact sheet', 'video storyboard generator', 'video thumbnail grid', 'filmstrip generator online', 'video preview sheet'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-browser',
    supportedFormats: ['.mp4', '.webm', '.mov'],
    isNew: true,
    seoTitle: 'Video Contact Sheet Generator - Storyboard Filmstrip Online | ToolsMania',
    seoDescription: 'Create high-resolution video contact sheets and visual storyboard grids with timestamps and technical video specs.',
    howToUse: [
      'Upload your video file.',
      'Select grid layout (3x3 = 9 frames, 4x4 = 16 frames, or 5x5 = 25 frames).',
      'Click "Execute Video Contact Sheet".',
      'Download high-res JPG contact sheet.'
    ],
    features: [
      'Customizable grid columns and rows (3x3, 4x4, 5x5)',
      'Exact timestamp watermark overlaid on each tile',
      'Header summary banner with file name, duration, resolution, and FPS',
      'High-resolution export'
    ],
    faq: [
      {
        question: 'Why create a video contact sheet?',
        answer: 'Contact sheets give an instant visual overview of an entire video without having to scrub through the timeline.'
      }
    ],
    relatedToolSlugs: ['video-frame-extractor', 'video-thumbnail-extractor']
  },
  {
    id: 'video-duration-calculator',
    name: 'Video Duration & File Size Calculator',
    slug: 'video-duration-calculator',
    category: 'video-tools',
    categoryName: 'Video Tools',
    description: 'Calculate total playtime across multiple video clips, estimate target export bitrates, and compute storage requirements for Discord, YouTube, and email.',
    shortDescription: 'Calculate total playtime and file size estimates.',
    iconName: 'Clock',
    keywords: ['video duration calculator', 'calculate video length', 'video bitrate calculator', 'video file size estimator'],
    inputType: 'form',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    isNew: true,
    seoTitle: 'Video Duration & Bitrate Calculator Online | ToolsMania',
    seoDescription: 'Calculate cumulative video playtime, recommended bitrates for 1080p/4K, and estimate file size for streaming and storage.',
    howToUse: [
      'Enter resolution (1080p, 4K, 720p), framerate (30fps / 60fps), and duration.',
      'View calculated video bitrate, audio bitrate, and estimated final file size in MB/GB.',
      'Add multiple clip durations to sum up total project runtime.'
    ],
    features: [
      'Multi-clip duration summation with HH:MM:SS formatting',
      'Bitrate-to-file-size conversion formulas',
      'Platform export guidelines (YouTube, Instagram, TikTok, Discord 25MB limit)',
      'Instant responsive calculation'
    ],
    faq: [
      {
        question: 'How do I compress a video to fit Discord\'s 25MB limit?',
        answer: 'Enter target size 25MB and your duration to calculate the exact maximum video bitrate needed.'
      }
    ],
    relatedToolSlugs: ['video-compressor', 'video-metadata-viewer']
  }
];
