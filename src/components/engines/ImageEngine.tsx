/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Image as ImageIcon, Upload, Download, RefreshCw, CheckCircle, 
  AlertCircle, Crop, Maximize2, Minimize2, Sliders, Pipette, Sparkles,
  RotateCw, Copy, Check, Eye, Palette, Layers, Grid, FileText, ZoomIn,
  SunMedium, Contrast, Scissors, ShieldAlert, Sparkle, Camera, Lock,
  Unlock, Split, MapPin, Hash, Zap, Code, FileImage, ShieldCheck,
  Undo, SlidersHorizontal, ArrowRightLeft, Move
} from 'lucide-react';
import { ToolDefinition } from '../../types/tools';
import { 
  ImageMetadata, ExifData, ColorInfo, PaletteColor,
  gcd, calculateAspectRatioString, formatBytes, rgbToHex, hexToRgb,
  buildColorInfo, extractPaletteKMeans, parseExifData,
  applySharpenConvolution, removeImageBackground, createIcoBlobFromCanvas
} from '../../utils/imageUtils';

interface ImageEngineProps {
  tool: ToolDefinition;
}

export const ImageEngine: React.FC<ImageEngineProps> = ({ tool }) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [processedImageUrl, setProcessedImageUrl] = useState<string | null>(null);
  const [processedBlob, setProcessedBlob] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [imageMeta, setImageMeta] = useState<ImageMetadata | null>(null);
  const [compareMode, setCompareMode] = useState<boolean>(false);
  const [compareSlider, setCompareSlider] = useState<number>(50);

  // 1. Compression & Converter Settings
  const [quality, setQuality] = useState<number>(0.82);
  const [targetFormat, setTargetFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp' | 'image/x-icon'>('image/webp');
  const [matteBgColor, setMatteBgColor] = useState<string>('#FFFFFF');
  const [compressionStats, setCompressionStats] = useState<{
    originalBytes: number;
    newBytes: number;
    savedBytes: number;
    savedPercent: number;
  } | null>(null);

  // 2. Resizer Settings
  const [resizeMode, setResizeMode] = useState<'dimensions' | 'percentage'>('dimensions');
  const [resizeWidth, setResizeWidth] = useState<number>(1200);
  const [resizeHeight, setResizeHeight] = useState<number>(800);
  const [resizePercent, setResizePercent] = useState<number>(100);
  const [keepAspectRatio, setKeepAspectRatio] = useState<boolean>(true);
  const [aspectRatioValue, setAspectRatioValue] = useState<number>(1.5);

  // 3. Cropper Settings
  const [cropPreset, setCropPreset] = useState<'free' | '1:1' | '16:9' | '9:16' | '4:3' | '4:5' | '3:2'>('1:1');
  const [cropX, setCropX] = useState<number>(0);
  const [cropY, setCropY] = useState<number>(0);
  const [cropW, setCropW] = useState<number>(500);
  const [cropH, setCropH] = useState<number>(500);

  // 4. Rotations & Flips
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [flipH, setFlipH] = useState<boolean>(false);
  const [flipV, setFlipV] = useState<boolean>(false);

  // 5. Watermark
  const [watermarkMode, setWatermarkMode] = useState<'text' | 'image'>('text');
  const [watermarkText, setWatermarkText] = useState<string>('© ToolsMania');
  const [watermarkOpacity, setWatermarkOpacity] = useState<number>(0.75);
  const [watermarkColor, setWatermarkColor] = useState<string>('#FFFFFF');
  const [watermarkFontSize, setWatermarkFontSize] = useState<number>(36);
  const [watermarkPosition, setWatermarkPosition] = useState<'center' | 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | 'tile'>('bottom-right');
  const [watermarkAngle, setWatermarkAngle] = useState<number>(0);
  const [watermarkShadow, setWatermarkShadow] = useState<boolean>(true);
  const [watermarkLogoSrc, setWatermarkLogoSrc] = useState<string | null>(null);
  const [watermarkLogoScale, setWatermarkLogoScale] = useState<number>(25);

  // 6. Filters & Adjustments
  const [brightness, setBrightness] = useState<number>(100);
  const [contrast, setContrast] = useState<number>(100);
  const [saturation, setSaturation] = useState<number>(100);
  const [exposure, setExposure] = useState<number>(0);
  const [hueRotate, setHueRotate] = useState<number>(0);
  const [warmth, setWarmth] = useState<number>(0);
  const [grayscaleVal, setGrayscaleVal] = useState<number>(100);
  const [sepiaVal, setSepiaVal] = useState<number>(0);
  const [invertVal, setInvertVal] = useState<number>(0);
  const [blurVal, setBlurVal] = useState<number>(10);
  const [sharpenAmount, setSharpenAmount] = useState<number>(60);
  const [pixelBlockSize, setPixelBlockSize] = useState<number>(16);

  // 7. Background Removal
  const [bgTolerance, setBgTolerance] = useState<number>(35);
  const [bgFeather, setBgFeather] = useState<number>(15);
  const [keyColorHex, setKeyColorHex] = useState<string>('#FFFFFF');
  const [keyColorAuto, setKeyColorAuto] = useState<boolean>(true);

  // 8. Border & Rounded Corners
  const [borderStyle, setBorderStyle] = useState<'solid' | 'double' | 'polaroid' | 'shadow'>('solid');
  const [borderWidth, setBorderWidth] = useState<number>(20);
  const [borderColor, setBorderColor] = useState<string>('#1B3A6B');
  const [borderRadius, setBorderRadius] = useState<number>(36);
  const [isCircleAvatar, setIsCircleAvatar] = useState<boolean>(false);
  const [polaroidCaption, setPolaroidCaption] = useState<string>('ToolsMania Photo');

  // 9. Color Picker & Palette
  const [hoverColor, setHoverColor] = useState<ColorInfo | null>(null);
  const [lockedColor, setLockedColor] = useState<ColorInfo | null>(null);
  const [colorHistory, setColorHistory] = useState<ColorInfo[]>([]);
  const [paletteColors, setPaletteColors] = useState<PaletteColor[]>([]);
  const [paletteExportTab, setPaletteExportTab] = useState<'hex' | 'css' | 'tailwind' | 'json'>('hex');
  const [loupePos, setLoupePos] = useState<{ x: number; y: number; displayX: number; displayY: number } | null>(null);

  // 10. Base64 String
  const [base64InputText, setBase64InputText] = useState<string>('');
  const [base64OutputVariants, setBase64OutputVariants] = useState<{
    dataUri: string;
    raw: string;
    htmlImg: string;
    cssBg: string;
    json: string;
  } | null>(null);

  // 11. EXIF Data
  const [exifData, setExifData] = useState<ExifData | null>(null);

  // 12. Aspect Ratio Calculator
  const [calcW1, setCalcW1] = useState<number>(1920);
  const [calcH1, setCalcH1] = useState<number>(1080);
  const [calcW2, setCalcW2] = useState<number>(1280);
  const [calcH2, setCalcH2] = useState<number>(720);
  const [activeCalcField, setActiveCalcField] = useState<'w2' | 'h2'>('w2');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const pickerCanvasRef = useRef<HTMLCanvasElement>(null);
  const imageElementRef = useRef<HTMLImageElement | null>(null);
  const logoImageElementRef = useRef<HTMLImageElement | null>(null);

  // Initialize tool defaults based on tool slug/id
  useEffect(() => {
    if (tool.id === 'jpg-to-png') setTargetFormat('image/png');
    else if (tool.id === 'png-to-jpg') setTargetFormat('image/jpeg');
    else if (tool.id === 'jpg-to-webp' || tool.id === 'image-converter') setTargetFormat('image/webp');
    else if (tool.id === 'webp-to-jpg') setTargetFormat('image/jpeg');
    else if (tool.id === 'image-compressor') setTargetFormat('image/jpeg');

    // Reset results when tool changes
    setProcessedImageUrl(null);
    setProcessedBlob(null);
    setCompressionStats(null);
    setStatusMessage(null);
    setErrorMessage(null);
  }, [tool.id]);

  // Load uploaded image file
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    setImageFile(file);
    setProcessedImageUrl(null);
    setProcessedBlob(null);
    setCompressionStats(null);
    setStatusMessage(null);
    setErrorMessage(null);
    setLockedColor(null);
    setHoverColor(null);
    setColorHistory([]);
    setPaletteColors([]);

    // Parse EXIF immediately
    parseExifData(file).then((exif) => {
      setExifData(exif);
    });

    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;
      setImageSrc(src);

      // Base64 variants
      const rawBase64 = src.includes(',') ? src.split(',')[1] : src;
      setBase64OutputVariants({
        dataUri: src,
        raw: rawBase64,
        htmlImg: `<img src="${src}" alt="${file.name}" />`,
        cssBg: `background-image: url('${src}');`,
        json: JSON.stringify({ filename: file.name, type: file.type, dataUri: src }, null, 2)
      });

      const img = new Image();
      img.onload = () => {
        imageElementRef.current = img;
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const aspect = w / h;
        const aspectStr = calculateAspectRatioString(w, h);

        setImageMeta({
          width: w,
          height: h,
          sizeBytes: file.size,
          sizeFormatted: formatBytes(file.size),
          type: file.type || 'image/png',
          name: file.name,
          aspectRatio: aspect,
          aspectRatioString: aspectStr
        });

        // Initialize Resizer
        setResizeWidth(w);
        setResizeHeight(h);
        setAspectRatioValue(aspect);

        // Initialize Cropper centered
        const initCropSide = Math.min(w, h);
        setCropW(initCropSide);
        setCropH(initCropSide);
        setCropX(Math.round((w - initCropSide) / 2));
        setCropY(Math.round((h - initCropSide) / 2));

        // Initialize Aspect Ratio Calculator
        setCalcW1(w);
        setCalcH1(h);
        setCalcW2(Math.round(w * 0.75));
        setCalcH2(Math.round(h * 0.75));

        // Extract palette if palette tool
        if (tool.id === 'image-palette-generator') {
          const pal = extractPaletteKMeans(img, 6);
          setPaletteColors(pal);
        }

        // Key color for background remover (sample top-left pixel)
        if (tool.id === 'image-background-remover') {
          const sampleCanvas = document.createElement('canvas');
          sampleCanvas.width = 1;
          sampleCanvas.height = 1;
          const sCtx = sampleCanvas.getContext('2d');
          if (sCtx) {
            sCtx.drawImage(img, 0, 0, 1, 1, 0, 0, 1, 1);
            const p = sCtx.getImageData(0, 0, 1, 1).data;
            setKeyColorHex(rgbToHex(p[0], p[1], p[2]));
          }
        }
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  // Watermark logo file upload
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;
      setWatermarkLogoSrc(src);
      const img = new Image();
      img.onload = () => {
        logoImageElementRef.current = img;
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  // Synchronized Resizer inputs
  const handleWidthChange = (w: number) => {
    const validW = Math.max(1, w);
    setResizeWidth(validW);
    if (keepAspectRatio && aspectRatioValue > 0) {
      setResizeHeight(Math.max(1, Math.round(validW / aspectRatioValue)));
    }
  };

  const handleHeightChange = (h: number) => {
    const validH = Math.max(1, h);
    setResizeHeight(validH);
    if (keepAspectRatio && aspectRatioValue > 0) {
      setResizeWidth(Math.max(1, Math.round(validH * aspectRatioValue)));
    }
  };

  const handlePercentageChange = (pct: number) => {
    setResizePercent(pct);
    if (imageMeta) {
      const factor = pct / 100;
      setResizeWidth(Math.max(1, Math.round(imageMeta.width * factor)));
      setResizeHeight(Math.max(1, Math.round(imageMeta.height * factor)));
    }
  };

  // Cropper Aspect Ratio Preset selector
  const handleCropPresetChange = (preset: typeof cropPreset) => {
    setCropPreset(preset);
    if (!imageElementRef.current) return;
    const imgW = imageElementRef.current.naturalWidth;
    const imgH = imageElementRef.current.naturalHeight;

    let targetW = imgW;
    let targetH = imgH;

    if (preset === '1:1') {
      const side = Math.min(imgW, imgH);
      targetW = side;
      targetH = side;
    } else if (preset === '16:9') {
      targetW = imgW;
      targetH = Math.round(targetW * (9 / 16));
      if (targetH > imgH) {
        targetH = imgH;
        targetW = Math.round(targetH * (16 / 9));
      }
    } else if (preset === '9:16') {
      targetH = imgH;
      targetW = Math.round(targetH * (9 / 16));
      if (targetW > imgW) {
        targetW = imgW;
        targetH = Math.round(targetW * (16 / 9));
      }
    } else if (preset === '4:3') {
      targetW = imgW;
      targetH = Math.round(targetW * (3 / 4));
      if (targetH > imgH) {
        targetH = imgH;
        targetW = Math.round(targetH * (4 / 3));
      }
    } else if (preset === '4:5') {
      targetH = imgH;
      targetW = Math.round(targetH * (4 / 5));
      if (targetW > imgW) {
        targetW = imgW;
        targetH = Math.round(targetW * (5 / 4));
      }
    } else if (preset === '3:2') {
      targetW = imgW;
      targetH = Math.round(targetW * (2 / 3));
      if (targetH > imgH) {
        targetH = imgH;
        targetW = Math.round(targetH * (3 / 2));
      }
    }

    setCropW(targetW);
    setCropH(targetH);
    setCropX(Math.max(0, Math.round((imgW - targetW) / 2)));
    setCropY(Math.max(0, Math.round((imgH - targetH) / 2)));
  };

  // Color Eyedropper Mouse Movement & Loupe Sampling
  const handlePickerMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!pickerCanvasRef.current || !imageElementRef.current) return;
    const canvas = pickerCanvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = Math.max(0, Math.min(canvas.width - 1, Math.round(clientX * scaleX)));
    const y = Math.max(0, Math.min(canvas.height - 1, Math.round(clientY * scaleY)));

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const pixel = ctx.getImageData(x, y, 1, 1).data;
    const color = buildColorInfo(pixel[0], pixel[1], pixel[2]);
    setHoverColor(color);
    setLoupePos({ x, y, displayX: clientX, displayY: clientY });
  };

  const handlePickerMouseLeave = () => {
    setLoupePos(null);
  };

  const handlePickerCanvasClick = () => {
    if (hoverColor) {
      setLockedColor(hoverColor);
      if (tool.id === 'image-background-remover') {
        setKeyColorHex(hoverColor.hex);
        setStatusMessage(`Selected keying background color ${hoverColor.hex}.`);
      } else {
        setColorHistory((prev) => {
          const exists = prev.some((c) => c.hex === hoverColor.hex);
          if (exists) return prev;
          return [hoverColor, ...prev.slice(0, 11)];
        });
      }
    }
  };

  // Draw image to picker canvas when image loads
  useEffect(() => {
    if ((tool.id === 'image-color-picker' || tool.id === 'image-background-remover') && imageElementRef.current && pickerCanvasRef.current) {
      const canvas = pickerCanvasRef.current;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      const img = imageElementRef.current;
      if (ctx) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.drawImage(img, 0, 0);
      }
    }
  }, [imageSrc, tool.id]);

  // Main Image Execution Pipeline
  const executeImageProcess = async () => {
    // A. Base64 Decoder Tool
    if (tool.id === 'base64-to-image') {
      if (!base64InputText.trim()) {
        setErrorMessage('Please paste a Base64 image string or Data URI.');
        return;
      }
      try {
        let clean = base64InputText.trim();
        if (!clean.startsWith('data:')) {
          clean = `data:image/png;base64,${clean}`;
        }
        setProcessedImageUrl(clean);
        setStatusMessage('Base64 decoded successfully into previewable and downloadable image!');
        setErrorMessage(null);
        return;
      } catch (err: any) {
        setErrorMessage('Invalid Base64 string. Please verify the characters and format.');
        return;
      }
    }

    // Check image source for all other tools
    if (!imageElementRef.current || !imageSrc) {
      setErrorMessage('Please upload an image file first.');
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);
    setStatusMessage('Processing image on GPU Canvas...');

    const img = imageElementRef.current;

    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) {
        throw new Error('Canvas 2D context is not supported in your browser.');
      }

      // 1. IMAGE COMPRESSOR & FORMAT CONVERTERS
      if (
        tool.id === 'image-compressor' || 
        tool.id === 'image-converter' || 
        tool.id === 'jpg-to-png' || 
        tool.id === 'png-to-jpg' || 
        tool.id === 'jpg-to-webp' || 
        tool.id === 'webp-to-jpg'
      ) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        let outputMime = targetFormat;
        if (tool.id === 'jpg-to-png') outputMime = 'image/png';
        else if (tool.id === 'png-to-jpg' || tool.id === 'webp-to-jpg') outputMime = 'image/jpeg';
        else if (tool.id === 'jpg-to-webp') outputMime = 'image/webp';
        else if (tool.id === 'image-compressor') outputMime = targetFormat;

        // Handle JPEG white/colored matte background for transparency
        if (outputMime === 'image/jpeg') {
          ctx.fillStyle = matteBgColor || '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.drawImage(img, 0, 0);

        // Multi-resolution ICO Favicon special handling
        if (outputMime === 'image/x-icon') {
          const icoBlob = await createIcoBlobFromCanvas(canvas);
          const icoUrl = URL.createObjectURL(icoBlob);
          setProcessedImageUrl(icoUrl);
          setProcessedBlob(icoBlob);
          setStatusMessage('Generated 32x32 Favicon ICO file successfully.');
          setIsProcessing(false);
          return;
        }

        canvas.toBlob(
          (blob) => {
            if (blob) {
              const url = URL.createObjectURL(blob);
              setProcessedImageUrl(url);
              setProcessedBlob(blob);

              const origBytes = imageFile?.size || 1;
              const newBytes = blob.size;
              const savedBytes = origBytes - newBytes;
              const savedPercent = Math.round((savedBytes / origBytes) * 100);

              setCompressionStats({
                originalBytes: origBytes,
                newBytes,
                savedBytes: Math.max(0, savedBytes),
                savedPercent: Math.max(0, savedPercent)
              });

              setStatusMessage(
                `Successfully processed! Output size: ${formatBytes(newBytes)} (Saved ${Math.max(0, savedPercent)}%)`
              );
            }
            setIsProcessing(false);
          },
          outputMime,
          outputMime === 'image/png' ? undefined : quality
        );
        return;
      }

      // 2. IMAGE RESIZER
      else if (tool.id === 'image-resizer') {
        const targetW = Math.max(1, resizeWidth);
        const targetH = Math.max(1, resizeHeight);

        canvas.width = targetW;
        canvas.height = targetH;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, targetW, targetH);

        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setProcessedImageUrl(url);
            setProcessedBlob(blob);
            setStatusMessage(`Resized to ${targetW} × ${targetH} px using high-quality bicubic interpolation.`);
          }
          setIsProcessing(false);
        }, 'image/png');
        return;
      }

      // 3. IMAGE CROPPER
      else if (tool.id === 'image-cropper') {
        const safeX = Math.max(0, Math.min(img.naturalWidth - 1, cropX));
        const safeY = Math.max(0, Math.min(img.naturalHeight - 1, cropY));
        const safeW = Math.max(1, Math.min(img.naturalWidth - safeX, cropW));
        const safeH = Math.max(1, Math.min(img.naturalHeight - safeY, cropH));

        canvas.width = safeW;
        canvas.height = safeH;
        ctx.drawImage(img, safeX, safeY, safeW, safeH, 0, 0, safeW, safeH);

        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setProcessedImageUrl(url);
            setProcessedBlob(blob);
            setStatusMessage(`Cropped region (${safeW} × ${safeH} px) extracted successfully.`);
          }
          setIsProcessing(false);
        }, 'image/png');
        return;
      }

      // 4. IMAGE ROTATOR & FLIPPER
      else if (tool.id === 'image-rotator') {
        const rad = (rotationAngle * Math.PI) / 180;
        const sin = Math.abs(Math.sin(rad));
        const cos = Math.abs(Math.cos(rad));

        // Exact bounding box calculation so nothing gets clipped
        const newW = Math.round(img.naturalWidth * cos + img.naturalHeight * sin);
        const newH = Math.round(img.naturalWidth * sin + img.naturalHeight * cos);

        canvas.width = newW;
        canvas.height = newH;

        ctx.translate(newW / 2, newH / 2);
        ctx.rotate(rad);
        ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
        ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);

        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setProcessedImageUrl(url);
            setProcessedBlob(blob);
            setStatusMessage(`Rotated ${rotationAngle}° ${flipH ? '| Flipped H' : ''} ${flipV ? '| Flipped V' : ''}.`);
          }
          setIsProcessing(false);
        }, 'image/png');
        return;
      }

      // 5. IMAGE WATERMARK
      else if (tool.id === 'image-watermark') {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.drawImage(img, 0, 0);

        if (watermarkMode === 'text') {
          ctx.save();
          ctx.globalAlpha = watermarkOpacity;
          ctx.font = `bold ${watermarkFontSize || 36}px sans-serif`;
          ctx.fillStyle = watermarkColor;

          if (watermarkShadow) {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
            ctx.shadowBlur = 10;
            ctx.shadowOffsetX = 2;
            ctx.shadowOffsetY = 2;
          }

          if (watermarkPosition === 'tile') {
            const stepX = 300;
            const stepY = 200;
            ctx.rotate((-25 * Math.PI) / 180);
            for (let x = -canvas.width; x < canvas.width * 2; x += stepX) {
              for (let y = -canvas.height; y < canvas.height * 2; y += stepY) {
                ctx.fillText(watermarkText || 'ToolsMania', x, y);
              }
            }
          } else {
            let wx = canvas.width / 2;
            let wy = canvas.height / 2;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            const padding = 40;
            if (watermarkPosition === 'top-left') {
              wx = padding; wy = padding; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
            } else if (watermarkPosition === 'top-right') {
              wx = canvas.width - padding; wy = padding; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
            } else if (watermarkPosition === 'bottom-left') {
              wx = padding; wy = canvas.height - padding; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
            } else if (watermarkPosition === 'bottom-right') {
              wx = canvas.width - padding; wy = canvas.height - padding; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
            }

            if (watermarkAngle !== 0) {
              ctx.translate(wx, wy);
              ctx.rotate((watermarkAngle * Math.PI) / 180);
              ctx.fillText(watermarkText || 'ToolsMania', 0, 0);
            } else {
              ctx.fillText(watermarkText || 'ToolsMania', wx, wy);
            }
          }
          ctx.restore();
        } else if (watermarkMode === 'image' && logoImageElementRef.current) {
          const logo = logoImageElementRef.current;
          const scale = watermarkLogoScale / 100;
          const logoW = Math.round(canvas.width * scale);
          const logoH = Math.round((logo.naturalHeight / logo.naturalWidth) * logoW);

          let lx = (canvas.width - logoW) / 2;
          let ly = (canvas.height - logoH) / 2;
          const padding = 30;

          if (watermarkPosition === 'top-left') { lx = padding; ly = padding; }
          else if (watermarkPosition === 'top-right') { lx = canvas.width - logoW - padding; ly = padding; }
          else if (watermarkPosition === 'bottom-left') { lx = padding; ly = canvas.height - logoH - padding; }
          else if (watermarkPosition === 'bottom-right') { lx = canvas.width - logoW - padding; ly = canvas.height - logoH - padding; }

          ctx.save();
          ctx.globalAlpha = watermarkOpacity;
          ctx.drawImage(logo, lx, ly, logoW, logoH);
          ctx.restore();
        }

        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setProcessedImageUrl(url);
            setProcessedBlob(blob);
            setStatusMessage('Watermark applied successfully.');
          }
          setIsProcessing(false);
        }, 'image/png');
        return;
      }

      // 6. GRAYSCALE & MONOCHROME
      else if (tool.id === 'grayscale-image') {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.filter = `grayscale(${grayscaleVal}%) sepia(${sepiaVal}%) contrast(${contrast}%) brightness(${brightness}%)`;
        ctx.drawImage(img, 0, 0);

        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setProcessedImageUrl(url);
            setProcessedBlob(blob);
            setStatusMessage(`Converted to high-contrast monochrome (${grayscaleVal}%).`);
          }
          setIsProcessing(false);
        }, 'image/png');
        return;
      }

      // 7. IMAGE BLUR
      else if (tool.id === 'image-blur') {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.filter = `blur(${blurVal}px)`;
        ctx.drawImage(img, 0, 0);

        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setProcessedImageUrl(url);
            setProcessedBlob(blob);
            setStatusMessage(`Applied Gaussian blur (${blurVal}px).`);
          }
          setIsProcessing(false);
        }, 'image/png');
        return;
      }

      // 8. BACKGROUND REMOVER
      else if (tool.id === 'image-background-remover') {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.drawImage(img, 0, 0);

        const targetRgb = hexToRgb(keyColorHex);
        removeImageBackground(ctx, canvas.width, canvas.height, targetRgb, bgTolerance, bgFeather);

        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setProcessedImageUrl(url);
            setProcessedBlob(blob);
            setStatusMessage('Background keyed out cleanly into transparent PNG.');
          }
          setIsProcessing(false);
        }, 'image/png');
        return;
      }

      // 9. BORDER & FRAME GENERATOR
      else if (tool.id === 'image-border-generator') {
        if (borderStyle === 'polaroid') {
          const sidePadding = borderWidth;
          const topPadding = borderWidth;
          const bottomPadding = borderWidth * 4 + 40;

          canvas.width = img.naturalWidth + sidePadding * 2;
          canvas.height = img.naturalHeight + topPadding + bottomPadding;

          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // Subtle shadow behind photo
          ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
          ctx.shadowBlur = 12;
          ctx.drawImage(img, sidePadding, topPadding);

          // Polaroid Caption text
          if (polaroidCaption.trim()) {
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#1A1A1A';
            ctx.font = `bold ${Math.max(16, Math.round(borderWidth * 0.9))}px cursive, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(polaroidCaption, canvas.width / 2, canvas.height - bottomPadding / 2);
          }
        } else {
          const bw = borderWidth;
          canvas.width = img.naturalWidth + bw * 2;
          canvas.height = img.naturalHeight + bw * 2;

          ctx.fillStyle = borderColor;
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          if (borderStyle === 'double') {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(bw / 4, bw / 4, canvas.width - bw / 2, canvas.height - bw / 2);
            ctx.fillStyle = borderColor;
            ctx.fillRect(bw / 2, bw / 2, canvas.width - bw, canvas.height - bw);
          }

          ctx.drawImage(img, bw, bw);
        }

        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setProcessedImageUrl(url);
            setProcessedBlob(blob);
            setStatusMessage(`Added custom ${borderStyle} frame.`);
          }
          setIsProcessing(false);
        }, 'image/png');
        return;
      }

      // 10. ROUNDED CORNERS & CIRCLE AVATAR
      else if (tool.id === 'image-rounded-corners') {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        const radius = isCircleAvatar 
          ? Math.min(canvas.width, canvas.height) / 2 
          : Math.min(borderRadius, Math.min(canvas.width, canvas.height) / 2);

        ctx.beginPath();
        if (isCircleAvatar) {
          ctx.arc(canvas.width / 2, canvas.height / 2, radius, 0, Math.PI * 2);
        } else {
          ctx.moveTo(radius, 0);
          ctx.lineTo(canvas.width - radius, 0);
          ctx.quadraticCurveTo(canvas.width, 0, canvas.width, radius);
          ctx.lineTo(canvas.width, canvas.height - radius);
          ctx.quadraticCurveTo(canvas.width, canvas.height, canvas.width - radius, canvas.height);
          ctx.lineTo(radius, canvas.height);
          ctx.quadraticCurveTo(0, canvas.height, 0, canvas.height - radius);
          ctx.lineTo(0, radius);
          ctx.quadraticCurveTo(0, 0, radius, 0);
        }
        ctx.closePath();
        ctx.clip();

        ctx.drawImage(img, 0, 0);

        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setProcessedImageUrl(url);
            setProcessedBlob(blob);
            setStatusMessage(isCircleAvatar ? 'Created circular profile avatar.' : `Rounded corners with ${radius}px radius.`);
          }
          setIsProcessing(false);
        }, 'image/png');
        return;
      }

      // 11. PIXELATE TOOL
      else if (tool.id === 'image-pixelate') {
        const bs = Math.max(2, pixelBlockSize);
        const smallW = Math.max(1, Math.floor(img.naturalWidth / bs));
        const smallH = Math.max(1, Math.floor(img.naturalHeight / bs));

        const offCanvas = document.createElement('canvas');
        offCanvas.width = smallW;
        offCanvas.height = smallH;
        const offCtx = offCanvas.getContext('2d');
        if (!offCtx) throw new Error('Pixelation buffer failure');

        offCtx.drawImage(img, 0, 0, smallW, smallH);

        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(offCanvas, 0, 0, smallW, smallH, 0, 0, canvas.width, canvas.height);

        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setProcessedImageUrl(url);
            setProcessedBlob(blob);
            setStatusMessage(`Pixelated with ${bs}px retro block resolution.`);
          }
          setIsProcessing(false);
        }, 'image/png');
        return;
      }

      // 12. SHARPEN TOOL
      else if (tool.id === 'image-sharpen') {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.drawImage(img, 0, 0);

        applySharpenConvolution(ctx, canvas.width, canvas.height, sharpenAmount);

        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setProcessedImageUrl(url);
            setProcessedBlob(blob);
            setStatusMessage(`Sharpened details with ${sharpenAmount}% convolution intensity.`);
          }
          setIsProcessing(false);
        }, 'image/png');
        return;
      }

      // 13. BRIGHTNESS, CONTRAST, SATURATION, HUE, WARMTH
      else if (tool.id === 'image-brightness-contrast') {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        // Apply CSS hardware filter
        ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) hue-rotate(${hueRotate}deg) invert(${invertVal}%)`;
        ctx.drawImage(img, 0, 0);

        // Warmth / Cool tint overlay if adjusted
        if (warmth !== 0) {
          ctx.save();
          if (warmth > 0) {
            // Warm Amber
            ctx.fillStyle = `rgba(255, 165, 0, ${(warmth / 100) * 0.25})`;
          } else {
            // Cool Cyan
            ctx.fillStyle = `rgba(0, 150, 255, ${(Math.abs(warmth) / 100) * 0.25})`;
          }
          ctx.globalCompositeOperation = 'overlay';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.restore();
        }

        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setProcessedImageUrl(url);
            setProcessedBlob(blob);
            setStatusMessage('Color balance and lighting tuned.');
          }
          setIsProcessing(false);
        }, 'image/png');
        return;
      }

      // 14. DEFAULT FALLBACK
      else {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.drawImage(img, 0, 0);
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setProcessedImageUrl(url);
            setProcessedBlob(blob);
            setStatusMessage('Image rendered successfully.');
          }
          setIsProcessing(false);
        }, 'image/png');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Image processing failed.');
      setIsProcessing(false);
    }
  };

  // Clipboard copy handler with feedback
  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Reset Filters to default
  const resetFilters = () => {
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    setExposure(0);
    setHueRotate(0);
    setWarmth(0);
    setGrayscaleVal(100);
    setSepiaVal(0);
    setInvertVal(0);
  };

  return (
    <div id="image-tool-engine" className="w-full bg-white rounded-2xl border border-[#CDE1F2] p-6 sm:p-8 shadow-xs space-y-6">
      {/* A. Upload Dropzone (For Image-based tools) */}
      {tool.id !== 'base64-to-image' && tool.id !== 'image-aspect-ratio-calculator' && (
        <div
          id="image-upload-zone"
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 ${
            imageFile 
              ? 'border-[#1B3A6B] bg-[#E8F1FA]/40' 
              : 'border-[#CDE1F2] hover:border-[#6B8CAE] hover:bg-[#FAF7F2]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".png, .jpg, .jpeg, .webp, .bmp, .gif, .tiff, .svg"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="flex flex-col items-center justify-center space-y-2.5">
            <div className="w-12 h-12 rounded-xl bg-[#E8F1FA] text-[#1B3A6B] flex items-center justify-center border border-[#CDE1F2]">
              <ImageIcon className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-[#0D1B2A] text-sm">
                {imageFile ? imageFile.name : 'Upload or drop your image here'}
              </p>
              <p className="text-xs text-[#3D5A80] mt-0.5">
                Supports JPG, PNG, WebP, BMP, GIF, and TIFF. Processed 100% privately in your browser.
              </p>
            </div>
            {imageMeta && (
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white text-[#1B3A6B] border border-[#CDE1F2] shadow-2xs">
                  {imageMeta.width} × {imageMeta.height} px
                </span>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white text-[#3D5A80] border border-[#CDE1F2] shadow-2xs">
                  {imageMeta.sizeFormatted}
                </span>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white text-[#6B8CAE] border border-[#CDE1F2] shadow-2xs">
                  Ratio: {imageMeta.aspectRatioString}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* B. TOOL SPECIFIC CONTROLS */}

      {/* 1. ASPECT RATIO CALCULATOR */}
      {tool.id === 'image-aspect-ratio-calculator' && (
        <div className="space-y-6">
          <div className="p-6 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-serif-display font-bold text-[#0D1B2A] flex items-center">
                <Grid className="w-4 h-4 mr-2 text-[#1B3A6B]" /> Aspect Ratio Scaler & Proportions
              </h3>
              <div className="text-xs font-bold text-[#1B3A6B] px-3 py-1 bg-white rounded-full border border-[#CDE1F2]">
                Ratio: {calculateAspectRatioString(calcW1, calcH1)} ({(calcW1 / Math.max(1, calcH1)).toFixed(2)} : 1)
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Source Width (W1)</label>
                <input
                  type="number"
                  value={calcW1}
                  onChange={(e) => setCalcW1(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Source Height (H1)</label>
                <input
                  type="number"
                  value={calcH1}
                  onChange={(e) => setCalcH1(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Target Width (W2)</label>
                <input
                  type="number"
                  value={calcW2}
                  onChange={(e) => {
                    const newW2 = Math.max(1, parseInt(e.target.value) || 1);
                    setCalcW2(newW2);
                    setCalcH2(Math.round((newW2 / Math.max(1, calcW1)) * calcH1));
                  }}
                  className="w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Target Height (H2)</label>
                <input
                  type="number"
                  value={calcH2}
                  onChange={(e) => {
                    const newH2 = Math.max(1, parseInt(e.target.value) || 1);
                    setCalcH2(newH2);
                    setCalcW2(Math.round((newH2 / Math.max(1, calcH1)) * calcW1));
                  }}
                  className="w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
                />
              </div>
            </div>

            {/* Standard Aspect Ratio Presets */}
            <div className="pt-2">
              <span className="block text-xs font-semibold text-[#3D5A80] mb-2">Popular Standard Presets</span>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: '16:9 (YouTube/Landscape)', w: 1920, h: 1080 },
                  { label: '9:16 (TikTok/Reels/Shorts)', w: 1080, h: 1920 },
                  { label: '1:1 (Square Post)', w: 1080, h: 1080 },
                  { label: '4:5 (Instagram Portrait)', w: 1080, h: 1350 },
                  { label: '4:3 (Classic Video)', w: 1440, h: 1080 },
                  { label: '21:9 (Ultrawide Cinema)', w: 2560, h: 1080 },
                ].map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setCalcW1(preset.w);
                      setCalcH1(preset.h);
                      setCalcW2(preset.w);
                      setCalcH2(preset.h);
                    }}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#CDE1F2] hover:border-[#1B3A6B] hover:text-[#1B3A6B] transition-colors"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. BASE64 TO IMAGE */}
      {tool.id === 'base64-to-image' && (
        <div className="space-y-4">
          <label className="block text-xs font-semibold text-[#3D5A80]">
            Paste Base64 Data URI or Raw Base64 String
          </label>
          <textarea
            rows={6}
            value={base64InputText}
            onChange={(e) => setBase64InputText(e.target.value)}
            placeholder="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
            className="w-full p-4 rounded-xl border border-[#CDE1F2] text-xs font-mono bg-[#FAF7F2] text-[#0D1B2A] focus:outline-none focus:border-[#1B3A6B]"
          />
        </div>
      )}

      {/* 3. IMAGE TO BASE64 */}
      {tool.id === 'image-to-base64' && base64OutputVariants && (
        <div className="space-y-4 p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2]">
          <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
            <Code className="w-4 h-4 mr-1.5" /> Generated Base64 Code Snippets
          </h4>
          
          {/* Data URI */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs font-semibold text-[#3D5A80]">
              <span>Data URI String</span>
              <button
                type="button"
                onClick={() => copyToClipboard(base64OutputVariants.dataUri, 'uri')}
                className="text-[#1B3A6B] hover:underline flex items-center space-x-1"
              >
                {copiedKey === 'uri' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'uri' ? 'Copied' : 'Copy Data URI'}</span>
              </button>
            </div>
            <textarea
              readOnly
              rows={3}
              value={base64OutputVariants.dataUri}
              className="w-full p-3 rounded-xl border border-[#CDE1F2] text-[11px] font-mono bg-white text-[#3D5A80]"
            />
          </div>

          {/* HTML & CSS Snippets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold text-[#3D5A80]">
                <span>HTML &lt;img&gt; Tag</span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(base64OutputVariants.htmlImg, 'html')}
                  className="text-[#1B3A6B] hover:underline flex items-center space-x-1"
                >
                  {copiedKey === 'html' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'html' ? 'Copied' : 'Copy HTML'}</span>
                </button>
              </div>
              <textarea
                readOnly
                rows={2}
                value={base64OutputVariants.htmlImg}
                className="w-full p-2.5 rounded-xl border border-[#CDE1F2] text-[11px] font-mono bg-white text-[#3D5A80]"
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold text-[#3D5A80]">
                <span>CSS background-image</span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(base64OutputVariants.cssBg, 'css')}
                  className="text-[#1B3A6B] hover:underline flex items-center space-x-1"
                >
                  {copiedKey === 'css' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'css' ? 'Copied' : 'Copy CSS'}</span>
                </button>
              </div>
              <textarea
                readOnly
                rows={2}
                value={base64OutputVariants.cssBg}
                className="w-full p-2.5 rounded-xl border border-[#CDE1F2] text-[11px] font-mono bg-white text-[#3D5A80]"
              />
            </div>
          </div>
        </div>
      )}

      {/* 4. IMAGE EXIF & METADATA VIEWER */}
      {tool.id === 'image-exif-viewer' && (
        <div className="space-y-4">
          <div className="p-5 bg-[#E8F1FA]/50 rounded-2xl border border-[#CDE1F2] space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
                <Camera className="w-4 h-4 mr-1.5" /> Technical EXIF & Camera Specification
              </h4>
              {exifData && (
                <button
                  type="button"
                  onClick={() => copyToClipboard(JSON.stringify(exifData, null, 2), 'exif')}
                  className="text-xs font-semibold text-[#1B3A6B] hover:underline flex items-center space-x-1"
                >
                  {copiedKey === 'exif' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'exif' ? 'Copied Report' : 'Copy EXIF JSON'}</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
                <span className="text-[#6B8CAE] block text-[10px] font-semibold uppercase">Camera Make</span>
                <span className="font-bold text-[#0D1B2A]">{exifData?.make || 'N/A (Stripped/Web Image)'}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
                <span className="text-[#6B8CAE] block text-[10px] font-semibold uppercase">Camera Model</span>
                <span className="font-bold text-[#0D1B2A]">{exifData?.model || 'N/A'}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
                <span className="text-[#6B8CAE] block text-[10px] font-semibold uppercase">Lens Model</span>
                <span className="font-bold text-[#0D1B2A]">{exifData?.lensModel || 'N/A'}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
                <span className="text-[#6B8CAE] block text-[10px] font-semibold uppercase">Aperture (F-Stop)</span>
                <span className="font-bold text-[#0D1B2A]">{exifData?.fNumber || 'N/A'}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
                <span className="text-[#6B8CAE] block text-[10px] font-semibold uppercase">Shutter Speed</span>
                <span className="font-bold text-[#0D1B2A]">{exifData?.exposureTime || 'N/A'}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
                <span className="text-[#6B8CAE] block text-[10px] font-semibold uppercase">ISO Rating</span>
                <span className="font-bold text-[#0D1B2A]">{exifData?.iso || 'N/A'}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
                <span className="text-[#6B8CAE] block text-[10px] font-semibold uppercase">Focal Length</span>
                <span className="font-bold text-[#0D1B2A]">{exifData?.focalLength || 'N/A'}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
                <span className="text-[#6B8CAE] block text-[10px] font-semibold uppercase">Color Space</span>
                <span className="font-bold text-[#0D1B2A]">{exifData?.colorSpace || 'sRGB'}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
                <span className="text-[#6B8CAE] block text-[10px] font-semibold uppercase">Date Taken</span>
                <span className="font-bold text-[#0D1B2A]">{exifData?.dateTimeOriginal || 'N/A'}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
                <span className="text-[#6B8CAE] block text-[10px] font-semibold uppercase">Flash Status</span>
                <span className="font-bold text-[#0D1B2A]">{exifData?.flash || 'N/A'}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
                <span className="text-[#6B8CAE] block text-[10px] font-semibold uppercase">Resolution</span>
                <span className="font-bold text-[#0D1B2A]">{imageMeta?.width} × {imageMeta?.height} px</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#CDE1F2]">
                <span className="text-[#6B8CAE] block text-[10px] font-semibold uppercase">File Size</span>
                <span className="font-bold text-[#0D1B2A]">{imageMeta?.sizeFormatted}</span>
              </div>
            </div>

            {/* GPS Location if available */}
            {exifData?.latitude && exifData?.longitude && (
              <div className="p-4 bg-white rounded-xl border border-emerald-200 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-emerald-600" />
                  <div>
                    <span className="text-xs font-bold text-[#0D1B2A] block">Embedded GPS Geolocation Coordinates</span>
                    <span className="text-xs text-[#3D5A80] font-mono">
                      Lat: {exifData.latitude}, Long: {exifData.longitude} {exifData.altitude ? `(Alt: ${exifData.altitude}m)` : ''}
                    </span>
                  </div>
                </div>
                <a
                  href={`https://www.google.com/maps?q=${exifData.latitude},${exifData.longitude}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1.5 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-lg border border-emerald-200 hover:bg-emerald-100 transition-colors"
                >
                  View on Google Maps
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. COLOR PICKER & EYEDROPPER */}
      {tool.id === 'image-color-picker' && imageSrc && (
        <div className="space-y-4">
          {/* Active Loupe / Sample readout */}
          <div className="p-4 bg-[#E8F1FA]/60 rounded-2xl border border-[#CDE1F2] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div
                className="w-10 h-10 rounded-xl border border-black/10 shadow-sm"
                style={{ backgroundColor: lockedColor ? lockedColor.hex : hoverColor ? hoverColor.hex : '#1B3A6B' }}
              />
              <div>
                <span className="text-xs font-semibold text-[#3D5A80] block">
                  {lockedColor ? 'Locked Selected Color' : 'Hovering Loupe Color'}
                </span>
                <span className="text-sm font-mono font-bold text-[#0D1B2A]">
                  {lockedColor ? lockedColor.hex : hoverColor ? hoverColor.hex : 'Click image to lock'}
                </span>
              </div>
            </div>

            {/* Quick format copy pills */}
            {(lockedColor || hoverColor) && (
              <div className="flex flex-wrap gap-2">
                {(() => {
                  const c = lockedColor || hoverColor!;
                  return (
                    <>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(c.hex, 'hex')}
                        className="px-3 py-1 bg-white hover:bg-[#E8F1FA] border border-[#CDE1F2] rounded-lg text-xs font-mono font-bold text-[#0D1B2A] transition-colors"
                      >
                        {copiedKey === 'hex' ? 'Copied HEX' : c.hex}
                      </button>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(c.rgb, 'rgb')}
                        className="px-3 py-1 bg-white hover:bg-[#E8F1FA] border border-[#CDE1F2] rounded-lg text-xs font-mono font-bold text-[#0D1B2A] transition-colors"
                      >
                        {copiedKey === 'rgb' ? 'Copied RGB' : c.rgb}
                      </button>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(c.hsl, 'hsl')}
                        className="px-3 py-1 bg-white hover:bg-[#E8F1FA] border border-[#CDE1F2] rounded-lg text-xs font-mono font-bold text-[#0D1B2A] transition-colors"
                      >
                        {copiedKey === 'hsl' ? 'Copied HSL' : c.hsl}
                      </button>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(c.cmyk, 'cmyk')}
                        className="px-3 py-1 bg-white hover:bg-[#E8F1FA] border border-[#CDE1F2] rounded-lg text-xs font-mono font-bold text-[#0D1B2A] transition-colors"
                      >
                        {copiedKey === 'cmyk' ? 'Copied CMYK' : c.cmyk}
                      </button>
                    </>
                  );
                })()}
              </div>
            )}
          </div>

          {/* Interactive Eyedropper Canvas */}
          <div className="relative overflow-auto max-h-[460px] border border-[#CDE1F2] rounded-2xl flex items-center justify-center p-3 bg-[#FAF7F2] select-none">
            <canvas
              ref={pickerCanvasRef}
              onMouseMove={handlePickerMouseMove}
              onMouseLeave={handlePickerMouseLeave}
              onClick={handlePickerCanvasClick}
              className="cursor-crosshair max-w-full rounded-xl shadow-xs"
            />
          </div>

          {/* Color Sample History */}
          {colorHistory.length > 0 && (
            <div className="p-4 bg-white rounded-2xl border border-[#CDE1F2] space-y-2">
              <span className="text-xs font-semibold text-[#3D5A80] block">Recent Sampled Swatches</span>
              <div className="flex flex-wrap gap-2">
                {colorHistory.map((c, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLockedColor(c)}
                    className="flex items-center space-x-1.5 px-2.5 py-1 bg-[#FAF7F2] hover:bg-[#E8F1FA] border border-[#CDE1F2] rounded-lg text-xs font-mono font-bold text-[#0D1B2A] transition-colors"
                  >
                    <span className="w-3.5 h-3.5 rounded-full border border-black/20" style={{ backgroundColor: c.hex }} />
                    <span>{c.hex}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 6. IMAGE PALETTE GENERATOR */}
      {tool.id === 'image-palette-generator' && paletteColors.length > 0 && (
        <div className="space-y-4">
          <div className="p-6 bg-white rounded-2xl border border-[#CDE1F2] space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B] flex items-center">
                <Palette className="w-4 h-4 mr-1.5" /> Dominant Colors & Palette Swatches
              </h4>
              <div className="flex items-center space-x-1 bg-[#FAF7F2] p-1 rounded-xl border border-[#CDE1F2]">
                {(['hex', 'css', 'tailwind', 'json'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setPaletteExportTab(tab)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                      paletteExportTab === tab ? 'bg-[#1B3A6B] text-white' : 'text-[#3D5A80] hover:text-[#0D1B2A]'
                    }`}
                  >
                    {tab.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Visual Swatch Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {paletteColors.map((color, idx) => (
                <div key={idx} className="space-y-2 text-center group">
                  <div
                    className="w-full h-20 rounded-2xl border border-black/10 shadow-xs cursor-pointer flex items-end p-2 transition-transform group-hover:scale-105"
                    style={{ backgroundColor: color.hex }}
                    onClick={() => copyToClipboard(color.hex, `pal-${idx}`)}
                    title="Click to copy HEX"
                  >
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md ${color.isDark ? 'text-white bg-black/40' : 'text-black bg-white/60'}`}>
                      {color.percentage}%
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold text-[#0D1B2A] block">{color.hex}</span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(color.hex, `pal-${idx}`)}
                      className="text-[11px] text-[#1B3A6B] hover:underline font-semibold"
                    >
                      {copiedKey === `pal-${idx}` ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Code Export Box based on active tab */}
            {paletteExportTab === 'css' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-[#3D5A80]">
                  <span>CSS Variables Export</span>
                  <button
                    type="button"
                    onClick={() => {
                      const cssCode = `:root {\n${paletteColors.map((c, i) => `  --color-palette-${i + 1}: ${c.hex};`).join('\n')}\n}`;
                      copyToClipboard(cssCode, 'css-pal');
                    }}
                    className="text-[#1B3A6B] hover:underline flex items-center space-x-1"
                  >
                    {copiedKey === 'css-pal' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'css-pal' ? 'Copied' : 'Copy CSS'}</span>
                  </button>
                </div>
                <textarea
                  readOnly
                  rows={4}
                  value={`:root {\n${paletteColors.map((c, i) => `  --color-palette-${i + 1}: ${c.hex};`).join('\n')}\n}`}
                  className="w-full p-3 rounded-xl border border-[#CDE1F2] text-[11px] font-mono bg-[#FAF7F2] text-[#3D5A80]"
                />
              </div>
            )}

            {paletteExportTab === 'tailwind' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-[#3D5A80]">
                  <span>Tailwind Config Theme Colors</span>
                  <button
                    type="button"
                    onClick={() => {
                      const twCode = `colors: {\n${paletteColors.map((c, i) => `  'palette-${i + 1}': '${c.hex}',`).join('\n')}\n}`;
                      copyToClipboard(twCode, 'tw-pal');
                    }}
                    className="text-[#1B3A6B] hover:underline flex items-center space-x-1"
                  >
                    {copiedKey === 'tw-pal' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'tw-pal' ? 'Copied' : 'Copy Tailwind'}</span>
                  </button>
                </div>
                <textarea
                  readOnly
                  rows={4}
                  value={`colors: {\n${paletteColors.map((c, i) => `  'palette-${i + 1}': '${c.hex}',`).join('\n')}\n}`}
                  className="w-full p-3 rounded-xl border border-[#CDE1F2] text-[11px] font-mono bg-[#FAF7F2] text-[#3D5A80]"
                />
              </div>
            )}

            {paletteExportTab === 'json' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-[#3D5A80]">
                  <span>JSON Array Export</span>
                  <button
                    type="button"
                    onClick={() => {
                      const jsonCode = JSON.stringify(paletteColors, null, 2);
                      copyToClipboard(jsonCode, 'json-pal');
                    }}
                    className="text-[#1B3A6B] hover:underline flex items-center space-x-1"
                  >
                    {copiedKey === 'json-pal' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'json-pal' ? 'Copied' : 'Copy JSON'}</span>
                  </button>
                </div>
                <textarea
                  readOnly
                  rows={4}
                  value={JSON.stringify(paletteColors, null, 2)}
                  className="w-full p-3 rounded-xl border border-[#CDE1F2] text-[11px] font-mono bg-[#FAF7F2] text-[#3D5A80]"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* 7. IMAGE COMPRESSOR & CONVERTER CONTROLS */}
      {(tool.id === 'image-compressor' || tool.id === 'image-converter' || tool.id === 'jpg-to-png' || tool.id === 'png-to-jpg' || tool.id === 'jpg-to-webp' || tool.id === 'webp-to-jpg') && (
        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Target Output Format</label>
              <select
                value={targetFormat}
                onChange={(e) => setTargetFormat(e.target.value as any)}
                className="w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
              >
                <option value="image/webp">WebP (Next-Gen High Compression)</option>
                <option value="image/jpeg">JPEG / JPG (Universal Standard)</option>
                <option value="image/png">PNG (Lossless with Alpha Transparency)</option>
                <option value="image/x-icon">ICO (Multi-Res Favicon 32x32)</option>
              </select>
            </div>

            {targetFormat !== 'image/png' && targetFormat !== 'image/x-icon' && (
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">
                  Quality Level: {Math.round(quality * 100)}%
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.02"
                  value={quality}
                  onChange={(e) => setQuality(parseFloat(e.target.value))}
                  className="w-full mt-2"
                />
              </div>
            )}

            {targetFormat === 'image/jpeg' && (
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Matte Background (Transparent Fill)</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    value={matteBgColor}
                    onChange={(e) => setMatteBgColor(e.target.value)}
                    className="w-10 h-8 rounded-lg border border-[#CDE1F2] cursor-pointer"
                  />
                  <span className="text-xs font-mono font-semibold text-[#0D1B2A]">{matteBgColor}</span>
                </div>
              </div>
            )}
          </div>

          {/* Real Compression Stats Card */}
          {compressionStats && (
            <div className="p-4 bg-white rounded-xl border border-[#CDE1F2] grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div>
                <span className="text-[11px] text-[#6B8CAE] block">Original File Size</span>
                <span className="text-sm font-bold text-[#0D1B2A]">{formatBytes(compressionStats.originalBytes)}</span>
              </div>
              <div>
                <span className="text-[11px] text-[#6B8CAE] block">Compressed Output</span>
                <span className="text-sm font-bold text-[#1B3A6B]">{formatBytes(compressionStats.newBytes)}</span>
              </div>
              <div>
                <span className="text-[11px] text-[#6B8CAE] block">Bytes Saved</span>
                <span className="text-sm font-bold text-emerald-600">{formatBytes(compressionStats.savedBytes)}</span>
              </div>
              <div>
                <span className="text-[11px] text-[#6B8CAE] block">Reduction Ratio</span>
                <span className="text-sm font-bold text-emerald-600">-{compressionStats.savedPercent}%</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 8. IMAGE RESIZER CONTROLS */}
      {tool.id === 'image-resizer' && (
        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] space-y-4">
          {/* Mode Switcher */}
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={() => setResizeMode('dimensions')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                resizeMode === 'dimensions' ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
              }`}
            >
              Exact Dimensions (px)
            </button>
            <button
              type="button"
              onClick={() => setResizeMode('percentage')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                resizeMode === 'percentage' ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
              }`}
            >
              Percentage Scale (%)
            </button>
          </div>

          {resizeMode === 'dimensions' ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 items-end gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Target Width (px)</label>
                <input
                  type="number"
                  value={resizeWidth}
                  onChange={(e) => handleWidthChange(parseInt(e.target.value) || 1)}
                  className="w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Target Height (px)</label>
                <input
                  type="number"
                  value={resizeHeight}
                  onChange={(e) => handleHeightChange(parseInt(e.target.value) || 1)}
                  className="w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
                />
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setKeepAspectRatio(!keepAspectRatio)}
                  className={`w-full py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors ${
                    keepAspectRatio ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
                  }`}
                >
                  {keepAspectRatio ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                  <span>{keepAspectRatio ? 'Aspect Ratio Locked' : 'Aspect Ratio Unlocked'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">
                Scale: {resizePercent}% ({resizeWidth} × {resizeHeight} px)
              </label>
              <input
                type="range"
                min="10"
                max="300"
                step="5"
                value={resizePercent}
                onChange={(e) => handlePercentageChange(parseInt(e.target.value))}
                className="w-full mt-2"
              />
            </div>
          )}

          {/* Social Media Resizer Presets */}
          <div className="pt-1">
            <span className="block text-xs font-semibold text-[#3D5A80] mb-2">Social Media & Standard Presets</span>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Instagram Square (1080x1080)', w: 1080, h: 1080 },
                { label: 'Instagram Story (1080x1920)', w: 1080, h: 1920 },
                { label: 'YouTube Thumbnail (1280x720)', w: 1280, h: 720 },
                { label: 'Twitter/X Header (1500x500)', w: 1500, h: 500 },
                { label: 'Full HD 1080p (1920x1080)', w: 1920, h: 1080 },
                { label: '4K UHD (3840x2160)', w: 3840, h: 2160 },
              ].map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setResizeWidth(p.w);
                    setResizeHeight(p.h);
                  }}
                  className="px-3 py-1 bg-white hover:bg-[#E8F1FA] border border-[#CDE1F2] rounded-lg text-xs font-semibold text-[#0D1B2A] transition-colors"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 9. IMAGE CROPPER CONTROLS */}
      {tool.id === 'image-cropper' && (
        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="block text-xs font-semibold text-[#3D5A80]">Aspect Ratio Presets</label>
            <div className="flex flex-wrap gap-2">
              {(['1:1', '16:9', '9:16', '4:3', '4:5', '3:2', 'free'] as const).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleCropPresetChange(preset)}
                  className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors ${
                    cropPreset === preset
                      ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                      : 'bg-white text-[#3D5A80] border-[#CDE1F2] hover:border-[#6B8CAE]'
                  }`}
                >
                  {preset.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Crop X Offset</label>
              <input
                type="number"
                value={cropX}
                onChange={(e) => setCropX(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full px-3 py-1.5 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Crop Y Offset</label>
              <input
                type="number"
                value={cropY}
                onChange={(e) => setCropY(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full px-3 py-1.5 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Crop Width</label>
              <input
                type="number"
                value={cropW}
                onChange={(e) => setCropW(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full px-3 py-1.5 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Crop Height</label>
              <input
                type="number"
                value={cropH}
                onChange={(e) => setCropH(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full px-3 py-1.5 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
              />
            </div>
          </div>
        </div>
      )}

      {/* 10. IMAGE ROTATOR & FLIPPER */}
      {tool.id === 'image-rotator' && (
        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] space-y-4">
          <label className="block text-xs font-semibold text-[#3D5A80]">Rotation & Mirror Orientation</label>
          <div className="flex flex-wrap items-center gap-3">
            {[0, 90, 180, 270].map((deg) => (
              <button
                key={deg}
                type="button"
                onClick={() => setRotationAngle(deg)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                  rotationAngle === deg ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
                }`}
              >
                {deg === 0 ? 'Original 0°' : `Rotate ${deg}°`}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setFlipH(!flipH)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                flipH ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
              }`}
            >
              Flip Horizontal
            </button>
            <button
              type="button"
              onClick={() => setFlipV(!flipV)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                flipV ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
              }`}
            >
              Flip Vertical
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#3D5A80] mb-1">
              Arbitrary Free Angle: {rotationAngle}°
            </label>
            <input
              type="range"
              min="-180"
              max="180"
              step="1"
              value={rotationAngle}
              onChange={(e) => setRotationAngle(parseInt(e.target.value))}
              className="w-full mt-1"
            />
          </div>
        </div>
      )}

      {/* 11. IMAGE WATERMARK CONTROLS */}
      {tool.id === 'image-watermark' && (
        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={() => setWatermarkMode('text')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border ${watermarkMode === 'text' ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'}`}
            >
              Text Watermark
            </button>
            <button
              type="button"
              onClick={() => setWatermarkMode('image')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border ${watermarkMode === 'image' ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'}`}
            >
              Logo / Image Watermark
            </button>
          </div>

          {watermarkMode === 'text' ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Watermark Text</label>
                <input
                  type="text"
                  value={watermarkText}
                  onChange={(e) => setWatermarkText(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Font Size ({watermarkFontSize}px)</label>
                <input
                  type="range"
                  min="16"
                  max="120"
                  value={watermarkFontSize}
                  onChange={(e) => setWatermarkFontSize(parseInt(e.target.value))}
                  className="w-full mt-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Color & Opacity ({Math.round(watermarkOpacity * 100)}%)</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    value={watermarkColor}
                    onChange={(e) => setWatermarkColor(e.target.value)}
                    className="w-10 h-8 rounded-lg border border-[#CDE1F2] cursor-pointer"
                  />
                  <input
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.05"
                    value={watermarkOpacity}
                    onChange={(e) => setWatermarkOpacity(parseFloat(e.target.value))}
                    className="flex-1"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Upload Watermark Logo PNG</label>
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/png, image/webp, image/svg+xml"
                  onChange={handleLogoUpload}
                  className="w-full text-xs text-[#0D1B2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Logo Scale ({watermarkLogoScale}%)</label>
                <input
                  type="range"
                  min="5"
                  max="80"
                  value={watermarkLogoScale}
                  onChange={(e) => setWatermarkLogoScale(parseInt(e.target.value))}
                  className="w-full mt-2"
                />
              </div>
            </div>
          )}

          {/* Watermark Position Grid */}
          <div>
            <label className="block text-xs font-semibold text-[#3D5A80] mb-2">Watermark Placement</label>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'bottom-right', label: 'Bottom Right' },
                { id: 'bottom-left', label: 'Bottom Left' },
                { id: 'top-right', label: 'Top Right' },
                { id: 'top-left', label: 'Top Left' },
                { id: 'center', label: 'Center' },
                { id: 'tile', label: 'Full Diagonal Tiled' },
              ].map((pos) => (
                <button
                  key={pos.id}
                  type="button"
                  onClick={() => setWatermarkPosition(pos.id as any)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                    watermarkPosition === pos.id ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
                  }`}
                >
                  {pos.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 12. BRIGHTNESS, CONTRAST, SATURATION & FILTERS */}
      {tool.id === 'image-brightness-contrast' && (
        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#3D5A80]">Fine Color & Exposure Tuning</span>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-bold text-[#1B3A6B] hover:underline flex items-center space-x-1"
            >
              <Undo className="w-3.5 h-3.5" />
              <span>Reset All Sliders</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Brightness ({brightness}%)</label>
              <input
                type="range"
                min="0"
                max="200"
                value={brightness}
                onChange={(e) => setBrightness(parseInt(e.target.value))}
                className="w-full mt-2"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Contrast ({contrast}%)</label>
              <input
                type="range"
                min="0"
                max="200"
                value={contrast}
                onChange={(e) => setContrast(parseInt(e.target.value))}
                className="w-full mt-2"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Saturation ({saturation}%)</label>
              <input
                type="range"
                min="0"
                max="250"
                value={saturation}
                onChange={(e) => setSaturation(parseInt(e.target.value))}
                className="w-full mt-2"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Hue Rotation ({hueRotate}°)</label>
              <input
                type="range"
                min="0"
                max="360"
                value={hueRotate}
                onChange={(e) => setHueRotate(parseInt(e.target.value))}
                className="w-full mt-2"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">
                Color Temperature ({warmth > 0 ? `+${warmth} Warm` : warmth < 0 ? `${warmth} Cool` : 'Neutral'})
              </label>
              <input
                type="range"
                min="-50"
                max="50"
                value={warmth}
                onChange={(e) => setWarmth(parseInt(e.target.value))}
                className="w-full mt-2"
              />
            </div>
          </div>
        </div>
      )}

      {/* 13. GRAYSCALE TOOL */}
      {tool.id === 'grayscale-image' && (
        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Grayscale Amount ({grayscaleVal}%)</label>
              <input
                type="range"
                min="0"
                max="100"
                value={grayscaleVal}
                onChange={(e) => setGrayscaleVal(parseInt(e.target.value))}
                className="w-full mt-2"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Contrast Boost ({contrast}%)</label>
              <input
                type="range"
                min="50"
                max="200"
                value={contrast}
                onChange={(e) => setContrast(parseInt(e.target.value))}
                className="w-full mt-2"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Sepia Tone Tint ({sepiaVal}%)</label>
              <input
                type="range"
                min="0"
                max="100"
                value={sepiaVal}
                onChange={(e) => setSepiaVal(parseInt(e.target.value))}
                className="w-full mt-2"
              />
            </div>
          </div>
        </div>
      )}

      {/* 14. IMAGE BLUR TOOL */}
      {tool.id === 'image-blur' && (
        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] space-y-3">
          <label className="block text-xs font-semibold text-[#3D5A80]">Gaussian Blur Radius ({blurVal}px)</label>
          <input
            type="range"
            min="1"
            max="60"
            value={blurVal}
            onChange={(e) => setBlurVal(parseInt(e.target.value))}
            className="w-full mt-2"
          />
        </div>
      )}

      {/* 15. IMAGE SHARPEN TOOL */}
      {tool.id === 'image-sharpen' && (
        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] space-y-3">
          <label className="block text-xs font-semibold text-[#3D5A80]">Unsharp Convolution Sharpness ({sharpenAmount}%)</label>
          <input
            type="range"
            min="10"
            max="200"
            value={sharpenAmount}
            onChange={(e) => setSharpenAmount(parseInt(e.target.value))}
            className="w-full mt-2"
          />
        </div>
      )}

      {/* 16. IMAGE PIXELATE TOOL */}
      {tool.id === 'image-pixelate' && (
        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] space-y-3">
          <label className="block text-xs font-semibold text-[#3D5A80]">Retro Pixel Block Size ({pixelBlockSize}px)</label>
          <input
            type="range"
            min="2"
            max="64"
            value={pixelBlockSize}
            onChange={(e) => setPixelBlockSize(parseInt(e.target.value))}
            className="w-full mt-2"
          />
        </div>
      )}

      {/* 17. BACKGROUND REMOVER */}
      {tool.id === 'image-background-remover' && (
        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Keying Color</label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  value={keyColorHex}
                  onChange={(e) => setKeyColorHex(e.target.value)}
                  className="w-10 h-8 rounded-lg border border-[#CDE1F2] cursor-pointer"
                />
                <span className="text-xs font-mono font-bold text-[#0D1B2A]">{keyColorHex}</span>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Sensitivity / Tolerance ({bgTolerance})</label>
              <input
                type="range"
                min="5"
                max="90"
                value={bgTolerance}
                onChange={(e) => setBgTolerance(parseInt(e.target.value))}
                className="w-full mt-2"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Edge Feathering Softness ({bgFeather})</label>
              <input
                type="range"
                min="0"
                max="50"
                value={bgFeather}
                onChange={(e) => setBgFeather(parseInt(e.target.value))}
                className="w-full mt-2"
              />
            </div>
          </div>
        </div>
      )}

      {/* 18. IMAGE BORDER GENERATOR */}
      {tool.id === 'image-border-generator' && (
        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="flex items-center space-x-2">
            {(['solid', 'double', 'polaroid'] as const).map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => setBorderStyle(style)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border capitalize ${
                  borderStyle === style ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
                }`}
              >
                {style} Frame
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Border Width ({borderWidth}px)</label>
              <input
                type="range"
                min="4"
                max="100"
                value={borderWidth}
                onChange={(e) => setBorderWidth(parseInt(e.target.value))}
                className="w-full mt-2"
              />
            </div>
            {borderStyle !== 'polaroid' ? (
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Border Color</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    value={borderColor}
                    onChange={(e) => setBorderColor(e.target.value)}
                    className="w-10 h-8 rounded-lg border border-[#CDE1F2] cursor-pointer"
                  />
                  <span className="text-xs font-mono font-bold text-[#0D1B2A]">{borderColor}</span>
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Polaroid Caption Text</label>
                <input
                  type="text"
                  value={polaroidCaption}
                  onChange={(e) => setPolaroidCaption(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs bg-white rounded-xl border border-[#CDE1F2] font-semibold text-[#0D1B2A]"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* 19. ROUNDED CORNERS */}
      {tool.id === 'image-rounded-corners' && (
        <div className="p-5 bg-[#E8F1FA]/40 rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-semibold text-[#3D5A80]">Corner Radius Controls</label>
            <button
              type="button"
              onClick={() => setIsCircleAvatar(!isCircleAvatar)}
              className={`px-3 py-1 rounded-full text-xs font-bold border ${
                isCircleAvatar ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
              }`}
            >
              {isCircleAvatar ? 'Full Circle Avatar Enabled' : 'Enable Circle Avatar Mode'}
            </button>
          </div>

          {!isCircleAvatar && (
            <div>
              <label className="block text-xs font-semibold text-[#3D5A80] mb-1">Corner Radius ({borderRadius}px)</label>
              <input
                type="range"
                min="4"
                max="160"
                value={borderRadius}
                onChange={(e) => setBorderRadius(parseInt(e.target.value))}
                className="w-full mt-2"
              />
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <button
          id="execute-image-process-btn"
          type="button"
          onClick={executeImageProcess}
          disabled={isProcessing || (!imageSrc && tool.id !== 'base64-to-image' && tool.id !== 'image-aspect-ratio-calculator')}
          className="w-full sm:w-auto px-7 py-3 rounded-full font-bold text-xs text-white bg-[#1B3A6B] hover:bg-[#0D1B2A] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2 shadow-xs cursor-pointer"
        >
          {isProcessing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Processing on Canvas...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Process with {tool.name}</span>
            </>
          )}
        </button>

        {processedImageUrl && (
          <a
            id="download-processed-image-btn"
            href={processedImageUrl}
            download={`${tool.slug}_${Date.now()}.${targetFormat === 'image/jpeg' ? 'jpg' : targetFormat === 'image/webp' ? 'webp' : targetFormat === 'image/x-icon' ? 'ico' : 'png'}`}
            className="w-full sm:w-auto px-7 py-3 rounded-full font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-700 transition-colors flex items-center justify-center space-x-2 shadow-xs"
          >
            <Download className="w-4 h-4" />
            <span>Download High-Res Result</span>
          </a>
        )}
      </div>

      {/* Status & Error Messages */}
      {statusMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center space-x-2">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Rendered Result Live Canvas Preview */}
      {processedImageUrl && (
        <div className="mt-6 p-6 bg-[#FAF7F2] rounded-2xl border border-[#CDE1F2] space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-serif-display font-bold uppercase tracking-wider text-[#1B3A6B]">
              Rendered High-Resolution Preview
            </h4>
            {imageSrc && (
              <button
                type="button"
                onClick={() => setCompareMode(!compareMode)}
                className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center space-x-1.5 transition-colors ${
                  compareMode ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'bg-white text-[#3D5A80] border-[#CDE1F2]'
                }`}
              >
                <Split className="w-3.5 h-3.5" />
                <span>{compareMode ? 'Exit Split View' : 'Compare with Original'}</span>
              </button>
            )}
          </div>

          <div className="flex justify-center bg-checkered p-4 rounded-xl border border-[#CDE1F2] overflow-auto max-h-[500px]">
            {compareMode && imageSrc ? (
              <div className="relative max-h-96 select-none">
                <img
                  src={imageSrc}
                  alt="Original"
                  className="max-h-96 object-contain rounded-lg"
                />
                <div
                  className="absolute inset-0 overflow-hidden rounded-lg"
                  style={{ width: `${compareSlider}%` }}
                >
                  <img
                    src={processedImageUrl}
                    alt="Processed"
                    className="max-h-96 object-contain rounded-lg"
                  />
                </div>
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg cursor-ew-resize"
                  style={{ left: `${compareSlider}%` }}
                />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={compareSlider}
                  onChange={(e) => setCompareSlider(parseInt(e.target.value))}
                  className="absolute bottom-2 left-4 right-4 z-10 opacity-80 hover:opacity-100"
                />
              </div>
            ) : (
              <img
                src={processedImageUrl}
                alt="Processed output"
                className="max-h-96 object-contain rounded-lg shadow-sm"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};
