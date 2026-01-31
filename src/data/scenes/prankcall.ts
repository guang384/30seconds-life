import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'prankcall',
  name: '恶作剧电话',
  description: '你给朋友打电话说"恭喜你中了500万"...',
  icon: '📱',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['恶作剧', '电话', '朋友'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你心血来潮，给好朋友打电话："喂，恭喜你啊，中了500万！"电话那头沉默了两秒，然后传来哭腔："真的吗？我马上辞职！"你发现——他当真了。',
      choices: [
        { id: 'A', text: '说是玩笑', resultText: '你说是开玩笑...', nextStepId: 'step2_joke' },
        { id: 'B', text: '继续骗', resultText: '你继续说...', nextStepId: 'step2_lie' },
        { id: 'C', text: '约出来', resultText: '你约他出来...', nextStepId: 'step2_meet' },
        { id: 'D', text: '挂电话', resultText: '你挂掉了...', nextStepId: 'step2_hangup' },
      ],
    },
    'step2_joke': {
      id: 'step2_joke',
      content: '"骗你的，愚人节快乐！"你说完，他沉默了很久，然后说："你太过分了。"',
      choices: [
        { id: 'A', text: '道歉', resultText: '你道歉了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '解释', resultText: '你说是想逗他...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_lie': {
      id: 'step2_lie',
      content: '"真的，彩票中心打电话来了。"你继续编。他越来越兴奋，开始规划怎么花钱。',
      choices: [
        { id: 'A', text: '坦白', resultText: '你坦白了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '继续', resultText: '你继续编...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_meet': {
      id: 'step2_meet',
      content: '"见面说，我在老地方等你。"你约他在咖啡厅见面，想当面解释。',
      choices: [
        { id: 'A', text: '当面解释', resultText: '你解释了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '带礼物', resultText: '你带了礼物道歉...', nextStepId: 'ending_good' },
      ],
    },
    'step2_hangup': {
      id: 'step2_hangup',
      content: '你挂掉了电话。他又打回来，你没接。你知道，这次玩大了。',
      choices: [
        { id: 'A', text: '发消息', resultText: '你发消息解释了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '不敢回', resultText: '你不敢回...', nextStepId: 'ending_bad' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'prankcall',
    type: 'perfect',
    name: '和好如初',
    description: '他虽然一开始很生气，但后来想想觉得好笑，你们和好如初。',
    goldSentence: '朋友就是用来开玩笑的。',
    probability: 0.10,
  },
  {
    id: 'ending_good',
    sceneId: 'prankcall',
    type: 'good',
    name: '化解误会',
    description: '他原谅了你，请了你一顿饭。',
    goldSentence: '宰相肚里能撑船。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'prankcall',
    type: 'normal',
    name: '小插曲',
    description: "这件事成了一个玩笑，后来经常被提起。",
    goldSentence: '不打不相识。',
    probability: 0.30,
  },
  {
    id: 'ending_awkward',
    sceneId: 'prankcall',
    type: 'awkward',
    name: '有点过分',
    description: '他觉得你有点过分，后来很长一段时间都不接你电话。',
    goldSentence: '开玩笑要适度。',
    probability: 0.25,
  },
  {
    id: 'ending_bad',
    sceneId: 'prankcall',
    type: 'bad',
    name: '友尽',
    description: '他觉得你太过分了，和你绝交了。',
    goldSentence: '玩笑不能乱开。',
    probability: 0.10,
  },
];
