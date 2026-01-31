import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'seasonalaffection',
  name: '季节性情绪',
  description: '一到冬天，你就变得很消沉...',
  icon: '❄️',
  color: '#3B82F6',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['季节', '情绪', '冬季抑郁'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '一到冬天，你就变得很没精神。不想起床、不想出门、什么都不想做。你知道这不是懒，但控制不住。',
      choices: [
        { id: 'A', text: '硬撑', resultText: '你选择硬撑...', nextStepId: 'step2_push' },
        { id: 'B', text: '晒太阳', resultText: '你多晒太阳...', nextStepId: 'step2_sun' },
        { id: 'C', text: '就医', resultText: '你去看医生...', nextStepId: 'step2_doctor' },
        { id: 'D', text: '接受', resultText: '你接受季节影响...', nextStepId: 'step2_accept' },
      ],
    },
    'step2_push': {
      id: 'step2_push',
      content: '你硬撑着。工作效率很低。',
      choices: [
        { id: 'A', text: '崩溃', resultText: '你崩溃了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '熬过', resultText: '你熬过了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_sun': {
      id: 'step2_sun',
      content: '你每天晒太阳30分钟，感觉好多了。',
      choices: [
        { id: 'A', text: '有效', resultText: '有效...', nextStepId: 'ending_good' },
        { id: 'B', text: '一般', resultText: '一般...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_doctor': {
      id: 'step2_doctor',
      content: '医生说是季节性情感障碍，建议光照治疗。',
      choices: [
        { id: 'A', text: '治疗', resultText: '你治疗了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '犹豫', resultText: '你很犹豫...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你对自己说：冬天就是这样，我会熬过去的。',
      choices: [
        { id: 'A', text: '平静', resultText: '你平静了...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续', resultText: '你继续生活...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'seasonalaffection',
    type: 'perfect',
    name: '有效治疗',
    description: '你通过光照治疗缓解了季节性情绪。',
    goldSentence: '光照带来希望。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'seasonalaffection',
    type: 'good',
    name: '自我调节',
    description: '你学会了自我调节季节性情绪。',
    goldSentence: '调节是能力。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'seasonalaffection',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'seasonalaffection',
    type: 'awkward',
    name: '影响生活',
    description: '季节性情绪影响了你的生活。',
    goldSentence: '季节会过去的。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'seasonalaffection',
    type: 'bad',
    name: '越来越重',
    description: '季节性情绪越来越严重。',
    goldSentence: '寻求专业帮助。',
    probability: 0.10,
  },
];
