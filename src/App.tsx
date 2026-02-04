import { useState, useCallback, useEffect } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { ProductInputForm } from '@/components/ProductInputForm';
import { LogPanel } from '@/components/LogPanel';
import { Settings } from '@/components/Settings';
import { Docs } from '@/components/Docs';
import { ScriptGeneration } from '@/components/steps/ScriptGeneration';
import { ImageGeneration } from '@/components/steps/ImageGeneration';
import { VideoGeneration } from '@/components/steps/VideoGeneration';
import { CaptionGeneration } from '@/components/steps/CaptionGeneration';
import { AutoUpload } from '@/components/steps/AutoUpload';
import type {
  ProductInput,
  ScriptOutput,
  ImagePrompt,
  VideoSettings,
  CaptionOutput,
  UploadSchedule,
  LogEntry,
  WorkflowStep,
  ApiKeys,
} from '@/types';

export function App() {
  // Workflow state
  const [currentStep, setCurrentStep] = useState<WorkflowStep>(1);
  const [completedSteps, setCompletedSteps] = useState<WorkflowStep[]>([]);

  // API Keys
  const [apiKeys, setApiKeys] = useState<ApiKeys>(() => {
    const saved = localStorage.getItem('contentflow_api_keys');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('contentflow_api_keys', JSON.stringify(apiKeys));
  }, [apiKeys]);

  // Product input state
  const [productInput, setProductInput] = useState<ProductInput>({
    productName: 'Premium Gel Pen Set',
    brandName: 'Central Books & Stationery',
    productImages: [],
    platforms: ['instagram', 'youtube'],
    language: 'english',
    postingFrequency: '1 post per day',
  });

  // Step outputs
  const [scriptOutput, setScriptOutput] = useState<ScriptOutput>({
    reelScript: '',
    voiceOverScript: '',
    onScreenTextScript: '',
  });

  const [imagePrompts, setImagePrompts] = useState<ImagePrompt>({
    heroShot: '',
    abstractBackground: '',
    lifestyleScene: '',
  });

  const [videoSettings, setVideoSettings] = useState<VideoSettings>({
    duration: 10,
    transitions: 'Fade',
    motionEffects: ['Smooth Zoom-in', 'Ken Burns'],
    format: 'MP4',
  });

  const [captionOutput, setCaptionOutput] = useState<CaptionOutput>({
    instagramCaption: '',
    youtubeDescription: '',
    hashtags: [],
  });

  const [uploadSchedules, setUploadSchedules] = useState<UploadSchedule[]>([]);

  // Logs
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [logPanelOpen, setLogPanelOpen] = useState(false);

  const addLog = useCallback((log: Omit<LogEntry, 'id' | 'timestamp'>) => {
    setLogs((prev) => [
      ...prev,
      {
        ...log,
        id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date().toISOString(),
      },
    ]);
  }, []);

  const completeStep = (step: WorkflowStep) => {
    if (!completedSteps.includes(step)) {
      setCompletedSteps([...completedSteps, step]);
    }
    if (typeof step === 'number' && step < 5) {
      setCurrentStep((step + 1) as WorkflowStep);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'settings':
        return <Settings apiKeys={apiKeys} setApiKeys={setApiKeys} addLog={addLog} />;
      case 'docs':
        return <Docs />;
      case 1:
        return (
          <ScriptGeneration
            productInput={productInput}
            scriptOutput={scriptOutput}
            setScriptOutput={setScriptOutput}
            addLog={addLog}
            onComplete={() => completeStep(1)}
            apiKey={apiKeys.openai}
          />
        );
      case 2:
        return (
          <ImageGeneration
            productInput={productInput}
            imagePrompts={imagePrompts}
            setImagePrompts={setImagePrompts}
            addLog={addLog}
            onComplete={() => completeStep(2)}
            apiKey={apiKeys.openai}
          />
        );
      case 3:
        return (
          <VideoGeneration
            videoSettings={videoSettings}
            setVideoSettings={setVideoSettings}
            addLog={addLog}
            onComplete={() => completeStep(3)}
          />
        );
      case 4:
        return (
          <CaptionGeneration
            productInput={productInput}
            captionOutput={captionOutput}
            setCaptionOutput={setCaptionOutput}
            addLog={addLog}
            onComplete={() => completeStep(4)}
            apiKey={apiKeys.openai}
          />
        );
      case 5:
        return (
          <AutoUpload
            productInput={productInput}
            uploadSchedules={uploadSchedules}
            setUploadSchedules={setUploadSchedules}
            addLog={addLog}
            apiKeys={apiKeys}
          />
        );
      default:
        return null;
    }
  };
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50">
      <Sidebar
        currentStep={currentStep}
        setCurrentStep={setCurrentStep}
        completedSteps={completedSteps}
      />

      <main className="flex-1 p-8 pb-20">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                AI Content Automation
              </h1>
              <p className="text-slate-600 mt-1">
                Daily automated product marketing for your stationery brand
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 bg-green-100 text-green-700 rounded-xl text-sm font-medium flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Pipeline Active
              </div>
            </div>
          </div>

          {/* Product Input Form */}
          <ProductInputForm
            productInput={productInput}
            setProductInput={setProductInput}
          />

          {/* Current Step */}
          {renderStep()}
        </div>
      </main>

      {/* Log Panel */}
      <LogPanel
        logs={logs}
        isOpen={logPanelOpen}
        onToggle={() => setLogPanelOpen(!logPanelOpen)}
      />
    </div>
  );
}
