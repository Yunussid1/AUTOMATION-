import { useState, useEffect } from 'react';
import type { UploadSchedule, ProductInput, LogEntry, ApiKeys } from '@/types';

interface AutoUploadProps {
  productInput: ProductInput;
  uploadSchedules: UploadSchedule[];
  setUploadSchedules: (schedules: UploadSchedule[]) => void;
  addLog: (log: Omit<LogEntry, 'id' | 'timestamp'>) => void;
  apiKeys: ApiKeys;
}

export function AutoUpload({
  productInput,
  uploadSchedules,
  setUploadSchedules,
  addLog,
  apiKeys,
}: AutoUploadProps) {
  const [isScheduling, setIsScheduling] = useState(false);
  const [apiStatus, setApiStatus] = useState({
    instagram: false,
    youtube: false,
  });

  useEffect(() => {
    setApiStatus({
      instagram: !!(apiKeys.instagram_access_token && apiKeys.instagram_page_id),
      youtube: !!(apiKeys.youtube_client_id && apiKeys.youtube_client_secret),
    });
  }, [apiKeys]);

  const scheduleUploads = () => {
    setIsScheduling(true);
    addLog({
      action: 'Auto Upload',
      status: 'info',
      message: 'Scheduling uploads for peak engagement times...',
    });

    setTimeout(() => {
      const now = new Date();
      const peakTime = new Date(now);
      peakTime.setHours(18, 30, 0, 0); // 6:30 PM peak time

      if (peakTime < now) {
        peakTime.setDate(peakTime.getDate() + 1);
      }

      const schedules: UploadSchedule[] = [];

      if (productInput.platforms.includes('instagram')) {
        schedules.push({
          platform: 'Instagram Reels',
          scheduledTime: peakTime.toISOString(),
          status: 'scheduled',
        });
      }

      if (productInput.platforms.includes('youtube')) {
        const ytTime = new Date(peakTime);
        ytTime.setMinutes(ytTime.getMinutes() + 15);
        schedules.push({
          platform: 'YouTube Shorts',
          scheduledTime: ytTime.toISOString(),
          status: 'scheduled',
        });
      }

      setUploadSchedules(schedules);
      setIsScheduling(false);

      addLog({
        action: 'Auto Upload',
        status: 'success',
        message: `${schedules.length} upload(s) scheduled for peak engagement time`,
      });
    }, 2000);
  };

  const toggleApi = (platform: 'instagram' | 'youtube') => {
    if (platform === 'instagram' && !apiKeys.instagram_access_token) {
      addLog({
        action: 'API Connection',
        status: 'warning',
        message: 'Missing Instagram credentials. Please go to Settings to configure.',
      });
      return;
    }
    if (platform === 'youtube' && !apiKeys.youtube_client_id) {
      addLog({
        action: 'API Connection',
        status: 'warning',
        message: 'Missing YouTube credentials. Please go to Settings to configure.',
      });
      return;
    }

    setApiStatus((prev) => {
      const newStatus = !prev[platform];
      addLog({
        action: 'API Connection',
        status: 'info',
        message: `${platform.charAt(0).toUpperCase() + platform.slice(1)} API ${newStatus ? 'connected' : 'disconnected'}`,
      });
      return { ...prev, [platform]: newStatus };
    });
  };

  const formatDate = (iso: string) => {
    return new Date(iso).toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Step 5: Auto Upload</h2>
          <p className="text-slate-600 mt-1">Schedule & automate posts to Instagram Reels & YouTube Shorts</p>
        </div>
        <button
          onClick={scheduleUploads}
          disabled={isScheduling || (!apiStatus.instagram && !apiStatus.youtube)}
          className="px-6 py-3 bg-gradient-to-r from-violet-600 to-pink-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-violet-500/25 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isScheduling ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Scheduling...
            </>
          ) : (
            <>
              <span>🚀</span>
              Schedule Uploads
            </>
          )}
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-xl">🔌</span>
              API Connections
            </h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white">
                    📸
                  </span>
                  <div>
                    <p className="font-medium text-slate-800">Meta Business API</p>
                    <p className="text-xs text-slate-500">Instagram Reels</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleApi('instagram')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    apiStatus.instagram
                      ? 'bg-green-100 text-green-700'
                      : !apiKeys.instagram_access_token 
                        ? 'bg-amber-100 text-amber-700 hover:bg-amber-200' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {apiStatus.instagram ? '✓ Connected' : !apiKeys.instagram_access_token ? 'Configure' : 'Connect'}
                </button>
              </div>

              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center text-white">
                    ▶️
                  </span>
                  <div>
                    <p className="font-medium text-slate-800">YouTube Data API</p>
                    <p className="text-xs text-slate-500">YouTube Shorts</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleApi('youtube')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    apiStatus.youtube
                      ? 'bg-green-100 text-green-700'
                      : !apiKeys.youtube_client_id
                        ? 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {apiStatus.youtube ? '✓ Connected' : !apiKeys.youtube_client_id ? 'Configure' : 'Connect'}
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-xl">⚙️</span>
              Automation Settings
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-800">Auto-Schedule at Peak Time</p>
                  <p className="text-xs text-slate-500">Posts at 6:30 PM local time</p>
                </div>
                <div className="w-12 h-6 bg-violet-600 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-800">Auto-Retry on Failure</p>
                  <p className="text-xs text-slate-500">Retry up to 3 times</p>
                </div>
                <div className="w-12 h-6 bg-violet-600 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-800">Daily Automation</p>
                  <p className="text-xs text-slate-500">Run pipeline every day</p>
                </div>
                <div className="w-12 h-6 bg-violet-600 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <span className="text-xl">📅</span>
            Scheduled Uploads
          </h3>

          {uploadSchedules.length > 0 ? (
            <div className="space-y-3">
              {uploadSchedules.map((schedule, i) => (
                <div key={i} className="p-4 border border-slate-200 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span>
                        {schedule.platform.includes('Instagram') ? '📸' : '▶️'}
                      </span>
                      <span className="font-medium text-slate-800">{schedule.platform}</span>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-lg text-xs font-medium ${
                        schedule.status === 'scheduled'
                          ? 'bg-blue-100 text-blue-700'
                          : schedule.status === 'uploaded'
                          ? 'bg-green-100 text-green-700'
                          : schedule.status === 'failed'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {schedule.status.charAt(0).toUpperCase() + schedule.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">
                    📆 {formatDate(schedule.scheduledTime)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400">
              <span className="text-4xl block mb-3">📭</span>
              <p>No uploads scheduled yet</p>
              <p className="text-sm">Connect APIs and click "Schedule Uploads"</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6">
        <h3 className="font-semibold text-amber-800 mb-3 flex items-center gap-2">
          <span>⚠️</span>
          Important: Real Automation Setup
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-amber-800">
          <div>
            <p className="font-medium mb-2">Required for Real Automation:</p>
            <ul className="space-y-1 ml-4 list-disc">
              <li>Meta Business API credentials</li>
              <li>YouTube Data API v3 key</li>
              <li>OAuth 2.0 authentication</li>
              <li>Automation tool (Make.com / Zapier)</li>
            </ul>
          </div>
          <div>
            <p className="font-medium mb-2">Recommended Stack:</p>
            <ul className="space-y-1 ml-4 list-disc">
              <li><strong>AI Agent:</strong> OpenAI / Claude</li>
              <li><strong>Images:</strong> DALL·E / Midjourney / SD</li>
              <li><strong>Video:</strong> Runway / Pika / Luma</li>
              <li><strong>Automation:</strong> Make.com or Zapier</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
