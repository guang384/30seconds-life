import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'healthanxiety',
  name: '健康焦虑',
  description: '你总觉得自己哪里有问题，定期要体检...',
  icon: '🏥',
  color: '#EF4444',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['健康', '焦虑', '疑病'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你最近有点头痛，立刻想到：不会是脑瘤吧？你开始搜索症状，越搜越害怕。虽然检查过没问题，但你总是担心有什么大病没查出来。',
      choices: [
        { id: 'A', text: '体检', resultText: '你预约了体检...', nextStepId: 'step2_check' },
        { id: 'B', text: '观察', resultText: '你决定观察...', nextStepId: 'step2_wait' },
        { id: 'C', text: '就医', resultText: '你去看医生...', nextStepId: 'step2_doctor' },
        { id: 'D', text: '理性', resultText: '你试着理性分析...', nextStepId: 'step2_rational' },
      ],
    },
    'step2_check': {
      id: 'step2_check',
      content: '你做了全面体检。医生说："一切正常，别担心。"',
      choices: [
        { id: 'A', text: '放心', resultText: '你放心了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '怀疑', resultText: '你怀疑结果...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_wait': {
      id: 'step2_wait',
      content: '你观察了一周。头痛自己好了。',
      choices: [
        { id: 'A', text: '好笑', resultText: '你觉得好笑...', nextStepId: 'ending_good' },
        { id: 'B', text: '担心', resultText: '你还在担心...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_doctor': {
      id: 'step2_doctor',
      content: '医生检查后说："就是紧张性头痛，放轻松。"',
      choices: [
        { id: 'A', text: '放心', resultText: '你放心了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是担心', resultText: '你还是很担心...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_rational': {
      id: 'step2_rational',
      content: '你想：头痛可能只是没睡好。我以前也头痛过。',
      choices: [
        { id: 'A', text: '放松', resultText: '你放松了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '还是担心', resultText: '你还是很担心...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'healthanxiety',
    type: 'perfect',
    name: '学会放松',
    description: '你学会了理性面对身体症状。',
    goldSentence: '身体比想象中强大。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'healthanxiety',
    type: 'good',
    name: '获得确认',
    description: '你通过检查获得了安心。',
    goldSentence: '确认带来安心。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'healthanxiety',
    type: 'normal',
    name: '尽力了',
    description: '你做了检查。',
    goldSentence: '谨慎不是坏事。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'healthanxiety',
    type: 'awkward',
    name: '过度担忧',
    description: '你有点过度担忧了。',
    goldSentence: '过度担忧是负担。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'healthanxiety',
    type: 'bad',
    name: '恶性循环',
    description: '健康焦虑越来越严重。',
    goldSentence: '别让焦虑定义健康。',
    probability: 0.10,
  },
];
