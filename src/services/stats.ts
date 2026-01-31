/**
 * 统计服务 - 抽象层
 * 
 * 当前实现：Vercel KV (云端 Redis)
 * 后续可替换为：阿里云表格存储、Supabase 等
 */

import { kv } from '@vercel/kv';

export interface GameStats {
  totalPlayCount: number;
  sceneStats: Record<string, number>;
  endingStats: Record<string, number>;
}

export interface StatsService {
  // 获取全部统计
  getStats(): Promise<GameStats>;
  
  // 增加总游戏次数
  incrementTotalPlay(): Promise<void>;
  
  // 增加场景游戏次数
  incrementScenePlay(sceneId: string): Promise<void>;
  
  // 增加结局触发次数
  incrementEndingPlay(sceneId: string, endingId: string): Promise<void>;
  
  // 获取单个场景的游玩次数
  getScenePlayCount(sceneId: string): Promise<number>;
  
  // 获取单个结局的触发次数
  getEndingPlayCount(endingId: string): Promise<number>;
}

// ==================== Vercel KV 实现 ====================

const statsService: StatsService = {
  async getStats() {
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
      // 如果 KV 未配置，返回空数据
      return {
        totalPlayCount: 0,
        sceneStats: {},
        endingStats: {},
      };
    }
  },
  
  async incrementTotalPlay() {
    try {
      await kv.hincrby('stats', 'totalPlay', 1);
    } catch (e) {
      console.error('KV incrementTotalPlay failed:', e);
    }
  },
  
  async incrementScenePlay(sceneId: string) {
    try {
      await kv.hincrby('stats', `scene_${sceneId}`, 1);
    } catch (e) {
      console.error('KV incrementScenePlay failed:', e);
    }
  },
  
  async incrementEndingPlay(sceneId: string, endingId: string) {
    try {
      const key = `${sceneId}_${endingId}`;
      await kv.hincrby('stats', `ending_${key}`, 1);
    } catch (e) {
      console.error('KV incrementEndingPlay failed:', e);
    }
  },
  
  async getScenePlayCount(sceneId: string) {
    try {
      return (await kv.hget<number>('stats', `scene_${sceneId}`)) || 0;
    } catch {
      return 0;
    }
  },
  
  async getEndingPlayCount(endingId: string) {
    try {
      // 遍历获取所有以 ending_ 开头且以 endingId 结尾的键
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
  },
};

// ==================== 默认导出 ====================

export const statsService = statsService;

// 便捷函数
export const getStats = () => statsService.getStats();
export const incrementTotalPlay = () => statsService.incrementTotalPlay();
export const incrementScenePlay = (sceneId: string) => statsService.incrementScenePlay(sceneId);
export const incrementEndingPlay = (sceneId: string, endingId: string) => 
  statsService.incrementEndingPlay(sceneId, endingId);
export const getScenePlayCount = (sceneId: string) => statsService.getScenePlayCount(sceneId);
export const getEndingPlayCount = (endingId: string) => statsService.getEndingPlayCount(endingId);

// ==================== 本地存储实现（备用） ====================
// 如果没有配置 KV，使用 localStorage
/*
import { localStatsService } from '@/services/localStats';
export const statsService = localStatsService;
*/
