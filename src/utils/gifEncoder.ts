/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Lightweight, high-performance, pure TypeScript GIF89a encoder
 * Supports 256-color palette quantization, LZW compression, and variable frame delays.
 */

export interface GifFrameOptions {
  delayMs?: number; // Delay in milliseconds (default 100ms = 10 fps)
  transparent?: number; // Transparent color index or -1
}

export class GifEncoder {
  private width: number;
  private height: number;
  private stream: number[] = [];
  private loopCount: number = 0; // 0 = infinite loop

  constructor(width: number, height: number, loopCount = 0) {
    this.width = width;
    this.height = height;
    this.loopCount = loopCount;
    this.writeHeader();
  }

  private writeHeader() {
    // Header 'GIF89a'
    this.writeString('GIF89a');

    // Logical Screen Descriptor
    this.writeShort(this.width);
    this.writeShort(this.height);
    // Packed field: Global Color Table Flag = 0, Color Res = 7 (8 bits), Sort = 0, GCT Size = 0
    this.writeByte(0x70);
    this.writeByte(0); // Background Color Index
    this.writeByte(0); // Pixel Aspect Ratio (1:1)

    // Netscape 2.0 Application Extension for looping
    this.writeByte(0x21); // Extension Introducer
    this.writeByte(0xff); // Application Extension Label
    this.writeByte(11);   // Block Size
    this.writeString('NETSCAPE2.0');
    this.writeByte(3);    // Sub-block Size
    this.writeByte(1);    // Loop sub-block ID
    this.writeShort(this.loopCount); // 0 = infinite
    this.writeByte(0);    // Block Terminator
  }

  public addFrame(imageData: ImageData, options: GifFrameOptions = {}) {
    const delayCentisecs = Math.max(1, Math.round((options.delayMs || 100) / 10));
    const { pixels, palette } = this.quantizeColors(imageData);

    // Graphic Control Extension
    this.writeByte(0x21); // Extension Introducer
    this.writeByte(0xf9); // Graphic Control Label
    this.writeByte(4);    // Byte Size
    // Packed Field: Reserved 3 bits, Disposal Method (2 = restore to background), User Input (0), Transparent Color Flag (0)
    this.writeByte(0x08); 
    this.writeShort(delayCentisecs); // Delay time in 1/100ths of a second
    this.writeByte(0);    // Transparent color index
    this.writeByte(0);    // Block Terminator

    // Image Descriptor
    this.writeByte(0x2c); // Image Separator
    this.writeShort(0);   // Image Left Position
    this.writeShort(0);   // Image Top Position
    this.writeShort(this.width);
    this.writeShort(this.height);

    // Local Color Table Flag (1), Interlace (0), Sort (0), LCT Size (7 => 256 colors)
    this.writeByte(0x87);

    // Write Local Color Table (256 * 3 bytes)
    for (let i = 0; i < 256; i++) {
      if (i < palette.length) {
        this.writeByte(palette[i][0]);
        this.writeByte(palette[i][1]);
        this.writeByte(palette[i][2]);
      } else {
        this.writeByte(0);
        this.writeByte(0);
        this.writeByte(0);
      }
    }

    // LZW Compression
    this.writeLzw(pixels);
  }

  public finish(): Blob {
    this.writeByte(0x3b); // GIF Trailer
    const uint8Array = new Uint8Array(this.stream);
    return new Blob([uint8Array], { type: 'image/gif' });
  }

  private writeByte(b: number) {
    this.stream.push(b & 0xff);
  }

  private writeShort(s: number) {
    this.stream.push(s & 0xff);
    this.stream.push((s >> 8) & 0xff);
  }

  private writeString(str: string) {
    for (let i = 0; i < str.length; i++) {
      this.writeByte(str.charCodeAt(i));
    }
  }

  /**
   * Color quantization: Median Cut / Popularity histogram into 256 colors
   */
  private quantizeColors(imageData: ImageData): { pixels: Uint8Array; palette: number[][] } {
    const data = imageData.data;
    const numPixels = this.width * this.height;
    const pixels = new Uint8Array(numPixels);

    // Sample color occurrences with 5-bit RGB quantization for fast grouping
    const colorMap = new Map<number, { r: number; g: number; b: number; count: number }>();

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      // 15-bit quantized key (5 bits per channel)
      const key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
      const existing = colorMap.get(key);
      if (existing) {
        existing.r += r;
        existing.g += g;
        existing.b += b;
        existing.count++;
      } else {
        colorMap.set(key, { r, g, b, count: 1 });
      }
    }

    // Sort by popularity
    const sorted = Array.from(colorMap.values()).sort((a, b) => b.count - a.count);
    const paletteSize = Math.min(256, Math.max(16, sorted.length));
    const palette: number[][] = [];

    for (let i = 0; i < paletteSize; i++) {
      const item = sorted[i];
      palette.push([
        Math.round(item.r / item.count),
        Math.round(item.g / item.count),
        Math.round(item.b / item.count),
      ]);
    }

    // Fill remaining palette if less than 256
    while (palette.length < 256) {
      palette.push([0, 0, 0]);
    }

    // Map each pixel to closest palette index using squared euclidean distance with lookup cache
    const lookupCache = new Map<number, number>();

    for (let i = 0, p = 0; i < data.length; i += 4, p++) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const key = (r << 16) | (g << 8) | b;

      let bestIndex = lookupCache.get(key);
      if (bestIndex === undefined) {
        let minDist = Infinity;
        bestIndex = 0;
        for (let j = 0; j < paletteSize; j++) {
          const pr = palette[j][0];
          const pg = palette[j][1];
          const pb = palette[j][2];
          const dist = (r - pr) * (r - pr) + (g - pg) * (g - pg) + (b - pb) * (b - pb);
          if (dist < minDist) {
            minDist = dist;
            bestIndex = j;
            if (dist === 0) break;
          }
        }
        lookupCache.set(key, bestIndex);
      }
      pixels[p] = bestIndex;
    }

    return { pixels, palette };
  }

  /**
   * LZW encoder implementation for GIF data streams
   */
  private writeLzw(pixels: Uint8Array) {
    const minCodeSize = 8;
    this.writeByte(minCodeSize); // LZW Minimum Code Size

    const clearCode = 1 << minCodeSize; // 256
    const eoiCode = clearCode + 1;       // 257

    let codeSize = minCodeSize + 1;
    let nextCode = eoiCode + 1;
    const maxCode = 4095;

    const dictionary = new Map<string, number>();

    const resetDictionary = () => {
      dictionary.clear();
      codeSize = minCodeSize + 1;
      nextCode = eoiCode + 1;
    };

    let curAccum = 0;
    let curBits = 0;
    const packet: number[] = [];

    const flushPacket = () => {
      if (packet.length > 0) {
        this.writeByte(packet.length);
        for (let i = 0; i < packet.length; i++) {
          this.writeByte(packet[i]);
        }
        packet.length = 0;
      }
    };

    const emitCode = (c: number) => {
      curAccum |= c << curBits;
      curBits += codeSize;
      while (curBits >= 8) {
        packet.push(curAccum & 0xff);
        curAccum >>= 8;
        curBits -= 8;
        if (packet.length === 254) {
          flushPacket();
        }
      }
    };

    emitCode(clearCode);

    let prefix = String.fromCharCode(pixels[0]);

    for (let i = 1; i < pixels.length; i++) {
      const c = String.fromCharCode(pixels[i]);
      const combined = prefix + c;

      if (dictionary.has(combined)) {
        prefix = combined;
      } else {
        // Output code for prefix
        if (prefix.length === 1) {
          emitCode(prefix.charCodeAt(0));
        } else {
          emitCode(dictionary.get(prefix)!);
        }

        if (nextCode <= maxCode) {
          dictionary.set(combined, nextCode++);
          if (nextCode > (1 << codeSize) && codeSize < 12) {
            codeSize++;
          }
        } else {
          // Dictionary full, emit clear
          emitCode(clearCode);
          resetDictionary();
        }

        prefix = c;
      }
    }

    if (prefix.length === 1) {
      emitCode(prefix.charCodeAt(0));
    } else if (prefix.length > 1) {
      emitCode(dictionary.get(prefix)!);
    }

    emitCode(eoiCode);

    if (curBits > 0) {
      packet.push(curAccum & 0xff);
    }
    flushPacket();
    this.writeByte(0); // Block Terminator
  }
}
