import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'elevatortalk',
  name: '电梯偶遇',
  description: '在电梯里遇见了暗恋的人，他说"好巧啊"',
  icon: '🛗',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['暗恋', '电梯', '心跳'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '周一早上，你刚进电梯，发现暗恋的同事也在。电梯门关上的那一刻，他笑着说："好巧啊，你也这层楼？"你的心跳加速，大脑一片空白。',
      choices: [
        { id: 'A', text: '回应', resultText: '你勉强挤出笑容...', nextStepId: 'step2_response' },
        { id: 'B', text: '低头沉默', resultText: '你假装看手机...', nextStepId: 'step2_silence' },
        { id: 'C', text: '主动搭话', resultText: '你找话题...', nextStepId: 'step2_talk' },
        { id: 'D', text: '假装打电话', resultText: '你掏出手机...', nextStepId: 'step2_call' },
      ],
    },
    'step2_response': {
      id: 'step2_response',
      content: '"是啊，好巧。"你说完就不知道说什么了。空气突然安静。',
      choices: [
        { id: 'A', text: '硬聊', resultText: '你问"吃了吗"...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '保持沉默', resultText: '你沉默到站...', nextStepId: 'ending_normal' },
        { id: 'C', text: '微笑点头', resultText: '你点了点头...', nextStepId: 'ending_good' },
      ],
    },
    'step2_silence': {
      id: 'step2_silence',
      content: '你低头刷手机，余光发现他也在看你。你更紧张了。',
      choices: [
        { id: 'A', text: '抬头', resultText: '你鼓起勇气抬头...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续低头', resultText: '你一直低头...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '"今天天气不错啊。"你说完就后悔了，电梯里没有窗户。他笑了笑。',
      choices: [
        { id: 'A', text: '继续聊', resultText: '你又说了一句...', nextStepId: 'ending_good' },
        { id: 'B', text: '尴尬笑笑', resultText: '你不再说了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_call': {
      id: 'step2_call',
      content: '你假装打电话："喂，我在电梯里..."他看了你一眼，好像看穿了你的小伎俩。',
      choices: [
        { id: 'A', text: '演技爆发', resultText: '你认真演戏...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '挂掉', resultText: '你挂掉了电话...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'elevatortalk',
    type: 'perfect',
    name: '电梯情缘',
    description: '他主动要了你的联系方式，后来你们在一起了！',
    goldSentence: '缘分天注定。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'elevatortalk',
    type: 'good',
    name: '破冰成功',
    description: '你们聊了几句，拉近了距离。',
    goldSentence: '主动才有故事。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'elevatortalk',
    type: 'normal',
    name: '匆匆过客',
    description: '电梯门开了，你们各自离开。但至少不失礼貌。',
    goldSentence: '有些人注定只是过客。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'elevatortalk',
    type: 'awkward',
    name: '气氛微妙',
    description: '你的操作让气氛有点尴尬，后来在公司遇到都有点不自然。',
    goldSentence: '越慌越乱。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'elevatortalk',
    type: 'bad',
    name: '彻底搞砸',
    description: '你说错了话或者做了蠢事，后来他好像刻意躲着你。',
    goldSentence: '暗恋是种病。',
    probability: 0.10,
  },
];
