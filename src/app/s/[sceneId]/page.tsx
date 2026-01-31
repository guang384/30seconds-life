'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useGameStore } from '@/stores/gameStore';
import { scenes } from '@/data/scenes';

function ShareContent() {
  const router = useRouter();
  const params = useParams();
  const { startGame } = useGameStore();

  useEffect(() => {
    const sceneId = params.sceneId as string;
    if (sceneId && scenes[sceneId]) {
      // 场景存在，开始游戏
      startGame(sceneId);
      router.push('/game');
    } else {
      // 场景不存在，跳转到首页
      router.push('/');
    }
  }, [params, startGame, router]);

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
