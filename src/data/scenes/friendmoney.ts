import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'friendmoney',
  name: '朋友借钱',
  description: '好朋友突然找你借钱，金额让你犹豫...',
  icon: '💰',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['朋友', '借钱', '人情'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '多年未见的老朋友突然联系你，聊了几句后说："兄弟，我最近手头紧，能借我2万块钱吗？下个月就还你。"你看着这个"下个月就还"，想起了他上次借的5000还没还。',
      choices: [
        { id: 'A', text: '借', resultText: '你转了钱...', nextStepId: 'step2_lend' },
        { id: 'B', text: '哭穷', resultText: '你说你也没钱...', nextStepId: 'step2_poor' },
        { id: 'C', text: '拒绝', resultText: '你拒绝了...', nextStepId: 'step2_refuse' },
        { id: 'D', text: '问原因', resultText: '你问为什么...', nextStepId: 'step2_ask' },
      ],
    },
    'step2_lend': {
      id: 'step2_lend',
      content: '你转了钱。他说"谢谢兄弟，下个月一定还"。你看着转账记录，心里打鼓。',
      choices: [
        { id: 'A', text: '提醒', resultText: '你提醒他还钱...', nextStepId: 'ending_normal' },
        { id: 'B', text: '不问', resultText: '你不好意思问...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_poor': {
      id: 'step2_poor',
      content: '"最近刚买房/买车，实在没钱啊..."你说完，他沉默了，然后说"好吧，打扰了"。',
      choices: [
        { id: 'A', text: '愧疚', resultText: '你有点于心不忍...', nextStepId: 'ending_normal' },
        { id: 'B', text: '松口气', resultText: '你松了口气...', nextStepId: 'ending_good' },
      ],
    },
    'step2_refuse': {
      id: 'step2_refuse',
      content: '"不好意思，这个忙帮不了。"你直接拒绝。他回了个"哦"，然后再也没联系你。',
      choices: [
        { id: 'A', text: '后悔', resultText: '你有点后悔...', nextStepId: 'ending_normal' },
        { id: 'B', text: '正确', resultText: '你觉得自己做得对...', nextStepId: 'ending_good' },
      ],
    },
    'step2_ask': {
      id: 'step2_ask',
      content: '"借钱干什么用啊？"你问。他说"还信用卡..."你沉默了。',
      choices: [
        { id: 'A', text: '拒绝', resultText: '你拒绝了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '少借', resultText: '你说只能借5000...', nextStepId: 'ending_good' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'friendmoney',
    type: 'perfect',
    name: '仗义疏财',
    description: '他按时还了钱，还请你吃了顿饭感谢。',
    goldSentence: '患难见真情。',
    probability: 0.10,
  },
  {
    id: 'ending_good',
    sceneId: 'friendmoney',
    type: 'good',
    name: '量力而行',
    description: '你借了一部分，他理解并接受了。',
    goldSentence: '量力而行。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'friendmoney',
    type: 'normal',
    name: '尽力了',
    description: "不管结果如何，你做了自己的选择。",
    goldSentence: '无愧于心。',
    probability: 0.30,
  },
  {
    id: 'ending_awkward',
    sceneId: 'friendmoney',
    type: 'awkward',
    name: '关系微妙',
    description: '你们的友谊变得有点微妙。',
    goldSentence: '谈钱伤感情。',
    probability: 0.25,
  },
  {
    id: 'ending_bad',
    sceneId: 'friendmoney',
    type: 'bad',
    name: '钱友两失',
    description: '钱没还，朋友也没了。',
    goldSentence: '借钱容易要钱难。',
    probability: 0.10,
  },
];
