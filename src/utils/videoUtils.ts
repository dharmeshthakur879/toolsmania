/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Video and Audio Processing Utilities
 * Client-side canvas, Web Audio, and format transcoding utilities.
 */

export interface SubtitleItem {
  id: number;
  start: number; // in seconds
  end: number;   // in seconds
  text: string;
}

export interface VideoMetadata {
  name: string;
  size: number;
  type: string;
  duration: number;
  width: number;
  height: number;
  aspectRatio: string;
  estimatedFps: number;
  estimatedBitrateKbps: number;
  hasAudio: boolean;
  audioSampleRate?: number;
  audioChannels?: number;
}

/**
 * Format seconds to HH:MM:SS or MM:SS
 */
export function formatTime(seconds: number, includeMs = false): string {
  if (isNaN(seconds) || seconds < 0) seconds = 0;
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 1000);

  const mStr = String(m).padStart(2, '0');
  const sStr = String(s).padStart(2, '0');

  if (h > 0) {
    const hStr = String(h).padStart(2, '0');
    return includeMs ? `${hStr}:${mStr}:${sStr}.${String(ms).padStart(3, '0')}` : `${hStr}:${mStr}:${sStr}`;
  }

  return includeMs ? `${mStr}:${sStr}.${String(ms).padStart(3, '0')}` : `${mStr}:${sStr}`;
}

/**
 * Parse SRT or WebVTT subtitles
 */
export function parseSrtSubtitles(rawText: string): SubtitleItem[] {
  const items: SubtitleItem[] = [];
  // Normalize line endings
  const clean = rawText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  const blocks = clean.split(/\n\n+/);

  let fallbackId = 1;

  for (const block of blocks) {
    const lines = block.trim().split('\n');
    if (lines.length === 0) continue;

    let timeLineIndex = -1;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].includes('-->')) {
        timeLineIndex = i;
        break;
      }
    }

    if (timeLineIndex !== -1) {
      const timeLine = lines[timeLineIndex];
      const [startStr, endStr] = timeLine.split('-->').map((s) => s.trim());

      const parseTimestamp = (str: string): number => {
        const cleaned = str.replace(',', '.').trim();
        const parts = cleaned.split(':');
        if (parts.length === 3) {
          return parseFloat(parts[0]) * 3600 + parseFloat(parts[1]) * 60 + parseFloat(parts[2]);
        } else if (parts.length === 2) {
          return parseFloat(parts[0]) * 60 + parseFloat(parts[1]);
        }
        return parseFloat(cleaned) || 0;
      };

      const start = parseTimestamp(startStr);
      const end = parseTimestamp(endStr);
      const text = lines.slice(timeLineIndex + 1).join('\n').trim();

      if (!isNaN(start) && !isNaN(end) && end > start && text) {
        items.push({
          id: fallbackId++,
          start,
          end,
          text,
        });
      }
    }
  }

  return items;
}

/**
 * Convert an AudioBuffer to standard 16-bit PCM WAV Blob
 */
export function audioBufferToWavBlob(buffer: AudioBuffer): Blob {
  const numOfChannels = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const format = 1; // PCM
  const bitDepth = 16;
  const bytesPerSample = bitDepth / 8;
  const blockAlign = numOfChannels * bytesPerSample;
  const dataSize = buffer.length * blockAlign;
  const bufferLength = 44 + dataSize;

  const arrayBuffer = new ArrayBuffer(bufferLength);
  const view = new DataView(arrayBuffer);

  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  // RIFF identifier
  writeString(0, 'RIFF');
  // RIFF chunk length
  view.setUint32(4, 36 + dataSize, true);
  // RIFF type
  writeString(8, 'WAVE');
  // format chunk identifier
  writeString(12, 'fmt ');
  // format chunk length
  view.setUint32(16, 16, true);
  // sample format (raw PCM)
  view.setUint16(20, format, true);
  // channel count
  view.setUint16(22, numOfChannels, true);
  // sample rate
  view.setUint32(24, sampleRate, true);
  // byte rate (sample rate * block align)
  view.setUint32(28, sampleRate * blockAlign, true);
  // block align (channel count * bytes per sample)
  view.setUint16(32, blockAlign, true);
  // bits per sample
  view.setUint16(34, bitDepth, true);
  // data chunk identifier
  writeString(36, 'data');
  // data chunk length
  view.setUint32(40, dataSize, true);

  // Write interleaved PCM samples
  let offset = 44;
  for (let i = 0; i < buffer.length; i++) {
    for (let ch = 0; ch < numOfChannels; ch++) {
      let sample = buffer.getChannelData(ch)[i];
      // Clamp between -1 and 1
      sample = Math.max(-1, Math.min(1, sample));
      // Convert to 16-bit signed integer
      const intSample = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
      view.setInt16(offset, intSample, true);
      offset += 2;
    }
  }

  return new Blob([arrayBuffer], { type: 'audio/wav' });
}

/**
 * Decode audio buffer from file
 */
export async function decodeAudioFromFile(file: File): Promise<AudioBuffer> {
  const arrayBuffer = await file.arrayBuffer();
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  const audioCtx = new AudioContextClass();
  try {
    return await audioCtx.decodeAudioData(arrayBuffer);
  } finally {
    if (audioCtx.state !== 'closed') {
      audioCtx.close().catch(() => {});
    }
  }
}

/**
 * Reverse an AudioBuffer channels in place or return a new reversed AudioBuffer
 */
export function reverseAudioBuffer(buffer: AudioBuffer, audioCtx: AudioContext): AudioBuffer {
  const reversed = audioCtx.createBuffer(
    buffer.numberOfChannels,
    buffer.length,
    buffer.sampleRate
  );

  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const srcData = buffer.getChannelData(ch);
    const destData = reversed.getChannelData(ch);
    for (let i = 0, j = buffer.length - 1; i < buffer.length; i++, j--) {
      destData[i] = srcData[j];
    }
  }

  return reversed;
}

/**
 * Compute greatest common divisor for aspect ratio formatting
 */
export function getAspectRatio(width: number, height: number): string {
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const divisor = gcd(width, height);
  const w = width / divisor;
  const h = height / divisor;
  if ((w === 16 && h === 9) || (w === 9 && h === 16) || (w === 4 && h === 3) || (w === 1 && h === 1) || (w === 4 && h === 5) || (w === 21 && h === 9)) {
    return `${w}:${h}`;
  }
  // Decimal estimation if uncommon
  const ratio = (width / height).toFixed(2);
  return `${width}x${height} (~${ratio}:1)`;
}
