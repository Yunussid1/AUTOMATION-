import { useState } from 'react';
import type { VideoSettings, LogEntry } from '@/types';

interface VideoGenerationProps {
  videoSettings: VideoSettings;
  setVideoSettings: (settings: VideoSettings) => void;
  addLog: (log: Omit<LogEntry, 'id' | 'timestamp'>) => void;
  onComplete: () => void;
}

const transitionOptions = ['Fade', 'Slide', 'Zoom', 'Dissolve', 'Wipe'];
const effectOptions = ['Smooth Zoom-in', 'Ken Burns', 'Parallax', 'Subtle Shake', 'Float'];

export function VideoGeneration({
  videoSettings,
  setVideoSettings,
  addLog,
  onComplete,
}: VideoGenerationProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const toggleEffect = (effect: string) => {
    const effects = videoSettings.motionEffects.includes(effect)
      ? videoSettings.motionEffects.filter((e) => e !== effect)
      : [...videoSettings.motionEffects, effect];
    setVideoSettings({ ...videoSettings, motionEffects: effects });
  };

  const generateVideo = () => {
    setIsGenerating(true);
    addLog({
      action: 'Video Generation',
      status: 'info',
      message: 'Starting video generation with Runway/Pika/Luma...',
    });

    setTimeout(() => {
      addLog({
        action: 'Video Generation',
        status: 'info',
        message: 'Applying transitions and motion effects...',
      });

      setTimeout(() => {
        setVideoReady(true);
        setIsGenerating(false);
        addLog({
          action: 'Video Generation',
          status: 'success',
          message: `Video generated: ${videoSettings.duration}s MP4 (9:16) ready for export`,
        });
      }, 2000);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Step 3: Video Generation</h2>
          <p className="text-slate-600 mt-1">Convert scripts & images into vertical video (8-12 seconds)</p>
        </div>
        <button
          onClick={generateVideo}
          disabled={isGenerating}
          className="px-6 py-3 bg-gradient-to-r from-violet-600 to-pink-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-violet-500/25 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <span>🎬</span>
              Generate Video
            </>
          )}
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-xl">⏱️</span>
              Duration & Format
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Video Duration: {videoSettings.duration} seconds
                </label>
                <input
                  type="range"
                  min="8"
                  max="12"
                  value={videoSettings.duration}
                  onChange={(e) =>
                    setVideoSettings({ ...videoSettings, duration: parseInt(e.target.value) })
                  }
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-violet-600"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>8s</span>
                  <span>10s (recommended)</span>
                  <span>12s</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Export Format</label>
                <div className="flex gap-2">
                  <div className="flex-1 px-4 py-3 bg-violet-50 border-2 border-violet-500 rounded-xl text-center">
                    <div className="font-medium text-violet-700">MP4 (9:16)</div>
                    <div className="text-xs text-violet-600">Recommended</div>
                  </div>
                  <div className="flex-1 px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl text-center opacity-50">
                    <div className="font-medium text-slate-600">MOV (9:16)</div>
                    <div className="text-xs text-slate-500">Higher quality</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-xl">✨</span>
              Transition Style
            </h3>
            <div className="flex flex-wrap gap-2">
              {transitionOptions.map((transition) => (
                <button
                  key={transition}
                  onClick={() => setVideoSettings({ ...videoSettings, transitions: transition })}
                  className={`px-4 py-2 rounded-xl border-2 transition ${
                    videoSettings.transitions === transition
                      ? 'border-violet-500 bg-violet-50 text-violet-700'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {transition}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-xl">🎥</span>
              Motion Effects
            </h3>
            <div className="flex flex-wrap gap-2">
              {effectOptions.map((effect) => (
                <button
                  key={effect}
                  onClick={() => toggleEffect(effect)}
                  className={`px-4 py-2 rounded-xl border-2 transition ${
                    videoSettings.motionEffects.includes(effect)
                      ? 'border-pink-500 bg-pink-50 text-pink-700'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {effect}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <span className="text-xl">📱</span>
            Video Preview
          </h3>
          <div className="aspect-[9/16] bg-gradient-to-br from-slate-900 to-slate-700 rounded-2xl overflow-hidden relative">
            {videoReady ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4">
                  <span className="text-3xl">✓</span>
                </div>
                <p className="text-lg font-semibold">Video Ready!</p>
                <p className="text-sm text-slate-300 mt-1">{videoSettings.duration}s • MP4 • 9:16</p>
                <button className="mt-4 px-6 py-2 bg-white text-slate-900 rounded-xl font-medium">
                  Download Preview
                </button>
              </div>
            ) : isGenerating ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <div className="w-16 h-16 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin mb-4" />
                <p className="text-lg font-semibold">Generating Video...</p>
                <p className="text-sm text-slate-400 mt-1">This may take a moment</p>
              </div>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400">
                <span className="text-4xl mb-4">🎬</span>
                <p className="text-sm">Click "Generate Video" to create</p>
              </div>
            )}
          </div>

          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-xl">
            <div className="flex items-start gap-2">
              <span className="text-amber-500">⚡</span>
              <div className="text-xs text-amber-800">
                <strong>Recommended Tools:</strong> Runway ML, Pika Labs, or Luma Dream Machine for AI video generation.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onComplete}
          disabled={!videoReady}
          className="px-6 py-3 bg-slate-800 text-white rounded-xl font-medium hover:bg-slate-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          Continue to Captions
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
