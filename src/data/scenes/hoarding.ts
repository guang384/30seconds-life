import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'hoarding',
  name: '囤积障碍',
  description: '你舍不得扔东西，家里堆不下了...',
  icon: '📦',
  color: '#78716C',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['囤积', '断舍离', '物品'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你家里堆满了东西：旧衣服、快递盒、塑料袋...每样你都觉得以后有用。朋友说要帮你扔掉一些，你舍不得。',
      choices: [
        { id: 'A', text: '整理', resultText: '你决定整理...', nextStepId: 'step2_sort' },
        { id: 'B', text: '继续', resultText: '你继续囤...', nextStepId: 'step2_continue' },
        { id: 'C', text: '求助', resultText: '你寻求帮助...', nextStepId: 'step2_help' },
        { id: 'D', text: '接受', resultText: '你接受现状...', nextStepId: 'step2_accept' },
      ],
    },
    'step2_sort': {
      id: 'step2_sort',
      content: '你开始整理。扔掉3袋东西，心疼死了。',
      choices: [
        { id: 'A', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_good' },
        { id: 'B', text: '后悔', resultText: '你很后悔...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_continue': {
      id: 'step2_continue',
      content: '你继续囤。家里越来越挤。',
      choices: [
        { id: 'A', text: '严重', resultText: '越来越严重...', nextStepId: 'ending_bad' },
        { id: 'B', text: '麻木', resultText: '你麻木了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_help': {
      id: 'step2_help',
      content: '你找专业整理师帮忙。整理师说："先从最简单的开始。"',
      choices: [
        { id: 'A', text: '行动', resultText: '你行动了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '困难', resultText: '很困难...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你想：算了，这就是我。',
      choices: [
        { id: 'A', text: '继续', resultText: '你继续囤...', nextStepId: 'ending_normal' },
        { id: 'B', text: '改变', resultText: '你决定改变...', nextStepId: 'ending_good' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'hoarding',
    type: 'perfect',
    name: '学会放手',
    description: '你学会了放手不必要的物品。',
    goldSentence: '少即是多。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'hoarding',
    type: 'good',
    name: '开始整理',
    description: '你开始尝试整理。',
    goldSentence: '开始就是进步。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'hoarding',
    type: 'normal',
    name: '尽力了',
    description: '你做了选择。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'hoarding',
    type: 'awkward',
    name: '有困扰',
    description: '囤积开始困扰你。',
    goldSentence: '物品是工具。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'hoarding',
    type: 'bad',
    name: '严重影响',
    description: '囤积严重影响生活。',
    goldSentence: '寻求专业帮助。',
    probability: 0.10,
  },
];
