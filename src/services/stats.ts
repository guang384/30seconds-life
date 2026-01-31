/**
 * 统计服务 - 前端只读层
 * 
 * 写入操作走 /api/stats 服务端 API
 * 前端只负责读取显示
 */

import { kv } from '@vercel/kv';

export interface GameStats {
  totalPlayCount: number;
  sceneStats: Record<string, number>;
  endingStats: Record<string, number>;
}

// ==================== 读取操作（前端可用） ====================

export async function getStats(): Promise<GameStats> {
  try {
    const [total, scenes, endings] = await Promise.all([
      kv.hget<number>('stats', 'totalPlay') || 0,
      kv.hget<Record<string, number>>('stats', 'scenes') || {},
      kv.hget<Record<string, number>>('stats', 'endings') || {},
    ]);
    return {
      totalPlayCount: total,
      sceneStats: scenes,
      endingStats: endings,
    };
  } catch {
    return {
      totalPlayCount: 0,
      sceneStats: {},
      endingStats: {},
    };
  }
}

export async function getScenePlayCount(sceneId: string): Promise<number> {
  try {
    return (await kv.hget<number>('stats', `scene_${sceneId}`)) || 0;
  } catch {
    return 0;
  }
}

export async function getEndingPlayCount(endingId: string): Promise<number> {
  try {
    // 获取所有以 ending_ 开头且以 endingId 结尾的键
    const pattern = await kv.keys('stats:ending_*');
    let total = 0;
    for (const key of pattern) {
      const shortKey = key.replace('stats:', '');
      if (shortKey.endsWith(`_${endingId}`)) {
        const count = await kv.hget<number>('stats', shortKey);
        if (count) total += count;
      }
    }
    return total;
  } catch {
    return 0;
  }
}

// ==================== 写入操作（前端调用 API） ====================

export async function incrementTotalPlay() {
  await fetch('/api/stats', { 
    method: 'POST',
    body: JSON.stringify({ action: 'total' }) 
  });
}

export async function incrementScenePlay(sceneId: string) {
  await fetch('/api/stats', { 
    method: 'POST',
    body: JSON.stringify({ action: 'scene', sceneId }) 
  });
}

export async function incrementEndingPlay(sceneId: string, endingId: string) {
  await fetch('/api/stats', { 
    method: 'POST',
    body: JSON.stringify({ action: 'ending', sceneId, endingId }) 
  });
}
