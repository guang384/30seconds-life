import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'bathroom',
  name: '厕所遇领导',
  description: '你在公司厕所遇见了领导，场面很尴尬...',
  icon: '🚽',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['厕所', '领导', '尴尬'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你正在公司厕所"解决人生大事"，突然门被推开——领导进来了。你们四目相对，空气凝固。你正在用的那个位置，没有门。',
      choices: [
        { id: 'A', text: '打招呼', resultText: '你硬着头皮打招呼...', nextStepId: 'step2_greet' },
        { id: 'B', text: '低头', resultText: '你低头假装没看到...', nextStepId: 'step2_bow' },
        { id: 'C', text: '假装打电话', resultText: '你掏出手机...', nextStepId: 'step2_call' },
        { id: 'D', text: '整理', resultText: '你快速整理...', nextStepId: 'step2_fix' },
      ],
    },
    'step2_greet': {
      id: 'step2_greet',
      content: '"王总好..."你说完，领导点点头。你们沉默地各自解决。',
      choices: [
        { id: 'A', text: '快速', resultText: '你快速解决了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '尴尬', resultText: '你很尴尬...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_bow': {
      id: 'step2_bow',
      content: '你低头看手机，假装在发消息。领导也沉默地解决了。',
      choices: [
        { id: 'A', text: '继续', resultText: '你继续...', nextStepId: 'ending_normal' },
        { id: 'B', text: '逃', resultText: '你没擦干净就跑了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_call': {
      id: 'step2_call',
      content: '"喂？哦，我在厕所..."你假装打电话。领导看了一眼，继续他的事情。',
      choices: [
        { id: 'A', text: '演技', resultText: '你认真演戏...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '挂掉', resultText: '你挂掉了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_fix': {
      id: 'step2_fix',
      content: '你快速整理好，冲了出去。出门时差点撞到进来的同事。',
      choices: [
        { id: 'A', text: '逃离', resultText: '你跑回了工位...', nextStepId: 'ending_normal' },
        { id: 'B', text: '被看到', resultText: '同事看到了你...', nextStepId: 'ending_awkward' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'bathroom',
    type: 'perfect',
    name: '化解尴尬',
    description: '领导后来请你吃饭，说你很会做人。',
    goldSentence: '尴尬也是种缘分。',
    probability: 0.05,
  },
  {
    id: 'ending_good',
    sceneId: 'bathroom',
    type: 'good',
    name: '小事一桩',
    description: '领导根本没在意，大家都是人嘛。',
    goldSentence: '正常生理需求。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'bathroom',
    type: 'normal',
    name: '尽快忘记',
    description: "你决定忘记这件事，反正领导也会忘。",
    goldSentence: '眼不见心不烦。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'bathroom',
    type: 'awkward',
    name: '有点丢人',
    description: '后来在公司遇到领导，你们都有点不自然。',
    goldSentence: '世界真小。',
    probability: 0.25,
  },
  {
    id: 'ending_bad',
    sceneId: 'bathroom',
    type: 'bad',
    name: '尴尬至极',
    description: '你整理时出了点问题，场面更加尴尬。',
    goldSentence: '祸不单行。',
    probability: 0.10,
  },
];
