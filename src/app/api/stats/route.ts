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
  totalPlayCount: number;
  sceneStats: Record<string, number>;
  endingStats: Record<string, number>;
}

// 确保目录存在
function ensureDir() {
  if (!fs.existsSync(STATS_DIR)) {
    fs.mkdirSync(STATS_DIR, { recursive: true });
  }
}

// 初始化 CSV
function initCSV() {
  ensureDir();
  if (!fs.existsSync(CSV_PATH)) {
    fs.writeFileSync(CSV_PATH, 'timestamp,sceneId,endingId\n');
  }
}

// 初始化 JSON
function initJSON() {
  ensureDir();
  if (!fs.existsSync(JSON_PATH)) {
    fs.writeFileSync(JSON_PATH, JSON.stringify({
      totalPlayCount: 0,
      sceneStats: {},
      endingStats: {},
    }));
  }
}

// 从 CSV 聚合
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

// 读取 JSON
function readJSONStats(): GameStats {
  initJSON();
  try {
    const content = fs.readFileSync(JSON_PATH, 'utf-8');
    return JSON.parse(content);
  } catch {
    return { totalPlayCount: 0, sceneStats: {}, endingStats: {} };
  }
}

// 写入 JSON
function writeJSONStats(stats: GameStats) {
  ensureDir();
  fs.writeFileSync(JSON_PATH, JSON.stringify(stats));
}

// GET: 获取统计
export async function GET() {
  const now = Date.now();
  
  // 如果内存有数据且未过期，直接返回
  if (memoryStats && now - lastLoadTime < MEMORY_DURATION) {
    return NextResponse.json(memoryStats);
  }
  
  try {
    // 否则从 CSV 聚合（确保数据最新）
    memoryStats = aggregateStats();
    lastLoadTime = now;
    
    // 同时写入 JSON（后台）
    writeJSONStats(memoryStats);
    
    return NextResponse.json(memoryStats);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read stats' }, { status: 500 });
  }
}

// POST: 记录完成的游戏
export async function POST(req: NextRequest) {
  try {
    initCSV();
    const { sceneId, endingId } = await req.json();
    
    const line = `${Date.now()},${sceneId || ''},${endingId || ''}\n`;
    fs.appendFileSync(CSV_PATH, line);
    
    // 更新内存
    if (memoryStats) {
      memoryStats.totalPlayCount++;
      if (sceneId) memoryStats.sceneStats[sceneId] = (memoryStats.sceneStats[sceneId] || 0) + 1;
      if (endingId) memoryStats.endingStats[endingId] = (memoryStats.endingStats[endingId] || 0) + 1;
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

// PUT: 初始化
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
