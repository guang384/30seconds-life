import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'blinddateboss',
  name: '相亲相到老板',
  description: '你相亲的对象，居然是自己的老板...',
  icon: '👔',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['相亲', '老板', '尴尬'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你相亲迟到了，匆忙推开餐厅的门，看到一个熟悉的身影——这不是你老板吗？他也看到了你，表情从微笑变成了困惑。',
      choices: [
        { id: 'A', text: '打招呼', resultText: '你硬着头皮打招呼...', nextStepId: 'step2_greet' },
        { id: 'B', text: '逃跑', resultText: '你想逃跑...', nextStepId: 'step2_run' },
        { id: 'C', text: '假装不认识', resultText: '你假装不认识...', nextStepId: 'step2_ignore' },
        { id: 'D', text: '坐下来', resultText: '你坐了下来...', nextStepId: 'step2_sit' },
      ],
    },
    'step2_greet': {
      id: 'step2_greet',
      content: '"王总，好巧啊..."你说完，空气凝固了。他说"是挺巧的"。',
      choices: [
        { id: 'A', text: '解释', resultText: '你说是相亲...', nextStepId: 'ending_normal' },
        { id: 'B', text: '尴尬', resultText: '你很尴尬...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_run': {
      id: 'step2_run',
      content: '你刚转身，服务员说"小姐，您的相亲对象已经到了"。老板的声音从身后传来："这里。"',
      choices: [
        { id: 'A', text: '硬着头皮', resultText: '你回去了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '说有事', resultText: '你说有事要走...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_ignore': {
      id: 'step2_ignore',
      content: '你坐下来，看着菜单不说话。老板也看着菜单。沉默了10分钟。',
      choices: [
        { id: 'A', text: '打破沉默', resultText: '你开口了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '他先说', resultText: '他先开口了...', nextStepId: 'ending_good' },
      ],
    },
    'step2_sit': {
      id: 'step2_sit',
      content: '你坐了下来。老板笑了笑："公司最近怎么样？"你意识到——这是变相加班啊。',
      choices: [
        { id: 'A', text: '认真回答', resultText: '你认真回答了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '开玩笑', resultText: '你开了个玩笑...', nextStepId: 'ending_good' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'blinddateboss',
    type: 'perfect',
    name: '职场爱情',
    description: '你们在一起了，办公室恋情开始了。',
    goldSentence: '缘分天注定。',
    probability: 0.05,
  },
  {
    id: 'ending_good',
    sceneId: 'blinddateboss',
    type: 'good',
    name: '意外收获',
    description: '老板对你印象更好了，后来给你升职了。',
    goldSentence: '塞翁失马。',
    probability: 0.20,
  },
  {
    id: 'ending_normal',
    sceneId: 'blinddateboss',
    type: 'normal',
    name: '小插曲',
    description: "相亲变成了工作汇报，但至少完成了任务。",
    goldSentence: '公私分明。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'blinddateboss',
    type: 'awkward',
    name: '超级尴尬',
    description: '后来在公司见面都很尴尬。',
    goldSentence: '世界真小。',
    probability: 0.25,
  },
  {
    id: 'ending_bad',
    sceneId: 'blinddateboss',
    type: 'bad',
    name: '后悔',
    description: '你找借口跑了，后来在公司待着很别扭。',
    goldSentence: '躲得过初一。',
    probability: 0.15,
  },
];
