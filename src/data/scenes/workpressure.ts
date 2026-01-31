import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'workpressure',
  name: '职场压力',
  description: '领导说"这个方案再改一版"，你已经是第15版了...',
  icon: '💼',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['职场', '压力', '领导'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '晚上10点，你还在公司改第15版方案。领导说"这里不太对，改一下"。你已经改了3个小时，改了15次，方向换了3次。你盯着屏幕，感觉眼睛在燃烧。',
      choices: [
        { id: 'A', text: '继续改', resultText: '你继续改...', nextStepId: 'step2_continue' },
        { id: 'B', text: '沟通', resultText: '你问领导需求...', nextStepId: 'step2_talk' },
        { id: 'C', text: '发疯', resultText: '你爆发了...', nextStepId: 'step2_crazy' },
        { id: 'D', text: '辞职', resultText: '你不想干了...', nextStepId: 'step2_quit' },
      ],
    },
    'step2_continue': {
      id: 'step2_continue',
      content: '你继续改。改到凌晨2点，领导说"还是第一版吧"。',
      choices: [
        { id: 'A', text: '崩溃', resultText: '你很崩溃...', nextStepId: 'ending_bad' },
        { id: 'B', text: '接受', resultText: '你接受了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '你鼓起勇气问："领导，您具体想要什么风格？我好一次性改到位。"领导愣了一下，说出了真实需求。',
      choices: [
        { id: 'A', text: '一次过', resultText: '你一次改好了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还有问题', resultText: '领导还是有意见...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_crazy': {
      id: 'step2_crazy',
      content: '你站起来说："第15版了，到底要怎样？"领导愣住了，然后说"好吧，就这个吧"。',
      choices: [
        { id: 'A', text: '爽', resultText: '你感觉很爽...', nextStepId: 'ending_good' },
        { id: 'B', text: '担心', resultText: '你担心被穿小鞋...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_quit': {
      id: 'step2_quit',
      content: '你打开招聘网站，投了3份简历。感觉好多了。',
      choices: [
        { id: 'A', text: '有动力', resultText: '你有了动力...', nextStepId: 'ending_good' },
        { id: 'B', text: '后悔', resultText: '你有点后悔...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'workpressure',
    type: 'perfect',
    name: '学会沟通',
    description: '你学会了主动沟通，减少了无效加班。',
    goldSentence: '沟通是职场利器。',
    probability: 0.10,
  },
  {
    id: 'ending_good',
    sceneId: 'workpressure',
    type: 'good',
    name: '适当表达',
    description: '你学会了表达自己的边界，领导也更尊重你了。',
    goldSentence: '职场需要智慧。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'workpressure',
    type: 'normal',
    name: '尽力了',
    description: "职场就是这样，习惯就好。",
    goldSentence: '成年人的世界没有容易二字。',
    probability: 0.30,
  },
  {
    id: 'ending_awkward',
    sceneId: 'workpressure',
    type: 'awkward',
    name: '有点后悔',
    description: '你发火后有点后悔，但至少说出了心里话。',
    goldSentence: '压抑终会爆发。',
    probability: 0.25,
  },
  {
    id: 'ending_bad',
    sceneId: 'workpressure',
    type: 'bad',
    name: '身心俱疲',
    description: '你越来越累，开始怀疑人生。',
    goldSentence: '身体是革命的本钱。',
    probability: 0.10,
  },
];
