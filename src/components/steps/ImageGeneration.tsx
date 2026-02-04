import { useState } from 'react';
import type { ImagePrompt, ProductInput, LogEntry } from '@/types';
import { generateImagePrompts as generateImagePromptsAI } from '@/services/ai';

interface ImageGenerationProps {
  productInput: ProductInput;
  imagePrompts: ImagePrompt;
  setImagePrompts: (prompts: ImagePrompt) => void;
  addLog: (log: Omit<LogEntry, 'id' | 'timestamp'>) => void;
  onComplete: () => void;
  apiKey?: string;
}

export function ImageGeneration({
  productInput,
  imagePrompts,
  setImagePrompts,
  addLog,
  onComplete,
  apiKey,
}: ImageGenerationProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPreviews, setGeneratedPreviews] = useState<string[]>([]);

  const generatePrompts = async () => {
    setIsGenerating(true);
    addLog({
      action: 'Image Prompt Generation',
      status: 'info',
      message: 'Generating AI image prompts...',
    });

    try {
      if (apiKey) {
         // Real AI Generation
         const prompts = await generateImagePromptsAI(productInput, apiKey);
         setImagePrompts(prompts);
         addLog({
           action: 'Image Prompt Generation',
           status: 'success',
           message: 'AI image prompts generated successfully using OpenAI!',
         });
      } else {
         // Simulation
         await new Promise(resolve => setTimeout(resolve, 2000));
         const prompts: ImagePrompt = {
           heroShot: `Commercial product photography of ${productInput.productName}, studio lighting with soft shadows, clean white background, 9:16 aspect ratio, ultra-high resolution, professional advertising style, sharp focus on product details, minimalist aesthetic, premium brand feel`,
           abstractBackground: `Abstract gradient background for ${productInput.productName} advertisement, soft pastel colors blending from violet to pink, subtle geometric patterns, bokeh light effects, modern and elegant, 9:16 aspect ratio, perfect for text overlay, brand-friendly aesthetic`,
           lifestyleScene: `Lifestyle product photography of ${productInput.productName} in use, person writing in a cozy workspace setting, natural window lighting, shallow depth of field, warm color grading, aspirational mood, 9:16 vertical format, instagram-ready composition, commercial quality`,
         };
         setImagePrompts(prompts);
         addLog({
           action: 'Image Prompt Generation',
           status: 'warning',
           message: 'Generated using demo mode (No API Key provided).',
         });
      }
      
      // Set previews (simulated for now even with real prompts as we don't have real images yet)
      setGeneratedPreviews([
        'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&h=711&fit=crop',
        'https://images.unsplash.com/photo-1557683316-973673baf926?w=400&h=711&fit=crop',
        'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=711&fit=crop',
      ]);
      
    } catch (error) {
      console.error(error);
      addLog({
        action: 'Image Prompt Generation',
        status: 'error',
        message: 'Failed to generate prompts. Check console.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Step 2: Image Generation</h2>
          <p className="text-slate-600 mt-1">Create AI prompts for product visuals (9:16 aspect ratio)</p>
        </div>
        <button
          onClick={generatePrompts}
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
              <span>🎨</span>
              Generate Prompts
            </>
          )}
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🌟</span>
            <h3 className="font-semibold text-slate-800">Hero Shot</h3>
          </div>
          <div className="mb-3 aspect-[9/16] bg-slate-100 rounded-xl overflow-hidden">
            {generatedPreviews[0] ? (
              <img src={generatedPreviews[0]} alt="Hero preview" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400">
                Preview
              </div>
            )}
          </div>
          <textarea
            value={imagePrompts.heroShot}
            onChange={(e) => setImagePrompts({ ...imagePrompts, heroShot: e.target.value })}
            className="w-full h-28 px-3 py-2 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition resize-none text-xs"
            placeholder="Hero shot prompt..."
          />
        </div>

        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🎭</span>
            <h3 className="font-semibold text-slate-800">Abstract Background</h3>
          </div>
          <div className="mb-3 aspect-[9/16] bg-slate-100 rounded-xl overflow-hidden">
            {generatedPreviews[1] ? (
              <img src={generatedPreviews[1]} alt="Background preview" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400">
                Preview
              </div>
            )}
          </div>
          <textarea
            value={imagePrompts.abstractBackground}
            onChange={(e) => setImagePrompts({ ...imagePrompts, abstractBackground: e.target.value })}
            className="w-full h-28 px-3 py-2 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition resize-none text-xs"
            placeholder="Abstract background prompt..."
          />
        </div>

        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">📸</span>
            <h3 className="font-semibold text-slate-800">Lifestyle Scene</h3>
          </div>
          <div className="mb-3 aspect-[9/16] bg-slate-100 rounded-xl overflow-hidden">
            {generatedPreviews[2] ? (
              <img src={generatedPreviews[2]} alt="Lifestyle preview" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400">
                Preview
              </div>
            )}
          </div>
          <textarea
            value={imagePrompts.lifestyleScene}
            onChange={(e) => setImagePrompts({ ...imagePrompts, lifestyleScene: e.target.value })}
            className="w-full h-28 px-3 py-2 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition resize-none text-xs"
            placeholder="Lifestyle scene prompt..."
          />
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <span className="text-blue-500 text-xl">💡</span>
          <div className="text-sm text-blue-800">
            <strong>Pro Tip:</strong> Use these prompts with DALL·E, Midjourney, or Stable Diffusion. 
            Ensure all images maintain:
            <ul className="mt-2 ml-4 list-disc space-y-1">
              <li>Studio lighting with clean backgrounds</li>
              <li>Commercial ad quality</li>
              <li>9:16 aspect ratio for vertical video</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onComplete}
          disabled={!imagePrompts.heroShot}
          className="px-6 py-3 bg-slate-800 text-white rounded-xl font-medium hover:bg-slate-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          Continue to Video Generation
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
