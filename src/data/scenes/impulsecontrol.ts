import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'impulsecontrol',
  name: '冲动控制',
  description: '你总是事后后悔，但当时就是忍不住...',
  icon: '💥',
  color: '#EF4444',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['冲动', '控制', '后悔'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你又冲动了。买了很多不需要的东西，说了不该说的话，发了不该发的朋友圈。事后很后悔，但下次还是一样。',
      choices: [
        { id: 'A', text: '后悔', resultText: '你很后悔...', nextStepId: 'step2_regret' },
        { id: 'B', text: '补救', resultText: '你试图补救...', nextStepId: 'step2_fix' },
        { id: 'C', text: '改变', resultText: '你决定改变...', nextStepId: 'step2_change' },
        { id: 'D', text: '接受', resultText: '你接受自己...', nextStepId: 'step2_accept' },
      ],
    },
    'step2_regret': {
      id: 'step2_regret',
      content: '你很后悔，但除了后悔什么也没做。',
      choices: [
        { id: 'A', text: '循环', resultText: '恶性循环...', nextStepId: 'ending_bad' },
        { id: 'B', text: '决心', resultText: '你决心改变...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_fix': {
      id: 'step2_fix',
      content: '你撤回消息、退货、删除。但已经造成了影响。',
      choices: [
        { id: 'A', text: '弥补', resultText: '你弥补了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '尴尬', resultText: '你很尴尬...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_change': {
      id: 'step2_change',
      content: '你开始练习"暂停10秒"：冲动来时，先等10秒再行动。',
      choices: [
        { id: 'A', text: '有效', resultText: '有效...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '困难', resultText: '很困难...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你对自己说：我有冲动的一面，但这不是全部的我。',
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
    sceneId: 'impulsecontrol',
    type: 'perfect',
    name: '学会暂停',
    description: '你学会了用暂停控制冲动。',
    goldSentence: '暂停是智慧。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'impulsecontrol',
    type: 'good',
    name: '自我接纳',
    description: '你学会了接纳自己。',
    goldSentence: '接纳是改变的前提。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'impulsecontrol',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'impulsecontrol',
    type: 'awkward',
    name: '有后果',
    description: '冲动有后果。',
    goldSentence: '三思而后行。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'impulsecontrol',
    type: 'bad',
    name: '恶性循环',
    description: '冲动行为越来越严重。',
    goldSentence: '控制是力量。',
    probability: 0.10,
  },
];
