'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { scenes, endings } from '@/data/scenes';
import { getStats } from '@/services/stats';

export default function HomePage() {
  const router = useRouter();
  const { startGame } = useGameStore();
  const [totalPlayCount, setTotalPlayCount] = useState(0);
  const [sceneCount, setSceneCount] = useState(0);
  const [endingCount, setEndingCount] = useState(0);
  
  // 获取统计数据
  useEffect(() => {
    async function loadStats() {
      const stats = await getStats();
      setTotalPlayCount(stats.totalStartCount);  // 使用 totalStartCount
    }
    loadStats();
    setSceneCount(Object.keys(scenes).length);
    const totalEndings = Object.values(endings).reduce((sum, arr) => sum + arr.length, 0);
    setEndingCount(totalEndings);
  }, []);
  
  const handleStart = () => {
    startGame();
    router.push('/game');
  };
  
  // SEO元数据
  useEffect(() => {
    document.title = '30秒人生 - 极限抉择，命运逆转';
    document.querySelector('meta[name="description"]')?.setAttribute(
      'content',
      '30秒内完成人生重大抉择，体验千奇百怪的结局。'
    );
  }, []);

  // 底部随机金句（避免SSR hydration问题）
  const [slogan, setSlogan] = useState('');
  useEffect(() => {
    const slogans = [
      '每一次选择，都是一次自我发现 🔍',
      '30秒很短，够你做出一个改变人生的决定 💫',
      '点一下，看看你的命运会走向何方 🎯',
    ];
    setSlogan(slogans[Math.floor(Math.random() * slogans.length)]);
  }, []);

  return (
    <div className="min-h-screen bg-[#1A1A2E] flex flex-col items-center justify-center p-4">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#4ECDC4] opacity-5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FF6B6B] opacity-5 rounded-full blur-3xl" />
      </div>
      
      {/* 主内容 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center max-w-md mx-auto"
      >
        {/* Logo/标题 */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
          className="mb-8"
        >
          <div className="text-6xl mb-4">✨</div>
          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
            30秒人生
          </h1>
          <p className="text-[#4ECDC4] text-lg font-medium">
            极限抉择，命运逆转
          </p>
        </motion.div>
        
        {/* Slogan */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 mb-12 text-lg"
        >
          按一下，开启未知旅程
        </motion.p>
        
        {/* 开始按钮 */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          onClick={handleStart}
          className="w-full py-4 px-8 bg-gradient-to-r from-[#4ECDC4] to-[#45B7AA] 
                     text-[#1A1A2E] font-bold text-xl rounded-2xl
                     shadow-lg shadow-[#4ECDC4]/20
                     transform transition-all duration-200
                     hover:scale-105 active:scale-95
                     hover:shadow-xl hover:shadow-[#4ECDC4]/30"
        >
          🎲 开启新的人生
        </motion.button>
        
        {/* 统计 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 flex justify-center gap-8 text-gray-500 text-sm"
        >
          <div>
            <div className="text-2xl font-bold text-[#4ECDC4]">
              {totalPlayCount.toLocaleString()}
            </div>
            <div>人已体验</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#4ECDC4]">{sceneCount}</div>
            <div>个场景</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#4ECDC4]">{endingCount}</div>
            <div>种结局</div>
          </div>
        </motion.div>
      </motion.div>
      
      {/* 底部提示 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="fixed bottom-8 left-0 right-0 text-center text-gray-500 text-sm"
      >
        <p>{slogan}</p>
      </motion.div>
    </div>
  );
}
