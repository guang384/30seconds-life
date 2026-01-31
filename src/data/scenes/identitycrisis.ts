import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'identitycrisis',
  name: '身份认同危机',
  description: '你突然不知道自己是谁了...',
  icon: '❓',
  color: '#6366F1',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['身份', '存在', '意义'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你35岁，有稳定的工作和收入。但有一天你突然问自己：这就是我想要的人生吗？我是谁？我为什么而活？你陷入了深深的迷茫。',
      choices: [
        { id: 'A', text: '探索', resultText: '你开始探索...', nextStepId: 'step2_explore' },
        { id: 'B', text: '逃避', resultText: '你选择逃避...', nextStepId: 'step2_avoid' },
        { id: 'C', text: '寻找', resultText: '你寻找答案...', nextStepId: 'step2_search' },
        { id: 'D', text: '接受', resultText: '你接受迷茫...', nextStepId: 'step2_accept' },
      ],
    },
    'step2_explore': {
      id: 'step2_explore',
      content: '你开始尝试新事物：学画画、旅行、读书...',
      choices: [
        { id: 'A', text: '发现', resultText: '你发现了热情...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '还是迷茫', resultText: '你还是很迷茫...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_avoid': {
      id: 'step2_avoid',
      content: '你用工作填满自己，不去想这个问题。',
      choices: [
        { id: 'A', text: '麻木', resultText: '你麻木了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '爆发', resultText: '问题又来了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_search': {
      id: 'step2_search',
      content: '你读哲学书、听播客、找人聊天，想找到答案。',
      choices: [
        { id: 'A', text: '找到', resultText: '你找到方向了...', nextStepId: 'ending_good' },
        { id: 'B', text: '更乱', resultText: '你更乱了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你对自己说：迷茫就迷茫吧，活在当下就好。',
      choices: [
        { id: 'A', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续', resultText: '你继续生活...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'identitycrisis',
    type: 'perfect',
    name: '找到自我',
    description: '你在探索中找到了真实的自己。',
    goldSentence: '自我是探索出来的。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'identitycrisis',
    type: 'good',
    name: '找到方向',
    description: '你找到了人生的方向。',
    goldSentence: '方向比速度重要。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'identitycrisis',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '过程就是答案。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'identitycrisis',
    type: 'awkward',
    name: '还在迷茫',
    description: '你还在迷茫中。',
    goldSentence: '迷茫是正常的。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'identitycrisis',
    type: 'bad',
    name: '深陷困境',
    description: '你陷入了存在危机。',
    goldSentence: '寻求专业帮助。',
    probability: 0.10,
  },
];
