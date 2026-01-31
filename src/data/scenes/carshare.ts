import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'carshare',
  name: '拼车尴尬',
  description: '你打了拼车单，上车后发现司机是...',
  icon: '🚗',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['拼车', '网约车', '尴尬'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你打了个拼车单，上车后发现司机是...前男友。他也愣住了："你怎么在这？"你看了眼手机订单——显示"王师傅"，不是他啊。',
      choices: [
        { id: 'A', text: '下车', resultText: '你说"我下车"...', nextStepId: 'step2_getoff' },
        { id: 'B', text: '假装不认识', resultText: '你假装不认识...', nextStepId: 'step2_ignore' },
        { id: 'C', text: '打招呼', resultText: '你硬着头皮打招呼...', nextStepId: 'step2_greet' },
        { id: 'D', text: '投诉', resultText: '你准备投诉平台...', nextStepId: 'step2_complain' },
      ],
    },
    'step2_getoff': {
      id: 'step2_getoff',
      content: '你刚想下车，他说"上来吧，又不是没坐过"。你尴尬地坐上了车。',
      choices: [
        { id: 'A', text: '全程沉默', resultText: '你沉默了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '聊天', resultText: '你们聊了起来...', nextStepId: 'ending_good' },
      ],
    },
    'step2_ignore': {
      id: 'step2_ignore',
      content: '你假装看手机，不说话。他也没说话。空气凝固了10分钟。',
      choices: [
        { id: 'A', text: '终于到', resultText: '车终于到了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '他打破沉默', resultText: '他先开口了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_greet': {
      id: 'step2_greet',
      content: '"好巧啊..."你说完就后悔了。他说"是啊，你目的地是哪？"',
      choices: [
        { id: 'A', text: '回答', resultText: '你回答了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '后悔', resultText: '你后悔打招呼了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_complain': {
      id: 'step2_complain',
      content: '你准备给平台打电话投诉，系统提示"已到达目的地"。他取消了订单。',
      choices: [
        { id: 'A', text: '下车', resultText: '你快速下车...', nextStepId: 'ending_bad' },
        { id: 'B', text: '被认出来', resultText: '他认出你了...', nextStepId: 'ending_awkward' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'carshare',
    type: 'perfect',
    name: '破镜重圆',
    description: '在车上你们聊了很多，发现还是彼此最合适。你们复合了！',
    goldSentence: '缘，妙不可言。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'carshare',
    type: 'good',
    name: '和平收场',
    description: "你们礼貌地聊了几句，然后各自离开。",
    goldSentence: '分手亦是朋友。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'carshare',
    type: 'normal',
    name: '匆匆离开',
    description: "车程很短，你很快到了目的地，逃离了尴尬。",
    goldSentence: '尽快逃离。',
    probability: 0.30,
  },
  {
    id: 'ending_awkward',
    sceneId: 'carshare',
    type: 'awkward',
    name: '超级尴尬',
    description: '全程尴尬，后来你再也没打过拼车。',
    goldSentence: '世界真小。',
    probability: 0.27,
  },
  {
    id: 'ending_bad',
    sceneId: 'carshare',
    type: 'bad',
    name: '勾起回忆',
    description: '这件事让你难过了很久，回忆涌上心头。',
    goldSentence: '过去就让它过去。',
    probability: 0.10,
  },
];
