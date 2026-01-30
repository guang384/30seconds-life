'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore, type Choice } from '@/stores/gameStore';

function GameContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    currentSceneId,
    currentStepId,
    timeRemaining,
    isTimeout,
    getCurrentStep,
    submitChoice,
    currentEnding,
    startGame,
    resetGame,
    timeoutChoiceText,
  } = useGameStore();
  
  const [displayedContent, setDisplayedContent] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [onlineCount, setOnlineCount] = useState(128);
  const [choiceResult, setChoiceResult] = useState<string | null>(null);
  
  // 模拟真实在线人数
  useEffect(() => {
    setOnlineCount(Math.floor(Math.random() * 100 + 100));
    const timer = setInterval(() => {
      setOnlineCount(prev => {
        const change = Math.floor(Math.random() * 11) - 5;
        return Math.max(50, Math.min(300, prev + change));
      });
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  
  const currentStepData = getCurrentStep();
  
  // 处理 URL 参数，初始化游戏
  useEffect(() => {
    const sceneFromUrl = searchParams.get('scene');
    const isNewGame = searchParams.get('new');
    
    if (isNewGame === '1') {
      // 清理之前的故事
      if (typeof window !== 'undefined') {
        localStorage.removeItem('30s_generated_story');
        localStorage.removeItem('30s_choices');
      }
      resetGame();
      if (sceneFromUrl) {
        startGame(sceneFromUrl);
      } else {
        startGame();
      }
      router.replace('/game', { scroll: false });
    } else if (!currentSceneId && sceneFromUrl) {
      startGame(sceneFromUrl);
    } else if (!currentSceneId) {
      router.push('/');
    }
  }, [searchParams, currentSceneId, startGame, resetGame, router]);
  
  // 倒计时
  useEffect(() => {
    const timer = setInterval(() => {
      useGameStore.getState().tick();
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  
  // 打字机效果
  useEffect(() => {
    if (!currentStepData || !currentStepId) return;
    
    setDisplayedContent('');
    setIsTyping(true);
    setChoiceResult(null);
    
    const content = currentStepData.content;
    let index = 0;
    
    const typeChar = () => {
      if (index < content.length) {
        setDisplayedContent(content.slice(0, index + 1));
        index++;
        setTimeout(typeChar, 60);
      } else {
        setIsTyping(false);
      }
    };
    
    typeChar();
  }, [currentStepId]);
  
  // 打字时禁止选择
  const handleChoiceClick = (choiceId: string) => {
    if (isTyping || !currentStepData) return;
    
    const choice = currentStepData.choices.find((c: Choice) => c.id === choiceId);
    if (!choice) return;
    
    const nextStepId = choice.nextStepId;
    
    // 先显示选择结果
    setChoiceResult(choice.resultText);
    setIsTyping(true);
    
    // 1秒后
    setTimeout(() => {
      // 检查是否触发结局
      if (nextStepId.startsWith('ending_')) {
        // 提交选择，让store设置结局
        submitChoice(choiceId);
        setChoiceResult(null);
      } else {
        // 正常剧情
        submitChoice(choiceId);
        setChoiceResult(null);
      }
    }, 1000);
  };
  
  // 倒计时颜色
  const getCountdownColor = () => {
    if (timeRemaining > 10) return 'text-white';
    if (timeRemaining > 5) return 'text-yellow-400';
    return 'text-[#FF6B6B] animate-pulse-fast';
  };
  
  if (!currentStepData) {
    return (
      <div className="min-h-screen bg-[#1A1A2E] flex items-center justify-center">
        <div className="text-white">加载中...</div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-[#1A1A2E] flex flex-col">
      {/* 顶部栏 */}
      <header className="flex items-center justify-between px-4 py-3 bg-[#16213E]">
        <button
          onClick={() => router.push('/')}
          className="text-gray-400 hover:text-white transition-colors"
        >
          ← 退出
        </button>
        <span className="text-white font-medium">
          {currentStepData.choices.length > 0 ? '选择你的行动' : '查看结果'}
        </span>
        <span className="text-gray-400 text-sm">
          {Math.floor(timeRemaining)}秒
        </span>
      </header>
      
      {/* 倒计时 */}
      <div className="bg-[#16213E] px-4 py-2">
        <div className="flex items-center justify-center gap-2">
          <div className={`text-2xl font-bold font-mono ${getCountdownColor()}`}>
            {Math.floor(timeRemaining).toString().padStart(2, '0')}
          </div>
        </div>
        <div className="w-full h-1 bg-[#1A1A2E] rounded-full mt-2 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#4ECDC4] to-[#FF6B6B]"
            initial={{ width: '100%' }}
            animate={{ width: `${(timeRemaining / 15) * 100}%` }}
            transition={{ duration: 1, ease: 'linear' }}
          />
        </div>
      </div>
      
      {/* 超时提示 */}
      <AnimatePresence>
        {isTimeout && timeoutChoiceText && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-[#FF6B6B]/20 text-[#FF6B6B] text-center py-2 text-sm"
          >
            😰 慌乱中，你选择了「{timeoutChoiceText}」
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* 主要内容区 */}
      <main className="flex-1 flex flex-col p-4 max-w-md mx-auto w-full">
        {/* 剧情展示 或 选择结果 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-1 flex items-center justify-center"
        >
          {choiceResult ? (
            <div className="text-[#4ECDC4] text-xl leading-relaxed text-center animate-pulse">
              {choiceResult}
            </div>
          ) : (
            <div className="text-xl text-white leading-relaxed text-center">
              <span className="typewriter">{displayedContent}</span>
              {isTyping && (
                <span className="inline-block w-2 h-6 bg-[#4ECDC4] ml-1 animate-pulse" />
              )}
            </div>
          )}
        </motion.div>
        
        {/* 选项区域 或 结局操作按钮 */}
        {currentStepData.choices.length > 0 ? (
          <div className="space-y-3 mt-8">
            <AnimatePresence mode="wait">
              {!isTyping && currentStepData.choices.map((choice: Choice, index: number) => (
                <motion.button
                  key={choice.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleChoiceClick(choice.id)}
                  disabled={isTyping}
                  className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-200
                    ${isTyping
                      ? 'border-gray-700 text-gray-600 cursor-not-allowed'
                      : 'border-[#4ECDC4]/30 text-white hover:border-[#4ECDC4] hover:bg-[#4ECDC4]/10 active:scale-98'
                    }`}
                >
                  <span className="text-[#4ECDC4] font-bold mr-2">{choice.id}.</span>
                  {choice.text}
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          // 结局场景：显示"查看结果"按钮
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 space-y-3"
          >
            <button
              onClick={() => {
                if (currentSceneId && currentEnding) {
                  // 存储选择路径到 localStorage
                  if (typeof window !== 'undefined') {
                    localStorage.setItem('30s_choices', JSON.stringify(useGameStore.getState().choices));
                  }
                  // 存储选择路径到 localStorage
                  if (typeof window !== 'undefined') {
                    localStorage.setItem('30s_choices', JSON.stringify(useGameStore.getState().choices));
                    // 延迟跳转，确保存储完成
                    setTimeout(() => {
                      router.push(`/result?scene=${currentSceneId}&ending=${currentEnding.id}`);
                    }, 100);
                  }
                }
              }}
              className="w-full py-4 bg-gradient-to-r from-[#4ECDC4] to-[#45B7AA] 
                         text-[#1A1A2E] font-bold rounded-xl
                         hover:scale-102 active:scale-98"
            >
              📊 查看结果
            </button>
          </motion.div>
        )}
        
        {/* 底部状态 */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>👥 {onlineCount} 人正在进行和你一样的选择</p>
        </div>
      </main>
    </div>
  );
}

// 包装组件用于 Suspense 边界
export default function GamePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#1A1A2E] flex items-center justify-center">
        <div className="text-white text-center">
          <div className="text-4xl mb-4 animate-spin">⏳</div>
          <div>加载中...</div>
        </div>
      </div>
    }>
      <GameContent />
    </Suspense>
  );
}
