import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'alexithymia',
  name: '述情障碍',
  description: '你心里有感觉，但说不出来...',
  icon: '🗣️',
  color: '#3B82F6',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['述情', '表达', '情感'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你心里很难过，但别人问你怎么了，你说"没事"。你确实不知道该怎么表达自己的情绪。心里像堵着一团东西，但说不出来。',
      choices: [
        { id: 'A', text: '忍着', resultText: '你选择忍着...', nextStepId: 'step2_endure' },
        { id: 'B', text: '尝试', resultText: '你尝试描述...', nextStepId: 'step2_try' },
        { id: 'C', text: '写作', resultText: '你用写作表达...', nextStepId: 'step2_write' },
        { id: 'D', text: '求助', resultText: '你寻求专业帮助...', nextStepId: 'step2_help' },
      ],
    },
    'step2_endure': {
      id: 'step2_endure',
      content: '你忍着不说。情绪越来越堵。',
      choices: [
        { id: 'A', text: '内伤', resultText: '你内伤了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '爆发', resultText: '你爆发了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_try': {
      id: 'step2_try',
      content: '你尝试说："我心里不舒服，但不知道怎么说。"',
      choices: [
        { id: 'A', text: '被理解', resultText: '对方理解了...', nextStepId: 'ending_good' },
        { id: 'B', text: '失败', resultText: '失败了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_write': {
      id: 'step2_write',
      content: '你把感受写下来。写着写着，你好像更了解自己了。',
      choices: [
        { id: 'A', text: '发现', resultText: '你发现了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '一般', resultText: '你感觉一般...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_help': {
      id: 'step2_help',
      content: '心理咨询师教你识别和表达情绪。',
      choices: [
        { id: 'A', text: '学习', resultText: '你学习了...', nextStepId: 'ending_good' },
        { id: 'B', text: '困难', resultText: '很困难...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'alexithymia',
    type: 'perfect',
    name: '学会表达',
    description: '你学会了用写作表达情感。',
    goldSentence: '写下来就是说出来。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'alexithymia',
    type: 'good',
    name: '开始表达',
    description: '你开始尝试表达情绪。',
    goldSentence: '尝试就是进步。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'alexithymia',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'alexithymia',
    type: 'awkward',
    name: '难以表达',
    description: '你还是很难以表达。',
    goldSentence: '慢慢来。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'alexithymia',
    type: 'bad',
    name: '情绪积压',
    description: '你的情绪越积越多。',
    goldSentence: '表达是释放。',
    probability: 0.10,
  },
];
