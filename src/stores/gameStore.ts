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
  for (let i = 0; i < choices.length; i++) {
    const choiceRecord = choices[i];
    const step = getSceneStep(sceneId, choiceRecord.stepId);
    if (step) {
      const choice = step.choices.find((x: any) => x.id === choiceRecord.choice);
      if (choice) {
        // 当前场景
        prompt += `${step.content}\n`;
        // 选项 + 内心描述
        prompt += `选项${choice.id}：${choice.text}\n`;
        prompt += `内心：${choice.resultText.replace(/你/g, '我')}\n\n`;
        
        // 如果不是最后一个选择，显示下一个场景
        if (i < choices.length - 1 && choice.nextStepId && !choice.nextStepId.startsWith('ending_')) {
          const nextStep = getSceneStep(sceneId, choice.nextStepId);
          if (nextStep) {
            prompt += `↓\n`;
            prompt += `下一场景：${nextStep.content}\n\n`;
          }
        }
      }
    }
  }
  
  prompt += `【核心金句】${ending.goldSentence}\n`;
  prompt += `\n【写作要求】\n`;
  prompt += `1. 用第一人称"我"讲述\n`;
  prompt += `2. 把上面的片段串联成一个自然的完整故事\n`;
  prompt += `3. 故事主旨暗合金句，不需要在结尾重复金句\n`;
  prompt += `4. 语言轻松幽默，有起承转合\n`;
  prompt += `5. 控制在100字左右，不要太长\n`;
  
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
