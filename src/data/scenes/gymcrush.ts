import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'gymcrush',
  name: '健身房搭讪',
  description: '你在健身房看到心仪的人，想去搭讪...',
  icon: '💪',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['健身房', '搭讪', '暗恋'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你在健身房看到一个人，正在做卧推。那个肌肉线条，那个颜值——是你的菜。你蠢蠢欲动，想去搭讪。',
      choices: [
        { id: 'A', text: '直接去', resultText: '你走了过去...', nextStepId: 'step2_approach' },
        { id: 'B', text: '假装运动', resultText: '你在旁边假装运动...', nextStepId: 'step2_exercise' },
        { id: 'C', text: '找机会', resultText: '你等机会...', nextStepId: 'step2_wait' },
        { id: 'D', text: '放弃', resultText: '你决定不去了...', nextStepId: 'step2_giveup' },
      ],
    },
    'step2_approach': {
      id: 'step2_approach',
      content: '你走过去："你好，能帮我看下动作标准吗？"他抬起头，笑了笑。',
      choices: [
        { id: 'A', text: '继续聊', resultText: '你们聊了起来...', nextStepId: 'ending_good' },
        { id: 'B', text: '请教', resultText: '你请教健身问题...', nextStepId: 'ending_perfect' },
        { id: 'C', text: '太紧张', resultText: '你太紧张了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_exercise': {
      id: 'step2_exercise',
      content: '你在旁边的跑步机上跑步，边跑边偷看他。不小心速度调得太快，摔倒了。',
      choices: [
        { id: 'A', text: '尴尬', resultText: '你很尴尬...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '他帮忙', resultText: '他过来扶你...', nextStepId: 'ending_good' },
      ],
    },
    'step2_wait': {
      id: 'step2_wait',
      content: '你等他练完。等了一个小时，他终于练完了。你正准备上去，他被一群人围住了。',
      choices: [
        { id: 'A', text: '继续等', resultText: '你继续等...', nextStepId: 'ending_normal' },
        { id: 'B', text: '走了', resultText: '他走了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_giveup': {
      id: 'step2_giveup',
      content: '你决定不去了。练完后你一直在想"当时应该去的"。',
      choices: [
        { id: 'A', text: '后悔', resultText: '你很后悔...', nextStepId: 'ending_bad' },
        { id: 'B', text: '释然', resultText: '你觉得算了...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'gymcrush',
    type: 'perfect',
    name: '意外收获',
    description: '你们交换了联系方式，后来经常一起健身，还发展成了恋人。',
    goldSentence: '勇敢迈出第一步。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'gymcrush',
    type: 'good',
    name: '收获朋友',
    description: '你们成了健身伙伴，经常一起训练。',
    goldSentence: '志同道合。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'gymcrush',
    type: 'normal',
    name: '尝试过就好',
    description: "不管结果如何，你尝试了，不后悔。",
    goldSentence: '重在参与。',
    probability: 0.30,
  },
  {
    id: 'ending_awkward',
    sceneId: 'gymcrush',
    type: 'awkward',
    name: '有点丢人',
    description: '你的搭讪方式有点尴尬，但至少尝试了。',
    goldSentence: '失败是成功之母。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'gymcrush',
    type: 'bad',
    name: '错失良机',
    description: '你错过了机会，后来再也没见过那个人。',
    goldSentence: '机不可失。',
    probability: 0.15,
  },
];
