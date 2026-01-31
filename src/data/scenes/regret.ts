import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'regret',
  name: '遗憾',
  description: '5年前你放弃了出国留学的机会，现在...',
  icon: '😔',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['遗憾', '过去', '选择'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '整理旧物时，你发现了5年前的留学offer。想起当时因为"家里需要照顾""资金不够""女朋友在这里"等各种原因，你放弃了。现在你过得很普通，偶尔会想：如果去了会怎样？',
      choices: [
        { id: 'A', text: '后悔', resultText: '你很后悔...', nextStepId: 'step2_regret' },
        { id: 'B', text: '释然', resultText: '你释然了...', nextStepId: 'step2_accept' },
        { id: 'C', text: '行动', resultText: '你决定现在开始...', nextStepId: 'step2_action' },
        { id: 'D', text: '倾诉', resultText: '你找朋友倾诉...', nextStepId: 'step2_talk' },
      ],
    },
    'step2_regret': {
      id: 'step2_regret',
      content: '你越想越后悔，如果当时去了，现在会不会不一样？你郁郁寡欢了一整天。',
      choices: [
        { id: 'A', text: '陷进去', resultText: '你陷进去了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '走出来', resultText: '你尝试走出来...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你深吸一口气，当时的选择就是当时最好的选择。重要的是现在。',
      choices: [
        { id: 'A', text: '放下', resultText: '你放下了...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续', resultText: '你继续生活...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_action': {
      id: 'step2_action',
      content: '你决定现在开始规划出国，哪怕30岁也不晚。你上网查了资料。',
      choices: [
        { id: 'A', text: '行动', resultText: '你开始行动了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '犹豫', resultText: '你还在犹豫...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '你找朋友倾诉。朋友说："过去的就让它过去吧，你现在的选择也很多。"',
      choices: [
        { id: 'A', text: '感谢', resultText: '你感谢了朋友...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是遗憾', resultText: '你还是很遗憾...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'regret',
    type: 'perfect',
    name: '重新开始',
    description: '你决定重新追逐梦想，不管多晚。',
    goldSentence: '种一棵树最好的时间是十年前，其次是现在。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'regret',
    type: 'good',
    name: '放下过去',
    description: '你学会了接受过去，活在当下。',
    goldSentence: '往事不可追。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'regret',
    type: 'normal',
    name: '小插曲',
    description: "只是一个回忆的插曲，生活继续。",
    goldSentence: '人生就是由选择组成的。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'regret',
    type: 'awkward',
    name: '难以释怀',
    description: '你还是会时不时想起这件事。',
    goldSentence: '遗憾是人生的常态。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'regret',
    type: 'bad',
    name: '沉溺过去',
    description: '你一直活在遗憾中，无法前进。',
    goldSentence: '别让过去决定未来。',
    probability: 0.10,
  },
];
