import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'aginganxiety',
  name: '衰老焦虑',
  description: '你发现脸上有皱纹了，开始恐慌...',
  icon: '🧓',
  color: '#8B5CF6',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['衰老', '年龄', '焦虑'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你30岁，照镜子时发现眼角有细纹了。你突然恐慌：我是不是老了？同龄人都结婚了，有孩子了，我还什么都没有。',
      choices: [
        { id: 'A', text: '保养', resultText: '你开始疯狂保养...', nextStepId: 'step2_care' },
        { id: 'B', text: '焦虑', resultText: '你很焦虑...', nextStepId: 'step2_anxious' },
        { id: 'C', text: '接受', resultText: '你接受衰老...', nextStepId: 'step2_accept' },
        { id: 'D', text: '比较', resultText: '你不再比较...', nextStepId: 'step2_stopcompare' },
      ],
    },
    'step2_care': {
      id: 'step2_care',
      content: '你买了很多护肤品，每天花1小时护肤。',
      choices: [
        { id: 'A', text: '有效', resultText: '你感觉有效...', nextStepId: 'ending_normal' },
        { id: 'B', text: '累', resultText: '你很累...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_anxious': {
      id: 'step2_anxious',
      content: '你越来越焦虑，每天照镜子很多次。',
      choices: [
        { id: 'A', text: '严重', resultText: '越来越严重...', nextStepId: 'ending_bad' },
        { id: 'B', text: '调整', resultText: '你决定调整...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你对自己说：每个人都会老，这是自然规律。',
      choices: [
        { id: 'A', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是在意', resultText: '你还是很在意...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_stopcompare': {
      id: 'step2_stopcompare',
      content: '你停止和年轻人比较，开始欣赏自己的成熟。',
      choices: [
        { id: 'A', text: '自信', resultText: '你自信了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '一般', resultText: '你感觉一般...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'aginganxiety',
    type: 'perfect',
    name: '自我接纳',
    description: '你学会了接纳衰老，自信地面对年龄。',
    goldSentence: '年龄是财富。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'aginganxiety',
    type: 'good',
    name: '调整心态',
    description: '你学会了调整对年龄的心态。',
    goldSentence: '心态决定状态。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'aginganxiety',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'aginganxiety',
    type: 'awkward',
    name: '过度关注',
    description: '你过度关注衰老了。',
    goldSentence: '别被年龄绑架。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'aginganxiety',
    type: 'bad',
    name: '恶性循环',
    description: '衰老焦虑越来越严重。',
    goldSentence: '别让年龄定义你。',
    probability: 0.10,
  },
];
