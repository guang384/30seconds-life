import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'wrongmessage',
  name: '群聊发错消息',
  description: '你想私聊吐槽老板，手抖发到了公司大群...',
  icon: '💬',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['职场', '社死', '尴尬'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '周一早上，你刚坐到工位上，想私聊同事吐槽老板昨晚又改了需求。结果手一抖，发到了100多人的公司大群："这傻X老板真烦人，昨晚又改到12点..."发完瞬间石化。',
      choices: [
        { id: 'A', text: '撤回', resultText: '你疯狂点撤回...', nextStepId: 'step2_recall' },
        { id: 'B', text: '道歉', resultText: '你赶紧发道歉...', nextStepId: 'step2_apology' },
        { id: 'C', text: '装死', resultText: '你假装什么都没发生...', nextStepId: 'step2_ignore' },
        { id: 'D', text: '反向操作', resultText: '你决定硬刚...', nextStepId: 'step2_reverse' },
      ],
    },
    'step2_recall': {
      id: 'step2_recall',
      content: '2分钟过去了，撤回时限到了。你眼睁睁看着消息还挂在那里，下面已经有同事回复"哈哈"。',
      choices: [
        { id: 'A', text: '继续道歉', resultText: '你继续道歉...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '装不在', resultText: '你把手机扔一边...', nextStepId: 'ending_bad' },
        { id: 'C', text: '发朋友圈', resultText: '你发朋友圈假装不是自己...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_apology': {
      id: 'step2_apology',
      content: '"抱歉发错群了！"你刚发完，老板回复："来我办公室一趟。"',
      choices: [
        { id: 'A', text: '硬着头皮去', resultText: '你去了办公室...', nextStepId: 'ending_bad' },
        { id: 'B', text: '说点好话', resultText: '你试图挽回...', nextStepId: 'ending_normal' },
        { id: 'C', text: '解释原因', resultText: '你说是因为太累了...', nextStepId: 'ending_good' },
      ],
    },
    'step2_ignore': {
      id: 'step2_ignore',
      content: '你把手机扔桌上，去倒水。回来发现群里已经炸了，同事们疯狂吃瓜。',
      choices: [
        { id: 'A', text: '看热闹', resultText: '你偷偷看群聊...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '直接关机', resultText: '你把手机关了...', nextStepId: 'ending_bad' },
        { id: 'C', text: '发个红包', resultText: '你发了个大红包...', nextStepId: 'ending_good' },
      ],
    },
    'step2_reverse': {
      id: 'step2_reverse',
      content: '"不好意思发错了，我是说另一个老板。"你硬着头皮圆谎。结果有人问："贵公司有几个老板？"',
      choices: [
        { id: 'A', text: '继续编', resultText: '你继续编理由...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '承认', resultText: '你决定承认...', nextStepId: 'ending_normal' },
        { id: 'C', text: '转移话题', resultText: '你发了个新话题...', nextStepId: 'ending_good' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'wrongmessage',
    type: 'perfect',
    name: '因祸得福',
    description: '老板其实也不满高层，私下感谢你说了真话，还给你加了薪！',
    goldSentence: '有时候，真话反而是通行证。',
    probability: 0.05,
  },
  {
    id: 'ending_good',
    sceneId: 'wrongmessage',
    type: 'good',
    name: '化解危机',
    description: '你真诚道歉，大家原谅了你。老板也没追究，只是提醒你下次注意。',
    goldSentence: '真诚是最好的武器。',
    probability: 0.20,
  },
  {
    id: 'ending_normal',
    sceneId: 'wrongmessage',
    type: 'normal',
    name: '默默承受',
    description: '这件事成了公司的传说，每次有人发错消息都会提起你。',
    goldSentence: '历史总是惊人的相似。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'wrongmessage',
    type: 'awkward',
    name: '社死现场',
    description: '整整一周，同事们看你的眼神都很微妙。你只想找个地缝钻进去。',
    goldSentence: '手抖那一刻，世界都安静了。',
    probability: 0.30,
  },
  {
    id: 'ending_bad',
    sceneId: 'wrongmessage',
    type: 'bad',
    name: '后果严重',
    description: '老板很生气，后果很严重。你收到了警告信，甚至考虑离职。',
    goldSentence: '职场没有后悔药。',
    probability: 0.10,
  },
];
