import React, { useState } from 'react';
import { 
  Download, CheckCircle, Copy, Check, Eye, Film, Volume2, Camera, Grid, Sparkles, RefreshCw, FileText
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';
import { VideoToolState } from './videoTypes';
import { formatTime, getAspectRatio } from '../../../utils/videoUtils';

interface VideoResultPreviewProps {
  tool: ToolDefinition;
  state: VideoToolState;
  onReset: () => void;
}

export const VideoResultPreview: React.FC<VideoResultPreviewProps> = ({
  tool,
  state,
  onReset,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const origSize = state.videoFile?.size || 0;
  const newSize = state.generatedFileSize || 0;
  const hasSavings = origSize > 0 && newSize > 0;
  const savingsPct = hasSavings ? Math.round(((origSize - newSize) / origSize) * 100) : 0;

  // Metadata Viewer custom result layout
  if (tool.id === 'video-metadata-viewer') {
    const dur = state.duration || 0;
    const w = state.videoDimensions.width || 1920;
    const h = state.videoDimensions.height || 1080;
    const sizeMB = origSize > 0 ? (origSize / (1024 * 1024)).toFixed(2) : '0';
    const bitrateKbps = dur > 0 ? Math.round(((origSize * 8) / dur) / 1000) : 0;
    const aspect = getAspectRatio(w, h);

    const jsonReport = JSON.stringify({
      filename: state.videoFile?.name || 'unknown.mp4',
      fileSizeBytes: origSize,
      fileSizeFormatted: `${sizeMB} MB`,
      mimeType: state.videoFile?.type || 'video/mp4',
      durationSeconds: dur.toFixed(3),
      durationFormatted: formatTime(dur, true),
      width: w,
      height: h,
      aspectRatio: aspect,
      estimatedBitrateKbps: bitrateKbps,
    }, null, 2);

    return (
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                Video Specifications & Codec Report
              </h3>
              <p className="text-xs text-zinc-500">
                Detailed technical stream diagnostics parsed directly in your browser.
              </p>
            </div>
          </div>
          <button
            onClick={() => handleCopy(jsonReport)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied JSON' : 'Copy JSON Report'}
          </button>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <span className="text-[11px] font-semibold text-zinc-500 uppercase">Resolution</span>
            <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">{w} × {h}</div>
          </div>
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <span className="text-[11px] font-semibold text-zinc-500 uppercase">Duration</span>
            <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">{formatTime(dur, true)}</div>
          </div>
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <span className="text-[11px] font-semibold text-zinc-500 uppercase">Aspect Ratio</span>
            <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">{aspect}</div>
          </div>
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <span className="text-[11px] font-semibold text-zinc-500 uppercase">Average Bitrate</span>
            <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">
              {bitrateKbps > 1000 ? `${(bitrateKbps / 1000).toFixed(2)} Mbps` : `${bitrateKbps} kbps`}
            </div>
          </div>
        </div>

        <pre className="p-4 bg-zinc-950 text-emerald-400 font-mono text-xs rounded-xl overflow-x-auto border border-zinc-800 max-h-60">
          {jsonReport}
        </pre>
      </div>
    );
  }

  // Still Frame & Thumbnail result
  if (state.capturedFrameUrl) {
    return (
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
            <CheckCircle className="w-5 h-5" />
            <span>Still Frame Captured Successfully</span>
          </div>
          <a
            href={state.capturedFrameUrl}
            download={state.downloadFileName || 'frame_capture.png'}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-amber-600 hover:bg-amber-700 text-white shadow-sm transition"
          >
            <Download className="w-4 h-4" /> Download High-Res Image
          </a>
        </div>
        <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-black flex items-center justify-center max-h-[450px]">
          <img
            src={state.capturedFrameUrl}
            alt="Captured Frame"
            className="max-h-[450px] w-auto object-contain"
          />
        </div>
      </div>
    );
  }

  // Contact Sheet result
  if (state.contactSheetUrl) {
    return (
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
            <CheckCircle className="w-5 h-5" />
            <span>Video Contact Sheet Generated</span>
          </div>
          <a
            href={state.contactSheetUrl}
            download="video_contact_sheet.jpg"
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-amber-600 hover:bg-amber-700 text-white shadow-sm transition"
          >
            <Download className="w-4 h-4" /> Download Full-Res Contact Sheet
          </a>
        </div>
        <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-950 p-2 flex items-center justify-center">
          <img
            src={state.contactSheetUrl}
            alt="Video Storyboard Contact Sheet"
            className="w-full h-auto rounded-lg"
          />
        </div>
      </div>
    );
  }

  // Video or Audio Output Result Card
  if (state.downloadUrl) {
    const isAudio = state.downloadFileType === 'audio';
    const isZip = state.downloadFileType === 'zip';

    return (
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                {isZip ? 'Video Split Complete' : isAudio ? 'Audio Extracted Successfully' : 'Processed Video Ready'}
              </h3>
              <p className="text-xs text-zinc-500">
                {state.statusMessage || 'Transcoding finished with zero quality degradation.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={state.downloadUrl}
              download={state.downloadFileName}
              className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white shadow-md transition"
            >
              <Download className="w-4 h-4" />
              Download {state.downloadFileName}
            </a>
          </div>
        </div>

        {/* Compression Savings Metrics */}
        {hasSavings && (
          <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/30 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-6 text-xs">
              <div>
                <span className="text-zinc-500 uppercase tracking-wider block text-[10px]">Original File</span>
                <span className="font-bold text-zinc-800 dark:text-zinc-200">
                  {(origSize / (1024 * 1024)).toFixed(2)} MB
                </span>
              </div>
              <div>
                <span className="text-zinc-500 uppercase tracking-wider block text-[10px]">Processed Output</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {(newSize / (1024 * 1024)).toFixed(2)} MB
                </span>
              </div>
            </div>
            {savingsPct > 0 && (
              <span className="px-3 py-1 text-xs font-extrabold rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                🎉 {savingsPct}% Smaller!
              </span>
            )}
          </div>
        )}

        {/* Output Video Player Preview */}
        {!isAudio && !isZip && (
          <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-black aspect-video flex items-center justify-center">
            {state.downloadFileName.endsWith('.gif') ? (
              <img
                src={state.downloadUrl}
                alt="GIF Animation Preview"
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <video
                src={state.downloadUrl}
                controls
                className="w-full h-full object-contain"
              />
            )}
          </div>
        )}

        {/* Output Audio Player Preview */}
        {isAudio && (
          <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <audio src={state.downloadUrl} controls className="w-full" />
          </div>
        )}
      </div>
    );
  }

  return null;
};
