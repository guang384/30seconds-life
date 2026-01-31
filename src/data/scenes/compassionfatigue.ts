import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'compassionfatigue',
  name: '共情疲劳',
  description: '你听得太多别人的痛苦了，很累...',
  icon: '🤦',
  color: '#6B7280',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['共情', '疲劳', '助人'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你是心理咨询师或社工，每天听很多来访者的痛苦故事。今天你已经很累了，但还有人来找你倾诉。你发现自己开始不耐烦了。',
      choices: [
        { id: 'A', text: '倾听', resultText: '你继续倾听...', nextStepId: 'step2_listen' },
        { id: 'B', text: '拒绝', resultText: '你委婉拒绝了...', nextStepId: 'step2_refuse' },
        { id: 'C', text: '休息', resultText: '你决定休息...', nextStepId: 'step2_rest' },
        { id: 'D', text: '调整', resultText: '你调整心态...', nextStepId: 'step2_adjust' },
      ],
    },
    'step2_listen': {
      id: 'step2_listen',
      content: '你继续听。但结束后你感觉很疲惫。',
      choices: [
        { id: 'A', text: '消耗', resultText: '你被消耗了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '值得', resultText: '你觉得值得...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_refuse': {
      id: 'step2_refuse',
      content: '你说："今天太晚了，明天再说吧。"',
      choices: [
        { id: 'A', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_good' },
        { id: 'B', text: '内疚', resultText: '你很内疚...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_rest': {
      id: 'step2_rest',
      content: '你给自己放了半天假，做一些让自己开心的事。',
      choices: [
        { id: 'A', text: '恢复', resultText: '你恢复了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '还是累', resultText: '你还是很累...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_adjust': {
      id: 'step2_adjust',
      content: '你深呼吸，提醒自己：照顾好自己才能帮助别人。',
      choices: [
        { id: 'A', text: '平静', resultText: '你平静了...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续', resultText: '你继续工作...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'compassionfatigue',
    type: 'perfect',
    name: '学会自爱',
    description: '你学会了在助人的同时照顾自己。',
    goldSentence: '自爱是助人的前提。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'compassionfatigue',
    type: 'good',
    name: '设立边界',
    description: '你学会了设立边界。',
    goldSentence: '边界是保护。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'compassionfatigue',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'compassionfatigue',
    type: 'awkward',
    name: '有内疚',
    description: '你有内疚感。',
    goldSentence: '内疚是正常的。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'compassionfatigue',
    type: 'bad',
    name: '耗竭',
    description: '你出现了共情耗竭。',
    goldSentence: '休息是必要的。',
    probability: 0.10,
  },
];
