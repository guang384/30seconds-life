/**
 * 统计服务 - CSV 日志 + JSON 统计
 * 
 * 架构：
 * - CSV (stats.csv)     : 访问日志，每行一条记录
 * - JSON (stats.json)   : 聚合统计，数量直接读取
 * - 内存 (memoryStats)  : 游戏启动时加载到内存，最快
 * 
 * 读取：从内存 → JSON（快）
 * 写入：追加 CSV + 更新内存（异步聚合到 JSON）
 */

export interface GameStats {
  totalPlayCount: number;
  sceneStats: Record<string, number>;
  endingStats: Record<string, number>;
}

const API_URL = '/api/stats';

// 初始化统计（游戏启动时调用）
export async function initStats(): Promise<GameStats> {
  try {
    const res = await fetch(API_URL, { method: 'PUT' });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    console.error('Failed to init stats');
  }
  return { totalPlayCount: 0, sceneStats: {}, endingStats: {} };
}

export const statsService = {
  // 获取统计（从内存/JSON）
  async getStats(): Promise<GameStats> {
    try {
      const res = await fetch(API_URL, { cache: 'no-store' });
      if (res.ok) {
        return await res.json();
      }
    } catch {
      console.error('Failed to fetch stats');
    }
    return { totalPlayCount: 0, sceneStats: {}, endingStats: {} };
  },
  
  // 记录游戏开始
  async incrementTotalPlay(): Promise<void> {
    await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify({ type: 'total' }),
    });
  },
  
  async incrementScenePlay(sceneId: string): Promise<void> {
    await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify({ sceneId, type: 'scene' }),
    });
  },
  
  async incrementEndingPlay(sceneId: string, endingId: string): Promise<void> {
    await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify({ sceneId, endingId, type: 'ending' }),
    });
  },
  
  async getScenePlayCount(sceneId: string): Promise<number> {
    const stats = await this.getStats();
    return stats.sceneStats[sceneId] || 0;
  },
  
  async getEndingPlayCount(endingId: string): Promise<number> {
    const stats = await this.getStats();
    return stats.endingStats[endingId] || 0;
  },
};

// 便捷函数
export const initStats = () => statsService.initStats();
export const getStats = () => statsService.getStats();
export const incrementTotalPlay = () => statsService.incrementTotalPlay();
export const incrementScenePlay = (sceneId: string) => statsService.incrementScenePlay(sceneId);
export const incrementEndingPlay = (sceneId: string, endingId: string) => 
  statsService.incrementEndingPlay(sceneId, endingId);
export const getScenePlayCount = (sceneId: string) => statsService.getScenePlayCount(sceneId);
export const getEndingPlayCount = (endingId: string) => statsService.getEndingPlayCount(endingId);
