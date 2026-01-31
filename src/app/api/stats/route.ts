import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// 获取当前文件所在目录
const STATS_DIR = path.join(process.cwd(), 'src/app/api/stats');
const CSV_PATH = path.join(STATS_DIR, 'stats.csv');
const JSON_PATH = path.join(STATS_DIR, 'stats.json');

// 内存缓存（游戏启动时加载）
let memoryStats: GameStats | null = null;
let lastLoadTime = 0;
const MEMORY_DURATION = 5 * 60 * 1000; // 5分钟缓存

interface GameStats {
  totalPlayCount: number;
  sceneStats: Record<string, number>;
  endingStats: Record<string, number>;
}

// 全局初始化
let initialized = false;
function ensureInit() {
  if (initialized) return;
  
  // 确保目录存在
  if (!fs.existsSync(STATS_DIR)) {
    fs.mkdirSync(STATS_DIR, { recursive: true });
  }
  
  // 初始化 CSV
  if (!fs.existsSync(CSV_PATH)) {
    fs.writeFileSync(CSV_PATH, 'timestamp,sceneId,endingId\n');
  }
  
  // 初始化 JSON
  if (!fs.existsSync(JSON_PATH)) {
    fs.writeFileSync(JSON_PATH, JSON.stringify({
      totalPlayCount: 0,
      sceneStats: {},
      endingStats: {},
    }));
  }
  
  initialized = true;
}

// 从 CSV 聚合统计
function aggregateStats(): GameStats {
  ensureInit();
  const content = fs.readFileSync(CSV_PATH, 'utf-8');
  const lines = content.trim().split('\n').slice(1);
  
  const stats: GameStats = {
    totalPlayCount: 0,
    sceneStats: {},
    endingStats: {},
  };
  
  for (const line of lines) {
    if (!line) continue;
    
    const [timestamp, sceneId, endingId] = line.split(',');
    if (!timestamp) continue;
    
    stats.totalPlayCount++;
    
    if (sceneId) {
      stats.sceneStats[sceneId] = (stats.sceneStats[sceneId] || 0) + 1;
    }
    
    if (endingId) {
      stats.endingStats[endingId] = (stats.endingStats[endingId] || 0) + 1;
    }
  }
  
  return stats;
}

// 从 JSON 读取统计
function readJSONStats(): GameStats {
  ensureInit();
  try {
    const content = fs.readFileSync(JSON_PATH, 'utf-8');
    return JSON.parse(content);
  } catch {
    return { totalPlayCount: 0, sceneStats: {}, endingStats: {} };
  }
}

// 写入 JSON 统计（不加缩进，减小文件体积）
function writeJSONStats(stats: GameStats) {
  ensureInit();
  fs.writeFileSync(JSON_PATH, JSON.stringify(stats));
}

// GET: 获取统计（从内存/JSON 读取）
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

// POST: 记录游戏
export async function POST(req: NextRequest) {
  try {
    ensureInit();
    const { sceneId, endingId } = await req.json();
    
    // 追加到 CSV
    const line = `${Date.now()},${sceneId || ''},${endingId || ''}\n`;
    fs.appendFileSync(CSV_PATH, line);
    
    // 立即更新内存
    if (memoryStats) {
      memoryStats.totalPlayCount++;
      if (sceneId) memoryStats.sceneStats[sceneId] = (memoryStats.sceneStats[sceneId] || 0) + 1;
      if (endingId) memoryStats.endingStats[endingId] = (memoryStats.endingStats[endingId] || 0) + 1;
    }
    
    // 异步聚合到 JSON（后台执行）
    setTimeout(() => {
      try {
        writeJSONStats(aggregateStats());
      } catch (e) {
        console.error('Failed to aggregate stats:', e);
      }
    }, 100);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to write stats' }, { status: 500 });
  }
}

// PUT: 初始化（游戏启动时调用）
export async function PUT() {
  try {
    const stats = aggregateStats();
    writeJSONStats(stats);
    memoryStats = stats;
    lastLoadTime = Date.now();
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to init stats' }, { status: 500 });
  }
}
