import React, { useState, useRef } from 'react';
import JSZip from 'jszip';
import { ToolDefinition } from '../../../types/tools';
import { VideoToolState } from './videoTypes';
import { GifEncoder } from '../../../utils/gifEncoder';
import { 
  audioBufferToWavBlob, 
  decodeAudioFromFile, 
  parseSrtSubtitles, 
  formatTime,
  reverseAudioBuffer 
} from '../../../utils/videoUtils';

export function useVideoProcessor(
  tool: ToolDefinition,
  state: VideoToolState,
  setState: React.Dispatch<React.SetStateAction<VideoToolState>>,
  videoRef: React.RefObject<HTMLVideoElement | null>
) {
  const cancelProcessingRef = useRef<boolean>(false);

  const executeAction = async () => {
    const toolId = tool.id;
    setState((prev) => ({
      ...prev,
      isProcessing: true,
      processingProgress: 0,
      statusMessage: 'Preparing video pipeline...',
      errorMessage: null,
      downloadUrl: null,
    }));
    cancelProcessingRef.current = false;

    try {
      // 1. Video Metadata Viewer
      if (toolId === 'video-metadata-viewer') {
        setState((prev) => ({
          ...prev,
          isProcessing: false,
          statusMessage: 'Metadata analyzed successfully.',
        }));
        return;
      }

      // 2. Video Frame Extractor (Single Frame)
      if (toolId === 'video-frame-extractor') {
        await captureSingleFrame();
        return;
      }

      // 3. Video Thumbnail Extractor
      if (toolId === 'video-thumbnail-extractor') {
        await generateThumbnail();
        return;
      }

      // 4. Video Contact Sheet & Storyboard
      if (toolId === 'video-contact-sheet') {
        await generateContactSheet();
        return;
      }

      // 5. Extract Audio from Video
      if (toolId === 'extract-audio-from-video') {
        await extractAudio();
        return;
      }

      // 6. Video to Animated GIF
      if (toolId === 'video-to-gif') {
        await convertVideoToGif();
        return;
      }

      // 7. Video Splitter & Segmenter (ZIP)
      if (toolId === 'video-splitter') {
        await splitVideoToZip();
        return;
      }

      // 8. Video Merger & Joiner
      if (toolId === 'video-merger') {
        await mergeVideoClips();
        return;
      }

      // 9. Audio to Video Generator
      if (toolId === 'audio-to-video') {
        await generateAudioToVideo();
        return;
      }

      // 10. General Canvas + MediaRecorder Stream Processing for all other tools
      await processMediaStream();
    } catch (err: any) {
      console.error('Video processing error:', err);
      setState((prev) => ({
        ...prev,
        isProcessing: false,
        errorMessage: err.message || 'An error occurred during video processing. Please try again.',
      }));
    }
  };

  /**
   * Helper: Capture single high-res frame
   */
  const captureSingleFrame = async () => {
    const video = videoRef.current;
    if (!video) throw new Error('Video element not initialized.');

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1920;
    canvas.height = video.videoHeight || 1080;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas context unavailable');

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (!blob) throw new Error('Failed to generate image blob');
      const url = URL.createObjectURL(blob);
      const filename = `frame_${formatTime(video.currentTime).replace(/:/g, '-')}.png`;
      setState((prev) => ({
        ...prev,
        isProcessing: false,
        capturedFrameUrl: url,
        downloadUrl: url,
        downloadFileName: filename,
        downloadFileType: 'image',
        statusMessage: `Captured frame at ${formatTime(video.currentTime, true)}`,
      }));
    }, 'image/png');
  };

  /**
   * Helper: Generate thumbnail cover
   */
  const generateThumbnail = async () => {
    const video = videoRef.current;
    if (!video) throw new Error('Video element not initialized.');

    const canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas context unavailable');

    // Draw video base
    ctx.drawImage(video, 0, 0, 1280, 720);

    // Subtle dark gradient at bottom for readability
    const grad = ctx.createLinearGradient(0, 400, 0, 720);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.85)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 400, 1280, 320);

    // Draw Headline
    if (state.thumbnailHeadline) {
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 54px sans-serif';
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 10;
      ctx.fillText(state.thumbnailHeadline, 48, 640);
      ctx.shadowBlur = 0;
    }

    // Draw Badge
    if (state.thumbnailBadge) {
      ctx.fillStyle = '#F59E0B';
      ctx.roundRect ? ctx.roundRect(48, 48, 140, 48, 8) : ctx.fillRect(48, 48, 140, 48);
      ctx.fill();
      ctx.fillStyle = '#000000';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(state.thumbnailBadge, 68, 80);
    }

    canvas.toBlob((blob) => {
      if (!blob) throw new Error('Failed to generate thumbnail blob');
      const url = URL.createObjectURL(blob);
      setState((prev) => ({
        ...prev,
        isProcessing: false,
        capturedFrameUrl: url,
        downloadUrl: url,
        downloadFileName: 'thumbnail_cover.png',
        downloadFileType: 'image',
        statusMessage: 'Thumbnail cover created successfully!',
      }));
    }, 'image/png');
  };

  /**
   * Helper: Generate Video Contact Sheet Storyboard
   */
  const generateContactSheet = async () => {
    const video = videoRef.current;
    if (!video || !state.videoFile) throw new Error('Video not ready');

    const totalFrames = state.contactSheetGrid === '4x4' ? 16 : state.contactSheetGrid === '5x5' ? 25 : 9;
    const cols = state.contactSheetGrid === '4x4' ? 4 : state.contactSheetGrid === '5x5' ? 5 : 3;
    const rows = cols;

    const tileWidth = 320;
    const tileHeight = 180;
    const margin = 8;
    const headerHeight = 70;

    const canvas = document.createElement('canvas');
    canvas.width = cols * tileWidth + (cols + 1) * margin;
    canvas.height = headerHeight + rows * tileHeight + (rows + 1) * margin;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas context unavailable');

    // Background
    ctx.fillStyle = '#18181B';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Header info banner
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(`File: ${state.videoFile.name}`, margin, 28);
    ctx.fillStyle = '#A1A1AA';
    ctx.font = '12px sans-serif';
    ctx.fillText(
      `Duration: ${formatTime(state.duration)} | Resolution: ${state.videoDimensions.width}x${state.videoDimensions.height} | Grid: ${cols}x${rows}`,
      margin,
      50
    );

    const step = state.duration / (totalFrames + 1);

    for (let i = 0; i < totalFrames; i++) {
      const targetSec = (i + 1) * step;
      video.currentTime = targetSec;
      await new Promise((r) => {
        const handler = () => {
          video.removeEventListener('seeked', handler);
          r(null);
        };
        video.addEventListener('seeked', handler);
      });

      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = margin + col * (tileWidth + margin);
      const y = headerHeight + margin + row * (tileHeight + margin);

      ctx.drawImage(video, x, y, tileWidth, tileHeight);

      // Timestamp overlay on tile
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.fillRect(x + tileWidth - 70, y + tileHeight - 24, 66, 20);
      ctx.fillStyle = '#F59E0B';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(formatTime(targetSec), x + tileWidth - 65, y + tileHeight - 10);

      setState((prev) => ({
        ...prev,
        processingProgress: Math.round(((i + 1) / totalFrames) * 100),
        statusMessage: `Capturing storyboard tile ${i + 1} of ${totalFrames}...`,
      }));
    }

    canvas.toBlob((blob) => {
      if (!blob) throw new Error('Contact sheet generation failed');
      const url = URL.createObjectURL(blob);
      setState((prev) => ({
        ...prev,
        isProcessing: false,
        contactSheetUrl: url,
        downloadUrl: url,
        downloadFileName: 'video_storyboard.jpg',
        downloadFileType: 'image',
        statusMessage: 'Contact sheet generated successfully!',
      }));
    }, 'image/jpeg', 0.9);
  };

  /**
   * Helper: Extract audio into lossless WAV
   */
  const extractAudio = async () => {
    if (!state.videoFile) throw new Error('No video file selected.');
    setState((prev) => ({ ...prev, statusMessage: 'Decoding audio track from video...' }));

    const audioBuffer = await decodeAudioFromFile(state.videoFile);
    setState((prev) => ({ ...prev, statusMessage: 'Encoding lossless 16-bit PCM WAV...', processingProgress: 75 }));

    const wavBlob = audioBufferToWavBlob(audioBuffer);
    const url = URL.createObjectURL(wavBlob);
    const baseName = state.videoFile.name.replace(/\.[^/.]+$/, '');

    setState((prev) => ({
      ...prev,
      isProcessing: false,
      processingProgress: 100,
      downloadUrl: url,
      downloadFileName: `${baseName}_audio.wav`,
      downloadFileType: 'audio',
      generatedFileSize: wavBlob.size,
      statusMessage: `Audio extracted successfully (${(wavBlob.size / (1024 * 1024)).toFixed(2)} MB WAV)`,
    }));
  };

  /**
   * Helper: Convert video segment into true GIF89a
   */
  const convertVideoToGif = async () => {
    const video = videoRef.current;
    if (!video) throw new Error('Video not ready');

    const targetWidth = 480;
    const targetHeight = Math.round((targetWidth * (video.videoHeight || 1080)) / (video.videoWidth || 1920));
    const gif = new GifEncoder(targetWidth, targetHeight, 0);

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('Canvas unavailable');

    const start = state.trimStart || 0;
    const maxDur = Math.min(6, (state.trimEnd || state.duration) - start);
    const fps = state.gifFps || 15;
    const totalFrames = Math.max(5, Math.round(maxDur * fps));
    const step = maxDur / totalFrames;
    const frameDelayMs = Math.round(1000 / fps);

    for (let i = 0; i < totalFrames; i++) {
      if (cancelProcessingRef.current) break;
      const t = start + i * step;
      video.currentTime = t;

      await new Promise((r) => {
        const handler = () => {
          video.removeEventListener('seeked', handler);
          r(null);
        };
        video.addEventListener('seeked', handler);
      });

      ctx.drawImage(video, 0, 0, targetWidth, targetHeight);
      const imgData = ctx.getImageData(0, 0, targetWidth, targetHeight);
      gif.addFrame(imgData, { delayMs: frameDelayMs });

      const pct = Math.round(((i + 1) / totalFrames) * 100);
      setState((prev) => ({
        ...prev,
        processingProgress: pct,
        statusMessage: `Rendering GIF frame ${i + 1}/${totalFrames} (${pct}%)...`,
      }));
    }

    const gifBlob = gif.finish();
    const url = URL.createObjectURL(gifBlob);
    const baseName = state.videoFile?.name.replace(/\.[^/.]+$/, '') || 'animation';

    setState((prev) => ({
      ...prev,
      isProcessing: false,
      downloadUrl: url,
      downloadFileName: `${baseName}.gif`,
      downloadFileType: 'image',
      generatedFileSize: gifBlob.size,
      statusMessage: `Looping GIF created! (${(gifBlob.size / (1024 * 1024)).toFixed(2)} MB)`,
    }));
  };

  /**
   * Helper: Video Splitter (Bundles segments into ZIP)
   */
  const splitVideoToZip = async () => {
    const video = videoRef.current;
    if (!video || !state.videoFile) throw new Error('Video not ready');

    const dur = state.duration || 10;
    const segLen = state.splitSegmentSec || 15;
    const numSegments = Math.ceil(dur / segLen);
    const zip = new JSZip();

    for (let s = 0; s < numSegments; s++) {
      if (cancelProcessingRef.current) break;
      const segStart = s * segLen;
      const segEnd = Math.min(dur, (s + 1) * segLen);

      setState((prev) => ({
        ...prev,
        processingProgress: Math.round((s / numSegments) * 100),
        statusMessage: `Rendering Segment ${s + 1} of ${numSegments} (${segStart.toFixed(1)}s - ${segEnd.toFixed(1)}s)...`,
      }));

      const segmentBlob = await recordSegment(segStart, segEnd);
      const filename = `segment_${String(s + 1).padStart(2, '0')}_${segStart.toFixed(0)}s-${segEnd.toFixed(0)}s.webm`;
      zip.file(filename, segmentBlob);
    }

    setState((prev) => ({ ...prev, statusMessage: 'Compressing into ZIP archive...' }));
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(zipBlob);

    setState((prev) => ({
      ...prev,
      isProcessing: false,
      processingProgress: 100,
      downloadUrl: url,
      downloadFileName: `split_segments_${state.videoFile?.name || 'video'}.zip`,
      downloadFileType: 'zip',
      generatedFileSize: zipBlob.size,
      statusMessage: `Successfully split video into ${numSegments} segments!`,
    }));
  };

  /**
   * Record a single time slice
   */
  const recordSegment = (startTime: number, endTime: number): Promise<Blob> => {
    return new Promise(async (resolve, reject) => {
      const video = videoRef.current;
      if (!video) return reject(new Error('Video unavailable'));

      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth || 1280;
      canvas.height = video.videoHeight || 720;
      const ctx = canvas.getContext('2d');
      if (!ctx) return reject(new Error('Canvas context error'));

      const stream = canvas.captureStream(30);
      const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp8') ? 'video/webm;codecs=vp8' : 'video/webm';
      const recorder = new MediaRecorder(stream, { mimeType: mime });
      const chunks: Blob[] = [];

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      recorder.onstop = () => {
        resolve(new Blob(chunks, { type: mime }));
      };

      video.currentTime = startTime;
      await new Promise((r) => {
        const handler = () => {
          video.removeEventListener('seeked', handler);
          r(null);
        };
        video.addEventListener('seeked', handler);
      });

      recorder.start(100);
      video.play();

      const checkEnd = () => {
        if (video.currentTime >= endTime || video.ended) {
          video.pause();
          recorder.stop();
        } else {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          requestAnimationFrame(checkEnd);
        }
      };
      requestAnimationFrame(checkEnd);
    });
  };

  /**
   * Helper: Merge Video Clips
   */
  const mergeVideoClips = async () => {
    if (state.mergerFiles.length < 2) {
      throw new Error('Please upload at least 2 video clips to merge.');
    }

    const canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas unavailable');

    const stream = canvas.captureStream(30);
    const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp8') ? 'video/webm;codecs=vp8' : 'video/webm';
    const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 2500000 });
    const chunks: Blob[] = [];

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    const tempVideo = document.createElement('video');
    tempVideo.muted = true;
    tempVideo.playsInline = true;

    recorder.start(100);

    for (let i = 0; i < state.mergerFiles.length; i++) {
      if (cancelProcessingRef.current) break;
      const clip = state.mergerFiles[i];

      setState((prev) => ({
        ...prev,
        processingProgress: Math.round((i / state.mergerFiles.length) * 100),
        statusMessage: `Merging Clip ${i + 1} of ${state.mergerFiles.length}: "${clip.name}"...`,
      }));

      tempVideo.src = clip.src;
      await new Promise((r) => {
        tempVideo.onloadedmetadata = () => r(null);
      });

      tempVideo.currentTime = 0;
      await tempVideo.play();

      await new Promise((resolve) => {
        const renderLoop = () => {
          if (tempVideo.ended || tempVideo.currentTime >= tempVideo.duration) {
            resolve(null);
          } else {
            ctx.fillStyle = '#000000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(tempVideo, 0, 0, canvas.width, canvas.height);
            requestAnimationFrame(renderLoop);
          }
        };
        requestAnimationFrame(renderLoop);
      });
    }

    recorder.stop();
    await new Promise((r) => (recorder.onstop = () => r(null)));

    const mergedBlob = new Blob(chunks, { type: mime });
    const url = URL.createObjectURL(mergedBlob);

    setState((prev) => ({
      ...prev,
      isProcessing: false,
      processingProgress: 100,
      downloadUrl: url,
      downloadFileName: 'merged_video.webm',
      downloadFileType: 'video',
      generatedFileSize: mergedBlob.size,
      statusMessage: `Successfully merged ${state.mergerFiles.length} clips into one seamless video!`,
    }));
  };

  /**
   * Helper: Audio to Video Visualizer
   */
  const generateAudioToVideo = async () => {
    if (!state.audioFile) throw new Error('Please select an audio file (.mp3, .wav).');

    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const arrayBuf = await state.audioFile.arrayBuffer();
    const audioBuf = await audioCtx.decodeAudioData(arrayBuf);

    const canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas unavailable');

    const stream = canvas.captureStream(30);
    const audioDest = audioCtx.createMediaStreamDestination();
    const audioSource = audioCtx.createBufferSource();
    audioSource.buffer = audioBuf;

    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;
    audioSource.connect(analyser);
    analyser.connect(audioDest);

    // Combine video stream + audio stream
    audioDest.stream.getAudioTracks().forEach((track) => stream.addTrack(track));

    const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp8,opus') ? 'video/webm;codecs=vp8,opus' : 'video/webm';
    const recorder = new MediaRecorder(stream, { mimeType: mime });
    const chunks: Blob[] = [];

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    recorder.start(100);
    audioSource.start(0);

    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    const duration = audioBuf.duration;
    const startTime = audioCtx.currentTime;

    await new Promise((resolve) => {
      const render = () => {
        const elapsed = audioCtx.currentTime - startTime;
        if (elapsed >= duration || cancelProcessingRef.current) {
          audioSource.stop();
          recorder.stop();
          resolve(null);
          return;
        }

        analyser.getByteFrequencyData(dataArray);

        // Background
        ctx.fillStyle = '#09090B';
        ctx.fillRect(0, 0, 1280, 720);

        // Draw Visualizer Bars
        const barWidth = (1280 / dataArray.length) * 1.5;
        let x = 60;
        for (let i = 0; i < dataArray.length; i++) {
          const barHeight = (dataArray[i] / 255) * 350;
          const grad = ctx.createLinearGradient(0, 360 - barHeight, 0, 360 + barHeight);
          grad.addColorStop(0, '#F59E0B');
          grad.addColorStop(1, '#EF4444');
          ctx.fillStyle = grad;
          ctx.fillRect(x, 360 - barHeight / 2, barWidth - 4, barHeight);
          x += barWidth;
        }

        // Title text
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(state.audioFile?.name || 'Audio Track', 640, 600);
        ctx.fillStyle = '#A1A1AA';
        ctx.font = '16px monospace';
        ctx.fillText(`${formatTime(elapsed)} / ${formatTime(duration)}`, 640, 640);
        ctx.textAlign = 'left';

        setState((prev) => ({
          ...prev,
          processingProgress: Math.round((elapsed / duration) * 100),
          statusMessage: `Generating visualizer video (${Math.round((elapsed / duration) * 100)}%)...`,
        }));

        requestAnimationFrame(render);
      };
      requestAnimationFrame(render);
    });

    await new Promise((r) => (recorder.onstop = () => r(null)));
    audioCtx.close();

    const videoBlob = new Blob(chunks, { type: mime });
    const url = URL.createObjectURL(videoBlob);

    setState((prev) => ({
      ...prev,
      isProcessing: false,
      processingProgress: 100,
      downloadUrl: url,
      downloadFileName: 'audio_visualizer.webm',
      downloadFileType: 'video',
      generatedFileSize: videoBlob.size,
      statusMessage: 'Audio visualizer video created successfully!',
    }));
  };

  /**
   * Main Stream Processor for general tools (Compressor, Cropper, Resizer, Rotator, Speed, Watermark, etc.)
   */
  const processMediaStream = async () => {
    const video = videoRef.current;
    if (!video) throw new Error('Video element not found');

    const toolId = tool.id;
    const vWidth = video.videoWidth || 1920;
    const vHeight = video.videoHeight || 1080;

    // Determine target canvas dimensions
    let outWidth = vWidth;
    let outHeight = vHeight;

    if (toolId === 'video-resizer') {
      if (state.targetResolution === '1080p') { outWidth = 1920; outHeight = 1080; }
      else if (state.targetResolution === '720p') { outWidth = 1280; outHeight = 720; }
      else if (state.targetResolution === '480p') { outWidth = 854; outHeight = 480; }
      else if (state.targetResolution === '360p') { outWidth = 640; outHeight = 360; }
    } else if (toolId === 'video-compressor' && state.compressResolution !== 'original') {
      if (state.compressResolution === '1080p') { outWidth = 1920; outHeight = 1080; }
      else if (state.compressResolution === '720p') { outWidth = 1280; outHeight = 720; }
      else if (state.compressResolution === '480p') { outWidth = 854; outHeight = 480; }
    } else if (toolId === 'video-cropper' || toolId === 'video-aspect-ratio-converter') {
      if (state.cropRatio === '1:1') {
        const side = Math.min(vWidth, vHeight);
        outWidth = side;
        outHeight = side;
      } else if (state.cropRatio === '9:16') {
        outWidth = Math.round((vHeight * 9) / 16);
        outHeight = vHeight;
      } else if (state.cropRatio === '4:5') {
        outWidth = Math.round((vHeight * 4) / 5);
        outHeight = vHeight;
      }
    } else if (toolId === 'video-rotator') {
      if (state.rotationAngle === 90 || state.rotationAngle === 270) {
        outWidth = vHeight;
        outHeight = vWidth;
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = outWidth;
    canvas.height = outHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas context unavailable');

    const fps = toolId === 'video-fps-changer' ? state.targetFps : 30;
    const stream = canvas.captureStream(fps);

    // Audio routing
    let audioCtx: AudioContext | null = null;
    if (toolId !== 'mute-video') {
      try {
        audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const source = audioCtx.createMediaElementSource(video);
        const gainNode = audioCtx.createGain();
        gainNode.gain.value = toolId === 'video-volume-changer' ? state.volumeLevel : 1.0;
        const dest = audioCtx.createMediaStreamDestination();
        source.connect(gainNode);
        gainNode.connect(dest);
        dest.stream.getAudioTracks().forEach((track) => stream.addTrack(track));
      } catch (e) {
        // Fallback if media element already captured
      }
    }

    // Configure bitrate & container
    let bitrate = 2500000;
    if (toolId === 'video-compressor') {
      bitrate = state.customBitrateKbps * 1000;
    }

    const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp8,opus')
      ? 'video/webm;codecs=vp8,opus'
      : 'video/webm';

    const recorder = new MediaRecorder(stream, {
      mimeType: mime,
      videoBitsPerSecond: bitrate,
    });

    const chunks: Blob[] = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    const startTime = toolId === 'video-trimmer' ? state.trimStart : 0;
    const endTime = toolId === 'video-trimmer' ? state.trimEnd : state.duration || 10;
    const totalDuration = Math.max(1, endTime - startTime);

    video.currentTime = startTime;
    if (toolId === 'video-speed-changer') {
      video.playbackRate = state.playbackSpeed;
    } else {
      video.playbackRate = 1.0;
    }

    await new Promise((r) => {
      const handler = () => {
        video.removeEventListener('seeked', handler);
        r(null);
      };
      video.addEventListener('seeked', handler);
    });

    recorder.start(100);
    await video.play();

    const subtitleList = toolId === 'video-subtitle-adder' ? parseSrtSubtitles(state.subtitleText) : [];

    await new Promise((resolve) => {
      const renderLoop = () => {
        if (cancelProcessingRef.current || video.currentTime >= endTime || video.ended) {
          video.pause();
          video.playbackRate = 1.0;
          recorder.stop();
          resolve(null);
          return;
        }

        ctx.save();

        // Transforms: Rotator & Flipper
        if (toolId === 'video-rotator') {
          ctx.translate(outWidth / 2, outHeight / 2);
          if (state.rotationAngle !== 0) {
            ctx.rotate((state.rotationAngle * Math.PI) / 180);
          }
          if (state.flipHorizontal || state.flipVertical) {
            ctx.scale(state.flipHorizontal ? -1 : 1, state.flipVertical ? -1 : 1);
          }
          ctx.drawImage(
            video,
            -vWidth / 2,
            -vHeight / 2,
            vWidth,
            vHeight
          );
        } else if (toolId === 'video-cropper') {
          // Crop with alignment
          let sx = (vWidth - outWidth) / 2;
          let sy = (vHeight - outHeight) / 2;
          if (state.cropAlign === 'left') sx = 0;
          if (state.cropAlign === 'right') sx = vWidth - outWidth;
          ctx.drawImage(video, sx, sy, outWidth, outHeight, 0, 0, outWidth, outHeight);
        } else if (toolId === 'video-aspect-ratio-converter' && state.aspectRatioBg === 'blur') {
          // Blurred background padding
          ctx.filter = 'blur(20px)';
          ctx.drawImage(video, -50, -50, outWidth + 100, outHeight + 100);
          ctx.filter = 'none';
          // Draw centered video
          const scale = Math.min(outWidth / vWidth, outHeight / vHeight);
          const dw = vWidth * scale;
          const dh = vHeight * scale;
          ctx.drawImage(video, (outWidth - dw) / 2, (outHeight - dh) / 2, dw, dh);
        } else {
          ctx.drawImage(video, 0, 0, outWidth, outHeight);
        }

        // Overlays: Watermark
        if (toolId === 'video-watermark' && state.watermarkText) {
          ctx.font = `bold ${state.watermarkFontSize}px sans-serif`;
          ctx.fillStyle = `rgba(255, 255, 255, ${state.watermarkOpacity})`;
          ctx.shadowColor = 'rgba(0,0,0,0.8)';
          ctx.shadowBlur = 4;
          let wx = outWidth - 280;
          let wy = outHeight - 30;
          if (state.watermarkPosition === 'top-left') { wx = 30; wy = 50; }
          else if (state.watermarkPosition === 'top-right') { wx = outWidth - 280; wy = 50; }
          else if (state.watermarkPosition === 'bottom-left') { wx = 30; wy = outHeight - 30; }
          else if (state.watermarkPosition === 'center') { wx = outWidth / 2 - 100; wy = outHeight / 2; }
          ctx.fillText(state.watermarkText, wx, wy);
          ctx.shadowBlur = 0;
        }

        // Overlays: Subtitles
        if (toolId === 'video-subtitle-adder') {
          const cur = video.currentTime;
          const activeSub = subtitleList.find((s) => cur >= s.start && cur <= s.end);
          if (activeSub) {
            ctx.font = `bold ${state.subtitleFontSize}px sans-serif`;
            ctx.textAlign = 'center';
            const subY = outHeight - 50;
            if (state.subtitleBg === 'black') {
              ctx.fillStyle = 'rgba(0,0,0,0.75)';
              const textWidth = ctx.measureText(activeSub.text).width;
              ctx.fillRect(outWidth / 2 - textWidth / 2 - 12, subY - state.subtitleFontSize, textWidth + 24, state.subtitleFontSize + 14);
            }
            ctx.fillStyle = '#FDE047'; // bright yellow
            ctx.fillText(activeSub.text, outWidth / 2, subY);
            ctx.textAlign = 'left';
          }
        }

        // Fade in / out effects
        if (toolId === 'video-fade-in-out') {
          const curTime = video.currentTime - startTime;
          if (curTime < state.fadeInDuration) {
            const alpha = 1.0 - curTime / state.fadeInDuration;
            ctx.fillStyle = state.fadeColor === 'black' ? `rgba(0,0,0,${alpha})` : `rgba(255,255,255,${alpha})`;
            ctx.fillRect(0, 0, outWidth, outHeight);
          } else if (curTime > totalDuration - state.fadeOutDuration) {
            const alpha = (curTime - (totalDuration - state.fadeOutDuration)) / state.fadeOutDuration;
            ctx.fillStyle = state.fadeColor === 'black' ? `rgba(0,0,0,${alpha})` : `rgba(255,255,255,${alpha})`;
            ctx.fillRect(0, 0, outWidth, outHeight);
          }
        }

        ctx.restore();

        const progress = Math.min(99, Math.round(((video.currentTime - startTime) / totalDuration) * 100));
        setState((prev) => ({
          ...prev,
          processingProgress: progress,
          statusMessage: `Processing video frames (${progress}%)...`,
        }));

        requestAnimationFrame(renderLoop);
      };

      requestAnimationFrame(renderLoop);
    });

    await new Promise((r) => (recorder.onstop = () => r(null)));
    if (audioCtx) audioCtx.close().catch(() => {});

    const outBlob = new Blob(chunks, { type: mime });
    const outUrl = URL.createObjectURL(outBlob);
    const ext = state.targetFormat === 'mp4' ? 'mp4' : 'webm';
    const baseName = state.videoFile?.name.replace(/\.[^/.]+$/, '') || 'output';

    setState((prev) => ({
      ...prev,
      isProcessing: false,
      processingProgress: 100,
      downloadUrl: outUrl,
      downloadFileName: `${baseName}_${toolId}.${ext}`,
      downloadFileType: 'video',
      generatedFileSize: outBlob.size,
      statusMessage: 'Video processed and ready for download!',
    }));
  };

  return {
    executeAction,
    cancelProcessing: () => {
      cancelProcessingRef.current = true;
    },
  };
}
