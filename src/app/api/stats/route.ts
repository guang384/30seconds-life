import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// CSV 文件路径
const CSV_PATH = path.join(process.cwd(), 'stats.csv');

// 内存缓存（减少频繁读写）
let cachedStats: GameStats | null = null;
let lastReadTime = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5分钟缓存

interface GameStats {
  totalPlayCount: number;
  sceneStats: Record<string, number>;
  endingStats: Record<string, number>;
}

// 初始化 CSV（如果不存在）
function initCSV() {
  if (!fs.existsSync(CSV_PATH)) {
    fs.writeFileSync(CSV_PATH, 'timestamp,sceneId,endingId,type\n');
  }
}

// 读取统计数据
function readStats(): GameStats {
  initCSV();
  const content = fs.readFileSync(CSV_PATH, 'utf-8');
  const lines = content.trim().split('\n').slice(1);
  
  const stats: GameStats = {
    totalPlayCount: 0,
    sceneStats: {},
    endingStats: {},
  };
  
  for (const line of lines) {
    const [timestamp, sceneId, endingId, type] = line.split(',');
    if (!timestamp) continue;
    
    stats.totalPlayCount++;
    
    if (sceneId && sceneId !== 'undefined') {
      stats.sceneStats[sceneId] = (stats.sceneStats[sceneId] || 0) + 1;
    }
    
    if (endingId && endingId !== 'undefined') {
      const key = `${sceneId}_${endingId}`;
      stats.endingStats[key] = (stats.endingStats[key] || 0) + 1;
    }
  }
  
  return stats;
}

// GET: 获取统计数据（5分钟缓存）
export async function GET() {
  const now = Date.now();
  
  // 5分钟内直接返回缓存
  if (cachedStats && now - lastReadTime < CACHE_DURATION) {
    return NextResponse.json(cachedStats);
  }
  
  try {
    cachedStats = readStats();
    lastReadTime = now;
    return NextResponse.json(cachedStats);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read stats' }, { status: 500 });
  }
}

// POST: 记录游戏
export async function POST(req: NextRequest) {
  try {
    initCSV();
    const { sceneId, endingId, type } = await req.json();
    
    const timestamp = Date.now().toString();
    const line = `${timestamp},${sceneId || ''},${endingId || ''},${type || ''}\n`;
    
    // 直接追加（简单可靠）
    fs.appendFileSync(CSV_PATH, line);
    
    // 使缓存失效，下次读取时重新计算
    cachedStats = null;
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to write stats' }, { status: 500 });
  }
}
