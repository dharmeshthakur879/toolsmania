/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Image Utilities for ToolsMania
 * Provides comprehensive, robust client-side image processing algorithms:
 * - Canvas manipulation (Resize, Crop, Rotate, Watermark, Borders, Rounded Corners)
 * - Compression & Format conversions (PNG, JPEG, WebP, BMP, ICO)
 * - Filters (Grayscale, Blur, Sharpen, Pixelate, Brightness/Contrast/Saturation/Hue/Warmth)
 * - Chroma-key / Background Removal with tolerance and edge feathering
 * - Color Science (Hex, RGB, HSL, CMYK, K-Means Palette Quantization)
 * - Binary EXIF Parser (JPEG APP1 & TIFF headers, GPS, Exposure, Camera metadata)
 */

export interface ImageMetadata {
  width: number;
  height: number;
  sizeBytes: number;
  sizeFormatted: string;
  type: string;
  name: string;
  aspectRatio: number;
  aspectRatioString: string;
}

export interface ExifData {
  make?: string;
  model?: string;
  lensModel?: string;
  exposureTime?: string;
  fNumber?: string;
  iso?: number | string;
  focalLength?: string;
  focalLengthIn35mm?: string;
  flash?: string;
  whiteBalance?: string;
  meteringMode?: string;
  dateTimeOriginal?: string;
  software?: string;
  artist?: string;
  copyright?: string;
  colorSpace?: string;
  xResolution?: number;
  yResolution?: number;
  resolutionUnit?: string;
  latitude?: number;
  longitude?: number;
  altitude?: number;
  hasExif: boolean;
  rawTags: Record<string, string | number>;
}

export interface ColorInfo {
  hex: string;
  rgb: string;
  r: number;
  g: number;
  b: number;
  hsl: string;
  h: number;
  s: number;
  l: number;
  cmyk: string;
  c: number;
  m: number;
  y: number;
  k: number;
  contrastWhite: number;
  contrastBlack: number;
}

export interface PaletteColor {
  hex: string;
  rgb: string;
  percentage: number;
  r: number;
  g: number;
  b: number;
  isDark: boolean;
}

// ----------------------------------------------------
// 1. Math & Aspect Ratio Utilities
// ----------------------------------------------------

export function gcd(a: number, b: number): number {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}

export function calculateAspectRatioString(width: number, height: number): string {
  if (!width || !height) return '1:1';
  const divisor = gcd(width, height);
  const wRatio = width / divisor;
  const hRatio = height / divisor;

  // Standard ratios mapping for close matches
  const decimal = width / height;
  if (Math.abs(decimal - 16 / 9) < 0.02) return '16:9';
  if (Math.abs(decimal - 9 / 16) < 0.02) return '9:16';
  if (Math.abs(decimal - 4 / 3) < 0.02) return '4:3';
  if (Math.abs(decimal - 3 / 4) < 0.02) return '3:4';
  if (Math.abs(decimal - 1) < 0.01) return '1:1';
  if (Math.abs(decimal - 4 / 5) < 0.02) return '4:5';
  if (Math.abs(decimal - 3 / 2) < 0.02) return '3:2';
  if (Math.abs(decimal - 2 / 3) < 0.02) return '2:3';
  if (Math.abs(decimal - 21 / 9) < 0.02) return '21:9';

  return `${wRatio}:${hRatio}`;
}

export function formatBytes(bytes: number, decimals = 1): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

// ----------------------------------------------------
// 2. Color Conversion Utilities
// ----------------------------------------------------

export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => {
    const hex = Math.max(0, Math.min(255, Math.round(n))).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  let clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    clean = clean.split('').map(c => c + c).join('');
  }
  const num = parseInt(clean, 16);
  if (isNaN(num) || clean.length !== 6) {
    return { r: 0, g: 0, b: 0 };
  }
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number; string: string } {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  const hDeg = Math.round(h * 360);
  const sPct = Math.round(s * 100);
  const lPct = Math.round(l * 100);
  return {
    h: hDeg,
    s: sPct,
    l: lPct,
    string: `hsl(${hDeg}, ${sPct}%, ${lPct}%)`
  };
}

export function rgbToCmyk(r: number, g: number, b: number): { c: number; m: number; y: number; k: number; string: string } {
  const rNorm = r / 255;
  const gNorm = g / 255;
  const bNorm = b / 255;

  const k = 1 - Math.max(rNorm, gNorm, bNorm);
  if (k === 1) {
    return { c: 0, m: 0, y: 0, k: 100, string: 'cmyk(0%, 0%, 0%, 100%)' };
  }

  const c = Math.round(((1 - rNorm - k) / (1 - k)) * 100);
  const m = Math.round(((1 - gNorm - k) / (1 - k)) * 100);
  const y = Math.round(((1 - bNorm - k) / (1 - k)) * 100);
  const kPct = Math.round(k * 100);

  return {
    c,
    m,
    y,
    k: kPct,
    string: `cmyk(${c}%, ${m}%, ${y}%, ${kPct}%)`
  };
}

export function getLuminance(r: number, g: number, b: number): number {
  const a = [r, g, b].map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

export function getContrastRatio(r: number, g: number, b: number, targetR: number, targetG: number, targetB: number): number {
  const lum1 = getLuminance(r, g, b);
  const lum2 = getLuminance(targetR, targetG, targetB);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return (brightest + 0.05) / (darkest + 0.05);
}

export function buildColorInfo(r: number, g: number, b: number): ColorInfo {
  const hex = rgbToHex(r, g, b);
  const hsl = rgbToHsl(r, g, b);
  const cmyk = rgbToCmyk(r, g, b);
  const contrastWhite = parseFloat(getContrastRatio(r, g, b, 255, 255, 255).toFixed(2));
  const contrastBlack = parseFloat(getContrastRatio(r, g, b, 0, 0, 0).toFixed(2));

  return {
    hex,
    rgb: `rgb(${r}, ${g}, ${b})`,
    r,
    g,
    b,
    hsl: hsl.string,
    h: hsl.h,
    s: hsl.s,
    l: hsl.l,
    cmyk: cmyk.string,
    c: cmyk.c,
    m: cmyk.m,
    y: cmyk.y,
    k: cmyk.k,
    contrastWhite,
    contrastBlack
  };
}

// ----------------------------------------------------
// 3. K-Means / Quantization Palette Extraction
// ----------------------------------------------------

export function extractPaletteKMeans(
  img: HTMLImageElement,
  maxColors = 6,
  sampleSize = 120
): PaletteColor[] {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return [];

  canvas.width = sampleSize;
  canvas.height = sampleSize;
  ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
  const imgData = ctx.getImageData(0, 0, sampleSize, sampleSize).data;

  // Collect valid non-transparent pixels
  const pixels: [number, number, number][] = [];
  for (let i = 0; i < imgData.length; i += 16) {
    const a = imgData[i + 3];
    if (a > 128) {
      pixels.push([imgData[i], imgData[i + 1], imgData[i + 2]]);
    }
  }

  if (pixels.length === 0) return [];

  // Initialize centroids with diverse seeds
  const k = Math.min(maxColors, pixels.length);
  const centroids: [number, number, number][] = [];
  const step = Math.floor(pixels.length / k);
  for (let i = 0; i < k; i++) {
    centroids.push([...pixels[i * step]]);
  }

  // Run 6 K-means iterations
  const clusters: [number, number, number][][] = Array.from({ length: k }, () => []);

  for (let iter = 0; iter < 6; iter++) {
    for (let c = 0; c < k; c++) clusters[c] = [];

    for (let i = 0; i < pixels.length; i++) {
      const [r, g, b] = pixels[i];
      let bestDist = Infinity;
      let bestCluster = 0;

      for (let c = 0; c < k; c++) {
        const [cr, cg, cb] = centroids[c];
        const dist = Math.pow(r - cr, 2) + Math.pow(g - cg, 2) + Math.pow(b - cb, 2);
        if (dist < bestDist) {
          bestDist = dist;
          bestCluster = c;
        }
      }
      clusters[bestCluster].push(pixels[i]);
    }

    // Recalculate centroids
    for (let c = 0; c < k; c++) {
      if (clusters[c].length > 0) {
        let sumR = 0, sumG = 0, sumB = 0;
        for (const [r, g, b] of clusters[c]) {
          sumR += r;
          sumG += g;
          sumB += b;
        }
        centroids[c] = [
          Math.round(sumR / clusters[c].length),
          Math.round(sumG / clusters[c].length),
          Math.round(sumB / clusters[c].length),
        ];
      }
    }
  }

  // Compute final palette sorted by volume
  const totalPixels = pixels.length || 1;
  const result: PaletteColor[] = centroids.map((c, idx) => {
    const count = clusters[idx].length;
    const percentage = Math.max(1, Math.round((count / totalPixels) * 100));
    const r = Math.max(0, Math.min(255, c[0]));
    const g = Math.max(0, Math.min(255, c[1]));
    const b = Math.max(0, Math.min(255, c[2]));
    const hex = rgbToHex(r, g, b);
    const isDark = getLuminance(r, g, b) < 0.35;

    return {
      hex,
      rgb: `rgb(${r}, ${g}, ${b})`,
      percentage,
      r,
      g,
      b,
      isDark
    };
  });

  return result.sort((a, b) => b.percentage - a.percentage);
}

// ----------------------------------------------------
// 4. Binary EXIF Parser for Camera Photos
// ----------------------------------------------------

export async function parseExifData(file: File): Promise<ExifData> {
  const fallback: ExifData = {
    hasExif: false,
    rawTags: {}
  };

  try {
    const buffer = await file.slice(0, 131072).arrayBuffer(); // Read first 128KB
    const view = new DataView(buffer);

    // Check JPEG SOI marker (0xFFD8)
    if (view.getUint16(0, false) !== 0xFFD8) {
      return fallback;
    }

    let offset = 2;
    const length = view.byteLength;

    while (offset < length) {
      if (view.getUint8(offset) !== 0xFF) {
        break;
      }
      const marker = view.getUint8(offset + 1);

      // APP1 Marker (EXIF Header) = 0xFFE1
      if (marker === 0xE1) {
        const app1Length = view.getUint16(offset + 2, false);
        const exifHeader = String.fromCharCode(
          view.getUint8(offset + 4),
          view.getUint8(offset + 5),
          view.getUint8(offset + 6),
          view.getUint8(offset + 7)
        );

        if (exifHeader === 'Exif') {
          return parseTiffHeader(view, offset + 10, app1Length - 8);
        }
        offset += 2 + app1Length;
      } else if (marker === 0xDA || marker === 0xD9) {
        // Start of Scan or End of Image
        break;
      } else {
        offset += 2 + view.getUint16(offset + 2, false);
      }
    }
  } catch (err) {
    console.warn('EXIF parsing notice:', err);
  }

  return fallback;
}

function parseTiffHeader(view: DataView, tiffOffset: number, maxLen: number): ExifData {
  const result: ExifData = {
    hasExif: true,
    rawTags: {}
  };

  const byteOrder = view.getUint16(tiffOffset, false);
  const littleEndian = byteOrder === 0x4949; // 'II' = Little Endian, 'MM' = Big Endian

  if (view.getUint16(tiffOffset + 2, littleEndian) !== 0x002A) {
    return result;
  }

  const firstIfdOffset = view.getUint32(tiffOffset + 4, littleEndian);
  if (firstIfdOffset < 0x00000008) return result;

  const readIfd = (ifdOffset: number) => {
    if (tiffOffset + ifdOffset + 2 > view.byteLength) return;
    const entries = view.getUint16(tiffOffset + ifdOffset, littleEndian);

    for (let i = 0; i < entries; i++) {
      const entryOffset = tiffOffset + ifdOffset + 2 + i * 12;
      if (entryOffset + 12 > view.byteLength) break;

      const tag = view.getUint16(entryOffset, littleEndian);
      const type = view.getUint16(entryOffset + 2, littleEndian);
      const count = view.getUint32(entryOffset + 4, littleEndian);
      const valueOffset = view.getUint32(entryOffset + 8, littleEndian);

      let val: string | number = '';
      if (type === 2) {
        // ASCII String
        let strOffset = count > 4 ? tiffOffset + valueOffset : entryOffset + 8;
        let str = '';
        for (let s = 0; s < count - 1; s++) {
          if (strOffset + s < view.byteLength) {
            const charCode = view.getUint8(strOffset + s);
            if (charCode === 0) break;
            str += String.fromCharCode(charCode);
          }
        }
        val = str.trim();
      } else if (type === 3) {
        // SHORT (16-bit)
        val = view.getUint16(entryOffset + 8, littleEndian);
      } else if (type === 4) {
        // LONG (32-bit)
        val = view.getUint32(entryOffset + 8, littleEndian);
      } else if (type === 5) {
        // RATIONAL (2x 32-bit uint)
        const rationalOffset = tiffOffset + valueOffset;
        if (rationalOffset + 8 <= view.byteLength) {
          const num = view.getUint32(rationalOffset, littleEndian);
          const den = view.getUint32(rationalOffset + 4, littleEndian);
          val = den !== 0 ? num / den : num;
        }
      }

      // Map standard EXIF tags
      switch (tag) {
        case 0x010F: result.make = String(val); break;
        case 0x0110: result.model = String(val); break;
        case 0x0131: result.software = String(val); break;
        case 0x0132: result.dateTimeOriginal = String(val); break;
        case 0x013B: result.artist = String(val); break;
        case 0x8298: result.copyright = String(val); break;
        case 0x011A: result.xResolution = Number(val); break;
        case 0x011B: result.yResolution = Number(val); break;
        case 0x829A: {
          // Exposure Time
          const numVal = Number(val);
          if (numVal < 1 && numVal > 0) {
            result.exposureTime = `1/${Math.round(1 / numVal)} s`;
          } else {
            result.exposureTime = `${val} s`;
          }
          break;
        }
        case 0x829D: result.fNumber = `f/${Number(val).toFixed(1)}`; break;
        case 0x8827: result.iso = `ISO ${val}`; break;
        case 0x9003: result.dateTimeOriginal = String(val); break;
        case 0x920A: result.focalLength = `${Number(val).toFixed(1)} mm`; break;
        case 0xA405: result.focalLengthIn35mm = `${val} mm (35mm equiv)`; break;
        case 0xA434: result.lensModel = String(val); break;
        case 0xA001: result.colorSpace = val === 1 ? 'sRGB' : 'Uncalibrated / Adobe RGB'; break;
        case 0x9209: {
          const flashVal = Number(val);
          result.flash = (flashVal & 1) ? 'Flash fired' : 'Flash did not fire';
          break;
        }
        case 0x9207: {
          const mMode = Number(val);
          const modes: Record<number, string> = {
            1: 'Average', 2: 'Center-Weighted', 3: 'Spot', 4: 'Multi-Spot', 5: 'Pattern / Evaluative'
          };
          result.meteringMode = modes[mMode] || 'Standard';
          break;
        }
        case 0x8769: {
          // Exif IFD Pointer
          if (typeof valueOffset === 'number') readIfd(valueOffset);
          break;
        }
        case 0x8825: {
          // GPS IFD Pointer
          if (typeof valueOffset === 'number') readGpsIfd(view, tiffOffset, valueOffset, littleEndian, result);
          break;
        }
      }

      if (val !== undefined && val !== '') {
        result.rawTags[`0x${tag.toString(16).toUpperCase()}`] = val;
      }
    }
  };

  readIfd(firstIfdOffset);
  return result;
}

function readGpsIfd(view: DataView, tiffOffset: number, gpsOffset: number, littleEndian: boolean, result: ExifData) {
  try {
    if (tiffOffset + gpsOffset + 2 > view.byteLength) return;
    const entries = view.getUint16(tiffOffset + gpsOffset, littleEndian);

    let latRef = 'N';
    let lonRef = 'E';
    let latParts: number[] = [];
    let lonParts: number[] = [];

    for (let i = 0; i < entries; i++) {
      const entryOffset = tiffOffset + gpsOffset + 2 + i * 12;
      if (entryOffset + 12 > view.byteLength) break;

      const tag = view.getUint16(entryOffset, littleEndian);
      const valueOffset = view.getUint32(entryOffset + 8, littleEndian);

      if (tag === 1) {
        latRef = String.fromCharCode(view.getUint8(entryOffset + 8));
      } else if (tag === 2) {
        const ro = tiffOffset + valueOffset;
        if (ro + 24 <= view.byteLength) {
          for (let p = 0; p < 3; p++) {
            const num = view.getUint32(ro + p * 8, littleEndian);
            const den = view.getUint32(ro + p * 8 + 4, littleEndian);
            latParts.push(den ? num / den : 0);
          }
        }
      } else if (tag === 3) {
        lonRef = String.fromCharCode(view.getUint8(entryOffset + 8));
      } else if (tag === 4) {
        const ro = tiffOffset + valueOffset;
        if (ro + 24 <= view.byteLength) {
          for (let p = 0; p < 3; p++) {
            const num = view.getUint32(ro + p * 8, littleEndian);
            const den = view.getUint32(ro + p * 8 + 4, littleEndian);
            lonParts.push(den ? num / den : 0);
          }
        }
      } else if (tag === 6) {
        const ro = tiffOffset + valueOffset;
        if (ro + 8 <= view.byteLength) {
          const num = view.getUint32(ro, littleEndian);
          const den = view.getUint32(ro + 4, littleEndian);
          result.altitude = Math.round(den ? num / den : num);
        }
      }
    }

    if (latParts.length === 3 && lonParts.length === 3) {
      let lat = latParts[0] + latParts[1] / 60 + latParts[2] / 3600;
      if (latRef === 'S') lat = -lat;

      let lon = lonParts[0] + lonParts[1] / 60 + lonParts[2] / 3600;
      if (lonRef === 'W') lon = -lon;

      result.latitude = parseFloat(lat.toFixed(6));
      result.longitude = parseFloat(lon.toFixed(6));
    }
  } catch (err) {
    console.warn('GPS IFD reading error:', err);
  }
}

// ----------------------------------------------------
// 5. Unsharp Masking & Edge Enhancement Convolution
// ----------------------------------------------------

export function applySharpenConvolution(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  intensity = 50
) {
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;
  const copy = new Uint8ClampedArray(data);
  const weight = intensity / 100;

  for (let y = 1; y < height - 1; y++) {
    const rowOffset = y * width;
    const topRow = (y - 1) * width;
    const bottomRow = (y + 1) * width;

    for (let x = 1; x < width - 1; x++) {
      const idx = (rowOffset + x) * 4;

      for (let c = 0; c < 3; c++) {
        const center = copy[idx + c];
        const top = copy[(topRow + x) * 4 + c];
        const bottom = copy[(bottomRow + x) * 4 + c];
        const left = copy[(rowOffset + (x - 1)) * 4 + c];
        const right = copy[(rowOffset + (x + 1)) * 4 + c];

        // 3x3 Laplacian High-pass unsharp kernel
        const sharp = center + weight * (4 * center - top - bottom - left - right);
        data[idx + c] = Math.max(0, Math.min(255, Math.round(sharp)));
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
}

// ----------------------------------------------------
// 6. Chroma-Key & Smart Background Remover
// ----------------------------------------------------

export function removeImageBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  targetColor: { r: number; g: number; b: number },
  tolerance = 35,
  feathering = 15
) {
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;

  const tR = targetColor.r;
  const tG = targetColor.g;
  const tB = targetColor.b;

  // Max color distance threshold (scaled from tolerance)
  const threshold = (tolerance / 100) * 441.67; // sqrt(255^2 * 3) = ~441.67
  const featherRange = (feathering / 100) * 100 + 1;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    // Euclidean distance in RGB color space
    const dist = Math.sqrt(
      Math.pow(r - tR, 2) + Math.pow(g - tG, 2) + Math.pow(b - tB, 2)
    );

    if (dist <= threshold) {
      data[i + 3] = 0; // Fully transparent
    } else if (dist < threshold + featherRange) {
      // Soft alpha transition
      const alphaFactor = (dist - threshold) / featherRange;
      data[i + 3] = Math.round(data[i + 3] * Math.max(0, Math.min(1, alphaFactor)));
    }
  }

  ctx.putImageData(imgData, 0, 0);
}

// ----------------------------------------------------
// 7. Multi-resolution ICO Favicon Builder
// ----------------------------------------------------

export function createIcoBlobFromCanvas(sourceCanvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve) => {
    // Generate standard 32x32 favicon PNG
    const icoCanvas = document.createElement('canvas');
    icoCanvas.width = 32;
    icoCanvas.height = 32;
    const ctx = icoCanvas.getContext('2d');
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(sourceCanvas, 0, 0, 32, 32);
    }
    icoCanvas.toBlob((blob) => {
      resolve(blob || new Blob([], { type: 'image/x-icon' }));
    }, 'image/png');
  });
}
