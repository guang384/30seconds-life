import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'shame',
  name: '羞耻感',
  description: '你做了一件很尴尬的事，现在恨不得找地缝钻进去...',
  icon: '😳',
  color: '#EC4899',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['羞耻', '尴尬', '自我评价'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '今天你在会议上说错了一个很基础的概念，大家都笑了。你满脸通红，恨不得消失。现在2小时过去了，你还在反复回想那个场景。',
      choices: [
        { id: 'A', text: '自责', resultText: '你很自责...', nextStepId: 'step2_blame' },
        { id: 'B', text: '理性', resultText: '你理性分析...', nextStepId: 'step2_rational' },
        { id: 'C', text: '倾诉', resultText: '你找朋友倾诉...', nextStepId: 'step2_talk' },
        { id: 'D', text: '放下', resultText: '你决定放下...', nextStepId: 'step2_letgo' },
      ],
    },
    'step2_blame': {
      id: 'step2_blame',
      content: '你一直在想："我怎么这么蠢？"越想越难受。',
      choices: [
        { id: 'A', text: '陷进去', resultText: '你陷进去了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '停止', resultText: '你决定停止...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_rational': {
      id: 'step2_rational',
      content: '你想：每个人都会犯错。这只是个小错误，没什么大不了的。',
      choices: [
        { id: 'A', text: '释然', resultText: '你释然了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是尴尬', resultText: '你还是很尴尬...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '朋友说："哈哈我也犯过这种错，没事的。大家早就忘了。"',
      choices: [
        { id: 'A', text: '被治愈', resultText: '你被治愈了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是尴尬', resultText: '你还是很尴尬...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_letgo': {
      id: 'step2_letgo',
      content: '你深呼吸，告诉自己：这件事已经过去了。我还是我。',
      choices: [
        { id: 'A', text: '放下', resultText: '你放下了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '想起来', resultText: '你又会想起来...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'shame',
    type: 'perfect',
    name: '自我接纳',
    description: '你学会了接纳自己的不完美。',
    goldSentence: '不完美才是人生。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'shame',
    type: 'good',
    name: '获得支持',
    description: '你获得了朋友的理解和支持。',
    goldSentence: '朋友是良药。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'shame',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '时间会治愈一切。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'shame',
    type: 'awkward',
    name: '有点尴尬',
    description: '你还是会觉得尴尬。',
    goldSentence: '尴尬是暂时的。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'shame',
    type: 'bad',
    name: '深陷羞耻',
    description: '羞耻感越来越严重。',
    goldSentence: '别让羞耻定义你。',
    probability: 0.10,
  },
];
