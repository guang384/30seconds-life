import { create } from 'zustand';
import { scenes, getStartStep, getSceneStep, calculateEnding, getEndingById, Scene, SceneStep, Ending, Choice } from '@/data/scenes';
import { recordGame, initStats } from '@/services/stats';

// 导出 Choice 类型供其他模块使用
export type { Choice };

interface GameState {
  // 游戏状态
  gameId: string | null;
  currentSceneId: string | null;
  currentStepId: string | null;
  choices: { stepId: string; choice: string; isTimeout: boolean }[];
  isGameOver: boolean;
  currentEnding: Ending | null;
  timeRemaining: number;
  isTimeout: boolean;
  generatedStory: string | null;
  timeoutChoiceText: string | null; // 超时选择的选项文字 // LLM生成的故事

  // 方法
  startGame: (sceneId?: string) => void;
  submitChoice: (choiceId: string) => void;
  timeoutChoice: () => void;
  tick: () => void;
  resetGame: () => void;
  getCurrentStep: () => SceneStep | null;
  finishGame: (endingId: string) => void;
  setGeneratedStory: (story: string) => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  // 初始状态
  gameId: null,
  currentSceneId: null,
  currentStepId: null,
  choices: [],
  isGameOver: false,
  currentEnding: null,
  timeRemaining: 15,
  isTimeout: false,
  generatedStory: null,
  timeoutChoiceText: null,

  // 开始游戏
  startGame: async (sceneId) => {
    const id = sceneId || getRandomSceneId();
    const startStep = getStartStep(id);
    
    // 初始化统计（游戏启动时加载到内存）
    initStats();
    
    set({
      gameId: `game_${Date.now()}`,
      currentSceneId: id,
      currentStepId: startStep?.id || null,
      choices: [],
      isGameOver: false,
      currentEnding: null,
      timeRemaining: 15,
      isTimeout: false,
      generatedStory: null,
    });
  },

  // 提交选择
  submitChoice: (choiceId) => {
    const { currentSceneId, currentStepId, choices } = get();
    if (!currentSceneId || !currentStepId) return;

    const currentStep = getSceneStep(currentSceneId, currentStepId);
    if (!currentStep) return;

    const choice = currentStep.choices.find((c) => c.id === choiceId);
    if (!choice) return;

    const nextStepId = choice.nextStepId;
    const ending = nextStepId.startsWith('ending_') ? getEndingById(nextStepId, currentSceneId) : null;

    // 更新步骤并记录统计
    set({
      choices: [...choices, { stepId: currentStepId, choice: choiceId, isTimeout: false }],
      currentStepId: nextStepId,
      timeRemaining: 15,
      isTimeout: false,
      ...(ending ? { currentEnding: ending, isGameOver: true } : {}),
    });

    // 如果是结局，记录统计
    if (ending) {
      recordGame(currentSceneId, nextStepId);
    }
  },

  // 超时随机选择
  timeoutChoice: () => {
    const { currentSceneId, currentStepId, choices } = get();
    if (!currentSceneId || !currentStepId) return;

    const currentStep = getSceneStep(currentSceneId, currentStepId);
    if (!currentStep) return;

    const randomChoice = currentStep.choices[Math.floor(Math.random() * currentStep.choices.length)];
    const nextStepId = randomChoice.nextStepId;
    const ending = nextStepId.startsWith('ending_') ? getEndingById(nextStepId, currentSceneId) : null;

    set({
      choices: [...choices, { stepId: currentStepId, choice: randomChoice.id, isTimeout: true }],
      currentStepId: nextStepId,
      timeRemaining: 15,
      isTimeout: true,
      timeoutChoiceText: randomChoice.text, // 保存超时选择的选项文字
      ...(ending ? { currentEnding: ending, isGameOver: true } : {}),
    });

    // 如果是结局，记录统计
    if (ending) {
      recordGame(currentSceneId, nextStepId);
    }
  },

  // 倒计时
  tick: () => {
    const { timeRemaining, isGameOver } = get();
    if (isGameOver || timeRemaining <= 0) return;

    set({ timeRemaining: timeRemaining - 1 });

    if (timeRemaining <= 1) {
      get().timeoutChoice();
    }
  },

  // 重置游戏
  resetGame: () => {
    set({
      gameId: null,
      currentSceneId: null,
      currentStepId: null,
      choices: [],
      isGameOver: false,
      currentEnding: null,
      timeRemaining: 15,
      isTimeout: false,
      generatedStory: null,
      timeoutChoiceText: null,
    });
  },

  // 获取当前步骤
  getCurrentStep: () => {
    const { currentSceneId, currentStepId, currentEnding } = get();
    if (!currentSceneId || !currentStepId) return null;

    if (currentStepId.startsWith('ending_')) {
      if (currentEnding) {
        return {
          id: currentStepId,
          content: currentEnding.description,
          choices: [],
        };
      }
      const ending = getEndingById(currentStepId, currentSceneId);
      if (ending) {
        return {
          id: currentStepId,
          content: ending.description,
          choices: [],
        };
      }
    }

    return getSceneStep(currentSceneId, currentStepId);
  },

  // 设置生成的故事
  setGeneratedStory: (story: string) => {
    set({ generatedStory: story });
  },

  // 结束游戏
  finishGame: (endingId: string) => {
    const { currentSceneId, choices } = get();
    if (!currentSceneId) return;

    const ending = getEndingById(endingId, currentSceneId);
    if (ending) {
      // 异步记录完成的游戏
      recordGame(currentSceneId, endingId);
      
      set({ isGameOver: true, currentEnding: ending });
    }
  },
}));

// 辅助函数
function getRandomSceneId(): string {
  const keys = Object.keys(scenes);
  return keys[Math.floor(Math.random() * keys.length)];
}

// 调用LLM生成故事
async function generateStory(sceneId: string, choices: any[], lastChoice: any, ending: Ending) {
  const scene = scenes[sceneId];
  if (!scene) return;

  console.log('=== generateStory called ===');
  console.log('sceneId:', sceneId);
  console.log('choices count:', choices.length);
  console.log('lastChoice:', lastChoice);
  console.log('ending:', ending.name);

  // 打印每个选择
  choices.forEach((c, i) => {
    const step = getSceneStep(sceneId, c.stepId);
    const choice = step?.choices.find((x: any) => x.id === c.choice);
    console.log(`Choice ${i + 1}: step=${c.stepId}, choice=${c.choice}, text=${choice?.text || '?'}`);
  });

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
    perfect: { tone: '温暖感人、甜蜜幸福', focus: '突出happy ending的美好' },
    good: { tone: '温馨愉快、略带感慨', focus: '展现积极的结果' },
    normal: { tone: '平淡真实、略带自嘲', focus: '真实感强' },
    awkward: { tone: '尴尬搞笑、自嘲解围', focus: '突出尴尬场面' },
    bad: { tone: '无奈自嘲、苦中作乐', focus: '展现悲剧但不失幽默' },
  };

  const sceneCfg = sceneConfig[sceneId] || { name: scene.name, style: '普通' };
  const endingType = endingTypeConfig[ending.type] || { tone: '普通', focus: '正常叙事' };

  let prompt = `请为「${sceneCfg.name}」生成一个${endingType.tone}的短故事（约100字）。\n`;
  prompt += `风格要求：${sceneCfg.style}。故事${endingType.focus}。\n\n`;

  // 按故事线组织
  prompt += `【故事线】\n`;

  // 遍历所有选择，包括最后一个选择后的场景  
  // 按故事线组织 - 简化格式：场景描述 + 内心独白
  const storyTimeline: string[] = [];
  
  for (let i = 0; i < choices.length; i++) {
    const choiceRecord = choices[i];
    const step = getSceneStep(sceneId, choiceRecord.stepId);
    if (step) {
      const choice = step.choices.find((x: any) => x.id === choiceRecord.choice);
      if (choice) {
        // 场景描述 + 内心独白
        storyTimeline.push(`${step.content} → ${choice.resultText.replace(/你/g, '我')}`);
      }
    }
  }
  
  // 用简洁的格式展示
  prompt += `【我的经历】\n`;
  prompt += storyTimeline.join('\n');
  prompt += `\n\n结局：${ending.description}\n`;
  prompt += `主题：${ending.goldSentence}\n`;
  
  prompt += `\n【写作要求】\n`;
  prompt += `1. 用第一人称"我"讲述一个完整的故事（不是简单拼接上面的句子）\n`;
  prompt += `2. 把这些经历自然地融合成一个流畅的叙事，像在讲一件真实发生的事\n`;
  prompt += `3. 有起承转合，有情感变化，自然引向结局\n`;
  prompt += `4. 语言轻松幽默，像在和朋友聊天\n`;
  prompt += `5. 控制在100字左右\n`;

  console.log('=== GameStore LLM Story Generation ===');
  console.log('Scene:', sceneCfg.name, '| Ending:', ending.name);
  console.log('Prompt:', prompt);

  // 调用LLM API
  try {
    const response = await fetch('/api/generate-story', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    if (response.ok) {
      const data = await response.json();
      console.log('LLM Response:', data.story);
      if (data.story) {
        // 存储到 localStorage，供结果页使用
        if (typeof window !== 'undefined') {
          localStorage.setItem('30s_generated_story', data.story);
        }
      }
    }
  } catch (error) {
    console.error('生成故事失败:', error);
  }
}
