import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'newyear',
  name: '群发祝福',
  description: '过年你群发祝福，结果发给了...',
  icon: '🎆',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['春节', '祝福', '尴尬'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '大年初一，你群发了一条祝福文案："祝您在新的一年里..."发送完成后，你发现——前女友的对话框显示"对方已接收"。',
      choices: [
        { id: 'A', text: '撤回', resultText: '你想撤回...', nextStepId: 'step2_recall' },
        { id: 'B', text: '删掉', resultText: '你把聊天记录删了...', nextStepId: 'step2_delete' },
        { id: 'C', text: '解释', resultText: '你发消息解释...', nextStepId: 'step2_explain' },
        { id: 'D', text: '不管', resultText: '你假装没发生...', nextStepId: 'step2_ignore' },
      ],
    },
    'step2_recall': {
      id: 'step2_recall',
      content: '你点了撤回，但2分钟已经过去了。消息稳如泰山。',
      choices: [
        { id: 'A', text: '放弃', resultText: '你放弃了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '发消息', resultText: '你发消息说发错了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_delete': {
      id: 'step2_delete',
      content: '你删掉了聊天记录，但你知道她那边还有。你看着"对方已读"，心里打鼓。',
      choices: [
        { id: 'A', text: '等待', resultText: '你等待她的回复...', nextStepId: 'ending_normal' },
        { id: 'B', text: '紧张', resultText: '你很紧张...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_explain': {
      id: 'step2_explain',
      content: '你发消息："不好意思，群发发错人了。"她回复："没事。"你松了口气。',
      choices: [
        { id: 'A', text: '感谢', resultText: '你说了谢谢...', nextStepId: 'ending_good' },
        { id: 'B', text: '尴尬', resultText: '你很尴尬...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_ignore': {
      id: 'step2_ignore',
      content: '你假装没发生。3分钟后，她回复了一个问号。你愣住了。',
      choices: [
        { id: 'A', text: '回复', resultText: '你回复了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '装死', resultText: '你装死...', nextStepId: 'ending_bad' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'newyear',
    type: 'perfect',
    name: '破冰成功',
    description: '她反而主动找你聊天，你们的关系有了新的开始。',
    goldSentence: '失之东隅，收之桑榆。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'newyear',
    type: 'good',
    name: '化解尴尬',
    description: '她没在意，你们各自安好。',
    goldSentence: '往事随风。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'newyear',
    type: 'normal',
    name: '小插曲',
    description: "成了一个小插曲，很快就被遗忘了。",
    goldSentence: '互联网记忆短暂。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'newyear',
    type: 'awkward',
    name: '有点尴尬',
    description: '后来每次群发，你都会检查三遍。',
    goldSentence: '一朝被蛇咬。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'newyear',
    type: 'bad',
    name: '彻底尴尬',
    description: '她觉得你骚扰她，把你删了。',
    goldSentence: '覆水难收。',
    probability: 0.10,
  },
];
