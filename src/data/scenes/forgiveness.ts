import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'forgiveness',
  name: '宽恕',
  description: '有人伤害了你，你一直在记恨...',
  icon: '🕊️',
  color: '#3B82F6',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['宽恕', '放下', '怨恨'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '有人曾经深深伤害过你。几年过去了，你还是无法释怀。每次想起，还是会很生气。你知道这样不好，但就是放不下。',
      choices: [
        { id: 'A', text: '记恨', resultText: '你继续记恨...', nextStepId: 'step2_grudge' },
        { id: 'B', text: '忘记', resultText: '你假装忘记...', nextStepId: 'step2_forget' },
        { id: 'C', text: '沟通', resultText: '你找对方沟通...', nextStepId: 'step2_talk' },
        { id: 'D', text: '宽恕', resultText: '你尝试宽恕...', nextStepId: 'step2_forgive' },
      ],
    },
    'step2_grudge': {
      id: 'step2_grudge',
      content: '你继续记恨。每次想到都很痛苦。',
      choices: [
        { id: 'A', text: '痛苦', resultText: '你很痛苦...', nextStepId: 'ending_bad' },
        { id: 'B', text: '麻木', resultText: '你麻木了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_forget': {
      id: 'step2_forget',
      content: '你假装忘记。但心里还是在意。',
      choices: [
        { id: 'A', text: '压抑', resultText: '你压抑着...', nextStepId: 'ending_normal' },
        { id: 'B', text: '爆发', resultText: '你爆发了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '你找对方说出心里话。对方道歉了。',
      choices: [
        { id: 'A', text: '释然', resultText: '你释然了...', nextStepId: 'ending_good' },
        { id: 'B', text: '不接受', resultText: '你不接受...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_forgive': {
      id: 'step2_forgive',
      content: '你对自己说：我宽恕你，不是为了你，是为了我自己。',
      choices: [
        { id: 'A', text: '自由', resultText: '你自由了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '困难', resultText: '很困难...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'forgiveness',
    type: 'perfect',
    name: '真正放下',
    description: '你通过宽恕获得了自由。',
    goldSentence: '宽恕是解放自己。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'forgiveness',
    type: 'good',
    name: '获得和解',
    description: '你通过沟通获得了和解。',
    goldSentence: '沟通带来理解。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'forgiveness',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'forgiveness',
    type: 'awkward',
    name: '无法释怀',
    description: '你还是无法释怀。',
    goldSentence: '时间会治愈。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'forgiveness',
    type: 'bad',
    name: '深陷怨恨',
    description: '你深陷怨恨无法自拔。',
    goldSentence: '怨恨伤害的是自己。',
    probability: 0.10,
  },
];
