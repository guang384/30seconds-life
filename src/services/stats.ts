/**
 * 统计服务 - 抽象层
 * 
 * 统计游戏数据：总游戏次数、每场景次数、每结局次数
 * 
 * 当前实现：localStorage 存储
 * 后续可替换为：阿里云表格存储、Supabase、Firebase 等云服务
 */

export interface GameStats {
  totalPlayCount: number;
  sceneStats: Record<string, number>;
  endingStats: Record<string, number>;
}

export interface StatsService {
  // 获取全部统计
  getStats(): GameStats;
  
  // 增加总游戏次数
  incrementTotalPlay(): void;
  
  // 增加场景游戏次数
  incrementScenePlay(sceneId: string): void;
  
  // 增加结局触发次数
  incrementEndingPlay(sceneId: string, endingId: string): void;
  
  // 获取单个场景的游玩次数
  getScenePlayCount(sceneId: string): number;
  
  // 获取单个结局的触发次数
  getEndingPlayCount(endingId: string): number;
  
  // 重置所有统计（仅开发环境使用）
  resetStats(): void;
}

// ==================== 本地存储实现 ====================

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
    // 记录场景+结局的组合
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
  
  resetStats() {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY);
  },
};

// ==================== 默认导出 ====================

// 当前使用的服务实现（可以轻松替换为云服务）
export const statsService: StatsService = localStatsService;

// 便捷函数
export const getStats = () => statsService.getStats();
export const incrementTotalPlay = () => statsService.incrementTotalPlay();
export const incrementScenePlay = (sceneId: string) => statsService.incrementScenePlay(sceneId);
export const incrementEndingPlay = (sceneId: string, endingId: string) => 
  statsService.incrementEndingPlay(sceneId, endingId);
export const getScenePlayCount = (sceneId: string) => statsService.getScenePlayCount(sceneId);
export const getEndingPlayCount = (endingId: string) => statsService.getEndingPlayCount(endingId);
export const resetStats = () => statsService.resetStats();

// 后续替换为云服务的示例：
/*
import { cloudStatsService } from '@/services/cloudStats';
export const statsService: StatsService = cloudStatsService;
*/
