import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'moralconflict',
  name: '道德困境',
  description: '你面临一个选择，但无论选哪个都不对...',
  icon: '⚖️',
  color: '#6366F1',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['道德', '困境', '选择'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你发现好朋友在工作中犯了错，如果你举报，他会被开除；如果你隐瞒，你是帮凶。你很纠结。',
      choices: [
        { id: 'A', text: '举报', resultText: '你选择了举报...', nextStepId: 'step2_report' },
        { id: 'B', text: '隐瞒', resultText: '你选择了隐瞒...', nextStepId: 'step2_hide' },
        { id: 'C', text: '沟通', resultText: '你找他沟通...', nextStepId: 'step2_talk' },
        { id: 'D', text: '逃避', resultText: '你选择逃避...', nextStepId: 'step2_avoid' },
      ],
    },
    'step2_report': {
      id: 'step2_report',
      content: '你举报了。朋友被开除，他很恨你。',
      choices: [
        { id: 'A', text: '心安', resultText: '你心安了...', nextStepId: 'ending_good' },
        { id: 'B', text: '内疚', resultText: '你很内疚...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_hide': {
      id: 'step2_hide',
      content: '你隐瞒了。但心里一直不安。',
      choices: [
        { id: 'A', text: '内疚', resultText: '你很内疚...', nextStepId: 'ending_normal' },
        { id: 'B', text: '接受', resultText: '你接受了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '你找他谈。他主动去认错了。',
      choices: [
        { id: 'A', text: '解决', resultText: '解决了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '还是被开', resultText: '他被开了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_avoid': {
      id: 'step2_avoid',
      content: '你假装不知道。但问题迟早会爆发。',
      choices: [
        { id: 'A', text: '爆发', resultText: '问题爆发了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '拖一天', resultText: '你拖一天是一天...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'moralconflict',
    type: 'perfect',
    name: '智慧解决',
    description: '你用智慧化解了道德困境。',
    goldSentence: '沟通是桥梁。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'moralconflict',
    type: 'good',
    name: '问心无愧',
    description: '你选择了正确的事，虽然艰难。',
    goldSentence: '正直是财富。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'moralconflict',
    type: 'normal',
    name: '尽力了',
    description: '你做了选择。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'moralconflict',
    type: 'awkward',
    name: '有代价',
    description: '你的选择有代价。',
    goldSentence: '选择都有代价。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'moralconflict',
    type: 'bad',
    name: '后果严重',
    description: '你的逃避导致了严重后果。',
    goldSentence: '逃避不是办法。',
    probability: 0.10,
  },
];
