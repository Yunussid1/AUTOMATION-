import { useState } from 'react';
import type { ScriptOutput, ProductInput, LogEntry } from '@/types';
import { generateScripts as generateScriptsAI } from '@/services/ai';

interface ScriptGenerationProps {
  productInput: ProductInput;
  scriptOutput: ScriptOutput;
  setScriptOutput: (output: ScriptOutput) => void;
  addLog: (log: Omit<LogEntry, 'id' | 'timestamp'>) => void;
  onComplete: () => void;
  apiKey?: string;
}

export function ScriptGeneration({
  productInput,
  scriptOutput,
  setScriptOutput,
  addLog,
  onComplete,
  apiKey,
}: ScriptGenerationProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const generateScripts = async () => {
    setIsGenerating(true);
    addLog({
      action: 'Script Generation',
      status: 'info',
      message: `Starting script generation for ${productInput.productName}...`,
    });

    try {
      if (apiKey) {
        // Use Real AI
        const scripts = await generateScriptsAI(productInput, apiKey);
        setScriptOutput(scripts);
        addLog({
          action: 'Script Generation',
          status: 'success',
          message: 'Scripts generated successfully using OpenAI!',
        });
      } else {
        // Fallback to Simulation
        await new Promise(resolve => setTimeout(resolve, 2000));
        const scripts: ScriptOutput = {
          reelScript: `[HOOK - 2s] "You WON'T believe how smooth this writes! ✨"\n\n[BENEFIT - 4s] The ${productInput.productName} glides like butter on paper. Perfect for notes, journaling, or daily tasks.\n\n[CTA - 3s] "Get yours now from ${productInput.brandName}! Link in bio 🔗"`,
          voiceOverScript: `Ever struggled with scratchy pens? Say goodbye to that frustration! Introducing the ${productInput.productName} from ${productInput.brandName}. Silky smooth writing that makes every word a pleasure. Transform your writing experience today!`,
          onScreenTextScript: `Line 1: "WRITING JUST GOT BETTER ✍️"\nLine 2: "${productInput.productName}"\nLine 3: "Smooth • Reliable • Premium"\nLine 4: "Shop Now at ${productInput.brandName}"`,
        };
        setScriptOutput(scripts);
        addLog({
          action: 'Script Generation',
          status: 'warning',
          message: 'Generated using demo mode (No API Key provided).',
        });
      }
    } catch (error) {
      console.error(error);
      addLog({
        action: 'Script Generation',
        status: 'error',
        message: 'Failed to generate scripts. check console.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Step 1: Script Generation</h2>
          <p className="text-slate-600 mt-1">Generate engaging short-form video scripts (8-12 seconds)</p>
        </div>
        <button
          onClick={generateScripts}
          disabled={isGenerating || !productInput.productName}
          className="px-6 py-3 bg-gradient-to-r from-violet-600 to-pink-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-violet-500/25 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <span>🤖</span>
              Generate Scripts
            </>
          )}
        </button>
      </div>

      <div className="grid gap-4">
        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 bg-violet-100 text-violet-600 rounded-xl flex items-center justify-center text-xl">
              🎬
            </span>
            <div>
              <h3 className="font-semibold text-slate-800">Reel Script</h3>
              <p className="text-xs text-slate-500">Hook + Benefit + CTA structure</p>
            </div>
          </div>
          <textarea
            value={scriptOutput.reelScript}
            onChange={(e) => setScriptOutput({ ...scriptOutput, reelScript: e.target.value })}
            className="w-full h-40 px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition resize-none font-mono text-sm"
            placeholder="Click 'Generate Scripts' to create your reel script..."
          />
        </div>

        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 bg-pink-100 text-pink-600 rounded-xl flex items-center justify-center text-xl">
              🎤
            </span>
            <div>
              <h3 className="font-semibold text-slate-800">Voice-Over Script</h3>
              <p className="text-xs text-slate-500">Natural, conversational tone</p>
            </div>
          </div>
          <textarea
            value={scriptOutput.voiceOverScript}
            onChange={(e) => setScriptOutput({ ...scriptOutput, voiceOverScript: e.target.value })}
            className="w-full h-32 px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition resize-none font-mono text-sm"
            placeholder="Voice-over script will appear here..."
          />
        </div>

        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center text-xl">
              📝
            </span>
            <div>
              <h3 className="font-semibold text-slate-800">On-Screen Text Script</h3>
              <p className="text-xs text-slate-500">Text overlays for the video</p>
            </div>
          </div>
          <textarea
            value={scriptOutput.onScreenTextScript}
            onChange={(e) => setScriptOutput({ ...scriptOutput, onScreenTextScript: e.target.value })}
            className="w-full h-32 px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition resize-none font-mono text-sm"
            placeholder="On-screen text will appear here..."
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onComplete}
          disabled={!scriptOutput.reelScript}
          className="px-6 py-3 bg-slate-800 text-white rounded-xl font-medium hover:bg-slate-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          Continue to Image Generation
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
