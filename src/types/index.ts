export interface ProductInput {
  productName: string;
  brandName: string;
  productImages: string[];
  platforms: ('instagram' | 'youtube')[];
  language: 'english' | 'hinglish';
  postingFrequency: string;
}

export interface ScriptOutput {
  reelScript: string;
  voiceOverScript: string;
  onScreenTextScript: string;
}

export interface ImagePrompt {
  heroShot: string;
  abstractBackground: string;
  lifestyleScene: string;
}

export interface VideoSettings {
  duration: number;
  transitions: string;
  motionEffects: string[];
  format: string;
}

export interface CaptionOutput {
  instagramCaption: string;
  youtubeDescription: string;
  hashtags: string[];
}

export interface UploadSchedule {
  platform: string;
  scheduledTime: string;
  status: 'pending' | 'scheduled' | 'uploaded' | 'failed';
}

export interface LogEntry {
  id: string;
  timestamp: string;
  action: string;
  status: 'success' | 'error' | 'warning' | 'info';
  message: string;
}

export interface ApiKeys {
  openai?: string;
  stability?: string;
  runway?: string;
  youtube_client_id?: string;
  youtube_client_secret?: string;
  instagram_access_token?: string;
  instagram_page_id?: string;
}

export type WorkflowStep = 1 | 2 | 3 | 4 | 5 | 'settings' | 'docs';
