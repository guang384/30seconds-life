import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'decisionfatigue',
  name: '决策疲劳',
  description: '你今天做了太多选择，现在什么都不想想了...',
  icon: '🤯',
  color: '#F97316',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['决策', '疲劳', '自控'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '今天你做了很多决定：早上穿什么、吃什么早餐、开会时怎么说、午餐选哪家...现在傍晚，你发现自己连晚餐吃什么都不想选了。',
      choices: [
        { id: 'A', text: '随机', resultText: '你决定随机选择...', nextStepId: 'step2_random' },
        { id: 'B', text: '惯例', resultText: '你用惯例解决...', nextStepId: 'step2_routine' },
        { id: 'C', text: '找人', resultText: '你让朋友决定...', nextStepId: 'step2_delegate' },
        { id: 'D', text: '休息', resultText: '你决定不选了...', nextStepId: 'step2_rest' },
      ],
    },
    'step2_random': {
      id: 'step2_random',
      content: '你闭上眼睛随便选了一家。竟然还不错。',
      choices: [
        { id: 'A', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_good' },
        { id: 'B', text: '后悔', resultText: '你有点后悔...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_routine': {
      id: 'step2_routine',
      content: '你决定吃经常吃的那家。不需要思考。',
      choices: [
        { id: 'A', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '无聊', resultText: '你感觉很无聊...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_delegate': {
      id: 'step2_delegate',
      content: '你让朋友帮你选。朋友说："随便吃点不就好了。"',
      choices: [
        { id: 'A', text: '依赖', resultText: '你依赖朋友...', nextStepId: 'ending_good' },
        { id: 'B', text: '无奈', resultText: '你很无奈...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_rest': {
      id: 'step2_rest',
      content: '你决定不选了，饿着吧。',
      choices: [
        { id: 'A', text: '健康', resultText: '这样不好...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '省事', resultText: '省事了...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'decisionfatigue',
    type: 'perfect',
    name: '学会简化',
    description: '你学会了用惯例简化决策。',
    goldSentence: '少即是多。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'decisionfatigue',
    type: 'good',
    name: '有效策略',
    description: '你找到了应对决策疲劳的策略。',
    goldSentence: '策略比努力重要。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'decisionfatigue',
    type: 'normal',
    name: '尽力了',
    description: '你做了选择。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'decisionfatigue',
    type: 'awkward',
    name: '有代价',
    description: '你的选择有代价。',
    goldSentence: '要照顾好自己。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'decisionfatigue',
    type: 'bad',
    name: '影响生活',
    description: '决策疲劳影响了你的生活。',
    goldSentence: '要学会放手。',
    probability: 0.10,
  },
];
