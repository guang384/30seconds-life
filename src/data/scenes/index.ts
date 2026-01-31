import { Scene, Ending, Choice, SceneStep } from './types';

// 导出类型
export type { Scene, Ending, Choice, SceneStep };

// 导入所有场景
import { scene as elevatorScene, endings as elevatorEndings } from './elevator';
import { scene as blindDateScene, endings as blindDateEndings } from './blind_date';
import { scene as firstVersionScene, endings as firstVersionEndings } from './first_version';
import { scene as suspiciousLoveScene, endings as suspiciousLoveEndings } from './suspiciouslove';
import { scene as wrongMessageScene, endings as wrongMessageEndings } from './wrongmessage';
import { scene as toastBossScene, endings as toastBossEndings } from './toastboss';
import { scene as stolenFoodScene, endings as stolenFoodEndings } from './stolenfood';

// 场景列表
export const scenes: Record<string, Scene> = {
  elevator: elevatorScene,
  blind_date: blindDateScene,
  first_version: firstVersionScene,
  suspiciouslove: suspiciousLoveScene,
  wrongmessage: wrongMessageScene,
  toastboss: toastBossScene,
  stolenfood: stolenFoodScene,
};

// 结局列表
export const endings: Record<string, Ending[]> = {
  elevator: elevatorEndings,
  blind_date: blindDateEndings,
  first_version: firstVersionEndings,
  suspiciouslove: suspiciousLoveEndings,
  wrongmessage: wrongMessageEndings,
  toastboss: toastBossEndings,
  stolenfood: stolenFoodEndings,
};

// 辅助函数
export function getSceneStep(sceneId: string, stepId: string) {
  const scene = scenes[sceneId];
  if (!scene) return null;
  return scene.steps[stepId] || null;
}

export function getStartStep(sceneId: string) {
  const scene = scenes[sceneId];
  if (!scene) return null;
  return scene.steps[scene.startStepId] || null;
}

export function getRandomSceneId(): string {
  const keys = Object.keys(scenes);
  return keys[Math.floor(Math.random() * keys.length)];
}

export function calculateEnding(sceneId: string, choices: { stepId: string; choice: string }[]): Ending {
  const sceneEndings = endings[sceneId] || [];
  const random = Math.random();
  let cumulative = 0;
  
  for (const ending of sceneEndings) {
    cumulative += ending.probability;
    if (random <= cumulative) {
      return ending;
    }
  }
  
  return sceneEndings[sceneEndings.length - 1] || sceneEndings[0];
}

export function getEndingById(endingId: string, sceneId: string): Ending | null {
  const sceneEndings = endings[sceneId] || [];
  return sceneEndings.find(e => e.id === endingId) || null;
}

// 重新导出 useGameStore
export { useGameStore } from "@/stores/gameStore";
