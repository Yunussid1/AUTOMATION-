import { useState } from 'react';
import type { CaptionOutput, ProductInput, LogEntry } from '@/types';
import { generateCaptions as generateCaptionsAI } from '@/services/ai';

interface CaptionGenerationProps {
  productInput: ProductInput;
  captionOutput: CaptionOutput;
  setCaptionOutput: (output: CaptionOutput) => void;
  addLog: (log: Omit<LogEntry, 'id' | 'timestamp'>) => void;
  onComplete: () => void;
  apiKey?: string;
}

export function CaptionGeneration({
  productInput,
  captionOutput,
  setCaptionOutput,
  addLog,
  onComplete,
  apiKey,
}: CaptionGenerationProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [newHashtag, setNewHashtag] = useState('');

  const generateCaptions = async () => {
    setIsGenerating(true);
    addLog({
      action: 'Caption Generation',
      status: 'info',
      message: 'Generating engaging captions and hashtags...',
    });

    try {
      if (apiKey) {
        // Real AI Generation
        const captions = await generateCaptionsAI(productInput, apiKey);
        setCaptionOutput(captions);
        addLog({
          action: 'Caption Generation',
          status: 'success',
          message: 'Captions and hashtags generated successfully using OpenAI!',
        });
      } else {
        // Simulation
        await new Promise(resolve => setTimeout(resolve, 1500));
        const captions: CaptionOutput = {
          instagramCaption: `✨ Writing just got an upgrade! ✍️

Meet the ${productInput.productName} - your new favorite companion for notes, journaling, and everyday tasks.

💫 Smooth writing experience
📝 Premium quality materials
🎯 Perfect for students & professionals

Ready to transform your writing? 

Shop now at ${productInput.brandName}! Link in bio 🔗

#NewArrival #ShopNow`,
          youtubeDescription: `${productInput.productName} from ${productInput.brandName} | Premium Stationery Review

Discover why the ${productInput.productName} is taking the stationery world by storm! In this short, we showcase the smooth writing experience and premium quality that makes this product stand out.

📦 Product: ${productInput.productName}
🏪 Brand: ${productInput.brandName}

✅ Perfect for:
- Note-taking
- Journaling
- Daily tasks
- Students & professionals

Shop now and experience the difference!

🔔 Subscribe for more stationery reviews and tips!`,
          hashtags: [
            '#stationery',
            '#pens',
            '#writing',
            '#backtoschool',
            '#studygram',
            '#planner',
            '#journaling',
            '#stationeryaddict',
            '#officesupplies',
            '#productivity',
            '#studytips',
            '#aesthetic',
            `#${productInput.brandName.replace(/\s+/g, '').toLowerCase()}`,
            '#shopnow',
            '#newproduct',
          ],
        };
        setCaptionOutput(captions);
        addLog({
          action: 'Caption Generation',
          status: 'warning',
          message: 'Generated using demo mode (No API Key provided).',
        });
      }
    } catch (error) {
      console.error(error);
      addLog({
        action: 'Caption Generation',
        status: 'error',
        message: 'Failed to generate captions. Check console.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const addHashtag = () => {
    if (newHashtag.trim()) {
      const tag = newHashtag.startsWith('#') ? newHashtag.trim() : `#${newHashtag.trim()}`;
      setCaptionOutput({
        ...captionOutput,
        hashtags: [...captionOutput.hashtags, tag],
      });
      setNewHashtag('');
    }
  };

  const removeHashtag = (index: number) => {
    setCaptionOutput({
      ...captionOutput,
      hashtags: captionOutput.hashtags.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Step 4: Captions & Hashtags</h2>
          <p className="text-slate-600 mt-1">Create engaging copy for Instagram Reels & YouTube Shorts</p>
        </div>
        <button
          onClick={generateCaptions}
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
              <span>✏️</span>
              Generate Captions
            </>
          )}
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white text-xl">
              📸
            </span>
            <div>
              <h3 className="font-semibold text-slate-800">Instagram Caption</h3>
              <p className="text-xs text-slate-500">Engaging + CTA focused</p>
            </div>
          </div>
          <textarea
            value={captionOutput.instagramCaption}
            onChange={(e) => setCaptionOutput({ ...captionOutput, instagramCaption: e.target.value })}
            className="w-full h-64 px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition resize-none text-sm"
            placeholder="Instagram caption will appear here..."
          />
          <div className="flex justify-between mt-2 text-xs text-slate-500">
            <span>{captionOutput.instagramCaption.length} characters</span>
            <span className={captionOutput.instagramCaption.length > 2200 ? 'text-red-500' : ''}>
              Max: 2,200
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center text-white text-xl">
              ▶️
            </span>
            <div>
              <h3 className="font-semibold text-slate-800">YouTube Description</h3>
              <p className="text-xs text-slate-500">SEO optimized</p>
            </div>
          </div>
          <textarea
            value={captionOutput.youtubeDescription}
            onChange={(e) => setCaptionOutput({ ...captionOutput, youtubeDescription: e.target.value })}
            className="w-full h-64 px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition resize-none text-sm"
            placeholder="YouTube description will appear here..."
          />
          <div className="flex justify-between mt-2 text-xs text-slate-500">
            <span>{captionOutput.youtubeDescription.length} characters</span>
            <span>Max: 5,000</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white text-xl">
              #
            </span>
            <div>
              <h3 className="font-semibold text-slate-800">Hashtags</h3>
              <p className="text-xs text-slate-500">{captionOutput.hashtags.length} of 30 hashtags</p>
            </div>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newHashtag}
              onChange={(e) => setNewHashtag(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addHashtag()}
              className="px-4 py-2 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition text-sm"
              placeholder="Add hashtag..."
            />
            <button
              onClick={addHashtag}
              className="px-4 py-2 bg-violet-600 text-white rounded-xl hover:bg-violet-700 transition text-sm"
            >
              Add
            </button>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {captionOutput.hashtags.map((tag, i) => (
            <div
              key={i}
              className="flex items-center gap-1 px-3 py-1.5 bg-slate-100 rounded-lg text-sm group"
            >
              <span className="text-violet-600">{tag}</span>
              <button
                onClick={() => removeHashtag(i)}
                className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"
              >
                ×
              </button>
            </div>
          ))}
        </div>
        {captionOutput.hashtags.length > 0 && (
          <div className="mt-4 p-3 bg-slate-50 rounded-xl">
            <p className="text-xs text-slate-600 font-mono break-all">
              {captionOutput.hashtags.join(' ')}
            </p>
            <button
              onClick={() => navigator.clipboard.writeText(captionOutput.hashtags.join(' '))}
              className="mt-2 text-xs text-violet-600 hover:text-violet-700"
            >
              📋 Copy all hashtags
            </button>
          </div>
        )}
      </div>

      <div className="flex justify-end">
        <button
          onClick={onComplete}
          disabled={!captionOutput.instagramCaption}
          className="px-6 py-3 bg-slate-800 text-white rounded-xl font-medium hover:bg-slate-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          Continue to Auto Upload
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
