import React, { useState } from 'react';
import { Calculator, Clock, HardDrive, Plus, Trash2, Video, Info, Check } from 'lucide-react';

interface ClipItem {
  id: string;
  name: string;
  hours: number;
  minutes: number;
  seconds: number;
}

export const VideoCalculators: React.FC = () => {
  // Multi-clip Duration Accumulator
  const [clips, setClips] = useState<ClipItem[]>([
    { id: '1', name: 'Intro Hook', hours: 0, minutes: 0, seconds: 45 },
    { id: '2', name: 'Main Content Segment', hours: 0, minutes: 8, seconds: 30 },
    { id: '3', name: 'Outro & Call-to-Action', hours: 0, minutes: 1, seconds: 15 },
  ]);

  // Bitrate & File Size Estimator
  const [resolution, setResolution] = useState<'4k' | '1080p' | '720p' | '480p'>('1080p');
  const [fps, setFps] = useState<number>(30);
  const [durationMinutes, setDurationMinutes] = useState<number>(10);
  const [durationSeconds, setDurationSeconds] = useState<number>(0);
  const [videoBitrateMbps, setVideoBitrateMbps] = useState<number>(8.0);
  const [audioBitrateKbps, setAudioBitrateKbps] = useState<number>(192);

  // Preset Bitrates
  const resolutionPresets = {
    '4k': { name: '4K Ultra HD (3840x2160)', defaultBitrate: 35.0 },
    '1080p': { name: '1080p Full HD (1920x1080)', defaultBitrate: 8.0 },
    '720p': { name: '720p HD (1280x720)', defaultBitrate: 4.5 },
    '480p': { name: '480p SD (854x480)', defaultBitrate: 2.0 },
  };

  const handleResolutionChange = (res: '4k' | '1080p' | '720p' | '480p') => {
    setResolution(res);
    setVideoBitrateMbps(resolutionPresets[res].defaultBitrate);
  };

  // Calculations
  const totalClipsSeconds = clips.reduce((acc, c) => acc + c.hours * 3600 + c.minutes * 60 + c.seconds, 0);
  const formatTotalTime = (totalSec: number) => {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${h > 0 ? `${h}h ` : ''}${m}m ${s}s (${totalSec} total seconds)`;
  };

  const totalEstimatorSeconds = durationMinutes * 60 + durationSeconds;
  const totalBitrateKbps = videoBitrateMbps * 1000 + audioBitrateKbps;
  const estimatedSizeBytes = (totalBitrateKbps * 1000 / 8) * totalEstimatorSeconds;
  const estimatedSizeMB = estimatedSizeBytes / (1024 * 1024);
  const estimatedSizeGB = estimatedSizeMB / 1024;

  const addClip = () => {
    const nextNum = clips.length + 1;
    setClips([...clips, { id: String(Date.now()), name: `Clip ${nextNum}`, hours: 0, minutes: 2, seconds: 0 }]);
  };

  const removeClip = (id: string) => {
    if (clips.length <= 1) return;
    setClips(clips.filter(c => c.id !== id));
  };

  const updateClip = (id: string, field: keyof ClipItem, value: any) => {
    setClips(clips.map(c => (c.id === id ? { ...c, [field]: value } : c)));
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Bitrate & File Size Estimator */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400">
            <HardDrive className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Video Bitrate & File Size Estimator
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Estimate output file size based on resolution, frame rate, audio, and video bitrate.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
              Resolution Preset
            </label>
            <select
              value={resolution}
              onChange={(e) => handleResolutionChange(e.target.value as any)}
              className="w-full px-3 py-2 text-sm bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
            >
              <option value="4k">4K (3840x2160)</option>
              <option value="1080p">1080p (1920x1080)</option>
              <option value="720p">720p (1280x720)</option>
              <option value="480p">480p (854x480)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
              Frame Rate
            </label>
            <select
              value={fps}
              onChange={(e) => setFps(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
            >
              <option value={24}>24 FPS (Cinematic)</option>
              <option value={30}>30 FPS (Standard)</option>
              <option value={60}>60 FPS (Smooth)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
              Duration
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                min={0}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-1/2 px-3 py-2 text-sm bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100"
                placeholder="Min"
              />
              <input
                type="number"
                min={0}
                max={59}
                value={durationSeconds}
                onChange={(e) => setDurationSeconds(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
                className="w-1/2 px-3 py-2 text-sm bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100"
                placeholder="Sec"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
              Video Bitrate ({videoBitrateMbps} Mbps)
            </label>
            <input
              type="range"
              min={0.5}
              max={60.0}
              step={0.5}
              value={videoBitrateMbps}
              onChange={(e) => setVideoBitrateMbps(parseFloat(e.target.value))}
              className="w-full accent-amber-500 mt-2"
            />
          </div>
        </div>

        {/* Estimation Output Card */}
        <div className="p-5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-800/30 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-bold text-amber-700 dark:text-amber-400 tracking-wider">
              Estimated File Size
            </span>
            <div className="text-3xl font-extrabold text-zinc-900 dark:text-zinc-100 mt-1">
              {estimatedSizeGB >= 1 ? `${estimatedSizeGB.toFixed(2)} GB` : `${estimatedSizeMB.toFixed(1)} MB`}
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
              At {videoBitrateMbps} Mbps video + {audioBitrateKbps} kbps audio for {durationMinutes}m {durationSeconds}s
            </p>
          </div>

          {/* Social Platform Fit Badges */}
          <div className="flex flex-wrap gap-2 text-xs">
            <span className={`px-2.5 py-1 rounded-lg border font-medium ${estimatedSizeMB <= 25 ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800' : 'bg-zinc-100 text-zinc-500 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-400'}`}>
              Discord (&lt;25MB): {estimatedSizeMB <= 25 ? 'Compatible' : 'Too large'}
            </span>
            <span className={`px-2.5 py-1 rounded-lg border font-medium ${estimatedSizeMB <= 100 ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800' : 'bg-zinc-100 text-zinc-500 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-400'}`}>
              Email (&lt;100MB): {estimatedSizeMB <= 100 ? 'Compatible' : 'Too large'}
            </span>
            <span className="px-2.5 py-1 rounded-lg border bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800 font-medium">
              YouTube / Web: Compatible
            </span>
          </div>
        </div>
      </div>

      {/* Multi-clip Duration Summation Calculator */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Multi-Clip Duration Calculator
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Calculate total running playtime across multiple scenes and video segments.
              </p>
            </div>
          </div>
          <button
            onClick={addClip}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
          >
            <Plus className="w-4 h-4" /> Add Clip
          </button>
        </div>

        <div className="space-y-3 mb-6">
          {clips.map((clip, index) => (
            <div
              key={clip.id}
              className="flex flex-wrap items-center gap-3 p-3 bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800 rounded-xl"
            >
              <div className="w-6 text-xs font-bold text-zinc-400">#{index + 1}</div>
              <input
                type="text"
                value={clip.name}
                onChange={(e) => updateClip(clip.id, 'name', e.target.value)}
                className="flex-1 min-w-[150px] px-3 py-1.5 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100"
                placeholder="Clip name"
              />
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    min={0}
                    value={clip.hours}
                    onChange={(e) => updateClip(clip.id, 'hours', Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-14 px-2 py-1.5 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100 text-center"
                  />
                  <span className="text-xs text-zinc-500">h</span>
                </div>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    min={0}
                    max={59}
                    value={clip.minutes}
                    onChange={(e) => updateClip(clip.id, 'minutes', Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-14 px-2 py-1.5 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100 text-center"
                  />
                  <span className="text-xs text-zinc-500">m</span>
                </div>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    min={0}
                    max={59}
                    value={clip.seconds}
                    onChange={(e) => updateClip(clip.id, 'seconds', Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-14 px-2 py-1.5 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100 text-center"
                  />
                  <span className="text-xs text-zinc-500">s</span>
                </div>
              </div>
              <button
                onClick={() => removeClip(clip.id)}
                disabled={clips.length <= 1}
                className="p-1.5 text-zinc-400 hover:text-red-500 disabled:opacity-30 transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Total Playtime Summary */}
        <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/20 border border-indigo-200/70 dark:border-indigo-800/30 flex items-center justify-between">
          <span className="text-xs uppercase font-bold text-indigo-700 dark:text-indigo-300 tracking-wider">
            Total Combined Duration ({clips.length} clips)
          </span>
          <span className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
            {formatTotalTime(totalClipsSeconds)}
          </span>
        </div>
      </div>
    </div>
  );
};
