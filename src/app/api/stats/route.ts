import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// 获取当前文件所在目录
const STATS_DIR = path.join(process.cwd(), 'src/app/api/stats');
const CSV_PATH = path.join(STATS_DIR, 'stats.csv');
const JSON_PATH = path.join(STATS_DIR, 'stats.json');

// 内存缓存
let memoryStats: GameStats | null = null;
let lastLoadTime = 0;
const MEMORY_DURATION = 5 * 60 * 1000; // 5分钟

interface GameStats {
  totalStartCount: number;  // 游戏开始次数
  totalEndCount: number;   // 完成结局次数
  sceneStats: Record<string, number>;
  endingStats: Record<string, number>;
}

// 确保目录存在
function ensureDir() {
  if (!fs.existsSync(STATS_DIR)) {
    fs.mkdirSync(STATS_DIR, { recursive: true });
  }
}

// 初始化 CSV（如果不存在）
function initCSV() {
  ensureDir();
  if (!fs.existsSync(CSV_PATH)) {
    fs.writeFileSync(CSV_PATH, 'timestamp,type,sceneId,endingId\n');
  }
}

// 初始化 JSON
function initJSON() {
  ensureDir();
  if (!fs.existsSync(JSON_PATH)) {
    fs.writeFileSync(JSON_PATH, JSON.stringify({
      totalStartCount: 0,
      totalEndCount: 0,
      sceneStats: {},
      endingStats: {},
    }));
  }
}

// 从 CSV 聚合统计
function aggregateStats(): GameStats {
  initCSV();
  const content = fs.readFileSync(CSV_PATH, 'utf-8');
  const lines = content.trim().split('\n').slice(1);
  
  const stats: GameStats = {
    totalStartCount: 0,
    totalEndCount: 0,
    sceneStats: {},
    endingStats: {},
  };
  
  for (const line of lines) {
    if (!line) continue;
    
    const [timestamp, type, sceneId, endingId] = line.split(',');
    if (!timestamp) continue;
    
    if (type === 'start') {
      stats.totalStartCount++;
    } else if (type === 'end') {
      stats.totalEndCount++;
      if (sceneId) {
        stats.sceneStats[sceneId] = (stats.sceneStats[sceneId] || 0) + 1;
      }
      if (endingId) {
        stats.endingStats[endingId] = (stats.endingStats[endingId] || 0) + 1;
      }
    }
  }
  
  return stats;
}

// 从 JSON 读取
function readJSONStats(): GameStats {
  initJSON();
  try {
    const content = fs.readFileSync(JSON_PATH, 'utf-8');
    return JSON.parse(content);
  } catch {
    return { totalStartCount: 0, totalEndCount: 0, sceneStats: {}, endingStats: {} };
  }
}

// 写入 JSON（不加缩进）
function writeJSONStats(stats: GameStats) {
  ensureDir();
  fs.writeFileSync(JSON_PATH, JSON.stringify(stats));
}

// GET: 获取统计
export async function GET() {
  const now = Date.now();
  
  if (memoryStats && now - lastLoadTime < MEMORY_DURATION) {
    return NextResponse.json(memoryStats);
  }
  
  try {
    memoryStats = readJSONStats();
    lastLoadTime = now;
    return NextResponse.json(memoryStats);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read stats' }, { status: 500 });
  }
}

// POST: 记录游戏开始或结束
export async function POST(req: NextRequest) {
  try {
    initCSV();
    const { type, sceneId, endingId } = await req.json();
    
    const timestamp = Date.now().toString();
    // 格式：timestamp,type,sceneId,endingId
    const line = `${timestamp},${type},${sceneId || ''},${endingId || ''}\n`;
    
    // 追加到 CSV
    fs.appendFileSync(CSV_PATH, line);
    
    // 立即更新内存
    if (memoryStats) {
      if (type === 'start') {
        memoryStats.totalStartCount++;
      } else if (type === 'end') {
        memoryStats.totalEndCount++;
        if (sceneId) memoryStats.sceneStats[sceneId] = (memoryStats.sceneStats[sceneId] || 0) + 1;
        if (endingId) memoryStats.endingStats[endingId] = (memoryStats.endingStats[endingId] || 0) + 1;
      }
    }
    
    // 异步聚合到 JSON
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

// PUT: 初始化（游戏启动时加载到内存）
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
