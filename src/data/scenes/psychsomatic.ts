import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'psychsomatic',
  name: '躯体化',
  description: '你心理压力大，身体跟着出问题...',
  icon: '🤒',
  color: '#F59E0B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['躯体化', '压力', '身心'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你最近工作压力很大。奇怪的是，身体也开始出问题：头痛、胃痛、失眠。你做了检查，身体没问题。医生说可能是心理原因。',
      choices: [
        { id: 'A', text: '忽视', resultText: '你忽视身体信号...', nextStepId: 'step2_ignore' },
        { id: 'B', text: '就医', resultText: '你继续就医...', nextStepId: 'step2_doctor' },
        { id: 'C', text: '减压', resultText: '你开始减压...', nextStepId: 'step2_relax' },
        { id: 'D', text: '接受', resultText: '你接受身心相连...', nextStepId: 'step2_accept' },
      ],
    },
    'step2_ignore': {
      id: 'step2_ignore',
      content: '你继续工作。身体越来越差。',
      choices: [
        { id: 'A', text: '严重', resultText: '越来越严重...', nextStepId: 'ending_bad' },
        { id: 'B', text: '反思', resultText: '你开始反思...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_doctor': {
      id: 'step2_doctor',
      content: '你做了全面检查，还是没问题。医生建议你看心理科。',
      choices: [
        { id: 'A', text: '看心理', resultText: '你看心理科了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '犹豫', resultText: '你很犹豫...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_relax': {
      id: 'step2_relax',
      content: '你开始运动、冥想、减少工作量。身体慢慢好了。',
      choices: [
        { id: 'A', text: '恢复', resultText: '你恢复了...', nextStepId: 'ending_good' },
        { id: 'B', text: '困难', resultText: '很困难...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你对自己说：身体在告诉我需要休息。',
      choices: [
        { id: 'A', text: '休息', resultText: '你休息了...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续', resultText: '你继续生活...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'psychsomatic',
    type: 'perfect',
    name: '身心合一',
    description: '你学会了关注身心健康。',
    goldSentence: '身心是一体的。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'psychsomatic',
    type: 'good',
    name: '学会减压',
    description: '你学会了释放压力。',
    goldSentence: '减压是种能力。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'psychsomatic',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'psychsomatic',
    type: 'awkward',
    name: '忽视身体',
    description: '你在忽视身体信号。',
    goldSentence: '身体会说话。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'psychsomatic',
    type: 'bad',
    name: '身体报警',
    description: '身体用症状告诉你需要改变。',
    goldSentence: '要照顾好自己。',
    probability: 0.10,
  },
];
