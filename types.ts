import React from 'react';

export interface Command {
  id: string;
  command: string;
  output: React.ReactNode;
  timestamp?: string;
  isHidden?: boolean;
}

export interface Tool {
  name: string;
  url: string;
}

export interface ToolCategory {
  role: string;
  tools: Tool[];
}

export enum ModalType {
  NONE,
  REGISTER,
  RULES,
  PRIZES,
  AI_ASSISTANT
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}