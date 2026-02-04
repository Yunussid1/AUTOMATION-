export function Docs() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800">API Setup Guide</h2>
        <p className="text-slate-600 mt-1">How to get the necessary API keys for automation</p>
      </div>

      {/* OpenAI */}
      <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center text-xl">
            🧠
          </span>
          <h3 className="text-lg font-bold text-slate-800">1. OpenAI API (Scripts & Captions)</h3>
        </div>
        <ol className="list-decimal list-inside space-y-3 text-slate-600 ml-2">
          <li>Go to <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-violet-600 hover:underline">OpenAI Platform</a>.</li>
          <li>Sign up or log in to your account.</li>
          <li>Click on <strong>"Create new secret key"</strong>.</li>
          <li>Name your key (e.g., "ContentFlow") and copy it.</li>
          <li>Paste it into the <strong>OpenAI API Key</strong> field in Settings.</li>
        </ol>
      </div>

      {/* Meta/Instagram */}
      <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white text-xl">
            📸
          </span>
          <h3 className="text-lg font-bold text-slate-800">2. Instagram Graph API</h3>
        </div>
        <div className="space-y-4 text-slate-600">
          <p>This requires a bit more setup through Meta for Developers.</p>
          <ol className="list-decimal list-inside space-y-3 ml-2">
            <li>Go to <a href="https://developers.facebook.com/" target="_blank" rel="noopener noreferrer" className="text-violet-600 hover:underline">Meta for Developers</a> and create an app.</li>
            <li>Select <strong>"Other"</strong> &gt; <strong>"Business"</strong> as app type.</li>
            <li>In the App Dashboard, add <strong>"Instagram Graph API"</strong> product.</li>
            <li>Use the <a href="https://developers.facebook.com/tools/explorer/" target="_blank" rel="noopener noreferrer" className="text-violet-600 hover:underline">Graph API Explorer</a> to generate an access token.</li>
            <li>Ensure you have the following permissions:
              <ul className="list-disc list-inside ml-6 mt-1 text-sm bg-slate-50 p-2 rounded-lg">
                <li>instagram_basic</li>
                <li>instagram_content_publish</li>
                <li>pages_show_list</li>
                <li>pages_read_engagement</li>
              </ul>
            </li>
            <li>Copy the <strong>Access Token</strong> and your <strong>Instagram Business Account ID</strong>.</li>
          </ol>
        </div>
      </div>

      {/* YouTube */}
      <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-10 h-10 bg-red-100 text-red-600 rounded-xl flex items-center justify-center text-xl">
            ▶️
          </span>
          <h3 className="text-lg font-bold text-slate-800">3. YouTube Data API</h3>
        </div>
        <ol className="list-decimal list-inside space-y-3 text-slate-600 ml-2">
          <li>Go to <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer" className="text-violet-600 hover:underline">Google Cloud Console</a>.</li>
          <li>Create a new project.</li>
          <li>Navigate to <strong>"APIs & Services"</strong> &gt; <strong>"Library"</strong>.</li>
          <li>Search for and enable <strong>"YouTube Data API v3"</strong>.</li>
          <li>Go to <strong>"Credentials"</strong> and create <strong>"OAuth client ID"</strong>.</li>
          <li>Copy the <strong>Client ID</strong> and <strong>Client Secret</strong>.</li>
        </ol>
      </div>

      {/* External Tools */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 text-white">
        <h3 className="text-lg font-bold mb-4">Alternative: Using Make.com (Recommended for Beginners)</h3>
        <p className="mb-4 opacity-90">
          Setting up raw APIs can be complex. We highly recommend using an automation platform like Make.com which handles authentication for you.
        </p>
        <div className="space-y-2 text-sm opacity-80">
          <p>1. Create a Scenario in Make.com</p>
          <p>2. Add modules for "OpenAI", "Instagram for Business", and "YouTube"</p>
          <p>3. Use Webhooks to connect this dashboard to your Make scenario</p>
        </div>
      </div>
    </div>
  );
}
