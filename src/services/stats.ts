/**
 * 统计服务 - 只记录完成的游戏
 */

export interface GameStats {
  totalPlayCount: number;
  sceneStats: Record<string, number>;
  endingStats: Record<string, number>;
}

const API_URL = '/api/stats';

// 初始化
export async function initStats(): Promise<GameStats> {
  try {
    const res = await fetch(API_URL, { method: 'PUT' });
    if (res.ok) return await res.json();
  } catch {
    console.error('Failed to init stats');
  }
  return { totalPlayCount: 0, sceneStats: {}, endingStats: {} };
}

// 获取统计
export async function getStats(): Promise<GameStats> {
  try {
    const res = await fetch(API_URL, { cache: 'no-store' });
    if (res.ok) return await res.json();
  } catch {
    console.error('Failed to fetch stats');
  }
  return { totalPlayCount: 0, sceneStats: {}, endingStats: {} };
}

// 记录完成的游戏（获得结局时调用）
export async function recordGame(sceneId: string, endingId: string): Promise<void> {
  await fetch(API_URL, {
    method: 'POST',
    body: JSON.stringify({ sceneId, endingId }),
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
