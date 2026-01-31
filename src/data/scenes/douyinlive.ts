import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'douyinlive',
  name: '直播被看到',
  description: '你在家直播带货，突然门被父母打开了...',
  icon: '📺',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['直播', '父母', '尴尬'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你在家偷偷做直播带货，正在激情推荐一款产品："家人们，这款面膜真的绝了！"突然房门被推开，妈妈的声音传来："儿子，吃..."。镜头里出现了你妈，弹幕瞬间炸了："婆婆好！"',
      choices: [
        { id: 'A', text: '介绍', resultText: '你说"这是我妈妈"...', nextStepId: 'step2_introduce' },
        { id: 'B', text: '关掉', resultText: '你关掉了直播...', nextStepId: 'step2_close' },
        { id: 'C', text: '求救', resultText: '你向妈妈求救...', nextStepId: 'step2_help' },
        { id: 'D', text: '装没发生', resultText: '你假装没看到...', nextStepId: 'step2_ignore' },
      ],
    },
    'step2_introduce': {
      id: 'step2_introduce',
      content: '"妈，这是我的粉丝们。"妈妈凑到镜头前："大家好，我是他妈。"弹幕疯狂刷"婆婆好年轻"。',
      choices: [
        { id: 'A', text: '互动', resultText: '妈妈和粉丝互动了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '结束', resultText: '你结束了直播...', nextStepId: 'ending_good' },
      ],
    },
    'step2_close': {
      id: 'step2_close',
      content: '你火速关掉直播，但已经有人录屏了。你看着不断上涨的粉丝数，心情复杂。',
      choices: [
        { id: 'A', text: '接受', resultText: '你接受了现实...', nextStepId: 'ending_normal' },
        { id: 'B', text: '后悔', resultText: '你很后悔...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_help': {
      id: 'step2_help',
      content: '"妈，帮我拿杯水。"妈妈懂了，拿了水还帮你关了门。弹幕说"神仙婆婆"。',
      choices: [
        { id: 'A', text: '感谢', resultText: '你很感谢妈妈...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续', resultText: '你继续直播...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_ignore': {
      id: 'step2_ignore',
      content: '你假装没看到，继续直播。但弹幕一直在刷"后面有人"。',
      choices: [
        { id: 'A', text: '被发现', resultText: '妈妈发现了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '继续', resultText: '你硬着头皮继续...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'douyinlive',
    type: 'perfect',
    name: '意外爆红',
    description: '你和妈妈的互动视频爆红了，你成了"国民儿子"。',
    goldSentence: '无心插柳柳成荫。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'douyinlive',
    type: 'good',
    name: '顺利解决',
    description: '妈妈很开明，还帮你继续做直播。',
    goldSentence: '家人支持。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'douyinlive',
    type: 'normal',
    name: '小插曲',
    description: "成了直播间的梗，经常被提起。",
    goldSentence: '互联网有记忆。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'douyinlive',
    type: 'awkward',
    name: '有点丢人',
    description: '父母后来刷到你的直播，很无语。',
    goldSentence: '家丑外扬。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'douyinlive',
    type: 'bad',
    name: '翻车',
    description: '直播事故让你掉了不少粉。',
    goldSentence: '直播有风险。',
    probability: 0.10,
  },
];
