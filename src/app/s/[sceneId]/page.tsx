'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useGameStore } from '@/stores/gameStore';

function ShareContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { startGame } = useGameStore();

  useEffect(() => {
    const sceneId = searchParams.get('scene');
    if (sceneId) {
      // 直接开始指定场景的游戏
      startGame(sceneId);
      router.push('/game');
    } else {
      // 没有sceneId，跳转到首页
      router.push('/');
    }
  }, [searchParams, startGame, router]);

  return (
    <div className="min-h-screen bg-[#1A1A2E] flex items-center justify-center">
      <div className="text-white text-center">
        <div className="text-4xl mb-4 animate-spin">⏳</div>
        <div>正在进入游戏...</div>
      </div>
    </div>
  );
}

export default function SharePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#1A1A2E] flex items-center justify-center">
        <div className="text-white text-center">
          <div className="text-4xl mb-4 animate-spin">⏳</div>
          <div>加载中...</div>
        </div>
      </div>
    }>
      <ShareContent />
    </Suspense>
  );
}
