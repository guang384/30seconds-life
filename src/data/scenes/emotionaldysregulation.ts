import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'emotionaldysregulation',
  name: '情绪失调',
  description: '你的情绪像过山车，一下高一下低...',
  icon: '🎢',
  color: '#EC4899',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['情绪', '失调', '管理'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你的情绪很不稳定。上一秒还很高兴，下一秒就很低落。别人说你"喜怒无常"，你也很苦恼。',
      choices: [
        { id: 'A', text: '压抑', resultText: '你选择压抑情绪...', nextStepId: 'step2_suppress' },
        { id: 'B', text: '发泄', resultText: '你选择发泄情绪...', nextStepId: 'step2_vent' },
        { id: 'C', text: '学习', resultText: '你学习情绪管理...', nextStepId: 'step2_learn' },
        { id: 'D', text: '就医', resultText: '你去看医生...', nextStepId: 'step2_doctor' },
      ],
    },
    'step2_suppress': {
      id: 'step2_suppress',
      content: '你压抑情绪。但迟早会爆发。',
      choices: [
        { id: 'A', text: '爆发', resultText: '你爆发了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '内伤', resultText: '你内伤了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_vent': {
      id: 'step2_vent',
      content: '你发泄情绪。身边的人被你吓到了。',
      choices: [
        { id: 'A', text: '后悔', resultText: '你很后悔...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_learn': {
      id: 'step2_learn',
      content: '你学习情绪管理技巧：深呼吸、暂停、反思。',
      choices: [
        { id: 'A', text: '进步', resultText: '你有进步了...', nextStepId: 'ending_good' },
        { id: 'B', text: '困难', resultText: '很困难...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_doctor': {
      id: 'step2_doctor',
      content: '医生说你可能有情绪失调，建议药物治疗和心理治疗。',
      choices: [
        { id: 'A', text: '接受', resultText: '你接受了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '犹豫', resultText: '你很犹豫...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'emotionaldysregulation',
    type: 'perfect',
    name: '专业帮助',
    description: '你通过专业帮助学会了调节情绪。',
    goldSentence: '专业带来改变。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'emotionaldysregulation',
    type: 'good',
    name: '学会管理',
    description: '你学会了情绪管理技巧。',
    goldSentence: '管理是种能力。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'emotionaldysregulation',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'emotionaldysregulation',
    type: 'awkward',
    name: '影响关系',
    description: '你的情绪影响了身边人。',
    goldSentence: '情绪要控制。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'emotionaldysregulation',
    type: 'bad',
    name: '失控',
    description: '你的情绪完全失控。',
    goldSentence: '寻求专业帮助。',
    probability: 0.10,
  },
];
