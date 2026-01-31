import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'fearoffailure',
  name: '失败恐惧',
  description: '有个机会，但你怕做不好会丢脸...',
  icon: '😰',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['失败', '恐惧', '机会'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '公司有个新项目，领导问谁想负责。你很感兴趣，但你怕做不好会丢脸。大家都在沉默，你内心挣扎。',
      choices: [
        { id: 'A', text: '举手', resultText: '你举起了手...', nextStepId: 'step2_raise' },
        { id: 'B', text: '沉默', resultText: '你沉默了...', nextStepId: 'step2_silent' },
        { id: 'C', text: '准备', resultText: '你准备充分再...', nextStepId: 'step2_prepare' },
        { id: 'D', text: '放弃', resultText: '你决定不参与...', nextStepId: 'step2_giveup' },
      ],
    },
    'step2_raise': {
      id: 'step2_raise',
      content: '你举起了手。领导说"好，就是你了"。你心跳加速。',
      choices: [
        { id: 'A', text: '承诺', resultText: '你承诺做好...', nextStepId: 'ending_good' },
        { id: 'B', text: '后悔', resultText: '你很后悔...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_silent': {
      id: 'step2_silent',
      content: '你没有举手。最后另一个同事接了项目。你很失落。',
      choices: [
        { id: 'A', text: '后悔', resultText: '你很后悔...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '接受', resultText: '你接受了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_prepare': {
      id: 'step2_prepare',
      content: '你说"我想准备一下再参与"。领导说"好，准备好了来找我"。',
      choices: [
        { id: 'A', text: '准备', resultText: '你准备了...', nextStepId: 'ending_good' },
        { id: 'B', text: '拖延', resultText: '你一直拖延...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_giveup': {
      id: 'step2_giveup',
      content: '你想"算了，我做不好的"，然后继续原来的工作。',
      choices: [
        { id: 'A', text: '遗憾', resultText: '你很遗憾...', nextStepId: 'ending_bad' },
        { id: 'B', text: '轻松', resultText: '你松了口气...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'fearoffailure',
    type: 'perfect',
    name: '突破恐惧',
    description: '你战胜了恐惧，项目做得很成功！',
    goldSentence: '勇气是最好的武器。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'fearoffailure',
    type: 'good',
    name: '迈出一步',
    description: '你迈出了第一步，发现没有想象中那么难。',
    goldSentence: '第一步最难。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'fearoffailure',
    type: 'normal',
    name: '尽力了',
    description: '你做了选择，无论结果如何。',
    goldSentence: '重在参与。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'fearoffailure',
    type: 'awkward',
    name: '有点遗憾',
    description: '你错过了机会，有点遗憾。',
    goldSentence: '机会不等人。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'fearoffailure',
    type: 'bad',
    name: '恶性循环',
    description: '你越来越害怕失败，机会越来越少。',
    goldSentence: '不尝试永远不会失败。',
    probability: 0.10,
  },
];
