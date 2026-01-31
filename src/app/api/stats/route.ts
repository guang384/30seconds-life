import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// 文件路径
const CSV_PATH = path.join(process.cwd(), 'stats.csv');
const JSON_PATH = path.join(process.cwd(), 'stats.json');

// 内存缓存（游戏启动时加载）
let memoryStats: GameStats | null = null;
let lastLoadTime = 0;
const MEMORY_DURATION = 5 * 60 * 1000; // 5分钟内存缓存

interface GameStats {
  totalPlayCount: number;
  sceneStats: Record<string, number>;
  endingStats: Record<string, number>;
}

// 初始化 CSV（如果不存在）
function initCSV() {
  if (!fs.existsSync(CSV_PATH)) {
    fs.writeFileSync(CSV_PATH, 'timestamp,sceneId,endingId\n');
  }
}

// 初始化 JSON（如果不存在）
function initJSON() {
  if (!fs.existsSync(JSON_PATH)) {
    fs.writeFileSync(JSON_PATH, JSON.stringify({
      totalPlayCount: 0,
      sceneStats: {},
      endingStats: {},
    }));
  }
}

// 从 CSV 聚合统计（定期执行）
function aggregateStats(): GameStats {
  initCSV();
  const content = fs.readFileSync(CSV_PATH, 'utf-8');
  const lines = content.trim().split('\n').slice(1);
  
  const stats: GameStats = {
    totalPlayCount: 0,
    sceneStats: {},
    endingStats: {},
  };
  
  for (const line of lines) {
    const [timestamp, sceneId, endingId] = line.split(',');
    if (!timestamp) continue;
    
    stats.totalPlayCount++;
    
    if (sceneId && sceneId !== 'undefined') {
      stats.sceneStats[sceneId] = (stats.sceneStats[sceneId] || 0) + 1;
    }
    
    if (endingId && endingId !== 'undefined') {
      stats.endingStats[endingId] = (stats.endingStats[endingId] || 0) + 1;
    }
  }
  
  return stats;
}

// 从 JSON 读取统计
function readJSONStats(): GameStats {
  initJSON();
  try {
    const content = fs.readFileSync(JSON_PATH, 'utf-8');
    return JSON.parse(content);
  } catch {
    return { totalPlayCount: 0, sceneStats: {}, endingStats: {} };
  }
}

// 写入 JSON 统计（定期聚合后调用）
function writeJSONStats(stats: GameStats) {
  fs.writeFileSync(JSON_PATH, JSON.stringify(stats, null, 2));
}

// GET: 获取统计（从内存/JSON 读取，快）
export async function GET() {
  const now = Date.now();
  
  // 先尝试从内存读取
  if (memoryStats && now - lastLoadTime < MEMORY_DURATION) {
    return NextResponse.json(memoryStats);
  }
  
  // 从 JSON 读取
  try {
    memoryStats = readJSONStats();
    lastLoadTime = now;
    return NextResponse.json(memoryStats);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read stats' }, { status: 500 });
  }
}

// POST: 记录游戏（只写 CSV，异步聚合到 JSON）
export async function POST(req: NextRequest) {
  try {
    initCSV();
    const { sceneId, endingId } = await req.json();
    
    const timestamp = Date.now().toString();
    const line = `${timestamp},${sceneId || ''},${endingId || ''}\n`;
    
    // 追加到 CSV（日志）
    fs.appendFileSync(CSV_PATH, line);
    
    // 立即更新内存（用户马上能看到最新）
    if (memoryStats) {
      memoryStats.totalPlayCount++;
      if (sceneId) {
        memoryStats.sceneStats[sceneId] = (memoryStats.sceneStats[sceneId] || 0) + 1;
      }
      if (endingId) {
        memoryStats.endingStats[endingId] = (memoryStats.endingStats[endingId] || 0) + 1;
      }
    }
    
    // 异步聚合到 JSON（后台执行，不阻塞响应）
    setTimeout(() => {
      try {
        const latestStats = aggregateStats();
        writeJSONStats(latestStats);
      } catch (e) {
        console.error('Failed to aggregate stats:', e);
      }
    }, 100); // 100ms 后后台执行
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to write stats' }, { status: 500 });
  }
}

// POST /api/stats/init: 初始化（游戏启动时调用）
export async function PUT() {
  try {
    // 重新聚合 CSV 到 JSON
    const stats = aggregateStats();
    writeJSONStats(stats);
    
    // 加载到内存
    memoryStats = stats;
    lastLoadTime = Date.now();
    
    return NextResponse.json({ success: true, stats });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to init stats' }, { status: 500 });
  }
}
