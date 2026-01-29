import { create } from 'zustand';
import { scenes, getStartStep, getSceneStep, calculateEnding, getEndingById, Scene, SceneStep, Ending } from '@/data/scenes';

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
  startGame: (sceneId) => {
    const id = sceneId || getRandomSceneId();
    const startStep = getStartStep(id);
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
    
    // 如果是结局，生成故事
    if (ending) {
      generateStory(currentSceneId, choices, choice, ending);
    }
    
    // 更新步骤
    set({
      choices: [...choices, { stepId: currentStepId, choice: choiceId, isTimeout: false }],
      currentStepId: nextStepId,
      timeRemaining: 15,
      isTimeout: false,
      ...(ending ? { currentEnding: ending, isGameOver: true } : {}),
    });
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
    
    // 如果是结局，生成故事
    if (ending) {
      generateStory(currentSceneId, choices, randomChoice, ending);
    }
    
    set({
      choices: [...choices, { stepId: currentStepId, choice: randomChoice.id, isTimeout: true }],
      currentStepId: nextStepId,
      timeRemaining: 15,
      isTimeout: true,
      timeoutChoiceText: randomChoice.text, // 保存超时选择的选项文字
      ...(ending ? { currentEnding: ending, isGameOver: true } : {}),
    });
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
  
  // 构建prompt
  const sceneNames: Record<string, string> = {
    elevator: '电梯惊魂',
    blind_date: '相亲翻车',
    first_version: '用回第一版',
  };
  
  let prompt = `请根据以下信息，用100字以内生成一个幽默又有点感人的小故事：\n\n`;
  prompt += `场景：${sceneNames[sceneId] || scene.name}\n`;
  prompt += `用户的选择：\n`;
  
  choices.forEach((c) => {
    const step = getSceneStep(sceneId, c.stepId);
    if (step) {
      const choice = step.choices.find((x: any) => x.id === c.choice);
      if (choice) {
        prompt += `- ${choice.text}（内心：${choice.resultText.replace(/你/g, '我')}）\n`;
      }
    }
  });
  
  prompt += `\n结局：${ending.name}\n`;
  prompt += `金句：${ending.goldSentence}\n`;
  prompt += `\n请用第一人称"我"讲述这个故事，语言要轻松幽默，最后一句话要用金句收尾。不要太长，控制在100字以内。`;
  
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
