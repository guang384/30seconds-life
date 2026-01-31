/**
 * 统计服务 - 服务器 CSV 存储
 * 
 * 数据存储在服务器的 stats.csv 文件中
 * 多人共享同一份数据
 * 
 * 优化：读取有 5 分钟缓存，写入实时
 */

export interface GameStats {
  totalPlayCount: number;
  sceneStats: Record<string, number>;
  endingStats: Record<string, number>;
}

const API_URL = '/api/stats';
const FETCH_INTERVAL = 5 * 60 * 1000; // 5分钟

// 前端缓存
let cachedStats: GameStats | null = null;
let lastFetchTime = 0;

export const statsService = {
  // 获取统计（5分钟缓存）
  async getStats(): Promise<GameStats> {
    const now = Date.now();
    
    // 5分钟内直接返回缓存
    if (cachedStats && now - lastFetchTime < FETCH_INTERVAL) {
      return cachedStats;
    }
    
    try {
      const res = await fetch(API_URL, { cache: 'no-store' });
      if (res.ok) {
        cachedStats = await res.json();
        lastFetchTime = now;
        return cachedStats;
      }
    } catch {
      console.error('Failed to fetch stats');
    }
    
    return cachedStats || {
      totalPlayCount: 0,
      sceneStats: {},
      endingStats: {},
    };
  },
  
  // 写入操作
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
    let total = 0;
    Object.keys(stats.endingStats).forEach(key => {
      if (key.endsWith(`_${endingId}`)) {
        total += stats.endingStats[key];
      }
    });
    return total;
  },
  
  // 强制刷新缓存（用户可能想看最新数据）
  async refreshStats(): Promise<GameStats> {
    cachedStats = null;
    return this.getStats();
  },
};

// 便捷函数
export const getStats = () => statsService.getStats();
export const refreshStats = () => statsService.refreshStats();
export const incrementTotalPlay = () => statsService.incrementTotalPlay();
export const incrementScenePlay = (sceneId: string) => statsService.incrementScenePlay(sceneId);
export const incrementEndingPlay = (sceneId: string, endingId: string) => 
  statsService.incrementEndingPlay(sceneId, endingId);
export const getScenePlayCount = (sceneId: string) => statsService.getScenePlayCount(sceneId);
export const getEndingPlayCount = (endingId: string) => statsService.getEndingPlayCount(endingId);
