export interface Option {
  value: string;
  label: string;
  promptDescription: string;
}

export interface AspectRatioOption {
  value: '1:1' | '2:3' | '3:2' | '16:9' | '9:16';
  label: string;
  description: string;
  iconClass: string; // CSS class for visual representation
}

export interface GeneratedImage {
  url: string;
  timestamp: number;
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}