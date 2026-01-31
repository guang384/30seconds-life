import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'wechatredpacket',
  name: '红包陷阱',
  description: '家族群里，你不小心发了个大红包...',
  icon: '🧧',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['家庭', '红包', '尴尬'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你家族群平时很安静，今晚突然有人发了张娃的照片。你手滑把自己的大额转账发成了红包，金额8888元。等你发现时，亲戚们已经抢完了。',
      choices: [
        { id: 'A', text: '说发错了', resultText: '你赶紧说...', nextStepId: 'step2_explain' },
        { id: 'B', text: '假装大方', resultText: '你说"给大家拜年"...', nextStepId: 'step2_generous' },
        { id: 'C', text: '撤回红包', resultText: '你试图撤回...', nextStepId: 'step2_recall' },
        { id: 'D', text: '沉默是金', resultText: '你什么都不说...', nextStepId: 'step2_silence' },
      ],
    },
    'step2_explain': {
      id: 'step2_explain',
      content: '"发错了，这是给女朋友的！"你发出去后，三叔回复："哎呀，早说嘛，我退你。"其他亲戚纷纷说要退。',
      choices: [
        { id: 'A', text: '收下退款', resultText: '你说"好的"...', nextStepId: 'ending_normal' },
        { id: 'B', text: '说算了', resultText: '你说"不用退了"...', nextStepId: 'ending_good' },
        { id: 'C', text: '被继续调侃', resultText: '亲戚们开始调侃你...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_generous': {
      id: 'step2_generous',
      content: '"给大家的新年红包！"你硬着头皮说。群里瞬间热闹了，二婶说"侄儿真大方"，三叔说"什么时候找对象"。',
      choices: [
        { id: 'A', text: '欣然接受', resultText: '你笑着接受了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '后悔不已', resultText: '你很后悔...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_recall': {
      id: 'step2_recall',
      content: '你点了撤回，但24小时已经过去了。红包稳稳地在亲戚们的账户里。',
      choices: [
        { id: 'A', text: '再次说明', resultText: '你再次解释...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '认栽', resultText: '你放弃了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_silence': {
      id: 'step2_silence',
      content: '你没说话。群里继续热闹，二婶还回了句"谢谢侄儿"。你心如刀割。',
      choices: [
        { id: 'A', text: '事后补救', resultText: '你私聊三叔说明了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '吃哑巴亏', resultText: '你决定不说了...', nextStepId: 'ending_bad' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'wechatredpacket',
    type: 'perfect',
    name: '意外收获',
    description: '亲戚们很感动，后来给你介绍了个好对象。',
    goldSentence: '钱不是白花的。',
    probability: 0.05,
  },
  {
    id: 'ending_good',
    sceneId: 'wechatredpacket',
    type: 'good',
    name: '化解危机',
    description: '亲戚们退还了大部分，你保住了面子也减少了损失。',
    goldSentence: '好人有好报。',
    probability: 0.20,
  },
  {
    id: 'ending_normal',
    sceneId: 'wechatredpacket',
    type: 'normal',
    name: '破财消灾',
    description: '就当交智商税了，以后发红包注意点。',
    goldSentence: '吃一堑长一智。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'wechatredpacket',
    type: 'awkward',
    name: '成为谈资',
    description: '每次家庭聚会都会被提起这件事。',
    goldSentence: '互联网是有记忆的。',
    probability: 0.25,
  },
  {
    id: 'ending_bad',
    sceneId: 'wechatredpacket',
    type: 'bad',
    name: '血本无归',
    description: '8888元打了水漂，你的心在滴血。',
    goldSentence: '手滑的代价。',
    probability: 0.15,
  },
];
