import React from 'react';

export interface ProcessedImage {
  data: string; // Base64 string
  mimeType: string;
}

export enum EditorStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export enum ModalType {
  ABOUT = 'ABOUT',
  CONTACT = 'CONTACT',
  PRIVACY = 'PRIVACY',
  TERMS = 'TERMS',
}

export interface PresetPrompt {
  label: string;
  prompt: string;
  icon: React.ReactNode;
  highlight?: boolean;
}