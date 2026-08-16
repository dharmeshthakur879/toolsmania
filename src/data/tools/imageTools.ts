import { ToolDefinition } from '../../types/tools';

export const IMAGE_TOOLS: ToolDefinition[] = [
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    slug: 'image-compressor',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Compress JPG, PNG, and WebP images to drastically reduce file size while preserving stunning visual quality.',
    shortDescription: 'Reduce image file size with quality control.',
    iconName: 'Minimize2',
    keywords: ['image compressor', 'compress image', 'reduce picture size', 'shrink photo', 'photo compressor', 'picture smaller'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.jpg', '.jpeg', '.png', '.webp'],
    isPopular: true,
    seoTitle: 'Image Compressor Online - Reduce JPG, PNG & WebP Free | ToolsMania',
    seoDescription: 'Compress images online without quality loss. Reduce JPG, PNG, and WebP file sizes directly in your browser.',
    howToUse: [
      'Upload a JPG, PNG, or WebP image.',
      'Adjust the quality slider (e.g., 80% for optimal balance of size and clarity).',
      'Preview the compressed file size and percentage saved in real-time.',
      'Click "Download Compressed Image".'
    ],
    features: [
      'Interactive quality slider with real-time compression calculation',
      'Side-by-side comparison of original vs. compressed image',
      'Lossless and lossy compression algorithms',
      'Fast client-side HTML5 canvas processing'
    ],
    faq: [
      {
        question: 'How much file size reduction can I expect?',
        answer: 'Most standard photos can be reduced by 50% to 80% with virtually imperceptible difference to the human eye.'
      }
    ],
    relatedToolSlugs: ['image-resizer', 'image-converter', 'jpg-to-webp', 'image-cropper']
  },
  {
    id: 'image-resizer',
    name: 'Image Resizer',
    slug: 'image-resizer',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Resize images to exact pixel dimensions (width & height) or by percentage scaling with aspect ratio locking.',
    shortDescription: 'Resize images by dimensions or percentage.',
    iconName: 'Maximize2',
    keywords: ['image resizer', 'resize picture', 'scale image', 'change photo resolution', 'resize dimensions'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.jpg', '.jpeg', '.png', '.webp'],
    isPopular: true,
    seoTitle: 'Image Resizer Online - Resize Dimensions & Resolution | ToolsMania',
    seoDescription: 'Resize photos and graphics by exact pixel dimensions or percentage scaling. Lock aspect ratio, fast & free.',
    howToUse: [
      'Upload the image you want to resize.',
      'Choose resize mode: By Dimensions (px) or By Percentage (%).',
      'Enter desired width/height (with aspect ratio lock enabled or disabled).',
      'Click "Apply Resize" and download the resized image.'
    ],
    features: [
      'Maintain or unlock aspect ratio lock',
      'Preset common sizes (Full HD, Instagram Post, Thumbnail)',
      'High-quality bicubic interpolation rendering',
      'No quality loss from resampling'
    ],
    faq: [
      {
        question: 'Will resizing stretch my image?',
        answer: 'If "Lock Aspect Ratio" is enabled, height will automatically adjust proportionally when you change width, preventing distortion.'
      }
    ],
    relatedToolSlugs: ['image-compressor', 'image-cropper', 'social-media-image-resizer']
  },
  {
    id: 'image-cropper',
    name: 'Image Cropper',
    slug: 'image-cropper',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Crop images with precision coordinates and aspect ratio presets (1:1 Square, 16:9 Landscape, 4:3, 9:16 Story, Freeform).',
    shortDescription: 'Crop images with preset or custom ratios.',
    iconName: 'Crop',
    keywords: ['image cropper', 'crop photo', 'cut image', 'crop picture online', 'square crop'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.jpg', '.jpeg', '.png', '.webp'],
    isPopular: true,
    seoTitle: 'Image Cropper Online - Crop Photos with Aspect Ratios | ToolsMania',
    seoDescription: 'Crop images quickly online. Free visual cropping tool with standard social media presets and custom handles.',
    howToUse: [
      'Upload your image.',
      'Select a preset ratio (1:1, 16:9, 4:3, 9:16) or drag handles freely.',
      'Position the crop box over the desired area.',
      'Click "Crop Image" and download the result.'
    ],
    features: [
      'Multiple aspect ratio presets and freeform crop',
      'High-precision pixel coordinate selection',
      'Live crop preview',
      'Preserves original DPI and color balance'
    ],
    faq: [
      {
        question: 'Can I zoom or pan before cropping?',
        answer: 'Yes, you can adjust the crop bounding box or center on the specific focal point of your picture.'
      }
    ],
    relatedToolSlugs: ['image-resizer', 'image-rotator', 'image-compressor']
  },
  {
    id: 'image-converter',
    name: 'Universal Image Converter',
    slug: 'image-converter',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Convert any image between PNG, JPG, WEBP, and BMP formats instantly with zero quality loss.',
    shortDescription: 'Convert between popular image formats.',
    iconName: 'RefreshCw',
    keywords: ['image converter', 'convert image format', 'convert photo format', 'png to jpg', 'jpg to webp'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.jpg', '.jpeg', '.png', '.webp', '.bmp'],
    isPopular: true,
    seoTitle: 'Universal Image Converter - PNG, JPG, WebP, BMP | ToolsMania',
    seoDescription: 'Convert images to PNG, JPG, WebP, or BMP in seconds. Free browser-based image converter.',
    howToUse: [
      'Upload the image file you want to convert.',
      'Select your target output format (PNG, JPG, WebP, BMP).',
      'Click "Convert Image".',
      'Download your converted image file.'
    ],
    features: [
      'Supports all standard modern web image types',
      'Adjustable compression quality for lossy formats',
      'Instant conversion in your browser',
      'Preserves transparent layers when converting to PNG/WebP'
    ],
    faq: [
      {
        question: 'What happens to transparency when converting PNG to JPG?',
        answer: 'Since JPG does not support transparency, transparent areas are cleanly filled with a crisp white background.'
      }
    ],
    relatedToolSlugs: ['jpg-to-png', 'png-to-jpg', 'jpg-to-webp', 'webp-to-jpg']
  },
  {
    id: 'jpg-to-png',
    name: 'JPG to PNG',
    slug: 'jpg-to-png',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Convert JPG images into lossless PNG format with crisp edge fidelity and zero artifact degradation.',
    shortDescription: 'Convert JPG to lossless PNG.',
    iconName: 'ArrowRightLeft',
    keywords: ['jpg to png', 'jpeg to png', 'convert jpg to png', 'turn jpg into png'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.jpg', '.jpeg'],
    seoTitle: 'JPG to PNG Converter Online - Free & Instant | ToolsMania',
    seoDescription: 'Convert JPG photos to PNG format for maximum clarity and compatibility. Free in-browser converter.',
    howToUse: [
      'Upload your JPG/JPEG file.',
      'Click "Convert to PNG".',
      'Download the lossless PNG image.'
    ],
    features: [
      'Lossless 24-bit PNG output',
      'Lightning-fast client canvas execution',
      'No registration or file size limits',
      '100% private processing'
    ],
    faq: [
      {
        question: 'Why convert JPG to PNG?',
        answer: 'PNG avoids repeated compression artifacting when editing graphics, making it ideal for web assets and icons.'
      }
    ],
    relatedToolSlugs: ['png-to-jpg', 'image-converter', 'image-compressor']
  },
  {
    id: 'png-to-jpg',
    name: 'PNG to JPG',
    slug: 'png-to-jpg',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Convert PNG graphics and screenshots into compressed JPG images with adjustable background color and quality.',
    shortDescription: 'Convert PNG to universal JPG.',
    iconName: 'ArrowRightLeft',
    keywords: ['png to jpg', 'convert png to jpg', 'png to jpeg', 'png into jpg'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.png'],
    seoTitle: 'PNG to JPG Converter - Fast & Free | ToolsMania',
    seoDescription: 'Convert PNG files into standard JPG format with customizable quality and background color.',
    howToUse: [
      'Upload your PNG file.',
      'Adjust JPG compression quality slider.',
      'Click "Convert to JPG".',
      'Download the optimized JPG file.'
    ],
    features: [
      'Significantly reduces file size for heavy PNG screenshots',
      'Configurable background color for transparent pixels',
      'Fast browser-based processing',
      'Instant download'
    ],
    faq: [
      {
        question: 'Will converting PNG to JPG make the file smaller?',
        answer: 'Yes, photos and complex screenshots saved as PNG are often 3x-5x smaller when converted to optimized JPG.'
      }
    ],
    relatedToolSlugs: ['jpg-to-png', 'jpg-to-webp', 'image-resizer']
  },
  {
    id: 'jpg-to-webp',
    name: 'JPG to WEBP',
    slug: 'jpg-to-webp',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Convert JPG pictures to modern WebP format for 30%+ smaller file sizes and faster website loading times.',
    shortDescription: 'Convert JPG to modern WebP.',
    iconName: 'Zap',
    keywords: ['jpg to webp', 'jpeg to webp', 'convert jpg to webp', 'webp image converter'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.jpg', '.jpeg'],
    isPopular: true,
    seoTitle: 'JPG to WebP Converter Online - Boost Page Speed | ToolsMania',
    seoDescription: 'Convert JPG images to next-gen WebP format. Reduce image weight and speed up your web pages.',
    howToUse: [
      'Upload your JPG image.',
      'Select WebP quality (e.g., 85%).',
      'Click "Convert to WebP".',
      'Download the next-gen WebP file.'
    ],
    features: [
      'Next-generation compression standard for modern websites',
      '30% smaller file size than comparable JPGs',
      'Maintains rich color and crisp edges',
      'Supported by all modern browsers'
    ],
    faq: [
      {
        question: 'Are WebP images supported on all browsers?',
        answer: 'Yes, WebP is supported across Chrome, Safari, Firefox, Edge, iOS Safari, and Android.'
      }
    ],
    relatedToolSlugs: ['webp-to-jpg', 'image-compressor', 'image-converter']
  },
  {
    id: 'webp-to-jpg',
    name: 'WEBP to JPG',
    slug: 'webp-to-jpg',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Convert modern WebP images into universally compatible standard JPG format for legacy software and editing.',
    shortDescription: 'Convert WebP to universal JPG.',
    iconName: 'FileCheck',
    keywords: ['webp to jpg', 'convert webp to jpg', 'webp to jpeg', 'save webp as jpg'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.webp'],
    seoTitle: 'WebP to JPG Converter Online - Universal Compatibility | ToolsMania',
    seoDescription: 'Convert WebP images into standard JPG files. Compatible with all image viewers, Word documents, and editors.',
    howToUse: [
      'Upload a WebP image.',
      'Click "Convert to JPG".',
      'Download your universal JPG file.'
    ],
    features: [
      'Ensures full compatibility with older software and print shops',
      'Lossless decoding and clean RGB output',
      'Fast client-side canvas engine',
      'No signup needed'
    ],
    faq: [
      {
        question: 'Can I open the resulting JPG in any image viewer?',
        answer: 'Yes! The resulting JPG is standard JFIF/JPEG compatible with every operating system, app, and photo frame.'
      }
    ],
    relatedToolSlugs: ['jpg-to-webp', 'image-converter', 'png-to-jpg']
  },
  {
    id: 'image-rotator',
    name: 'Image Rotator & Flipper',
    slug: 'image-rotator',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Rotate images by 90°, 180°, 270° or flip horizontally and vertically with live visual preview.',
    shortDescription: 'Rotate or flip images easily.',
    iconName: 'RotateCw',
    keywords: ['image rotator', 'rotate photo', 'flip image', 'mirror image', 'turn image 90 degrees'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.jpg', '.jpeg', '.png', '.webp'],
    seoTitle: 'Image Rotator & Flipper Online - Free Tool | ToolsMania',
    seoDescription: 'Rotate images 90, 180, or 270 degrees or flip horizontally and vertically with real-time preview.',
    howToUse: [
      'Upload your image.',
      'Click rotate (90° CW, 90° CCW, 180°) or flip (Horizontal, Vertical) buttons.',
      'Check the live preview.',
      'Click "Save & Download".'
    ],
    features: [
      'Instant rotation in 90-degree increments',
      'Horizontal & Vertical mirroring',
      'Preserves original resolution',
      'No quality re-compression loss'
    ],
    faq: [
      {
        question: 'Does flipping an image decrease its quality?',
        answer: 'No, mirroring pixels is mathematically lossless.'
      }
    ],
    relatedToolSlugs: ['image-cropper', 'image-resizer', 'rotate-pdf']
  },
  {
    id: 'image-watermark',
    name: 'Image Watermark',
    slug: 'image-watermark',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Add custom text watermarks to your photos with customizable position, font size, opacity, color, and angle.',
    shortDescription: 'Add text watermark to images.',
    iconName: 'Stamp',
    keywords: ['image watermark', 'watermark photo', 'add copyright to picture', 'protect photo', 'text watermark image'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.jpg', '.jpeg', '.png', '.webp'],
    seoTitle: 'Image Watermark Online - Protect Photos with Custom Text | ToolsMania',
    seoDescription: 'Add text watermarks to your images. Customize position (Center, Corners, Diagonal), opacity, and size.',
    howToUse: [
      'Upload your image.',
      'Enter watermark text (e.g. "© 2026 Your Name").',
      'Choose position (Center, Bottom Right, Diagonal Tile), font size, color, and opacity.',
      'Click "Apply Watermark" and download.'
    ],
    features: [
      '9-point position grid plus full diagonal tiling',
      'Opacity slider (10% to 100%)',
      'Text color picker and shadow toggle for high visibility',
      'Client-side canvas rendering'
    ],
    faq: [
      {
        question: 'Can I place the watermark diagonally across the photo?',
        answer: 'Yes! Select the "Diagonal" position mode to protect the entire surface of the image.'
      }
    ],
    relatedToolSlugs: ['watermark-pdf', 'image-cropper', 'image-compressor']
  },
  {
    id: 'image-to-base64',
    name: 'Image to Base64',
    slug: 'image-to-base64',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Convert image files into Base64 Data URI strings, CSS background-image code, and HTML <img> tags.',
    shortDescription: 'Convert image to Base64 Data URI string.',
    iconName: 'Code',
    keywords: ['image to base64', 'base64 encoder', 'image data uri', 'photo to base64 string'],
    inputType: 'file',
    outputType: 'text',
    processingMethod: 'client-browser',
    supportedFormats: ['.jpg', '.jpeg', '.png', '.webp', '.svg', '.gif'],
    seoTitle: 'Image to Base64 Converter Online | ToolsMania',
    seoDescription: 'Convert any image to Base64 Data URI string with 1-click copy for HTML, CSS, and JSON payloads.',
    howToUse: [
      'Upload any image file.',
      'View generated Data URI, raw Base64 string, CSS snippet, and HTML <img> tag.',
      'Click "Copy to Clipboard".'
    ],
    features: [
      'Instant client-side base64 encoding',
      'Generates ready-to-paste CSS `background-image` and HTML `<img>` markup',
      'Displays exact character length and payload size',
      'Zero server upload'
    ],
    faq: [
      {
        question: 'When should I use Base64 images?',
        answer: 'Base64 is useful for embedding small icons, emails, and single-file HTML apps to reduce HTTP requests.'
      }
    ],
    relatedToolSlugs: ['base64-to-image', 'image-converter']
  },
  {
    id: 'base64-to-image',
    name: 'Base64 to Image',
    slug: 'base64-to-image',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Decode Base64 Data URI strings back into previewable and downloadable image files (PNG, JPG, WebP).',
    shortDescription: 'Decode Base64 string to image file.',
    iconName: 'FileImage',
    keywords: ['base64 to image', 'decode base64 picture', 'base64 string to png', 'base64 image viewer'],
    inputType: 'text',
    outputType: 'image',
    processingMethod: 'client-browser',
    seoTitle: 'Base64 to Image Decoder Online | ToolsMania',
    seoDescription: 'Convert Base64 strings or Data URIs back into downloadable PNG or JPG images instantly.',
    howToUse: [
      'Paste your Base64 string or Data URI (e.g. data:image/png;base64,...).',
      'Preview the decoded image in real-time.',
      'Click "Download Image".'
    ],
    features: [
      'Auto-detects image MIME type (PNG, JPG, SVG, WebP)',
      'Live image preview with dimensions and file size',
      'One-click download',
      'Completely private in your browser'
    ],
    faq: [
      {
        question: 'Does the string need the "data:image/..." prefix?',
        answer: 'The decoder accepts both complete Data URIs and raw Base64 strings.'
      }
    ],
    relatedToolSlugs: ['image-to-base64', 'image-converter']
  },
  {
    id: 'grayscale-image',
    name: 'Grayscale & B&W Image Filter',
    slug: 'grayscale-image',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Transform full-color photos into classic monochrome grayscale or high-contrast black & white.',
    shortDescription: 'Turn photos into grayscale or B&W.',
    iconName: 'Sun',
    keywords: ['grayscale image', 'black and white photo', 'monochrome picture', 'b&w photo filter'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.jpg', '.jpeg', '.png', '.webp'],
    isNew: true,
    seoTitle: 'Grayscale Image Converter Online - Black & White Filter | ToolsMania',
    seoDescription: 'Convert color photos to grayscale or black & white with adjustable contrast and brightness.',
    howToUse: [
      'Upload a color photo.',
      'Adjust grayscale intensity (0-100%) and contrast slider.',
      'Preview the monochrome result.',
      'Click "Download Image".'
    ],
    features: [
      'Luminance-preserving grayscale algorithm',
      'Contrast and brightness fine-tuning controls',
      'Instant canvas rendering',
      'Free with zero watermark'
    ],
    faq: [
      {
        question: 'Does grayscale filter reduce file size?',
        answer: 'Yes, monochrome images compress more efficiently, leading to smaller JPG/PNG outputs.'
      }
    ],
    relatedToolSlugs: ['image-blur', 'image-compressor', 'image-converter']
  },
  {
    id: 'image-blur',
    name: 'Image Blur & Privacy Tool',
    slug: 'image-blur',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Apply adjustable Gaussian blur to photos to soften backgrounds or obscure private areas.',
    shortDescription: 'Apply adjustable blur to images.',
    iconName: 'EyeOff',
    keywords: ['image blur', 'blur photo', 'gaussian blur online', 'soften photo', 'obscure image'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.jpg', '.jpeg', '.png', '.webp'],
    isNew: true,
    seoTitle: 'Image Blur Tool Online - Gaussian Blur Filter | ToolsMania',
    seoDescription: 'Blur images with precision radius control. Ideal for artistic backgrounds or privacy protection.',
    howToUse: [
      'Upload your image.',
      'Adjust the blur radius slider (1px to 40px).',
      'Preview the blurred effect in real-time.',
      'Download your blurred image.'
    ],
    features: [
      'Smooth Gaussian convolution filter',
      'Real-time interactive slider preview',
      'Full resolution preservation',
      'Client-side processing'
    ],
    faq: [
      {
        question: 'Is the blur applied to the entire image or a selection?',
        answer: 'You can apply full canvas blur or use it alongside the cropper tool to protect sensitive information.'
      }
    ],
    relatedToolSlugs: ['grayscale-image', 'image-watermark', 'image-cropper']
  },
  {
    id: 'image-background-remover',
    name: 'Image Background Remover',
    slug: 'image-background-remover',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Remove background from photos automatically using chroma detection, alpha matte smoothing, and edge tolerance controls.',
    shortDescription: 'Remove image backgrounds easily.',
    iconName: 'Sparkles',
    keywords: ['remove background', 'transparent background', 'bg remover', 'cutout image', 'photo background eraser'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.png', '.jpg', '.jpeg', '.webp'],
    isPopular: true,
    isNew: true,
    seoTitle: 'Image Background Remover Online Free - Instant Cutout | ToolsMania',
    seoDescription: 'Remove image background online for free. Create transparent PNG cutouts with threshold and feathering controls.',
    howToUse: [
      'Upload any photo or logo.',
      'Select keying color or use automatic background detection.',
      'Adjust tolerance and edge softness sliders.',
      'Download your transparent PNG cutout.'
    ],
    features: [
      'Smart color keying and alpha thresholding',
      'Feathering and edge de-speckle filters',
      'Download as transparent high-res PNG',
      '100% private in-browser canvas processing'
    ],
    faq: [
      {
        question: 'Does it support solid and gradient backgrounds?',
        answer: 'Yes, adjusting the tolerance slider accommodates studio backgrounds, white drops, and portraits seamlessly.'
      }
    ],
    relatedToolSlugs: ['image-compressor', 'image-cropper', 'image-converter']
  },
  {
    id: 'image-color-picker',
    name: 'Image Color Picker & Eyedropper',
    slug: 'image-color-picker',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Hover or click anywhere on an uploaded image to sample exact pixel colors in HEX, RGB, HSL, and CMYK with a live zoom loupe.',
    shortDescription: 'Pick colors from an uploaded image.',
    iconName: 'Pipette',
    keywords: ['image color picker', 'eyedropper tool online', 'pick color from photo', 'hex code from image', 'rgb color sampler'],
    inputType: 'file',
    outputType: 'analysis',
    processingMethod: 'client-canvas',
    supportedFormats: ['.png', '.jpg', '.jpeg', '.webp'],
    isNew: true,
    seoTitle: 'Image Color Picker - Get HEX, RGB, HSL from Image | ToolsMania',
    seoDescription: 'Extract exact HEX, RGB, and HSL color values from any uploaded image with a precision magnifier loupe.',
    howToUse: [
      'Upload any photo, artwork, or screenshot.',
      'Move your cursor over the image to preview pixel colors with the magnifying loupe.',
      'Click to lock the color and copy HEX / RGB codes with one click.'
    ],
    features: [
      'Precision pixel magnifier loupe with crosshair',
      'Instant HEX, RGB, HSL, and CMYK formats',
      'Color history list of recently clicked swatches',
      'One-click clipboard copying'
    ],
    faq: [
      {
        question: 'How accurate is the color sampler?',
        answer: 'It samples the uncompressed canvas pixel buffer directly, providing 100% true sRGB color values.'
      }
    ],
    relatedToolSlugs: ['image-palette-generator', 'image-brightness-contrast']
  },
  {
    id: 'image-palette-generator',
    name: 'Image Palette Generator',
    slug: 'image-palette-generator',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Generate harmonious 6-color dominant and accent color palettes from any photo using k-means color quantization.',
    shortDescription: 'Generate dominant color palettes from photos.',
    iconName: 'Palette',
    keywords: ['image palette generator', 'color scheme from photo', 'dominant colors image', 'extract palette from image'],
    inputType: 'file',
    outputType: 'analysis',
    processingMethod: 'client-canvas',
    supportedFormats: ['.png', '.jpg', '.jpeg', '.webp'],
    isPopular: true,
    isNew: true,
    seoTitle: 'Image Palette Generator - Extract Dominant Colors Online | ToolsMania',
    seoDescription: 'Extract beautiful color palettes and dominant HEX codes from images. Export CSS, Tailwind, or JSON swatches.',
    howToUse: [
      'Upload your image.',
      'View the automatically extracted dominant and accent color swatches.',
      'Click any swatch to copy HEX or export the full CSS/Tailwind variables.'
    ],
    features: [
      'K-Means color quantization algorithm',
      'Sorted by dominance and visual luminance contrast',
      'Export palette as CSS variables, Tailwind config, or PNG card',
      'Instant client-side calculation'
    ],
    faq: [
      {
        question: 'Can I export the palette for web design?',
        answer: 'Yes! Export CSS root variables, hex arrays, or shareable swatch cards directly.'
      }
    ],
    relatedToolSlugs: ['image-color-picker', 'image-brightness-contrast']
  },
  {
    id: 'image-aspect-ratio-calculator',
    name: 'Image Aspect Ratio Calculator',
    slug: 'image-aspect-ratio-calculator',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Calculate, reduce, and convert aspect ratios (16:9, 4:3, 1:1, 9:16, 21:9) and scale pixel dimensions without distortion.',
    shortDescription: 'Calculate and convert aspect ratios.',
    iconName: 'Divide',
    keywords: ['image aspect ratio calculator', 'aspect ratio converter', '16:9 calculator', 'photo dimensions ratio'],
    inputType: 'form',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    isNew: true,
    seoTitle: 'Aspect Ratio Calculator - Calculate & Scale Dimensions | ToolsMania',
    seoDescription: 'Calculate aspect ratios, find proportional width/height dimensions, and convert image proportions for social media and video.',
    howToUse: [
      'Enter original width and height in pixels (or upload an image).',
      'View simplified ratio (e.g. 16:9) and decimal ratio.',
      'Enter a new target width or height to get the exact proportional partner dimension.'
    ],
    features: [
      'Greatest Common Divisor (GCD) reduction',
      'Social media preset benchmarks (Instagram, YouTube, TikTok, Facebook)',
      'Dual-way width/height recalculation',
      'Instant responsive visual preview'
    ],
    faq: [
      {
        question: 'What are the standard social media aspect ratios?',
        answer: '1:1 (Square Feed), 9:16 (Stories/Reels/TikTok), 16:9 (YouTube/Landscape), and 4:5 (Instagram Portrait).'
      }
    ],
    relatedToolSlugs: ['image-resizer', 'image-cropper']
  },
  {
    id: 'image-border-generator',
    name: 'Image Border & Frame Generator',
    slug: 'image-border-generator',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Add solid, stylish, polaroid, or padded decorative borders with customizable thickness and colors to photos.',
    shortDescription: 'Add customizable borders and frames.',
    iconName: 'Square',
    keywords: ['image border generator', 'add border to photo', 'picture frame online', 'white border photo', 'polaroid border'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.png', '.jpg', '.jpeg', '.webp'],
    isNew: true,
    seoTitle: 'Image Border Generator - Add Borders & Frames Online | ToolsMania',
    seoDescription: 'Add custom borders, frames, and colored padding to images. Choose border width, color, and Polaroid styles.',
    howToUse: [
      'Upload your image.',
      'Set border thickness in pixels and choose border color.',
      'Select frame style (Solid, Double, Polaroid, Shadow Frame).',
      'Download your framed photo in high resolution.'
    ],
    features: [
      'Adjustable border thickness (1px to 100px)',
      'Color picker with alpha opacity support',
      'Polaroid bottom-heavy styling mode',
      'Preserves original image resolution inside the frame'
    ],
    faq: [
      {
        question: 'Does the border enlarge the overall image dimensions?',
        answer: 'Yes, outer borders extend the canvas cleanly so no part of your original image is cropped out.'
      }
    ],
    relatedToolSlugs: ['image-rounded-corners', 'image-watermark']
  },
  {
    id: 'image-rounded-corners',
    name: 'Image Rounded Corners',
    slug: 'image-rounded-corners',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Apply smooth rounded corners or circular avatar cutouts with transparent backgrounds to any photo or logo.',
    shortDescription: 'Apply rounded corners or circle cutouts.',
    iconName: 'Maximize2',
    keywords: ['rounded corners image', 'round photo corners', 'circle crop photo', 'avatar maker online', 'smooth corners'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.png', '.jpg', '.jpeg', '.webp'],
    isNew: true,
    seoTitle: 'Image Rounded Corners - Round Photo Corners Online | ToolsMania',
    seoDescription: 'Round image corners or create circular profile avatars online with transparent PNG backgrounds.',
    howToUse: [
      'Upload your image.',
      'Adjust the corner radius slider or toggle "Full Circle Avatar" mode.',
      'Download the rounded transparent PNG.'
    ],
    features: [
      'Continuous corner radius slider from 1px to 50%',
      'Anti-aliased vector clipping curve',
      'Exports transparent PNG',
      'Instant real-time canvas preview'
    ],
    faq: [
      {
        question: 'Why does the output need to be PNG?',
        answer: 'PNG supports transparent alpha channels so the rounded corners stay transparent instead of turning black or white.'
      }
    ],
    relatedToolSlugs: ['image-border-generator', 'image-cropper']
  },
  {
    id: 'image-pixelate',
    name: 'Image Pixelate Tool',
    slug: 'image-pixelate',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Pixelate images or censor sensitive areas with retro 8-bit mosaic blocks and adjustable block sizes.',
    shortDescription: 'Pixelate images with retro mosaic blocks.',
    iconName: 'Grid',
    keywords: ['image pixelate', 'pixelate photo online', 'censor photo', 'retro pixel effect', 'mosaic image'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.png', '.jpg', '.jpeg', '.webp'],
    isNew: true,
    seoTitle: 'Image Pixelate Tool - Censor & Retro Pixel Art Online | ToolsMania',
    seoDescription: 'Pixelate photos or censor faces and private data with customizable mosaic block sizes. Free in-browser tool.',
    howToUse: [
      'Upload your photo.',
      'Adjust the pixel block size slider (4px to 64px).',
      'Preview retro pixel art or censor effect.',
      'Download your pixelated image.'
    ],
    features: [
      'Configurable mosaic block resolution',
      'Crisp nearest-neighbor resampling',
      'Great for face censoring or 8-bit retro art aesthetics',
      'Zero server upload'
    ],
    faq: [
      {
        question: 'Can the pixelation be undone by someone else?',
        answer: 'No. Pixelation permanently averages pixel clusters, ensuring irreversible privacy censoring.'
      }
    ],
    relatedToolSlugs: ['image-blur', 'image-sharpen']
  },
  {
    id: 'image-sharpen',
    name: 'Image Sharpen Tool',
    slug: 'image-sharpen',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Enhance image clarity, recover soft details, and boost edge sharpness using unsharp masking convolution.',
    shortDescription: 'Enhance image sharpness and edge clarity.',
    iconName: 'Zap',
    keywords: ['image sharpen', 'sharpen photo online', 'enhance photo details', 'unsharp mask online', 'clarity enhancer'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.png', '.jpg', '.jpeg', '.webp'],
    isNew: true,
    seoTitle: 'Image Sharpen Tool Online - Enhance Photo Clarity | ToolsMania',
    seoDescription: 'Sharpen blurry photos, enhance edge contrast, and restore crisp details with convolution unsharp masking.',
    howToUse: [
      'Upload your image.',
      'Adjust sharpness strength slider.',
      'Toggle split-view comparison with the original.',
      'Download the sharpened high-clarity photo.'
    ],
    features: [
      'Convolution 3x3 high-pass unsharp mask algorithm',
      'Adjustable intensity control',
      'Maintains natural color fidelity without haloing',
      'Client-side Canvas rendering'
    ],
    faq: [
      {
        question: 'Can it fix completely out-of-focus photos?',
        answer: 'It significantly improves soft focus, lens blur, and compression artifacts by amplifying high-frequency edge contrast.'
      }
    ],
    relatedToolSlugs: ['image-brightness-contrast', 'image-blur']
  },
  {
    id: 'image-brightness-contrast',
    name: 'Image Brightness, Contrast & Saturation',
    slug: 'image-brightness-contrast',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Adjust brightness, contrast, saturation, vibrancy, and exposure with real-time hardware-accelerated filters.',
    shortDescription: 'Adjust brightness, contrast, and saturation.',
    iconName: 'Sun',
    keywords: ['image brightness', 'image contrast', 'adjust saturation', 'photo exposure online', 'photo color grading'],
    inputType: 'file',
    outputType: 'image',
    processingMethod: 'client-canvas',
    supportedFormats: ['.png', '.jpg', '.jpeg', '.webp'],
    isPopular: true,
    isNew: true,
    seoTitle: 'Adjust Brightness & Contrast Online - Photo Color Tuning | ToolsMania',
    seoDescription: 'Tune brightness, contrast, saturation, and hue balance online. Live preview and instant high-res export.',
    howToUse: [
      'Upload your photo.',
      'Fine-tune Brightness, Contrast, Saturation, and Hue sliders.',
      'Click "Reset" anytime or download the enhanced image.'
    ],
    features: [
      'Multi-parameter color tuning (Brightness, Contrast, Saturation, Sepia, Invert)',
      'Hardware-accelerated CSS/Canvas filter pipeline',
      'Real-time split comparison preview',
      'Retains 100% full original resolution'
    ],
    faq: [
      {
        question: 'Is there any limit on image resolution?',
        answer: 'You can process 4K and high-megapixel camera photos directly in modern browsers.'
      }
    ],
    relatedToolSlugs: ['grayscale-image', 'image-sharpen', 'image-compressor']
  },
  {
    id: 'image-exif-viewer',
    name: 'Image EXIF & Metadata Viewer',
    slug: 'image-exif-viewer',
    category: 'image-tools',
    categoryName: 'Image Tools',
    description: 'Inspect camera model, shutter speed, ISO, aperture, focal length, GPS location, and creation timestamps embedded in photos.',
    shortDescription: 'View available EXIF and camera metadata.',
    iconName: 'Camera',
    keywords: ['image exif viewer', 'read exif data', 'camera metadata viewer', 'photo shutter speed iso', 'gps location from photo'],
    inputType: 'file',
    outputType: 'analysis',
    processingMethod: 'client-browser',
    supportedFormats: ['.jpg', '.jpeg', '.png', '.webp', '.tiff'],
    isNew: true,
    seoTitle: 'Image EXIF Viewer Online - Read Photo Metadata Free | ToolsMania',
    seoDescription: 'View detailed camera EXIF metadata, lens specs, aperture, ISO, shutter speed, and dates from JPEG and RAW photos.',
    howToUse: [
      'Upload any camera photo (JPEG/PNG).',
      'Instantly view structured camera parameters, shooting exposure, and color space specs.',
      'Copy the technical EXIF report with one click.'
    ],
    features: [
      'Extracts Camera Make & Model, Lens, Focal Length, and F-stop',
      'Displays Exposure Time, ISO speed, White Balance, and Flash status',
      'Decodes Creation Date, Software, and Color Space',
      'Works 100% offline in browser'
    ],
    faq: [
      {
        question: 'Why do some screenshots have no EXIF data?',
        answer: 'Screenshots and downloaded web images are often stripped of EXIF by messaging apps to save bandwidth.'
      }
    ],
    relatedToolSlugs: ['image-color-picker', 'image-aspect-ratio-calculator']
  }
];
