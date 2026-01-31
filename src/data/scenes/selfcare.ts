import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'selfcare',
  name: '自我照顾',
  description: '你一直照顾别人，忘了照顾自己...',
  icon: '💆',
  color: '#EC4899',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['自我照顾', '爱自己', '休息'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你是家里最忙的人：照顾孩子、照顾老人、照顾伴侣...但没人照顾你。你很累，但觉得自私不好。',
      choices: [
        { id: 'A', text: '继续', resultText: '你选择继续...', nextStepId: 'step2_continue' },
        { id: 'B', text: '求助', resultText: '你寻求帮助...', nextStepId: 'step2_help' },
        { id: 'C', text: '休息', resultText: '你决定休息...', nextStepId: 'step2_rest' },
        { id: 'D', text: '沟通', resultText: '你沟通需求...', nextStepId: 'step2_communicate' },
      ],
    },
    'step2_continue': {
      id: 'step2_continue',
      content: '你继续忙碌。身体开始出问题。',
      choices: [
        { id: 'A', text: '崩溃', resultText: '你崩溃了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '麻木', resultText: '你麻木了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_help': {
      id: 'step2_help',
      content: '你请了小时工帮忙，自己终于有时间休息。',
      choices: [
        { id: 'A', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_good' },
        { id: 'B', text: '内疚', resultText: '你很内疚...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_rest': {
      id: 'step2_rest',
      content: '你给自己放了一天假。什么都不做。',
      choices: [
        { id: 'A', text: '充电', resultText: '你充电了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '不适应', resultText: '你不适应...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_communicate': {
      id: 'step2_communicate',
      content: '你跟家人说："我需要休息，请你们帮忙。"',
      choices: [
        { id: 'A', text: '被支持', resultText: '你被支持了...', nextStepId: 'ending_good' },
        { id: 'B', text: '被拒绝', resultText: '你被拒绝了...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'selfcare',
    type: 'perfect',
    name: '学会爱自己',
    description: '你学会了自我照顾。',
    goldSentence: '爱自己是责任。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'selfcare',
    type: 'good',
    name: '获得支持',
    description: '你获得了家人的支持。',
    goldSentence: '沟通带来改变。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'selfcare',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'selfcare',
    type: 'awkward',
    name: '内疚感',
    description: '你有自我照顾的内疚感。',
    goldSentence: '照顾自己不是自私。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'selfcare',
    type: 'bad',
    name: '耗竭',
    description: '你完全耗竭了。',
    goldSentence: '照顾自己是前提。',
    probability: 0.10,
  },
];
