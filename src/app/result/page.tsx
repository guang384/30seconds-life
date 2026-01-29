'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { scenes, getSceneStep, getEndingById, Ending, useGameStore } from '@/data/scenes';

interface GameResult {
  sceneId: string;
  ending: Ending;
}

interface UserChoice {
  stepId: string;
  choice: string;
  isTimeout: boolean;
}

export default function ResultPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { currentEnding } = useGameStore();
  
  // 读取生成的故事
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('30s_generated_story');
      if (saved) {
        setGeneratedStory(saved);
      }
    }
  }, []);
  
  const [gameResult, setGameResult] = useState<GameResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [userChoices, setUserChoices] = useState<UserChoice[]>([]);
  const [generatedStory, setGeneratedStory] = useState<string | null>(null);
  const [isGeneratingStory, setIsGeneratingStory] = useState(false);
  
  // 读取用户选择路径
  useEffect(() => {
    const loadChoices = () => {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('30s_choices');
        if (saved) {
          try {
            setUserChoices(JSON.parse(saved));
          } catch (e) {
            console.error('解析选择记录失败', e);
          }
        }
      }
    };
    
    // 立即读取
    loadChoices();
    
    // 延迟再次读取，确保游戏页的存储完成
    const timer = setTimeout(loadChoices, 200);
    
    return () => clearTimeout(timer);
  }, []);
  
  useEffect(() => {
    const sceneId = searchParams.get('scene');
    const endingId = searchParams.get('ending');
    
    if (!sceneId || !endingId) {
      setError('缺少参数');
      setTimeout(() => router.push('/'), 2000);
      return;
    }
    
    // 根据endingId查找结局
    const ending = getEndingById(endingId, sceneId);
    if (ending) {
      setGameResult({ sceneId, ending });
    } else {
      setError('结局不存在');
      setTimeout(() => router.push('/'), 2000);
    }
  }, [router, searchParams]);
  
  // 生成fallback故事（当没有AI故事时显示）
  const generateStoryReview = () => {
    if (!gameResult) return '';
    
    const scene = scenes[gameResult.sceneId];
    if (!scene) return '';
    
    let review = '';
    
    // 场景名称
    const sceneNames: Record<string, string> = {
      elevator: '🚪 电梯惊魂',
      blind_date: '💔 相亲翻车',
      first_version: '💼 用回第一版',
    };
    
    review += `🎮 ${sceneNames[gameResult.sceneId] || scene.name}\n\n`;
    review += `${scene.description}\n\n`;
    review += `📖 我的故事：\n`;
    
    // 遍历选择路径
    if (userChoices.length > 0) {
      userChoices.forEach((choiceRecord, index) => {
        const step = getSceneStep(gameResult.sceneId, choiceRecord.stepId);
        if (step) {
          const selectedChoice = step.choices.find(c => c.id === choiceRecord.choice);
          if (selectedChoice) {
            review += `\n${index + 1}. ${selectedChoice.text}\n`;
            review += `   → ${selectedChoice.resultText}\n`;
          }
        }
      });
    }
    
    review += `\n---\n\n`;
    review += `✨ ${gameResult.ending.name}：${gameResult.ending.description}\n`;
    review += `\n"${gameResult.ending.goldSentence}"`;
    
    return review;
  };
  
  // 获取分享链接
  const shareUrl = gameResult 
    ? `https://30second.life/s/${gameResult.sceneId}` 
    : 'https://30second.life';
  
  // 复制链接
  const copyLink = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  // 打开分享弹窗时触发故事生成
  const handleOpenShare = async () => {
    setShowShareModal(true);
    
    // 如果已经有故事了，直接使用，不再重新生成
    if (generatedStory) return;
    
    // 如果还没有生成故事，且有游戏结果
    if (gameResult) {
      // 确保读取到最新的选择路径
      let choices = userChoices;
      if (!choices || choices.length === 0) {
        const saved = localStorage.getItem('30s_choices');
        if (saved) {
          try {
            choices = JSON.parse(saved);
            setUserChoices(choices);
          } catch (e) {
            console.error('解析选择记录失败', e);
          }
        }
      }
      
      if (!choices || choices.length === 0) {
        console.log('没有找到选择路径');
        return;
      }
      
      console.log('=== handleOpenShare ===');
      console.log('choices count:', choices.length);
      console.log('choices:', choices);
      
      setIsGeneratingStory(true);
      
      // 构建prompt
      const sceneConfig: Record<string, { name: string; style: string }> = {
        elevator: { 
          name: '电梯惊魂', 
          style: '紧张心跳、浪漫氛围、暗恋的悸动' 
        },
        blind_date: { 
          name: '相亲翻车', 
          style: '尴尬社死、前任相遇、哭笑不得' 
        },
        first_version: { 
          name: '用回第一版', 
          style: '职场无奈、甲方的无理需求、成年人的崩溃' 
        },
      };
      
      const endingTypeConfig: Record<string, { tone: string; focus: string }> = {
        perfect: { 
          tone: '温暖感人、甜蜜幸福', 
          focus: '突出happy ending的美好，展现爱情的甜蜜或成功后的成就感' 
        },
        good: { 
          tone: '温馨愉快、略带感慨', 
          focus: '展现积极的结果，但不过于夸张' 
        },
        normal: { 
          tone: '平淡真实、略带自嘲', 
          focus: '真实感强，有笑有泪' 
        },
        awkward: { 
          tone: '尴尬搞笑、自嘲解围', 
          focus: '突出尴尬场面，用幽默化解' 
        },
        bad: { 
          tone: '无奈自嘲、苦中作乐', 
          focus: '展现悲剧但不失幽默' 
        },
      };
      
      const scene = sceneConfig[gameResult.sceneId] || { name: '未知场景', style: '普通' };
      const endingType = endingTypeConfig[gameResult.ending.type] || { tone: '普通', focus: '正常叙事' };
      
      let prompt = `请为「${scene.name}」生成一个${endingType.tone}的短故事（约100字）。\n`;
      prompt += `风格要求：${scene.style}。故事${endingType.focus}。\n\n`;
      
      // 按故事线组织
      prompt += `【故事线】\n`;
      
      // 遍历所有选择，包括最后一个选择后的场景
      for (let i = 0; i < choices.length; i++) {
        const choiceRecord = choices[i];
        const step = getSceneStep(gameResult.sceneId, choiceRecord.stepId);
        if (step) {
          const selectedChoice = step.choices.find(c => c.id === choiceRecord.choice);
          if (selectedChoice) {
            // 当前场景
            prompt += `${step.content}\n`;
            // 选项 + 内心描述
            prompt += `选项${selectedChoice.id}：${selectedChoice.text}\n`;
            prompt += `内心：${selectedChoice.resultText.replace(/你/g, '我')}\n\n`;
            
            // 如果不是最后一个选择，显示下一个场景
            if (i < choices.length - 1 && selectedChoice.nextStepId && !selectedChoice.nextStepId.startsWith('ending_')) {
              const nextStep = getSceneStep(gameResult.sceneId, selectedChoice.nextStepId);
              if (nextStep) {
                prompt += `↓\n`;
                prompt += `下一场景：${nextStep.content}\n\n`;
              }
            }
          }
        }
      }
      
      prompt += `【核心金句】${gameResult.ending.goldSentence}\n`;
      prompt += `\n【写作要求】\n`;
      prompt += `1. 用第一人称"我"讲述\n`;
      prompt += `2. 把上面的片段串联成一个自然的完整故事\n`;
      prompt += `3. 故事主旨暗合金句，不需要在结尾重复金句\n`;
      prompt += `4. 语言轻松幽默，有起承转合\n`;
      prompt += `5. 控制在100字左右，不要太长\n`;
      
      console.log('=== LLM Story Generation ===');
      console.log('Scene:', scene.name, '| Ending:', gameResult.ending.name);
      console.log('Prompt:', prompt);
      
      try {
        const response = await fetch('/api/generate-story', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt }),
        });
        
        if (response.ok) {
          const data = await response.json();
          console.log('LLM Response:', data.story);
          if (data.story) {
            setGeneratedStory(data.story);
          }
        }
      } catch (error) {
        console.error('生成故事失败:', error);
      } finally {
        setIsGeneratingStory(false);
      }
    }
  };
  
  // 分享弹窗
  const ShareModal = () => (
    <AnimatePresence>
      {showShareModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          onClick={() => setShowShareModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-[#16213E] rounded-3xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 标题 */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">分享你的故事</h3>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>
            
            {/* 个性化故事回顾 */}
            <div className="bg-[#1A1A2E] rounded-xl p-4 mb-4 max-h-64 overflow-y-auto">
              <div className="text-xs text-gray-500 mb-2">📖 我的故事</div>
              {isGeneratingStory ? (
                <div className="text-[#4ECDC4] text-sm animate-pulse">
                  🤖 AI正在生成你的专属故事...
                </div>
              ) : generatedStory ? (
                <div className="text-white text-sm leading-relaxed whitespace-pre-line">
                  {generatedStory}
                </div>
              ) : (
                <div className="text-white text-sm leading-relaxed whitespace-pre-line">
                  {generateStoryReview()}
                </div>
              )}
            </div>
            
            {/* 金句 */}
            <div className="bg-gradient-to-r from-[#4ECDC4]/20 to-[#45B7AA]/10 rounded-xl p-4 mb-4">
              <div className="text-[#4ECDC4] text-sm mb-1">📝 金句</div>
              <div className="text-white font-medium italic">
                "{gameResult?.ending.goldSentence}"
              </div>
            </div>
            
            {/* 链接区域 */}
            <div className="mb-4">
              <div className="text-gray-400 text-sm mb-2">🔗 邀请链接</div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={shareUrl}
                  readOnly
                  className="flex-1 bg-[#1A1A2E] text-white text-sm px-4 py-3 rounded-xl outline-none"
                />
                <button
                  onClick={copyLink}
                  className={`px-4 py-3 rounded-xl font-medium transition-colors ${
                    copied 
                      ? 'bg-green-500 text-white' 
                      : 'bg-[#4ECDC4] text-[#1A1A2E]'
                  }`}
                >
                  {copied ? '✓ 已复制' : '复制'}
                </button>
              </div>
            </div>
            
            {/* 召唤语 */}
            <div className="text-center mb-4">
              <div className="text-3xl mb-2">👇</div>
              <div className="text-[#4ECDC4] font-bold text-lg">
                和我一起玩吧！
              </div>
            </div>
            
            {/* 社交分享 */}
            <div className="flex justify-center gap-4">
              <button
                onClick={() => {
                  const text = `🎮 30秒人生 - ${scenes[gameResult?.sceneId || 'elevator']?.name}\n\n${gameResult?.ending.goldSentence}\n\n🔗 ${shareUrl}`;
                  window.open(`https://service.weibo.com/share/share.php?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(text)}`, '_blank');
                }}
                className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center hover:bg-red-500/30 transition-colors"
              >
                <span className="text-xl">📱</span>
              </button>
              <button
                onClick={() => {
                  const text = `🎮 30秒人生 - ${scenes[gameResult?.sceneId || 'elevator']?.name}\n\n${gameResult?.ending.goldSentence}\n\n🔗 ${shareUrl}`;
                  window.open(`https://connect.qq.com/widget/shareqq/index.html?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(text)}`, '_blank');
                }}
                className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center hover:bg-blue-500/30 transition-colors"
              >
                <span className="text-xl">💬</span>
              </button>
              <button
                onClick={() => {
                  const text = `🎮 30秒人生\n\n${scenes[gameResult?.sceneId || 'elevator']?.name} | ${gameResult?.ending.goldSentence}\n\n🔗 ${shareUrl}`;
                  window.open(`https://wx.qq.com/cgi-bin/mmwebwx-bin/webwxcheckurl?requrl=${encodeURIComponent(shareUrl)}`, '_blank');
                }}
                className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center hover:bg-green-500/30 transition-colors"
              >
                <span className="text-xl">💚</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
  
  if (error) {
    return (
      <div className="min-h-screen bg-[#1A1A2E] flex items-center justify-center">
        <div className="text-white text-center">
          <div className="text-4xl mb-4">😕</div>
          <div>{error}，即将返回...</div>
        </div>
      </div>
    );
  }
  
  if (!gameResult) {
    return (
      <div className="min-h-screen bg-[#1A1A2E] flex items-center justify-center">
        <div className="text-white text-center">
          <div className="text-4xl mb-4">🎲</div>
          <div>加载中...</div>
        </div>
      </div>
    );
  }
  
  const { sceneId, ending } = gameResult;
  const scene = scenes[sceneId];
  
  if (!scene) {
    setTimeout(() => router.push('/'), 2000);
    return null;
  }
  
  // 获取结局类型样式
  const getEndingStyle = () => {
    switch (ending.type) {
      case 'perfect': return 'ending-perfect';
      case 'good': return 'ending-good';
      case 'normal': return 'ending-normal';
      case 'awkward': return 'ending-awkward';
      case 'bad': return 'ending-bad';
      case 'hidden': return 'ending-hidden';
      default: return 'ending-normal';
    }
  };
  
  // 获取结局图标
  const getEndingIcon = () => {
    switch (ending.type) {
      case 'perfect': return '🎉';
      case 'good': return '😊';
      case 'normal': return '😐';
      case 'awkward': return '😓';
      case 'bad': return '💀';
      case 'hidden': return '🌟';
      default: return '🎬';
    }
  };
  
  return (
    <div className="min-h-screen bg-[#1A1A2E] flex flex-col">
      <ShareModal />
      
      {/* 顶部 */}
      <header className="flex items-center justify-center px-4 py-4">
        <span className="text-gray-400 text-sm">🎬 结局揭晓</span>
      </header>
      
      {/* 主要内容 */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 max-w-md mx-auto w-full">
        <motion.div
          key={ending.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full"
        >
          {/* 结局卡片 */}
          <div className={`${getEndingStyle()} rounded-3xl p-6 text-center mb-6`}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="text-6xl mb-4"
            >
              {getEndingIcon()}
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-bold text-white mb-2"
            >
              {ending.name}
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-white/90 text-lg"
            >
              {ending.description}
            </motion.p>
          </div>
          
          {/* 金句 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-[#16213E] rounded-2xl p-4 mb-6"
          >
            <div className="text-[#4ECDC4] text-sm mb-2">📝 金句</div>
            <div className="text-white font-medium italic">
              "{ending.goldSentence}"
            </div>
          </motion.div>
          
          {/* 结局统计 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mb-8"
          >
            {/* 结局标签 */}
            <div className="flex justify-center gap-2 mb-4">
              {ending.type === 'hidden' && (
                <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm">
                  🔮 隐藏结局
                </span>
              )}
              {ending.type === 'perfect' && (
                <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">
                  ✨ 完美结局
                </span>
              )}
              {ending.type === 'good' && (
                <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                  😊 暖心结局
                </span>
              )}
              {ending.type === 'normal' && (
                <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">
                  😐 平凡结局
                </span>
              )}
              {ending.type === 'awkward' && (
                <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-sm">
                  😓 尴尬结局
                </span>
              )}
              {ending.type === 'bad' && (
                <span className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm">
                  💔 虐心结局
                </span>
              )}
            </div>
            
            {/* 统计数字 */}
            <div className="flex justify-center gap-8 text-gray-400">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#4ECDC4]">
                  {Math.floor(Math.random() * 20000 + 5000).toLocaleString()}
                </div>
                <div className="text-xs">人和你一样</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#4ECDC4]">
                  {ending.probability * 100 < 1 ? '<1' : Math.floor(ending.probability * 100)}%
                </div>
                <div className="text-xs">触发率</div>
              </div>
            </div>
          </motion.div>
          
          {/* 操作按钮 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="space-y-3"
          >
            <button
              onClick={() => handleOpenShare()}
              className="w-full py-4 bg-gradient-to-r from-[#4ECDC4] to-[#45B7AA] 
                         text-[#1A1A2E] font-bold rounded-xl
                         hover:scale-102 active:scale-98"
            >
              📤 分享给朋友
            </button>
            
            <button
              onClick={() => {
                if (typeof window !== 'undefined') {
                  localStorage.removeItem('30s_generated_story');
                }
                router.push('/');
              }}
              className="w-full py-4 border-2 border-[#4ECDC4] text-[#4ECDC4] 
                         font-bold rounded-xl hover:bg-[#4ECDC4] hover:text-[#1A1A2E]"
            >
              🎲 再玩一局
            </button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
