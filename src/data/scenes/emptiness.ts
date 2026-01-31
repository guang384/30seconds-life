import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'emptiness',
  name: '空虚感',
  description: '你什么都有了，但就是感觉心里空空的...',
  icon: '🕳️',
  color: '#64748B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['空虚', '意义', '物质'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你有房有车有存款，该有的都有了。但每天醒来，你都觉得心里空空的。好像缺了点什么，但又说不清是什么。',
      choices: [
        { id: 'A', text: '购物', resultText: '你买了更多东西...', nextStepId: 'step2_shop' },
        { id: 'B', text: '寻找', resultText: '你开始寻找意义...', nextStepId: 'step2_search' },
        { id: 'C', text: '帮助', resultText: '你去做义工...', nextStepId: 'step2_help' },
        { id: 'D', text: '接受', resultText: '你接受这种感觉...', nextStepId: 'step2_accept' },
      ],
    },
    'step2_shop': {
      id: 'step2_shop',
      content: '你买了很多东西。收到快递时开心了一下，然后又是空虚。',
      choices: [
        { id: 'A', text: '循环', resultText: '恶性循环...', nextStepId: 'ending_bad' },
        { id: 'B', text: '醒悟', resultText: '你醒悟了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_search': {
      id: 'step2_search',
      content: '你开始读心理学、哲学，想找到答案。',
      choices: [
        { id: 'A', text: '找到', resultText: '你找到了意义...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '还在找', resultText: '你还在找...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_help': {
      id: 'step2_help',
      content: '你去做义工帮助别人。看到别人的笑容，你突然感觉好一点了。',
      choices: [
        { id: 'A', text: '找到', resultText: '你找到了...', nextStepId: 'ending_good' },
        { id: 'B', text: '一般', resultText: '你感觉一般...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你对自己说：空虚就空虚吧，这就是人生的一部分。',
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
    sceneId: 'emptiness',
    type: 'perfect',
    name: '找到意义',
    description: '你在探索中找到了人生的意义。',
    goldSentence: '意义来自给予。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'emptiness',
    type: 'good',
    name: '找到方向',
    description: '你找到了填满空虚的方式。',
    goldSentence: '给予带来满足。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'emptiness',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '过程就是答案。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'emptiness',
    type: 'awkward',
    name: '还在空虚',
    description: '你还在和空虚感作斗争。',
    goldSentence: '斗争是长期的。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'emptiness',
    type: 'bad',
    name: '恶性循环',
    description: '你陷入用物质填补空虚的循环。',
    goldSentence: '物质填补不了精神。',
    probability: 0.10,
  },
];
