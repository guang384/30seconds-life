import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'procrastination',
  name: '拖延症',
  description: '截止日期是今晚12点，你刚刚打开电脑...',
  icon: '⏰',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['拖延', '截止日期', '焦虑'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '领导让你做个方案，截止日期是今晚12点。现在晚上9点，你刚刚打开电脑。你这6小时干了什么？刷手机、倒水、上厕所、吃零食...现在你慌了。',
      choices: [
        { id: 'A', text: '开始做', resultText: '你开始做了...', nextStepId: 'step2_start' },
        { id: 'B', text: '求助', resultText: '你找同事帮忙...', nextStepId: 'step2_help' },
        { id: 'C', text: '通宵', resultText: '你决定通宵...', nextStepId: 'step2_allnight' },
        { id: 'D', text: '放弃', resultText: '你不想干了...', nextStepId: 'step2_giveup' },
      ],
    },
    'step2_start': {
      id: 'step2_start',
      content: '你深吸一口气，开始写。意外的，你发现思路很顺，1小时就写完了初稿。',
      choices: [
        { id: 'A', text: '完成', resultText: '你完成了...', nextStepId: 'ending_good' },
        { id: 'B', text: '修改', resultText: '你还在修改...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_help': {
      id: 'step2_help',
      content: '你找同事求助。同事说"我帮你做一部分，你快点"。',
      choices: [
        { id: 'A', text: '感谢', resultText: '你感谢了同事...', nextStepId: 'ending_good' },
        { id: 'B', text: '愧疚', resultText: '你很愧疚...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_allnight': {
      id: 'step2_allnight',
      content: '你决定通宵做。做到凌晨3点，你已经神志不清了。',
      choices: [
        { id: 'A', text: '完成', resultText: '你完成了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '搞砸', resultText: '你搞砸了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_giveup': {
      id: 'step2_giveup',
      content: '你想："算了，明天再说吧。"然后你继续刷手机。',
      choices: [
        { id: 'A', text: '后悔', resultText: '你很后悔...', nextStepId: 'ending_bad' },
        { id: 'B', text: '还是做了', resultText: '你最终还是做了...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'procrastination',
    type: 'perfect',
    name: '绝地反击',
    description: '你在最后时刻爆发了小宇宙，不仅完成了，还完成得很好。',
    goldSentence: 'Deadline是第一生产力。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'procrastination',
    type: 'good',
    name: '顺利解决',
    description: '你及时完成，同事也帮了忙。',
    goldSentence: '团结就是力量。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'procrastination',
    type: 'normal',
    name: '小插曲',
    description: "拖延的习惯还在，但至少完成了任务。",
    goldSentence: '下次改进。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'procrastination',
    type: 'awkward',
    name: '有点丢人',
    description: '你靠同事帮忙才完成，有点丢人。',
    goldSentence: '欠人情。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'procrastination',
    type: 'bad',
    name: '搞砸了',
    description: '你搞砸了，被领导批评了。',
    goldSentence: '拖延害死人。',
    probability: 0.10,
  },
];
