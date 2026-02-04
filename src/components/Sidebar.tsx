import { cn } from '@/utils/cn';
import type { WorkflowStep } from '@/types';

interface SidebarProps {
  currentStep: WorkflowStep;
  setCurrentStep: (step: WorkflowStep) => void;
  completedSteps: WorkflowStep[];
}

const steps = [
  { step: 1 as WorkflowStep, label: 'Script Generation', icon: '📝' },
  { step: 2 as WorkflowStep, label: 'Image Generation', icon: '🖼️' },
  { step: 3 as WorkflowStep, label: 'Video Generation', icon: '🎬' },
  { step: 4 as WorkflowStep, label: 'Captions & Hashtags', icon: '#️⃣' },
  { step: 5 as WorkflowStep, label: 'Auto Upload', icon: '🚀' },
];

const bottomSteps = [
  { step: 'settings' as WorkflowStep, label: 'Settings & APIs', icon: '⚙️' },
  { step: 'docs' as WorkflowStep, label: 'Documentation', icon: '📚' },
];

export function Sidebar({ currentStep, setCurrentStep, completedSteps }: SidebarProps) {
  return (
    <aside className="w-72 bg-gradient-to-b from-slate-900 to-slate-800 text-white min-h-screen p-6 flex flex-col">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-pink-500 rounded-xl flex items-center justify-center text-xl">
            ✨
          </div>
          <div>
            <h1 className="text-xl font-bold">ContentFlow</h1>
            <p className="text-xs text-slate-400">AI Marketing Automation</p>
          </div>
        </div>
      </div>

      <nav className="space-y-2 flex-1">
        {steps.map(({ step, label, icon }) => {
          const isCompleted = completedSteps.includes(step);
          const isCurrent = currentStep === step;

          return (
            <button
              key={step}
              onClick={() => setCurrentStep(step)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left',
                isCurrent
                  ? 'bg-gradient-to-r from-violet-600 to-pink-600 shadow-lg shadow-violet-500/25'
                  : 'hover:bg-slate-700/50',
                isCompleted && !isCurrent && 'bg-slate-700/30'
              )}
            >
              <span className="text-xl">{icon}</span>
              <div className="flex-1">
                <span className="text-sm font-medium">{label}</span>
                <div className="text-xs text-slate-400">Step {step}</div>
              </div>
              {isCompleted && (
                <span className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-xs">
                  ✓
                </span>
              )}
            </button>
          );
        })}

        <div className="my-4 border-t border-slate-700/50" />

        {bottomSteps.map(({ step, label, icon }) => {
          const isCurrent = currentStep === step;
          return (
            <button
              key={step}
              onClick={() => setCurrentStep(step)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left',
                isCurrent
                  ? 'bg-gradient-to-r from-slate-700 to-slate-600 shadow-lg'
                  : 'hover:bg-slate-700/50'
              )}
            >
              <span className="text-xl">{icon}</span>
              <span className="text-sm font-medium">{label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto p-4 bg-slate-700/30 rounded-xl">
        <h3 className="text-sm font-semibold mb-2">Daily Status</h3>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Posts Today</span>
            <span className="text-green-400">1/1</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Automation</span>
            <span className="text-green-400">Active</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">API Status</span>
            <span className="text-yellow-400">Connected</span>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-xl">
        <div className="flex items-start gap-2">
          <span className="text-amber-400">⚠️</span>
          <div className="text-xs text-amber-200">
            <strong>Note:</strong> Real automation requires API credentials for Meta & YouTube.
          </div>
        </div>
      </div>
    </aside>
  );
}
