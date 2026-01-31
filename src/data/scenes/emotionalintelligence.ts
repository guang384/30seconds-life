import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'emotionalintelligence',
  name: '情绪智力',
  description: '你想更好地管理自己和他人的情绪...',
  icon: '🎭',
  color: '#F59E0B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['情绪智力', 'EQ', '管理'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你发现自己不太会管理情绪。生气时会失控、难过时会影响别人、压力大时会迁怒他人。你决定提升情绪智力。',
      choices: [
        { id: 'A', text: '学习', resultText: '你开始学习...', nextStepId: 'step2_learn' },
        { id: 'B', text: '练习', resultText: '你开始练习...', nextStepId: 'step2_practice' },
        { id: 'C', text: '找人', resultText: '你找人指导...', nextStepId: 'step2_mentor' },
        { id: 'D', text: '观察', resultText: '你观察别人...', nextStepId: 'step2_observe' },
      ],
    },
    'step2_learn': {
      id: 'step2_learn',
      content: '你读了很多关于情绪智力的书。',
      choices: [
        { id: 'A', text: '掌握', resultText: '你掌握了...', nextStepId: 'ending_good' },
        { id: 'B', text: '混乱', resultText: '你更混乱了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_practice': {
      id: 'step2_practice',
      content: '你开始练习：生气时先暂停3秒。',
      choices: [
        { id: 'A', text: '有效', resultText: '有效...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '失败', resultText: '失败了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_mentor': {
      id: 'step2_mentor',
      content: '你找一个情绪管理很好的朋友请教。',
      choices: [
        { id: 'A', text: '学习', resultText: '你学习了...', nextStepId: 'ending_good' },
        { id: 'B', text: '一般', resultText: '你感觉一般...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_observe': {
      id: 'step2_observe',
      content: '你观察那些情绪稳定的人是怎么做的。',
      choices: [
        { id: 'A', text: '学到', resultText: '你学到了...', nextStepId: 'ending_good' },
        { id: 'B', text: '模仿', resultText: '你开始模仿...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'emotionalintelligence',
    type: 'perfect',
    name: '情绪大师',
    description: '你成为了情绪管理的高手。',
    goldSentence: '情绪是工具。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'emotionalintelligence',
    type: 'good',
    name: '显著提升',
    description: '你的情绪智力显著提升了。',
    goldSentence: '学习是成长。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'emotionalintelligence',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'emotionalintelligence',
    type: 'awkward',
    name: '知易行难',
    description: '你知道但做不到。',
    goldSentence: '知行合一难。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'emotionalintelligence',
    type: 'bad',
    name: '没有变化',
    description: '你的情绪管理没有改善。',
    goldSentence: '坚持才有效果。',
    probability: 0.10,
  },
];
