import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'delivery',
  name: '外卖被偷2',
  description: '你点的外卖被人拿错了，这次你决定...',
  icon: '🥡',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['外卖', '维权', '较真'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你点了一份麻辣烫，备注"请一定要打电话确认"。外卖员放门口了。你去取，发现外卖没了。你查看监控——是隔壁单元的人拿走的。你决定...',
      choices: [
        { id: 'A', text: '查监控', resultText: '你找到物业看监控...', nextStepId: 'step2_monitor' },
        { id: 'B', text: '找物业', resultText: '你让物业处理...', nextStepId: 'step2_property' },
        { id: 'C', text: '再买', resultText: '你又点了一份...', nextStepId: 'step2_reorder' },
        { id: 'D', text: '发帖', resultText: '你在业主群发帖...', nextStepId: 'step2_post' },
      ],
    },
    'step2_monitor': {
      id: 'step2_monitor',
      content: '监控显示是3楼的一个住户拿走的。你上去敲门。',
      choices: [
        { id: 'A', text: '理论', resultText: '你理论了一番...', nextStepId: 'ending_normal' },
        { id: 'B', text: '报警', resultText: '你报警了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_property': {
      id: 'step2_property',
      content: '物业说"我们查一下"。半小时后，物业说"对方说是拿错了，已经放到门口了"。',
      choices: [
        { id: 'A', text: '查看', resultText: '你去看...', nextStepId: 'ending_good' },
        { id: 'B', text: '不信', resultText: '你不太相信...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_reorder': {
      id: 'step2_reorder',
      content: '你又点了一份，备注"请一定要看到我拿到再走"。这次你拿到了。',
      choices: [
        { id: 'A', text: '吃上了', resultText: '你终于吃上了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '发誓', resultText: '你发誓要抓到这个贼...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_post': {
      id: 'step2_post',
      content: '你在业主群发："谁拿了我的麻辣烫？请还回来，不追究。"5分钟后，有人回复"不好意思，拿错了，放你家门口了"。',
      choices: [
        { id: 'A', text: '感谢', resultText: '你说了谢谢...', nextStepId: 'ending_good' },
        { id: 'B', text: '教训', resultText: '你教训了对方...', nextStepId: 'ending_awkward' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'delivery',
    type: 'perfect',
    name: '正义必胜',
    description: '你成功维权，外卖被还回来了。',
    goldSentence: '邪不胜正。',
    probability: 0.10,
  },
  {
    id: 'ending_good',
    sceneId: 'delivery',
    type: 'good',
    name: '顺利解决',
    description: '对方道歉了，你吃上了饭。',
    goldSentence: '得饶人处且饶人。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'delivery',
    type: 'normal',
    name: '小事化了',
    description: "外卖被还了，你继续生活。",
    goldSentence: '和气生财。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'delivery',
    type: 'awkward',
    name: '有点麻烦',
    description: '你查了一圈，最后发现是虚惊一场。',
    goldSentence: '乌龙一场。',
    probability: 0.20,
  },
  {
    id: 'ending_bad',
    sceneId: 'delivery',
    type: 'bad',
    name: '纠纷升级',
    description: '你们大吵一架，闹到了派出所。',
    goldSentence: '为外卖伤了和气。',
    probability: 0.10,
  },
];
