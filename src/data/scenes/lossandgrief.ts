import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'lossandgrief',
  name: '丧失与哀悼',
  description: '你失去了一位很重要的人...',
  icon: '🕯️',
  color: '#374151',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['丧失', '哀悼', '悲伤'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你失去了一位很重要的人。已经过去一个月了，但你还是很难过。每天都会想起他，有时会突然想哭。',
      choices: [
        { id: 'A', text: '压抑', resultText: '你选择压抑情绪...', nextStepId: 'step2_suppress' },
        { id: 'B', text: '倾诉', resultText: '你找朋友倾诉...', nextStepId: 'step2_talk' },
        { id: 'C', text: '纪念', resultText: '你用某种方式纪念...', nextStepId: 'step2_memorial' },
        { id: 'D', text: '接受', resultText: '你接受悲伤...', nextStepId: 'step2_accept' },
      ],
    },
    'step2_suppress': {
      id: 'step2_suppress',
      content: '你告诉自己：要坚强，不能哭。但情绪总是突然涌上来。',
      choices: [
        { id: 'A', text: '爆发', resultText: '你爆发了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '内伤', resultText: '你内伤了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '朋友陪你聊天，听你讲述和他的回忆。',
      choices: [
        { id: 'A', text: '释放', resultText: '你释放了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是难过', resultText: '你还是很难过...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_memorial': {
      id: 'step2_memorial',
      content: '你写了一些文字纪念他，或者去他喜欢的地方。',
      choices: [
        { id: 'A', text: '平静', resultText: '你平静了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '更想', resultText: '你更想他了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你对自己说：悲伤是正常的，我允许自己难过。',
      choices: [
        { id: 'A', text: '接纳', resultText: '你接纳了...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续', resultText: '你继续生活...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'lossandgrief',
    type: 'perfect',
    name: '好好告别',
    description: '你通过纪念完成了和过去的告别。',
    goldSentence: '告别不是遗忘。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'lossandgrief',
    type: 'good',
    name: '获得支持',
    description: '你获得了朋友的支持。',
    goldSentence: '朋友是良药。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'lossandgrief',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '时间会治愈。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'lossandgrief',
    type: 'awkward',
    name: '压抑悲伤',
    description: '你在压抑悲伤。',
    goldSentence: '悲伤需要表达。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'lossandgrief',
    type: 'bad',
    name: '深陷悲伤',
    description: '你无法走出悲伤。',
    goldSentence: '寻求专业帮助。',
    probability: 0.10,
  },
];
