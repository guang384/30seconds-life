/**
 * 统计服务 - 本地存储实现
 * 
 * 数据存在用户浏览器 localStorage
 * 后续可替换为：腾讯云 CloudBase、Supabase、Vercel KV 等云服务
 * 
 * 切换云服务只需修改这里，不需要改业务代码
 */

export interface GameStats {
  totalPlayCount: number;
  sceneStats: Record<string, number>;
  endingStats: Record<string, number>;
}

export interface StatsService {
  getStats(): GameStats;
  incrementTotalPlay(): void;
  incrementScenePlay(sceneId: string): void;
  incrementEndingPlay(sceneId: string, endingId: string): void;
  getScenePlayCount(sceneId: string): number;
  getEndingPlayCount(endingId: string): number;
}

// ==================== localStorage 实现 ====================

const STORAGE_KEY = '30s_game_stats';

function getLocalStats(): GameStats {
  if (typeof window === 'undefined') {
    return { totalPlayCount: 0, sceneStats: {}, endingStats: {} };
  }
  
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return { totalPlayCount: 0, sceneStats: {}, endingStats: {} };
    }
  }
  return { totalPlayCount: 0, sceneStats: {}, endingStats: {} };
}

function saveLocalStats(stats: GameStats): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
}

const localStatsService: StatsService = {
  getStats() {
    return getLocalStats();
  },
  
  incrementTotalPlay() {
    const stats = getLocalStats();
    stats.totalPlayCount += 1;
    saveLocalStats(stats);
  },
  
  incrementScenePlay(sceneId: string) {
    const stats = getLocalStats();
    stats.sceneStats[sceneId] = (stats.sceneStats[sceneId] || 0) + 1;
    saveLocalStats(stats);
  },
  
  incrementEndingPlay(sceneId: string, endingId: string) {
    const stats = getLocalStats();
    const key = `${sceneId}_${endingId}`;
    stats.endingStats[key] = (stats.endingStats[key] || 0) + 1;
    saveLocalStats(stats);
  },
  
  getScenePlayCount(sceneId: string) {
    const stats = getLocalStats();
    return stats.sceneStats[sceneId] || 0;
  },
  
  getEndingPlayCount(endingId: string) {
    const stats = getLocalStats();
    let total = 0;
    Object.keys(stats.endingStats).forEach(key => {
      if (key.endsWith(`_${endingId}`)) {
        total += stats.endingStats[key];
      }
    });
    return total;
  },
};

// ==================== 默认导出 ====================

export const statsService: StatsService = localStatsService;

// 便捷函数
export const getStats = () => statsService.getStats();
export const incrementTotalPlay = () => statsService.incrementTotalPlay();
export const incrementScenePlay = (sceneId: string) => statsService.incrementScenePlay(sceneId);
export const incrementEndingPlay = (sceneId: string, endingId: string) => 
  statsService.incrementEndingPlay(sceneId, endingId);
export const getScenePlayCount = (sceneId: string) => statsService.getScenePlayCount(sceneId);
export const getEndingPlayCount = (endingId: string) => statsService.getEndingPlayCount(endingId);

// ==================== 后续替换云服务示例 ====================
//
// 方案 A：腾讯云 CloudBase
// import { cloudStatsService } from '@/services/tencentStats';
// export const statsService = cloudStatsService;
//
// 方案 B：Supabase
// import { supabaseStatsService } from '@/services/supabaseStats';
// export const statsService = supabaseStatsService;
//
// 方案 C：Vercel KV
// import { kvStatsService } from '@/services/kvStats';
// export const statsService = kvStatsService;
//
