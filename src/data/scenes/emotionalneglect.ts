import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'emotionalneglect',
  name: '情感忽视',
  description: '从小到大，父母好像不太关心你的感受...',
  icon: '👤',
  color: '#94A3B8',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['情感忽视', '原生家庭', '疗愈'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你小时候哭的时候，父母常说"别哭了，没什么大不了的"。现在你长大了，有时候很难表达自己的情绪。你意识到自己好像被"忽视"着长大。',
      choices: [
        { id: 'A', text: '理解', resultText: '你试着理解父母...', nextStepId: 'step2_understand' },
        { id: 'B', text: '沟通', resultText: '你找父母沟通...', nextStepId: 'step2_talk' },
        { id: 'C', text: '疗愈', resultText: '你寻求专业疗愈...', nextStepId: 'step2_therapy' },
        { id: 'D', text: '接纳', resultText: '你接纳自己的过去...', nextStepId: 'step2_accept' },
      ],
    },
    'step2_understand': {
      id: 'step2_understand',
      content: '你想：他们那个年代，能养活就不错了，哪懂什么情感教育。',
      choices: [
        { id: 'A', text: '释然', resultText: '你释然了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是难过', resultText: '你还是很难过...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '你跟父母说："小时候我很难过，你们不理解我。"父母愣住了。',
      choices: [
        { id: 'A', text: '被理解', resultText: '他们道歉了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '无效', resultText: '他们不理解...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_therapy': {
      id: 'step2_therapy',
      content: '你去看心理咨询师。咨询师说："那不是你的错，你可以选择疗愈。"',
      choices: [
        { id: 'A', text: '开始疗愈', resultText: '你开始疗愈了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '困难', resultText: '疗愈很困难...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你对自己说：我的过去无法改变，但我可以选择如何面对未来。',
      choices: [
        { id: 'A', text: '成长', resultText: '你成长了...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续', resultText: '你继续生活...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'emotionalneglect',
    type: 'perfect',
    name: '疗愈成功',
    description: '你通过沟通或疗愈，修复了情感的创伤。',
    goldSentence: '疗愈是可能的。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'emotionalneglect',
    type: 'good',
    name: '自我和解',
    description: '你学会了与过去和解。',
    goldSentence: '和解是成长的开始。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'emotionalneglect',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'emotionalneglect',
    type: 'awkward',
    name: '关系复杂',
    description: '你和父母的关系很复杂。',
    goldSentence: '关系需要时间。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'emotionalneglect',
    type: 'bad',
    name: '深陷其中',
    description: '你无法走出过去的阴影。',
    goldSentence: '寻求帮助是勇敢的。',
    probability: 0.10,
  },
];
