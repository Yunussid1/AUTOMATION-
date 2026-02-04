import { useState, useEffect } from 'react';
import type { ApiKeys, LogEntry } from '@/types';

interface SettingsProps {
  apiKeys: ApiKeys;
  setApiKeys: (keys: ApiKeys) => void;
  addLog: (log: Omit<LogEntry, 'id' | 'timestamp'>) => void;
}

export function Settings({ apiKeys, setApiKeys, addLog }: SettingsProps) {
  const [localKeys, setLocalKeys] = useState<ApiKeys>(apiKeys);
  const [showSecrets, setShowSecrets] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setLocalKeys(apiKeys);
  }, [apiKeys]);

  const handleChange = (key: keyof ApiKeys, value: string) => {
    setLocalKeys((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    setApiKeys(localKeys);
    // In a real app, you might validate keys here
    addLog({
      action: 'Settings',
      status: 'success',
      message: 'API Keys saved successfully',
    });
  };

  const toggleVisibility = (field: string) => {
    setShowSecrets((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const InputField = ({ 
    label, 
    field, 
    placeholder, 
    description 
  }: { 
    label: string; 
    field: keyof ApiKeys; 
    placeholder: string;
    description?: string;
  }) => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
      <div className="relative">
        <input
          type={showSecrets[field] ? 'text' : 'password'}
          value={localKeys[field] || ''}
          onChange={(e) => handleChange(field, e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition pr-10"
          placeholder={placeholder}
        />
        <button
          onClick={() => toggleVisibility(field)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
        >
          {showSecrets[field] ? '🙈' : '👁️'}
        </button>
      </div>
      {description && <p className="text-xs text-slate-500 mt-1">{description}</p>}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Settings & API Connections</h2>
          <p className="text-slate-600 mt-1">Configure your AI and Social Media integrations</p>
        </div>
        <button
          onClick={handleSave}
          className="px-6 py-3 bg-violet-600 text-white rounded-xl font-medium hover:bg-violet-700 transition flex items-center gap-2"
        >
          <span>💾</span>
          Save Settings
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-xl">🧠</span>
              AI Model APIs
            </h3>
            
            <InputField
              label="OpenAI API Key"
              field="openai"
              placeholder="sk-..."
              description="Used for Script Generation and Captioning (GPT-4)"
            />
            
            <InputField
              label="Stability AI Key"
              field="stability"
              placeholder="sk-..."
              description="Used for Image Generation (Stable Diffusion)"
            />

            <InputField
              label="RunwayML / Video API Key"
              field="runway"
              placeholder="key_..."
              description="Used for Video Generation"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-xl">📸</span>
              Instagram & Meta API
            </h3>
            
            <InputField
              label="Instagram Access Token"
              field="instagram_access_token"
              placeholder="EAA..."
              description="Long-lived access token from Graph API Explorer"
            />
            
            <InputField
              label="Instagram Page ID"
              field="instagram_page_id"
              placeholder="123456789"
              description="Your Instagram Business Account ID"
            />
          </div>

          <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <span className="text-xl">▶️</span>
              YouTube Data API
            </h3>
            
            <InputField
              label="Client ID"
              field="youtube_client_id"
              placeholder="...apps.googleusercontent.com"
            />
            
            <InputField
              label="Client Secret"
              field="youtube_client_secret"
              placeholder="GOCSPX-..."
            />
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <span className="text-blue-500 text-xl">ℹ️</span>
          <div className="text-sm text-blue-800">
            <strong>Security Note:</strong> Your API keys are stored locally in your browser's LocalStorage. 
            They are never sent to our servers. Ensure you are using this on a trusted device.
          </div>
        </div>
      </div>
    </div>
  );
}
