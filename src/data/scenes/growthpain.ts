import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'growthpain',
  name: '成长痛',
  description: '你终于鼓起勇气辞职追梦，但家人不支持...',
  icon: '🌱',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['成长', '梦想', '家庭'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你工作5年，终于鼓起勇气辞职，想去创业追梦。你兴高采烈地告诉父母，得到的回复是："你疯了吗？稳定的工作不要了？"你很失落。',
      choices: [
        { id: 'A', text: '坚持', resultText: '你坚持要创业...', nextStepId: 'step2_insist' },
        { id: 'B', text: '解释', resultText: '你解释梦想...', nextStepId: 'step2_explain' },
        { id: 'C', text: '放弃', resultText: '你放弃了...', nextStepId: 'step2_giveup' },
        { id: 'D', text: '冷战', resultText: '你不想说话了...', nextStepId: 'step2_silent' },
      ],
    },
    'step2_insist': {
      id: 'step2_insist',
      content: '你说："这是我的人生，我想为自己活一次。"父母沉默了。',
      choices: [
        { id: 'A', text: '继续', resultText: '你继续追梦...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '吵架', resultText: '你们吵了起来...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_explain': {
      id: 'step2_explain',
      content: '你详细解释了你的计划、风险、准备。父母听完，说："那你自己决定吧。"',
      choices: [
        { id: 'A', text: '感谢', resultText: '你感谢了父母...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是担心', resultText: '你还是很担心...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_giveup': {
      id: 'step2_giveup',
      content: '你退缩了，说："那我再想想。"回到房间，你很失落。',
      choices: [
        { id: 'A', text: '后悔', resultText: '你很后悔...', nextStepId: 'ending_bad' },
        { id: 'B', text: '再试', resultText: '你决定再试一次...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_silent': {
      id: 'step2_silent',
      content: '你不想说话，回到房间。父母也很失落。',
      choices: [
        { id: 'A', text: '沟通', resultText: '你冷静后沟通了...', nextStepId: 'ending_good' },
        { id: 'B', text: '僵持', resultText: '你们僵持着...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'growthpain',
    type: 'perfect',
    name: '追梦成功',
    description: '你坚持追梦，最终成功了，父母也为你骄傲。',
    goldSentence: '坚持就是胜利。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'growthpain',
    type: 'good',
    name: '家人支持',
    description: '家人最终理解了你，支持你的决定。',
    goldSentence: '家是后盾。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'growthpain',
    type: 'normal',
    name: '尽力了',
    description: '你做了选择，无论结果如何都不后悔。',
    goldSentence: '人生没有对错。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'growthpain',
    type: 'awkward',
    name: '关系紧张',
    description: '你和家人的关系变得有点紧张。',
    goldSentence: '沟通是桥梁。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'growthpain',
    type: 'bad',
    name: '错过机会',
    description: '你放弃了机会，后来一直后悔。',
    goldSentence: '机不可失。',
    probability: 0.10,
  },
];
