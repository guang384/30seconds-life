import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'interview',
  name: '面试翻车',
  description: '面试时，HR问了一个你完全不会的问题...',
  icon: '📋',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['面试', '职场', '紧张'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你通过了技术面，来到了HR面。HR微笑着问："你对我们公司有什么了解？了解我们的企业文化吗？"你脑子一片空白——你连公司叫什么都快忘了，只记得工资开得高。',
      choices: [
        { id: 'A', text: '老实说', resultText: '你说"了解不多"...', nextStepId: 'step2_honest' },
        { id: 'B', text: '瞎编', resultText: '你开始瞎编...', nextStepId: 'step2_lie' },
        { id: 'C', text: '转移话题', resultText: '你问HR问题...', nextStepId: 'step2_divert' },
        { id: 'D', text: '承认紧张', resultText: '你说"我有点紧张"...', nextStepId: 'step2_nervous' },
      ],
    },
    'step2_honest': {
      id: 'step2_honest',
      content: '"不好意思，我了解得不够深入，但我可以说我看好贵司的..."你努力找话题。HR点点头。',
      choices: [
        { id: 'A', text: '继续补充', resultText: '你补充了一些...', nextStepId: 'ending_normal' },
        { id: 'B', text: '结束话题', resultText: '你结束了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_lie': {
      id: 'step2_lie',
      content: '`我了解到贵司的价值观是...`你刚开始编，HR打断你："你说的好像是隔壁公司的吧？"',
      choices: [
        { id: 'A', text: '圆谎', resultText: '你试图圆...', nextStepId: 'ending_bad' },
        { id: 'B', text: '道歉', resultText: '你道歉了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_divert': {
      id: 'step2_divert',
      content: '"我更想了解您在公司工作的感受。"你把话题转移给HR。她笑了笑。',
      choices: [
        { id: 'A', text: '认真听', resultText: '你认真听...', nextStepId: 'ending_good' },
        { id: 'B', text: '太过', resultText: '你表现过度...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_nervous': {
      id: 'step2_nervous',
      content: '"我今天有点紧张..."你说完，HR笑了："没关系，紧张很正常。"你松了口气。',
      choices: [
        { id: 'A', text: '调整状态', resultText: '你深呼吸...', nextStepId: 'ending_good' },
        { id: 'B', text: '更紧张', resultText: '你更紧张了...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'interview',
    type: 'perfect',
    name: '面试通过',
    description: 'HR觉得你很真诚，给了你offer！',
    goldSentence: '真诚是必杀技。',
    probability: 0.10,
  },
  {
    id: 'ending_good',
    sceneId: 'interview',
    type: 'good',
    name: '有戏',
    description: 'HR对你印象不错，进入了待定名单。',
    goldSentence: '表现不错。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'interview',
    type: 'normal',
    name: '尽力了',
    description: '面试结束了，结果不重要，过程尽力了。',
    goldSentence: '重在参与。',
    probability: 0.30,
  },
  {
    id: 'ending_awkward',
    sceneId: 'interview',
    type: 'awkward',
    name: '有点尴尬',
    description: '气氛有点尴尬，但你尽力了。',
    goldSentence: '下次会更好。',
    probability: 0.25,
  },
  {
    id: 'ending_bad',
    sceneId: 'interview',
    type: 'bad',
    name: '彻底搞砸',
    description: '你表现失常，HR面露难色。',
    goldSentence: '准备不充分。',
    probability: 0.10,
  },
];
