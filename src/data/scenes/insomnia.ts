import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'insomnia',
  name: '失眠焦虑',
  description: '你又失眠了，明天还要开会...',
  icon: '🌙',
  color: '#1E40AF',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['失眠', '睡眠', '焦虑'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '凌晨1点，你躺在床上，辗转反侧。明天有个重要会议，你需要睡眠。但你越想睡着，就越睡不着。你开始焦虑：完了，明天肯定没精神。',
      choices: [
        { id: 'A', text: '数羊', resultText: '你开始数羊...', nextStepId: 'step2_sheep' },
        { id: 'B', text: '看手机', resultText: '你拿起手机...', nextStepId: 'step2_phone' },
        { id: 'C', text: '起来', resultText: '你决定起来...', nextStepId: 'step2_getup' },
        { id: 'D', text: '放弃', resultText: '你放弃入睡...', nextStepId: 'step2_giveup' },
      ],
    },
    'step2_sheep': {
      id: 'step2_sheep',
      content: '你数到1000只羊，越来越精神。',
      choices: [
        { id: 'A', text: '失败', resultText: '失败了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '竟然睡着', resultText: '你竟然睡着了...', nextStepId: 'ending_good' },
      ],
    },
    'step2_phone': {
      id: 'step2_phone',
      content: '你刷了1小时手机，越来越兴奋。',
      choices: [
        { id: 'A', text: '更精神', resultText: '你更精神了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '放下', resultText: '你决定放下...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_getup': {
      id: 'step2_getup',
      content: '你起来喝了杯热水，看了会儿书。困意来了。',
      choices: [
        { id: 'A', text: '睡着', resultText: '你睡着了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是睡不着', resultText: '还是睡不着...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_giveup': {
      id: 'step2_giveup',
      content: '你想：算了，睡不着就睡不着吧。竟然放松下来了。',
      choices: [
        { id: 'A', text: '睡着', resultText: '你睡着了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '等待', resultText: '你等待天亮...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'insomnia',
    type: 'perfect',
    name: '放下执念',
    description: '你放下对睡眠的执念，反而睡着了。',
    goldSentence: '放下就是得到。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'insomnia',
    type: 'good',
    name: '找到方法',
    description: '你找到了帮助入睡的方法。',
    goldSentence: '方法总比困难多。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'insomnia',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'insomnia',
    type: 'awkward',
    name: '睡眠不足',
    description: '你又一晚没睡好。',
    goldSentence: '睡眠很重要。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'insomnia',
    type: 'bad',
    name: '恶性循环',
    description: '失眠越来越严重。',
    goldSentence: '要照顾好自己。',
    probability: 0.10,
  },
];
