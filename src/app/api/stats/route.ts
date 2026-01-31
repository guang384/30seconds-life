import { NextRequest, NextResponse } from 'next/server';
import { kv } from '@vercel/kv';

// 简单限流：同一 IP 5秒内最多 1 次
const rateLimit = new Map<string, number>();
const RATE_LIMIT_MS = 5000;

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';
    const now = Date.now();
    
    // 限流检查
    const lastRequest = rateLimit.get(ip);
    if (lastRequest && now - lastRequest < RATE_LIMIT_MS) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    }
    rateLimit.set(ip, now);
    
    const { action, sceneId, endingId } = await req.json();
    
    switch (action) {
      case 'total':
        await kv.hincrby('stats', 'totalPlay', 1);
        break;
        
      case 'scene':
        if (sceneId) {
          await kv.hincrby('stats', `scene_${sceneId}`, 1);
        }
        break;
        
      case 'ending':
        if (sceneId && endingId) {
          const key = `${sceneId}_${endingId}`;
          await kv.hincrby('stats', `ending_${key}`, 1);
        }
        break;
        
      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }
    
    return NextResponse.json({ success: true });
    
  } catch (error) {
    console.error('Stats API error:', error);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}

// 读取统计（备用，前端也可直接调用 KV）
export async function GET() {
  try {
    const [total, scenes, endings] = await Promise.all([
      kv.hget<number>('stats', 'totalPlay') || 0,
      kv.hget<Record<string, number>>('stats', 'scenes') || {},
      kv.hget<Record<string, number>>('stats', 'endings') || {},
    ]);
    
    return NextResponse.json({
      totalPlayCount: total,
      sceneStats: scenes,
      endingStats: endings,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to get stats' }, { status: 500 });
  }
}
