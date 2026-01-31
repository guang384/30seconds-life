import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'examcheat',
  name: '考试被发现',
  description: '你考试偷看，被老师抓到了...',
  icon: '📝',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['考试', '作弊', '尴尬'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '期末考试，你有一道题不会，偷偷把手机拿出来准备搜答案。刚打开搜索引擎，一只手从后面伸过来——监考老师站在你旁边。',
      choices: [
        { id: 'A', text: '承认', resultText: '你承认了...', nextStepId: 'step2_confess' },
        { id: 'B', text: '狡辩', resultText: '你说是看时间...', nextStepId: 'step2_excuse' },
        { id: 'C', text: '删记录', resultText: '你试图删记录...', nextStepId: 'step2_delete' },
        { id: 'D', text: '求情', resultText: '你求老师...', nextStepId: 'step2_beg' },
      ],
    },
    'step2_confess': {
      id: 'step2_confess',
      content: '"老师，我错了。"你把手机递过去。老师叹了口气。',
      choices: [
        { id: 'A', text: '接受', resultText: '你接受处理...', nextStepId: 'ending_normal' },
        { id: 'B', text: '哭诉', resultText: '你解释原因...', nextStepId: 'ending_good' },
      ],
    },
    'step2_excuse': {
      id: 'step2_excuse',
      content: '"老师，我是看时间..."老师指着你的手机屏幕："这也不是时钟界面啊。"',
      choices: [
        { id: 'A', text: '继续编', resultText: '你继续编...', nextStepId: 'ending_bad' },
        { id: 'B', text: '承认', resultText: '你承认了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_delete': {
      id: 'step2_delete',
      content: '你想删除搜索记录，但老师一把抢过手机。',
      choices: [
        { id: 'A', text: '完了', resultText: '你知道完了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '道歉', resultText: '你道歉了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_beg': {
      id: 'step2_beg',
      content: '"老师，我求求您，这是期末考..."老师也很为难。',
      choices: [
        { id: 'A', text: '被放过', resultText: '老师放过了你...', nextStepId: 'ending_good' },
        { id: 'B', text: '坚持原则', resultText: '老师坚持处理...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'examcheat',
    type: 'perfect',
    name: '悔过自新',
    description: '老师看到你真诚悔过，给你一次补考机会。',
    goldSentence: '知错能改。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'examcheat',
    type: 'good',
    name: '从轻处理',
    description: '老师给你零分这门课，但让你补考。',
    goldSentence: '处罚也是教育。',
    probability: 0.20,
  },
  {
    id: 'ending_normal',
    sceneId: 'examcheat',
    type: 'normal',
    name: '接受处罚',
    description: '你被记过处分，但这门课要重修。',
    goldSentence: '后果自负。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'examcheat',
    type: 'awkward',
    name: '出名了',
    description: '全班都知道你作弊了，成了"风云人物"。',
    goldSentence: '好事不出门。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'examcheat',
    type: 'bad',
    name: '处分',
    description: '你被记过处分，还被请了家长。',
    goldSentence: '一失足成千古恨。',
    probability: 0.15,
  },
];
