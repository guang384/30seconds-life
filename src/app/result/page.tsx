'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { scenes, getSceneStep, getEndingById, Ending, useGameStore } from '@/data/scenes';
import { getStats, getEndingPlayCount } from '@/services/stats';

interface GameResult {
  sceneId: string;
  ending: Ending;
}

interface UserChoice {
  stepId: string;
  choice: string;
  isTimeout: boolean;
}

function ResultContent() {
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
  const [stats, setStats] = useState({ totalPlayCount: 0, endingPlayCount: 0 });
  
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
      
      // 加载统计数据
      async function loadStats() {
        const allStats = await getStats();
        const endingCount = await getEndingPlayCount(endingId);
        setStats({
          totalPlayCount: allStats.totalPlayCount,
          endingPlayCount: endingCount,
        });
      }
      loadStats();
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
  
  // 复制故事+链接
  const copyStory = async () => {
    const story = generatedStory || generateStoryReview();
    const text = `${story}\n\n"${gameResult?.ending.goldSentence}"\n\n🔗 ${shareUrl}`;
    await navigator.clipboard.writeText(text);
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
      
      // 按故事线组织 - 简化格式：场景描述 + 内心独白
      const storyTimeline: string[] = [];
      
      for (let i = 0; i < choices.length; i++) {
        const choiceRecord = choices[i];
        const step = getSceneStep(gameResult.sceneId, choiceRecord.stepId);
        if (step) {
          const selectedChoice = step.choices.find(c => c.id === choiceRecord.choice);
          if (selectedChoice) {
            storyTimeline.push(`${step.content} → ${selectedChoice.resultText.replace(/你/g, '我')}`);
          }
        }
      }
      
      // 用简洁的格式展示
      prompt += `【我的经历】\n`;
      prompt += storyTimeline.join('\n');
      prompt += `\n\n结局：${gameResult.ending.description}\n`;
      prompt += `主题：${gameResult.ending.goldSentence}\n`;
      
      prompt += `\n【写作要求】\n`;
      prompt += `1. 用第一人称"我"讲述一个完整的故事（不是简单拼接上面的句子）\n`;
      prompt += `2. 把这些经历自然地融合成一个流畅的叙事，像在讲一件真实发生的事\n`;
      prompt += `3. 有起承转合，有情感变化，自然引向结局\n`;
      prompt += `4. 语言轻松幽默，像在和朋友聊天\n`;
      prompt += `5. 控制在100字左右\n`;
      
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
              <h3 className="text-xl font-bold text-white">🎭  我的30秒人生</h3>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>
            
            {/* 故事回顾 */}
            <div className="bg-[#1A1A2E] rounded-xl p-4 mb-4 max-h-48 overflow-y-auto">
              {isGeneratingStory ? (
                <div className="flex flex-col items-center justify-center py-6 gap-2">
                  {/* 思考机器人动效 */}
                  <div className="relative">
                    <span className="text-3xl animate-bounce inline-block">🤖</span>
                    {/* 思考气泡 */}
                    <div className="absolute -top-6 -right-10 bg-[#4ECDC4] text-[#1A1A2E] text-xs px-2 py-0.5 rounded-lg font-bold whitespace-nowrap">
                      思考中...
                      <div className="absolute bottom-[-3px] left-3 w-1.5 h-1.5 bg-[#4ECDC4] rotate-45" />
                    </div>
                    {/* 三个点点的加载动画 */}
                    <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 flex gap-1">
                      <div className="w-1.5 h-1.5 bg-[#4ECDC4] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-1.5 h-1.5 bg-[#4ECDC4] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-1.5 h-1.5 bg-[#4ECDC4] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                  <span className="text-[#4ECDC4] text-xs">AI正在生成你的故事...</span>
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
            <div className="bg-gradient-to-r from-[#4ECDC4]/20 to-[#45B7AA]/10 rounded-xl p-4 mb-4 border-l-4 border-[#4ECDC4]">
              <div className="text-[#4ECDC4] text-xs font-bold mb-1 uppercase tracking-wider">✨ 最戳我的瞬间</div>
              <div className="text-white font-medium italic text-sm">
                "{gameResult?.ending.goldSentence}"
              </div>
            </div>
            
            {/* 分享按钮 */}
            <div className="mb-4">
              <button
                onClick={copyStory}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-[1.02] ${
                  copied 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gradient-to-r from-[#4ECDC4] to-[#45B7AA] text-[#1A1A2E]'
                }`}
              >
                {copied ? '✓ 复制成功！快去分享给朋友吧~' : '🚀 复制去分享'}
              </button>
            </div>
            
            {/* 召唤语 */}
            <div className="text-center mb-6">
              <div className="text-2xl mb-2 animate-bounce">👇</div>
              <div className="text-white font-medium">
                你也来试试<span className="text-[#4ECDC4] font-bold">30秒人生</span>
              </div>
              <div className="text-gray-500 text-xs mt-1">
                你的故事，由你的选择决定
              </div>
            </div>
            
            {/* 社交分享 */}
            <div className="flex justify-center gap-4">
              <button
                onClick={() => {
                  const story = generatedStory || generateStoryReview();
                  const text = `${story}\n\n"${gameResult?.ending.goldSentence}"\n\n🔗 ${shareUrl}`;
                  window.open(`https://service.weibo.com/share/share.php?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(text)}`, '_blank');
                }}
                className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center hover:bg-red-500/30 transition-all hover:scale-110"
              >
                <span className="text-xl">📱</span>
              </button>
              <button
                onClick={() => {
                  const story = generatedStory || generateStoryReview();
                  const text = `${story}\n\n"${gameResult?.ending.goldSentence}"\n\n🔗 ${shareUrl}`;
                  window.open(`https://connect.qq.com/widget/shareqq/index.html?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(text)}`, '_blank');
                }}
                className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center hover:bg-blue-500/30 transition-all hover:scale-110"
              >
                <span className="text-xl">🐧</span>
              </button>
              <button
                onClick={() => {
                  const story = generatedStory || generateStoryReview();
                  const text = `${story}\n\n"${gameResult?.ending.goldSentence}"\n\n🔗 ${shareUrl}`;
                  window.open(`https://wx.qq.com/cgi-bin/mmwebwx-bin/webwxcheckurl?requrl=${encodeURIComponent(shareUrl)}`, '_blank');
                }}
                className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center hover:bg-green-500/30 transition-all hover:scale-110"
              >
                <span className="text-xl">💚</span>
              </button>
            </div>
            
            {/* 标签 */}
            <div className="flex justify-center gap-2 mt-4 flex-wrap">
              <span className="text-xs text-gray-500 bg-[#1A1A2E] px-3 py-1 rounded-full">#30秒人生</span>
              <span className="text-xs text-gray-500 bg-[#1A1A2E] px-3 py-1 rounded-full">#选择决定命运</span>
              <span className="text-xs text-gray-500 bg-[#1A1A2E] px-3 py-1 rounded-full">#微互动游戏</span>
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
                  {stats.endingPlayCount === 0 ? '🎖️' : stats.endingPlayCount.toLocaleString()}
                </div>
                <div className="text-xs">
                  {stats.endingPlayCount === 0 ? '抢先体验' : '人与你同感'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#4ECDC4]">
                  {stats.totalPlayCount > 0 
                    ? (stats.endingPlayCount / stats.totalPlayCount * 100 < 1 
                        ? '<1' 
                        : Math.floor(stats.endingPlayCount / stats.totalPlayCount * 100))
                    : '—'
                  }%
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
                  window.location.href = '/';
                }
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

// 包装组件用于 Suspense 边界
export default function ResultPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#1A1A2E] flex items-center justify-center">
        <div className="text-white text-center">
          <div className="text-4xl mb-4 animate-spin">⏳</div>
          <div>加载中...</div>
        </div>
      </div>
    }>
      <ResultContent />
    </Suspense>
  );
}
