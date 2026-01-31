import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'sleepcall',
  name: '睡过头',
  description: '周一早上，你醒来发现已经10点了...',
  icon: '😴',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['迟到', '周一', '睡过头'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '周一早上，你被手机震动惊醒。睁开眼——10点了！9点的例会已经开始半小时了。你看着20个未接来电和微信消息，大脑一片空白。',
      choices: [
        { id: 'A', text: '硬着头皮去', resultText: '你赶紧起床...', nextStepId: 'step2_go' },
        { id: 'B', text: '请假', resultText: '你发消息请假...', nextStepId: 'step2_leave' },
        { id: 'C', text: '说生病', resultText: '你说你生病了...', nextStepId: 'step2_sick' },
        { id: 'D', text: '不回', resultText: '你假装没看到...', nextStepId: 'step2_ignore' },
      ],
    },
    'step2_go': {
      id: 'step2_go',
      content: '你5分钟收拾完冲出家门。在地铁上，你收到领导消息："会上怎么没见到你？"',
      choices: [
        { id: 'A', text: '道歉', resultText: '你道歉了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '编理由', resultText: '你说地铁坏了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_leave': {
      id: 'step2_leave',
      content: '你发消息："领导，不好意思睡过头了，今天能在家办公吗？"领导回复："来一趟。"',
      choices: [
        { id: 'A', text: '去公司', resultText: '你还是去了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '继续请假', resultText: '你继续请假...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_sick': {
      id: 'step2_sick',
      content: '你发消息："领导，我身体不舒服，可能晚点到。"领导说"严重吗？需要去医院吗？"',
      choices: [
        { id: 'A', text: '装病', resultText: '你装得更严重...', nextStepId: 'ending_normal' },
        { id: 'B', text: '说实话', resultText: '你承认睡过头...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_ignore': {
      id: 'step2_ignore',
      content: '你把手机扔一边，决定睡到中午再说。手机响个不停。',
      choices: [
        { id: 'A', text: '最终去', resultText: '你还是去了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '继续不回', resultText: '你彻底不回...', nextStepId: 'ending_bad' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'sleepcall',
    type: 'perfect',
    name: '因祸得福',
    description: '领导知道你是太辛苦了，让你好好休息，还给你放了半天假。',
    goldSentence: '塞翁失马。',
    probability: 0.05,
  },
  {
    id: 'ending_good',
    sceneId: 'sleepcall',
    type: 'good',
    name: '平安度过',
    description: '领导批评了几句，但没有深究。',
    goldSentence: '下不为例。',
    probability: 0.20,
  },
  {
    id: 'ending_normal',
    sceneId: 'sleepcall',
    type: 'normal',
    name: '被念叨',
    description: '你被领导念叨了一整天。',
    goldSentence: '吸取教训。',
    probability: 0.30,
  },
  {
    id: 'ending_awkward',
    sceneId: 'sleepcall',
    type: 'awkward',
    name: '有点尴尬',
    description: '同事们都知道你睡过头了，你成了办公室的笑柄。',
    goldSentence: '好事不出门。',
    probability: 0.30,
  },
  {
    id: 'ending_bad',
    sceneId: 'sleepcall',
    type: 'bad',
    name: '后果严重',
    description: '领导很生气，你被记过或者扣了工资。',
    goldSentence: '周一综合症。',
    probability: 0.15,
  },
];
