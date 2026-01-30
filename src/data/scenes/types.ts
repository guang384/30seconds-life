// 场景数据结构

export interface Choice {
  id: string;
  text: string;
  resultText: string;
  nextStepId: string;
}

export interface SceneStep {
  id: string;
  content: string;
  background?: string;
  choices: Choice[];
}

export interface Scene {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  playCount: number;
  rating: number;
  endingCount: number;
  estimatedTime: number;
  tags: string[];
  steps: Record<string, SceneStep>;
  startStepId: string;
}

export interface Ending {
  id: string;
  sceneId: string;
  type: 'perfect' | 'good' | 'normal' | 'awkward' | 'bad' | 'hidden';
  name: string;
  description: string;
  goldSentence: string;
  probability: number;
}
