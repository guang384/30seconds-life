/**
 * 统计服务 - CSV 日志 + JSON 统计
 * 
 * 记录类型：
 * - start: 游戏开始（每次游戏都记录）
 * - end: 获得结局
 */

export interface GameStats {
  totalStartCount: number;
  totalEndCount: number;
  sceneStats: Record<string, number>;
  endingStats: Record<string, number>;
}

const API_URL = '/api/stats';

// 初始化统计
export async function initStats(): Promise<GameStats> {
  try {
    const res = await fetch(API_URL, { method: 'PUT' });
    if (res.ok) return await res.json();
  } catch {
    console.error('Failed to init stats');
  }
  return { totalStartCount: 0, totalEndCount: 0, sceneStats: {}, endingStats: {} };
}

// 获取统计
export async function getStats(): Promise<GameStats> {
  try {
    const res = await fetch(API_URL, { cache: 'no-store' });
    if (res.ok) return await res.json();
  } catch {
    console.error('Failed to fetch stats');
  }
  return { totalStartCount: 0, totalEndCount: 0, sceneStats: {}, endingStats: {} };
}

// 记录游戏开始（每次开始都+1）
export async function recordGameStart(sceneId: string): Promise<void> {
  await fetch(API_URL, {
    method: 'POST',
    body: JSON.stringify({ type: 'start', sceneId }),
  });
}

// 记录游戏结束（获得结局时+1）
export async function recordGameEnd(sceneId: string, endingId: string): Promise<void> {
  await fetch(API_URL, {
    method: 'POST',
    body: JSON.stringify({ type: 'end', sceneId, endingId }),
  });
}

// 获取场景次数
export async function getScenePlayCount(sceneId: string): Promise<number> {
  const stats = await getStats();
  return stats.sceneStats[sceneId] || 0;
}

// 获取结局次数
export async function getEndingPlayCount(endingId: string): Promise<number> {
  const stats = await getStats();
  return stats.endingStats[endingId] || 0;
}
