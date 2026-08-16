import React, { useState, useRef, useEffect } from 'react';
import { 
  Film, Play, Pause, Volume2, VolumeX, Upload, RotateCcw, AlertCircle, 
  CheckCircle, Loader2, Sparkles, Sliders, Scissors, RefreshCw, Layers
} from 'lucide-react';
import { ToolDefinition } from '../../types/tools';
import { VideoToolState } from './video/videoTypes';
import { VideoToolControls } from './video/VideoToolControls';
import { VideoResultPreview } from './video/VideoResultPreview';
import { VideoCalculators } from './video/VideoCalculators';
import { useVideoProcessor } from './video/useVideoProcessor';
import { formatTime } from '../../utils/videoUtils';

interface VideoEngineProps {
  tool: ToolDefinition;
}

export const VideoEngine: React.FC<VideoEngineProps> = ({ tool }) => {
  const [state, setState] = useState<VideoToolState>({
    videoFile: null,
    videoSrc: null,
    duration: 0,
    currentTime: 0,
    isPlaying: false,
    videoDimensions: { width: 1920, height: 1080 },

    isProcessing: false,
    processingProgress: 0,
    statusMessage: null,
    errorMessage: null,
    downloadUrl: null,
    downloadFileName: 'output.webm',
    downloadFileType: 'video',

    compressionQuality: 'medium',
    customBitrateKbps: 1200,
    compressResolution: 'original',
    targetFormat: 'webm',

    trimStart: 0,
    trimEnd: 10,
    splitSegmentSec: 15,

    cropRatio: '1:1',
    cropAlign: 'center',
    targetResolution: '720p',
    customWidth: 1280,
    customHeight: 720,
    aspectRatioBg: 'blur',

    rotationAngle: 0,
    flipHorizontal: false,
    flipVertical: false,
    playbackSpeed: 1.0,
    targetFps: 30,
    reverseAudio: true,

    watermarkType: 'text',
    watermarkText: '© ToolsMania',
    watermarkImageFile: null,
    watermarkImageSrc: null,
    watermarkPosition: 'bottom-right',
    watermarkOpacity: 0.85,
    watermarkFontSize: 32,
    watermarkColor: '#FFFFFF',

    volumeLevel: 1.0,
    audioFile: null,
    audioSrc: null,
    audioMixMode: 'replace',
    audioVolume: 1.0,
    videoAudioVolume: 1.0,

    subtitleText: `1\n00:00:01,000 --> 00:00:04,000\nSample Video Introduction\n\n2\n00:00:04,500 --> 00:00:08,000\nVideo processing and subtitle synchronization.`,
    subtitleFontSize: 28,
    subtitleColor: '#FDE047',
    subtitleBg: 'black',

    fadeInDuration: 1.5,
    fadeOutDuration: 1.5,
    fadeColor: 'black',

    capturedFrameUrl: null,
    capturedFramesList: [],
    contactSheetGrid: '3x3',
    contactSheetUrl: null,
    thumbnailHeadline: 'MUST WATCH VIDEO!',
    thumbnailBadge: '4K HD',
    thumbnailPreset: 'youtube',

    gifFps: 15,
    gifLoopCount: 0,
    gifDurationSec: 5,

    mergerFiles: [],
  });

  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { executeAction, cancelProcessing } = useVideoProcessor(tool, state, setState, videoRef);

  // If Duration Calculator tool, render specialized calculator interface
  if (tool.id === 'video-duration-calculator') {
    return <VideoCalculators />;
  }

  // Handle Video file upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    loadFile(file);
  };

  const loadFile = (file: File) => {
    const url = URL.createObjectURL(file);
    setState((prev) => ({
      ...prev,
      videoFile: file,
      videoSrc: url,
      downloadUrl: null,
      statusMessage: null,
      errorMessage: null,
      capturedFrameUrl: null,
      contactSheetUrl: null,
      mergerFiles:
        tool.id === 'video-merger' && prev.mergerFiles.length === 0
          ? [{ id: '1', file, name: file.name, duration: 0, size: file.size, src: url }]
          : prev.mergerFiles,
    }));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      loadFile(e.dataTransfer.files[0]);
    }
  };

  const onLoadedMetadata = () => {
    if (videoRef.current) {
      const v = videoRef.current;
      const dur = v.duration || 0;
      const w = v.videoWidth || 1920;
      const h = v.videoHeight || 1080;

      setState((prev) => ({
        ...prev,
        duration: dur,
        trimStart: 0,
        trimEnd: Math.min(dur, Math.max(1, Math.round(dur))),
        videoDimensions: { width: w, height: h },
      }));
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setState((prev) => ({ ...prev, currentTime: videoRef.current?.currentTime || 0 }));
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setState((prev) => ({ ...prev, isPlaying: true }));
    } else {
      videoRef.current.pause();
      setState((prev) => ({ ...prev, isPlaying: false }));
    }
  };

  const seekTo = (time: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setState((prev) => ({ ...prev, currentTime: time }));
    }
  };

  const handleAddMergerFiles = (files: FileList) => {
    const newItems = Array.from(files).map((f, i) => ({
      id: String(Date.now() + i),
      file: f,
      name: f.name,
      duration: 0,
      size: f.size,
      src: URL.createObjectURL(f),
    }));
    setState((prev) => ({ ...prev, mergerFiles: [...prev.mergerFiles, ...newItems] }));
  };

  const handleRemoveMergerFile = (id: string) => {
    setState((prev) => ({ ...prev, mergerFiles: prev.mergerFiles.filter((m) => m.id !== id) }));
  };

  const handleMoveMergerFile = (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= state.mergerFiles.length) return;
    const list = [...state.mergerFiles];
    const [moved] = list.splice(index, 1);
    list.splice(targetIdx, 0, moved);
    setState((prev) => ({ ...prev, mergerFiles: list }));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Upload Drop Zone if no video selected */}
      {!state.videoSrc && tool.id !== 'audio-to-video' && (
        <div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-amber-300 dark:border-amber-700/60 hover:border-amber-500 dark:hover:border-amber-500 rounded-3xl p-12 text-center cursor-pointer bg-amber-50/40 dark:bg-amber-950/20 transition group"
        >
          <div className="w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition transform">
            <Film className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-1">
            Choose a Video File or Drag & Drop Here
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto mb-4">
            Supports MP4, WebM, MOV, MKV, AVI files. Processed 100% locally and privately in your browser.
          </p>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-sm transition">
            <Upload className="w-4 h-4" /> Select Video File
          </span>
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*,.mp4,.webm,.mov,.mkv,.avi,.gif"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      )}

      {/* Audio to video upload zone */}
      {tool.id === 'audio-to-video' && !state.audioSrc && (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-amber-300 dark:border-amber-700/60 hover:border-amber-500 rounded-3xl p-12 text-center cursor-pointer bg-amber-50/40 dark:bg-amber-950/20 transition group"
        >
          <div className="w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition transform">
            <Film className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-1">
            Upload Audio Track (.mp3, .wav, .m4a)
          </h3>
          <p className="text-xs text-zinc-500 max-w-md mx-auto mb-4">
            Generate an animated video with real-time waveform visualizers from your audio podcast or music.
          </p>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold">
            <Upload className="w-4 h-4" /> Select Audio File
          </span>
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac"
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                const file = e.target.files[0];
                const src = URL.createObjectURL(file);
                setState((prev) => ({ ...prev, audioFile: file, audioSrc: src }));
              }
            }}
            className="hidden"
          />
        </div>
      )}

      {/* Active Video Workspace */}
      {(state.videoSrc || (tool.id === 'audio-to-video' && state.audioSrc)) && (
        <div className="space-y-6">
          {/* Video Player Card */}
          {state.videoSrc && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-zinc-800 dark:text-zinc-200 truncate max-w-md">
                  <Film className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="truncate">{state.videoFile?.name}</span>
                  <span className="text-zinc-400 font-normal">
                    ({( (state.videoFile?.size || 0) / (1024 * 1024) ).toFixed(1)} MB)
                  </span>
                </div>

                <label className="cursor-pointer text-xs text-amber-600 dark:text-amber-400 font-semibold hover:underline">
                  Change Video
                  <input
                    type="file"
                    accept="video/*,.mp4,.webm,.mov,.mkv,.avi"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Video Player Box */}
              <div className="rounded-xl overflow-hidden bg-black aspect-video relative flex items-center justify-center border border-zinc-200 dark:border-zinc-800">
                <video
                  ref={videoRef}
                  src={state.videoSrc}
                  onLoadedMetadata={onLoadedMetadata}
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={() => setState((prev) => ({ ...prev, isPlaying: false }))}
                  playsInline
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {/* Playback Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2">
                  <button
                    onClick={togglePlay}
                    className="p-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white transition shadow-sm"
                  >
                    {state.isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => seekTo(Math.max(0, state.currentTime - 1))}
                    className="px-2 py-1 text-xs font-semibold rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                  >
                    -1s
                  </button>
                  <button
                    onClick={() => seekTo(Math.min(state.duration, state.currentTime + 1))}
                    className="px-2 py-1 text-xs font-semibold rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                  >
                    +1s
                  </button>
                  <span className="text-xs font-mono text-zinc-600 dark:text-zinc-300 ml-2">
                    {formatTime(state.currentTime, true)} / {formatTime(state.duration, true)}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-xs text-zinc-500">
                  <span>
                    Resolution: <strong className="text-zinc-800 dark:text-zinc-200">{state.videoDimensions.width} × {state.videoDimensions.height}</strong>
                  </span>
                </div>
              </div>

              {/* Timeline Scrubber */}
              <input
                type="range"
                min={0}
                max={state.duration || 10}
                step={0.05}
                value={state.currentTime}
                onChange={(e) => seekTo(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          )}

          {/* Tool Parameter Controls */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm">
            <VideoToolControls
              tool={tool}
              state={state}
              setState={setState}
              onSeek={seekTo}
              onAddMergerFiles={handleAddMergerFiles}
              onRemoveMergerFile={handleRemoveMergerFile}
              onMoveMergerFile={handleMoveMergerFile}
            />

            {/* Error Message */}
            {state.errorMessage && (
              <div className="mt-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{state.errorMessage}</span>
              </div>
            )}

            {/* Processing Progress Bar */}
            {state.isProcessing && (
              <div className="mt-6 space-y-2 p-4 bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl">
                <div className="flex justify-between items-center text-xs font-bold text-amber-900 dark:text-amber-200">
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-amber-600" />
                    {state.statusMessage || 'Processing video...'}
                  </span>
                  <span>{state.processingProgress}%</span>
                </div>
                <div className="w-full bg-amber-200/50 dark:bg-amber-900/50 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-amber-600 h-2 rounded-full transition-all duration-150"
                    style={{ width: `${state.processingProgress}%` }}
                  />
                </div>
                <div className="flex justify-end pt-1">
                  <button
                    onClick={cancelProcessing}
                    className="text-xs text-red-600 hover:underline font-semibold"
                  >
                    Cancel Processing
                  </button>
                </div>
              </div>
            )}

            {/* Main Action Execution Button */}
            {!state.isProcessing && (
              <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-end">
                <button
                  onClick={executeAction}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-sm shadow-md hover:shadow-lg transition transform active:scale-95"
                >
                  <Sparkles className="w-4 h-4" />
                  Execute {tool.name}
                </button>
              </div>
            )}
          </div>

          {/* Results Preview */}
          <VideoResultPreview
            tool={tool}
            state={state}
            onReset={() => setState((prev) => ({ ...prev, downloadUrl: null, capturedFrameUrl: null, contactSheetUrl: null }))}
          />
        </div>
      )}
    </div>
  );
};
