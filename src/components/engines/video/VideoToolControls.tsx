import React from 'react';
import { 
  Scissors, Sliders, RefreshCw, Volume2, VolumeX, Maximize2, Crop, 
  Layers, Music, Subtitles, FastForward, Shield, Film, Camera, Sparkles, Grid
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { VideoToolState } from './videoTypes';
import { formatTime } from '../../../utils/videoUtils';

interface VideoToolControlsProps {
  tool: ToolDefinition;
  state: VideoToolState;
  setState: React.Dispatch<React.SetStateAction<VideoToolState>>;
  onSeek: (time: number) => void;
  onAddMergerFiles?: (files: FileList) => void;
  onRemoveMergerFile?: (id: string) => void;
  onMoveMergerFile?: (index: number, direction: 'up' | 'down') => void;
}

export const VideoToolControls: React.FC<VideoToolControlsProps> = ({
  tool,
  state,
  setState,
  onSeek,
  onAddMergerFiles,
  onRemoveMergerFile,
  onMoveMergerFile,
}) => {
  const toolId = tool.id;

  // 1. VIDEO COMPRESSOR
  if (toolId === 'video-compressor') {
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Compression Settings
        </h4>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'low', label: 'Maximum Compression', desc: '~600 kbps (Smallest)', bitrate: 600 },
            { id: 'medium', label: 'Balanced Quality', desc: '~1200 kbps (Standard)', bitrate: 1200 },
            { id: 'high', label: 'High Quality', desc: '~2500 kbps (Crisp)', bitrate: 2500 },
          ].map((preset) => (
            <button
              key={preset.id}
              onClick={() => {
                setState((prev) => ({
                  ...prev,
                  compressionQuality: preset.id as any,
                  customBitrateKbps: preset.bitrate,
                }));
              }}
              className={`p-3 text-left rounded-xl border transition ${
                state.compressionQuality === preset.id
                  ? 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                  : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/40 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300'
              }`}
            >
              <div className="text-xs font-bold">{preset.label}</div>
              <div className="text-[11px] opacity-75 mt-0.5">{preset.desc}</div>
            </button>
          ))}
        </div>

        <div className="pt-2">
          <div className="flex justify-between items-center text-xs text-zinc-700 dark:text-zinc-300 mb-1 font-medium">
            <span>Custom Target Bitrate</span>
            <span className="font-bold text-amber-600 dark:text-amber-400">{state.customBitrateKbps} kbps</span>
          </div>
          <input
            type="range"
            min={300}
            max={5000}
            step={100}
            value={state.customBitrateKbps}
            onChange={(e) => {
              const val = Number(e.target.value);
              setState((prev) => ({ ...prev, customBitrateKbps: val, compressionQuality: 'custom' }));
            }}
            className="w-full accent-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
            Resolution Downscale
          </label>
          <div className="grid grid-cols-4 gap-2">
            {[
              { id: 'original', label: 'Keep Original' },
              { id: '1080p', label: '1080p Full HD' },
              { id: '720p', label: '720p HD' },
              { id: '480p', label: '480p SD' },
            ].map((res) => (
              <button
                key={res.id}
                onClick={() => setState((prev) => ({ ...prev, compressResolution: res.id as any }))}
                className={`py-2 px-2.5 text-xs font-medium rounded-lg border text-center transition ${
                  state.compressResolution === res.id
                    ? 'border-amber-500 bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {res.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 2. VIDEO CONVERTER
  if (toolId === 'video-converter') {
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Target Video Container
        </h4>
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: 'webm', title: 'WebM Video (.webm)', desc: 'Best web browser performance & smallest size (VP8/VP9)' },
            { id: 'mp4', title: 'MP4 Video (.mp4)', desc: 'Universal playback across all older devices and smart TVs' },
          ].map((fmt) => (
            <button
              key={fmt.id}
              onClick={() => setState((prev) => ({ ...prev, targetFormat: fmt.id as any }))}
              className={`p-4 text-left rounded-xl border transition ${
                state.targetFormat === fmt.id
                  ? 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                  : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/40 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              <div className="text-sm font-bold">{fmt.title}</div>
              <div className="text-xs opacity-75 mt-1">{fmt.desc}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // 3. VIDEO TRIMMER & CUTTER
  if (toolId === 'video-trimmer') {
    const maxDur = Math.max(1, state.duration || 10);
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Trim Time Range
          </h4>
          <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
            Clip Duration: {formatTime(Math.max(0, state.trimEnd - state.trimStart), true)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <div className="flex justify-between items-center mb-1 text-xs">
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">Start Timestamp</span>
              <span className="font-mono font-bold text-amber-600 dark:text-amber-400">{formatTime(state.trimStart, true)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={Math.max(0, state.trimEnd - 0.5)}
              step={0.1}
              value={state.trimStart}
              onChange={(e) => {
                const val = Number(e.target.value);
                setState((prev) => ({ ...prev, trimStart: val }));
                onSeek(val);
              }}
              className="w-full accent-amber-500"
            />
            <div className="flex justify-between mt-2 gap-1">
              <button
                onClick={() => {
                  const val = Math.max(0, state.trimStart - 1);
                  setState((prev) => ({ ...prev, trimStart: val }));
                  onSeek(val);
                }}
                className="px-2 py-1 text-[11px] bg-white dark:bg-zinc-700 rounded border border-zinc-200 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200"
              >
                -1.0s
              </button>
              <button
                onClick={() => {
                  const val = Math.min(state.trimEnd - 0.5, state.trimStart + 1);
                  setState((prev) => ({ ...prev, trimStart: val }));
                  onSeek(val);
                }}
                className="px-2 py-1 text-[11px] bg-white dark:bg-zinc-700 rounded border border-zinc-200 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200"
              >
                +1.0s
              </button>
              <button
                onClick={() => {
                  setState((prev) => ({ ...prev, trimStart: state.currentTime }));
                }}
                className="px-2 py-1 text-[11px] bg-amber-50 dark:bg-amber-950/60 rounded border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 font-semibold"
              >
                Use Current Pos
              </button>
            </div>
          </div>

          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <div className="flex justify-between items-center mb-1 text-xs">
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">End Timestamp</span>
              <span className="font-mono font-bold text-amber-600 dark:text-amber-400">{formatTime(state.trimEnd, true)}</span>
            </div>
            <input
              type="range"
              min={Math.min(maxDur, state.trimStart + 0.5)}
              max={maxDur}
              step={0.1}
              value={state.trimEnd}
              onChange={(e) => {
                const val = Number(e.target.value);
                setState((prev) => ({ ...prev, trimEnd: val }));
                onSeek(val);
              }}
              className="w-full accent-amber-500"
            />
            <div className="flex justify-between mt-2 gap-1">
              <button
                onClick={() => {
                  const val = Math.max(state.trimStart + 0.5, state.trimEnd - 1);
                  setState((prev) => ({ ...prev, trimEnd: val }));
                  onSeek(val);
                }}
                className="px-2 py-1 text-[11px] bg-white dark:bg-zinc-700 rounded border border-zinc-200 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200"
              >
                -1.0s
              </button>
              <button
                onClick={() => {
                  const val = Math.min(maxDur, state.trimEnd + 1);
                  setState((prev) => ({ ...prev, trimEnd: val }));
                  onSeek(val);
                }}
                className="px-2 py-1 text-[11px] bg-white dark:bg-zinc-700 rounded border border-zinc-200 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200"
              >
                +1.0s
              </button>
              <button
                onClick={() => {
                  setState((prev) => ({ ...prev, trimEnd: state.currentTime }));
                }}
                className="px-2 py-1 text-[11px] bg-amber-50 dark:bg-amber-950/60 rounded border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 font-semibold"
              >
                Use Current Pos
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 4. VIDEO MERGER & JOINER
  if (toolId === 'video-merger') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Video Clips Queue ({state.mergerFiles.length} clips)
          </h4>
          <label className="cursor-pointer px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-600 hover:bg-amber-700 text-white transition inline-flex items-center gap-1">
            <span>+ Add More Clips</span>
            <input
              type="file"
              accept="video/*"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files && onAddMergerFiles) {
                  onAddMergerFiles(e.target.files);
                }
              }}
            />
          </label>
        </div>

        {state.mergerFiles.length === 0 ? (
          <div className="p-6 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-400 text-sm">
            Upload 2 or more video clips to merge into a single seamless video.
          </div>
        ) : (
          <div className="space-y-2">
            {state.mergerFiles.map((clip, idx) => (
              <div
                key={clip.id}
                className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 flex items-center justify-center rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-bold text-xs">
                    {idx + 1}
                  </span>
                  <div>
                    <div className="text-xs font-bold text-zinc-800 dark:text-zinc-200 truncate max-w-xs">
                      {clip.name}
                    </div>
                    <div className="text-[11px] text-zinc-500">
                      Duration: {formatTime(clip.duration)} | Size: {(clip.size / (1024 * 1024)).toFixed(1)} MB
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    disabled={idx === 0}
                    onClick={() => onMoveMergerFile && onMoveMergerFile(idx, 'up')}
                    className="p-1 text-xs rounded border border-zinc-200 dark:border-zinc-700 disabled:opacity-30 hover:bg-zinc-100 dark:hover:bg-zinc-700"
                  >
                    ▲
                  </button>
                  <button
                    disabled={idx === state.mergerFiles.length - 1}
                    onClick={() => onMoveMergerFile && onMoveMergerFile(idx, 'down')}
                    className="p-1 text-xs rounded border border-zinc-200 dark:border-zinc-700 disabled:opacity-30 hover:bg-zinc-100 dark:hover:bg-zinc-700"
                  >
                    ▼
                  </button>
                  <button
                    onClick={() => onRemoveMergerFile && onRemoveMergerFile(clip.id)}
                    className="p-1 text-xs text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // 5. VIDEO SPLITTER
  if (toolId === 'video-splitter') {
    const estimatedSegments = Math.ceil((state.duration || 1) / state.splitSegmentSec);
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Split Segment Length
        </h4>
        <div className="grid grid-cols-4 gap-2">
          {[
            { sec: 15, label: '15s (IG Stories)' },
            { sec: 30, label: '30s (WhatsApp Status)' },
            { sec: 60, label: '60s (Shorts/Reels)' },
            { sec: 120, label: '2 Minutes' },
          ].map((preset) => (
            <button
              key={preset.sec}
              onClick={() => setState((prev) => ({ ...prev, splitSegmentSec: preset.sec }))}
              className={`p-3 text-center rounded-xl border text-xs font-medium transition ${
                state.splitSegmentSec === preset.sec
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-bold'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl border border-zinc-200 dark:border-zinc-800 flex justify-between items-center text-xs">
          <span className="text-zinc-600 dark:text-zinc-400">
            Total Video Duration: <strong className="text-zinc-900 dark:text-zinc-100">{formatTime(state.duration)}</strong>
          </span>
          <span className="font-bold text-amber-600 dark:text-amber-400">
            Will generate ~{estimatedSegments} split clips in a ZIP
          </span>
        </div>
      </div>
    );
  }

  // 6. VIDEO CROPPER
  if (toolId === 'video-cropper') {
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Target Aspect Ratio
        </h4>
        <div className="grid grid-cols-4 gap-2">
          {[
            { id: '1:1', label: '1:1 Square', sub: 'Instagram Post' },
            { id: '9:16', label: '9:16 Vertical', sub: 'TikTok / Reels' },
            { id: '16:9', label: '16:9 Landscape', sub: 'YouTube / Web' },
            { id: '4:5', label: '4:5 Portrait', sub: 'Facebook / IG' },
          ].map((r) => (
            <button
              key={r.id}
              onClick={() => setState((prev) => ({ ...prev, cropRatio: r.id as any }))}
              className={`p-3 text-center rounded-xl border transition ${
                state.cropRatio === r.id
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              <div className="text-xs font-bold">{r.label}</div>
              <div className="text-[10px] opacity-75 mt-0.5">{r.sub}</div>
            </button>
          ))}
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
            Crop Horizontal / Vertical Alignment
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'center', label: 'Center (Default)' },
              { id: 'left', label: 'Left / Top' },
              { id: 'right', label: 'Right / Bottom' },
            ].map((al) => (
              <button
                key={al.id}
                onClick={() => setState((prev) => ({ ...prev, cropAlign: al.id as any }))}
                className={`py-2 px-3 text-xs font-medium rounded-lg border text-center transition ${
                  state.cropAlign === al.id
                    ? 'border-amber-500 bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {al.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 7. VIDEO RESIZER & SCALER
  if (toolId === 'video-resizer') {
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Target Resolution
        </h4>
        <div className="grid grid-cols-4 gap-2">
          {[
            { id: '1080p', label: '1080p Full HD', dims: '1920 x 1080' },
            { id: '720p', label: '720p HD', dims: '1280 x 720' },
            { id: '480p', label: '480p SD', dims: '854 x 480' },
            { id: '360p', label: '360p Low', dims: '640 x 360' },
          ].map((res) => (
            <button
              key={res.id}
              onClick={() => setState((prev) => ({ ...prev, targetResolution: res.id as any }))}
              className={`p-3 text-center rounded-xl border transition ${
                state.targetResolution === res.id
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              <div className="text-xs font-bold">{res.label}</div>
              <div className="text-[10px] opacity-75 mt-0.5">{res.dims}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // 8. VIDEO ROTATOR & FLIPPER
  if (toolId === 'video-rotator') {
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Rotation Angle
        </h4>
        <div className="grid grid-cols-4 gap-2">
          {[
            { angle: 0, label: '0° Normal' },
            { angle: 90, label: '90° CW (Right)' },
            { angle: 180, label: '180° Inverted' },
            { angle: 270, label: '270° CCW (Left)' },
          ].map((rot) => (
            <button
              key={rot.angle}
              onClick={() => setState((prev) => ({ ...prev, rotationAngle: rot.angle as any }))}
              className={`p-3 text-center rounded-xl border text-xs font-medium transition ${
                state.rotationAngle === rot.angle
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 font-bold'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {rot.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            onClick={() => setState((prev) => ({ ...prev, flipHorizontal: !prev.flipHorizontal }))}
            className={`p-3 text-xs font-medium rounded-xl border text-center transition ${
              state.flipHorizontal
                ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-bold'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
            }`}
          >
            ↔ Flip Horizontally (Mirror): {state.flipHorizontal ? 'ON' : 'OFF'}
          </button>
          <button
            onClick={() => setState((prev) => ({ ...prev, flipVertical: !prev.flipVertical }))}
            className={`p-3 text-xs font-medium rounded-xl border text-center transition ${
              state.flipVertical
                ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-bold'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
            }`}
          >
            ↕ Flip Vertically: {state.flipVertical ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>
    );
  }

  // 9. VIDEO SPEED CHANGER
  if (toolId === 'video-speed-changer') {
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Playback Speed Multiplier
        </h4>
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
          {[0.25, 0.5, 0.75, 1.25, 1.5, 2.0, 4.0].map((speed) => (
            <button
              key={speed}
              onClick={() => setState((prev) => ({ ...prev, playbackSpeed: speed }))}
              className={`p-2.5 text-center rounded-xl border text-xs font-bold transition ${
                state.playbackSpeed === speed
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {speed}x
            </button>
          ))}
        </div>
        <p className="text-xs text-zinc-500">
          {state.playbackSpeed < 1 ? 'Slow motion mode: Video duration will increase.' : 'Timelapse mode: Video duration will be shortened.'}
        </p>
      </div>
    );
  }

  // 10. VIDEO REVERSER
  if (toolId === 'video-reverse') {
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Audio Options for Reverse Playback
        </h4>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setState((prev) => ({ ...prev, reverseAudio: true }))}
            className={`p-3 rounded-xl border text-left text-xs transition ${
              state.reverseAudio
                ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 font-semibold'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            <div className="font-bold">Reverse Audio Track</div>
            <div className="opacity-75 text-[11px] mt-0.5">Plays audio backward matching reverse frames</div>
          </button>
          <button
            onClick={() => setState((prev) => ({ ...prev, reverseAudio: false }))}
            className={`p-3 rounded-xl border text-left text-xs transition ${
              !state.reverseAudio
                ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 font-semibold'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            <div className="font-bold">Mute Sound</div>
            <div className="opacity-75 text-[11px] mt-0.5">Exports silent video without reversed sound</div>
          </button>
        </div>
      </div>
    );
  }

  // 11. VIDEO WATERMARK
  if (toolId === 'video-watermark') {
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Watermark Overlay Configuration
        </h4>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Watermark Text
            </label>
            <input
              type="text"
              value={state.watermarkText}
              onChange={(e) => setState((prev) => ({ ...prev, watermarkText: e.target.value }))}
              placeholder="e.g. © 2026 YourBrand"
              className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Position
            </label>
            <select
              value={state.watermarkPosition}
              onChange={(e) => setState((prev) => ({ ...prev, watermarkPosition: e.target.value as any }))}
              className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100"
            >
              <option value="bottom-right">Bottom Right (Standard)</option>
              <option value="top-right">Top Right</option>
              <option value="bottom-left">Bottom Left</option>
              <option value="top-left">Top Left</option>
              <option value="center">Center Overlay</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="flex justify-between text-xs text-zinc-600 dark:text-zinc-400 mb-1 font-medium">
              <span>Opacity</span>
              <span>{Math.round(state.watermarkOpacity * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.1}
              max={1.0}
              step={0.05}
              value={state.watermarkOpacity}
              onChange={(e) => setState((prev) => ({ ...prev, watermarkOpacity: Number(e.target.value) }))}
              className="w-full accent-amber-500"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs text-zinc-600 dark:text-zinc-400 mb-1 font-medium">
              <span>Font Size</span>
              <span>{state.watermarkFontSize}px</span>
            </div>
            <input
              type="range"
              min={14}
              max={72}
              step={2}
              value={state.watermarkFontSize}
              onChange={(e) => setState((prev) => ({ ...prev, watermarkFontSize: Number(e.target.value) }))}
              className="w-full accent-amber-500"
            />
          </div>
        </div>
      </div>
    );
  }

  // 12. VIDEO FPS CHANGER
  if (toolId === 'video-fps-changer') {
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Target Frame Rate (FPS)
        </h4>
        <div className="grid grid-cols-4 gap-2">
          {[
            { fps: 15, label: '15 FPS', desc: 'Retro / Vintage' },
            { fps: 24, label: '24 FPS', desc: 'Cinematic Film' },
            { fps: 30, label: '30 FPS', desc: 'Standard Video' },
            { fps: 60, label: '60 FPS', desc: 'Ultra Smooth' },
          ].map((item) => (
            <button
              key={item.fps}
              onClick={() => setState((prev) => ({ ...prev, targetFps: item.fps as any }))}
              className={`p-3 text-center rounded-xl border transition ${
                state.targetFps === item.fps
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              <div className="text-xs font-bold">{item.label}</div>
              <div className="text-[10px] opacity-75 mt-0.5">{item.desc}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // 13. VIDEO TO GIF
  if (toolId === 'video-to-gif') {
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          GIF Animation Settings
        </h4>
        <div className="grid grid-cols-3 gap-3">
          {[
            { fps: 10, label: '10 FPS', desc: 'Lightweight file size' },
            { fps: 15, label: '15 FPS', desc: 'Balanced animation' },
            { fps: 20, label: '20 FPS', desc: 'Silky smooth movement' },
          ].map((item) => (
            <button
              key={item.fps}
              onClick={() => setState((prev) => ({ ...prev, gifFps: item.fps as any }))}
              className={`p-3 text-left rounded-xl border transition ${
                state.gifFps === item.fps
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              <div className="text-xs font-bold">{item.label}</div>
              <div className="text-[11px] opacity-75 mt-0.5">{item.desc}</div>
            </button>
          ))}
        </div>
        <p className="text-xs text-zinc-500">
          Converts up to first 6 seconds from start point into true 256-color looping GIF.
        </p>
      </div>
    );
  }

  // 13b. GIF TO VIDEO
  if (toolId === 'gif-to-video') {
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Video Output Container
        </h4>
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: 'mp4', title: 'MP4 Video (.mp4)', desc: 'Universal compatibility across all media players and social apps' },
            { id: 'webm', title: 'WebM Video (.webm)', desc: 'High efficiency open-source web format with transparent alpha' },
          ].map((fmt) => (
            <button
              key={fmt.id}
              onClick={() => setState((prev) => ({ ...prev, targetFormat: fmt.id as any }))}
              className={`p-4 text-left rounded-xl border transition ${
                state.targetFormat === fmt.id
                  ? 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                  : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/40 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              <div className="text-sm font-bold">{fmt.title}</div>
              <div className="text-xs opacity-75 mt-1">{fmt.desc}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // 14. VIDEO VOLUME CHANGER
  if (toolId === 'video-volume-changer') {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center text-xs">
          <h4 className="font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Audio Gain / Volume Booster
          </h4>
          <span className="font-bold text-amber-600 dark:text-amber-400 text-sm">
            {Math.round(state.volumeLevel * 100)}% {state.volumeLevel > 1 ? '(Amplified)' : ''}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={3.0}
          step={0.05}
          value={state.volumeLevel}
          onChange={(e) => setState((prev) => ({ ...prev, volumeLevel: Number(e.target.value) }))}
          className="w-full accent-amber-500"
        />
        <div className="flex justify-between text-[11px] text-zinc-400">
          <span>0% (Muted)</span>
          <span>100% (Original)</span>
          <span>200% (+6dB Boost)</span>
          <span>300% (+9.5dB Boost)</span>
        </div>
      </div>
    );
  }

  // 15. VIDEO ASPECT RATIO CONVERTER
  if (toolId === 'video-aspect-ratio-converter') {
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Target Aspect Ratio & Background
        </h4>
        <div className="grid grid-cols-4 gap-2">
          {[
            { id: '9:16', label: '9:16 Vertical', sub: 'TikTok/Reels' },
            { id: '1:1', label: '1:1 Square', sub: 'Instagram Feed' },
            { id: '16:9', label: '16:9 Landscape', sub: 'YouTube' },
            { id: '4:5', label: '4:5 Portrait', sub: 'Facebook' },
          ].map((r) => (
            <button
              key={r.id}
              onClick={() => setState((prev) => ({ ...prev, cropRatio: r.id as any }))}
              className={`p-3 text-center rounded-xl border transition ${
                state.cropRatio === r.id
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              <div className="text-xs font-bold">{r.label}</div>
              <div className="text-[10px] opacity-75 mt-0.5">{r.sub}</div>
            </button>
          ))}
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
            Background Padding Style
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'blur', label: 'Blurred Video Fill' },
              { id: 'black', label: 'Solid Black Bars' },
              { id: 'white', label: 'Solid White Bars' },
            ].map((bg) => (
              <button
                key={bg.id}
                onClick={() => setState((prev) => ({ ...prev, aspectRatioBg: bg.id as any }))}
                className={`py-2 px-3 text-xs font-medium rounded-lg border text-center transition ${
                  state.aspectRatioBg === bg.id
                    ? 'border-amber-500 bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {bg.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 16. VIDEO SUBTITLE ADDER
  if (toolId === 'video-subtitle-adder') {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            SRT / WebVTT Captions Editor
          </h4>
          <button
            onClick={() => {
              setState((prev) => ({
                ...prev,
                subtitleText: `1\n00:00:00,500 --> 00:00:03,000\n🔥 Welcome to ToolsMania Video Engine!\n\n2\n00:00:03,500 --> 00:00:06,500\nFast client-side video processing right in your browser.`,
              }));
            }}
            className="text-xs text-amber-600 hover:underline font-semibold"
          >
            Load Sample SRT
          </button>
        </div>
        <textarea
          rows={5}
          value={state.subtitleText}
          onChange={(e) => setState((prev) => ({ ...prev, subtitleText: e.target.value }))}
          className="w-full p-3 font-mono text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100"
          placeholder="Paste SRT or WebVTT timestamp format..."
        />
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Subtitle Font Size ({state.subtitleFontSize}px)
            </label>
            <input
              type="range"
              min={16}
              max={48}
              value={state.subtitleFontSize}
              onChange={(e) => setState((prev) => ({ ...prev, subtitleFontSize: Number(e.target.value) }))}
              className="w-full accent-amber-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Caption Style
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setState((prev) => ({ ...prev, subtitleBg: 'black' }))}
                className={`flex-1 py-1.5 text-xs rounded border ${state.subtitleBg === 'black' ? 'border-amber-500 bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300' : 'border-zinc-200 dark:border-zinc-700'}`}
              >
                Dark Box
              </button>
              <button
                onClick={() => setState((prev) => ({ ...prev, subtitleBg: 'transparent' }))}
                className={`flex-1 py-1.5 text-xs rounded border ${state.subtitleBg === 'transparent' ? 'border-amber-500 bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300' : 'border-zinc-200 dark:border-zinc-700'}`}
              >
                Drop Shadow
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 17. VIDEO FADE IN / OUT
  if (toolId === 'video-fade-in-out') {
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Cinematic Fade Transitions
        </h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <div className="flex justify-between text-xs mb-1 font-semibold text-zinc-700 dark:text-zinc-300">
              <span>Fade-In Duration</span>
              <span className="text-amber-600 dark:text-amber-400">{state.fadeInDuration}s</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={5.0}
              step={0.5}
              value={state.fadeInDuration}
              onChange={(e) => setState((prev) => ({ ...prev, fadeInDuration: Number(e.target.value) }))}
              className="w-full accent-amber-500"
            />
          </div>
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <div className="flex justify-between text-xs mb-1 font-semibold text-zinc-700 dark:text-zinc-300">
              <span>Fade-Out Duration</span>
              <span className="text-amber-600 dark:text-amber-400">{state.fadeOutDuration}s</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={5.0}
              step={0.5}
              value={state.fadeOutDuration}
              onChange={(e) => setState((prev) => ({ ...prev, fadeOutDuration: Number(e.target.value) }))}
              className="w-full accent-amber-500"
            />
          </div>
        </div>
      </div>
    );
  }

  // 18. VIDEO AUDIO REPLACER
  if (toolId === 'video-audio-replacer') {
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Audio Track & Background Music
        </h4>
        <div>
          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
            Select Audio File (.mp3, .wav, .m4a)
          </label>
          <input
            type="file"
            accept="audio/*"
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                const file = e.target.files[0];
                const src = URL.createObjectURL(file);
                setState((prev) => ({ ...prev, audioFile: file, audioSrc: src }));
              }
            }}
            className="text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-amber-50 file:text-amber-700 dark:file:bg-amber-950 dark:file:text-amber-300 hover:file:bg-amber-100"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            onClick={() => setState((prev) => ({ ...prev, audioMixMode: 'replace' }))}
            className={`p-3 rounded-xl border text-left text-xs transition ${
              state.audioMixMode === 'replace'
                ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 font-semibold'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            <div className="font-bold">Replace Original Audio</div>
            <div className="text-[10px] opacity-75 mt-0.5">Completely substitute soundtrack</div>
          </button>
          <button
            onClick={() => setState((prev) => ({ ...prev, audioMixMode: 'mix' }))}
            className={`p-3 rounded-xl border text-left text-xs transition ${
              state.audioMixMode === 'mix'
                ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 font-semibold'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            <div className="font-bold">Mix Both Audio Tracks</div>
            <div className="text-[10px] opacity-75 mt-0.5">Blend background music + original voice</div>
          </button>
        </div>
      </div>
    );
  }

  // 19. VIDEO CONTACT SHEET
  if (toolId === 'video-contact-sheet') {
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Storyboard Grid Size
        </h4>
        <div className="grid grid-cols-3 gap-3">
          {[
            { id: '3x3', label: '3x3 Grid', desc: '9 scene frames' },
            { id: '4x4', label: '4x4 Grid', desc: '16 scene frames' },
            { id: '5x5', label: '5x5 Grid', desc: '25 scene frames' },
          ].map((grid) => (
            <button
              key={grid.id}
              onClick={() => setState((prev) => ({ ...prev, contactSheetGrid: grid.id as any }))}
              className={`p-3 text-left rounded-xl border transition ${
                state.contactSheetGrid === grid.id
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 font-semibold'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              <div className="text-xs font-bold">{grid.label}</div>
              <div className="text-[11px] opacity-75 mt-0.5">{grid.desc}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // 20. VIDEO THUMBNAIL EXTRACTOR
  if (toolId === 'video-thumbnail-extractor') {
    return (
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Thumbnail Cover Design
        </h4>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Headline Banner Text
            </label>
            <input
              type="text"
              value={state.thumbnailHeadline}
              onChange={(e) => setState((prev) => ({ ...prev, thumbnailHeadline: e.target.value }))}
              placeholder="e.g. MUST WATCH!"
              className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Badge Sticker Tag
            </label>
            <input
              type="text"
              value={state.thumbnailBadge}
              onChange={(e) => setState((prev) => ({ ...prev, thumbnailBadge: e.target.value }))}
              placeholder="e.g. 4K / NEW"
              className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100"
            />
          </div>
        </div>
      </div>
    );
  }

  return null;
};
