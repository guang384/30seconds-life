import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'guilt',
  name: '内疚感',
  description: '你觉得自己伤害了别人，一直很自责...',
  icon: '😢',
  color: '#3B82F6',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['内疚', '自责', '道德'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '上周你因为心情不好，对朋友说了重话。事后你很后悔，一直在想：我怎么那样说话？他现在是不是很受伤？你想道歉，但又觉得太晚了。',
      choices: [
        { id: 'A', text: '道歉', resultText: '你决定道歉...', nextStepId: 'step2_apology' },
        { id: 'B', text: '弥补', resultText: '你决定弥补...', nextStepId: 'step2_compensate' },
        { id: 'C', text: '逃避', resultText: '你选择逃避...', nextStepId: 'step2_avoid' },
        { id: 'D', text: '接受', resultText: '你接受自己的错误...', nextStepId: 'step2_accept' },
      ],
    },
    'step2_apology': {
      id: 'step2_apology',
      content: '你发消息说："对不起，那天心情不好，说了不该说的话。"他回复："没事，我早忘了。"',
      choices: [
        { id: 'A', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '担心', resultText: '你还是很担心...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_compensate': {
      id: 'step2_compensate',
      content: '你请他吃饭。他很意外，但也接受了。',
      choices: [
        { id: 'A', text: '和好', resultText: '你们和好了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是内疚', resultText: '你还是很内疚...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_avoid': {
      id: 'step2_avoid',
      content: '你决定以后再说。见面时你躲着他。',
      choices: [
        { id: 'A', text: '尴尬', resultText: '气氛很尴尬...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '难受', resultText: '你很难受...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你告诉自己：每个人都会犯错，重要的是我从中学到了什么。',
      choices: [
        { id: 'A', text: '成长', resultText: '你成长了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是内疚', resultText: '你还是很内疚...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'guilt',
    type: 'perfect',
    name: '真诚和解',
    description: '你通过真诚的道歉修复了关系。',
    goldSentence: '道歉是勇气的表现。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'guilt',
    type: 'good',
    name: '弥补错误',
    description: '你用行动弥补了错误。',
    goldSentence: '行动胜于空想。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'guilt',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'guilt',
    type: 'awkward',
    name: '关系紧张',
    description: '你们的关系变得有点尴尬。',
    goldSentence: '时间会修复。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'guilt',
    type: 'bad',
    name: '恶性循环',
    description: '内疚感越来越严重。',
    goldSentence: '别让内疚压垮你。',
    probability: 0.10,
  },
];
