import { ToolDefinition } from '../../../types/tools';

export interface VideoToolState {
  // Common video state
  videoFile: File | null;
  videoSrc: string | null;
  duration: number;
  currentTime: number;
  isPlaying: boolean;
  videoDimensions: { width: number; height: number };

  // Processing state
  isProcessing: boolean;
  processingProgress: number;
  statusMessage: string | null;
  errorMessage: string | null;
  downloadUrl: string | null;
  downloadFileName: string;
  downloadFileType: 'video' | 'audio' | 'image' | 'zip' | 'analysis';
  generatedFileSize?: number;

  // Tool specific configurations
  // Compressor
  compressionQuality: 'low' | 'medium' | 'high' | 'custom';
  customBitrateKbps: number;
  compressResolution: 'original' | '1080p' | '720p' | '480p';

  // Converter
  targetFormat: 'webm' | 'mp4';

  // Trimmer & Splitter
  trimStart: number;
  trimEnd: number;
  splitSegmentSec: number;

  // Cropper & Resizer & Aspect Ratio
  cropRatio: '1:1' | '9:16' | '16:9' | '4:5' | '21:9';
  cropAlign: 'center' | 'left' | 'right' | 'top' | 'bottom';
  targetResolution: '1080p' | '720p' | '480p' | '360p' | 'custom';
  customWidth: number;
  customHeight: number;
  aspectRatioBg: 'blur' | 'black' | 'white';

  // Rotator & Speed & FPS & Reverse
  rotationAngle: 0 | 90 | 180 | 270;
  flipHorizontal: boolean;
  flipVertical: boolean;
  playbackSpeed: number;
  targetFps: 15 | 24 | 30 | 60;
  reverseAudio: boolean;

  // Watermark
  watermarkType: 'text' | 'image';
  watermarkText: string;
  watermarkImageFile: File | null;
  watermarkImageSrc: string | null;
  watermarkPosition: 'bottom-right' | 'top-right' | 'bottom-left' | 'top-left' | 'center';
  watermarkOpacity: number;
  watermarkFontSize: number;
  watermarkColor: string;

  // Audio Tools
  volumeLevel: number;
  audioFile: File | null;
  audioSrc: string | null;
  audioMixMode: 'replace' | 'mix';
  audioVolume: number;
  videoAudioVolume: number;

  // Subtitles
  subtitleText: string;
  subtitleFontSize: number;
  subtitleColor: string;
  subtitleBg: 'black' | 'transparent';

  // Transitions
  fadeInDuration: number;
  fadeOutDuration: number;
  fadeColor: 'black' | 'white';

  // Extractors & Images
  capturedFrameUrl: string | null;
  capturedFramesList: { id: number; timestamp: number; url: string; blob: Blob }[];
  contactSheetGrid: '3x3' | '4x4' | '5x5';
  contactSheetUrl: string | null;
  thumbnailHeadline: string;
  thumbnailBadge: string;
  thumbnailPreset: 'youtube' | 'instagram' | 'tiktok';

  // GIF
  gifFps: 10 | 15 | 20;
  gifLoopCount: number;
  gifDurationSec: number;

  // Multi-clip merger
  mergerFiles: { id: string; file: File; name: string; duration: number; size: number; src: string }[];
}

export interface VideoEngineProps {
  tool: ToolDefinition;
}
