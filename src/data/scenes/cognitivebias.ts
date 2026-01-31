import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'cognitivebias',
  name: '认知偏差',
  description: '你发现自己看问题可能有偏差...',
  icon: '🧠',
  color: '#8B5CF6',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['认知', '偏差', '思维'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你读了一本关于认知偏差的书，突然意识到：自己平时可能有很多认知偏差。比如觉得坏事更容易发生、觉得别人和自己一样想等。',
      choices: [
        { id: 'A', text: '反思', resultText: '你开始反思...', nextStepId: 'step2_reflect' },
        { id: 'B', text: '应用', resultText: '你应用到生活...', nextStepId: 'step2_apply' },
        { id: 'C', text: '分享', resultText: '你分享给朋友...', nextStepId: 'step2_share' },
        { id: 'D', text: '学习', resultText: '你继续学习...', nextStepId: 'step2_learn' },
      ],
    },
    'step2_reflect': {
      id: 'step2_reflect',
      content: '你开始回想过去的决定，看看有没有偏差。',
      choices: [
        { id: 'A', text: '发现', resultText: '你发现了...', nextStepId: 'ending_good' },
        { id: 'B', text: '一般', resultText: '你感觉一般...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_apply': {
      id: 'step2_apply',
      content: '你开始用书上学到的技巧做决策。',
      choices: [
        { id: 'A', text: '有效', resultText: '有效...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '困难', resultText: '很困难...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_share': {
      id: 'step2_share',
      content: '你分享给朋友。朋友说："你想太多了。"',
      choices: [
        { id: 'A', text: '无奈', resultText: '你很无奈...', nextStepId: 'ending_normal' },
        { id: 'B', text: '坚持', resultText: '你坚持学习...', nextStepId: 'ending_good' },
      ],
    },
    'step2_learn': {
      id: 'step2_learn',
      content: '你继续读更多关于思维的书。',
      choices: [
        { id: 'A', text: '成长', resultText: '你成长了...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续', resultText: '你继续学习...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'cognitivebias',
    type: 'perfect',
    name: '思维升级',
    description: '你通过学习认知偏差提升了思维能力。',
    goldSentence: '思维决定命运。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'cognitivebias',
    type: 'good',
    name: '自我觉察',
    description: '你开始有自我觉察能力。',
    goldSentence: '觉察是改变的开始。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'cognitivebias',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'cognitivebias',
    type: 'awkward',
    name: '过度分析',
    description: '你可能过度分析问题了。',
    goldSentence: '适度即可。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'cognitivebias',
    type: 'bad',
    name: '认知负担',
    description: '认知偏差知识让你更焦虑。',
    goldSentence: '知识要活用。',
    probability: 0.10,
  },
];
