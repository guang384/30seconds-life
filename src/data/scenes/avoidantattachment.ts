import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'avoidantattachment',
  name: '回避依恋',
  description: '恋爱中对方总说"我没事"，但其实心里有事...',
  icon: '🧊',
  color: '#6366F1',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['依恋', '回避', '亲密关系'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你的伴侣总是很独立，很少表达情感。你问"怎么了"，他说"我没事"。但你知道他心里有事。他越是这样，你越想靠近，他反而躲得更远。',
      choices: [
        { id: 'A', text: '追问', resultText: '你追问到底...', nextStepId: 'step2_ask' },
        { id: 'B', text: '等待', resultText: '你给他空间...', nextStepId: 'step2_wait' },
        { id: 'C', text: '表达', resultText: '你表达你的感受...', nextStepId: 'step2_express' },
        { id: 'D', text: '离开', resultText: '你觉得太累了...', nextStepId: 'step2_leave' },
      ],
    },
    'step2_ask': {
      id: 'step2_ask',
      content: '你追问："你到底怎么了？我们不能好好说吗？"他说："我习惯一个人扛。"',
      choices: [
        { id: 'A', text: '生气', resultText: '你很生气...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '理解', resultText: '你试着理解...', nextStepId: 'ending_good' },
      ],
    },
    'step2_wait': {
      id: 'step2_wait',
      content: '你给他空间。过了一会儿，他主动跟你说："谢谢你愿意等我。"',
      choices: [
        { id: 'A', text: '欣慰', resultText: '你很欣慰...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是不说', resultText: '他还是不说...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_express': {
      id: 'step2_express',
      content: '你说："我感觉到你在疏远我，这让我很难过。我希望你能信任我。"',
      choices: [
        { id: 'A', text: '打开', resultText: '他开始敞开心扉...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '沉默', resultText: '他沉默了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_leave': {
      id: 'step2_leave',
      content: '你想："算了，我受不了这种冷暴力。"',
      choices: [
        { id: 'A', text: '分手', resultText: '你提出了分手...', nextStepId: 'ending_bad' },
        { id: 'B', text: '再想想', resultText: '你再想想...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'avoidantattachment',
    type: 'perfect',
    name: '建立信任',
    description: '你们建立了更深的信任，他学会了依赖你。',
    goldSentence: '爱需要时间。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'avoidantattachment',
    type: 'good',
    name: '互相理解',
    description: '你们互相理解，找到适合的相处方式。',
    goldSentence: '理解是爱的前提。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'avoidantattachment',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力，结果需要时间。',
    goldSentence: '改变需要时间。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'avoidantattachment',
    type: 'awkward',
    name: '有冲突',
    description: '你们有了一些冲突，但这是沟通的开始。',
    goldSentence: '冲突也是沟通。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'avoidantattachment',
    type: 'bad',
    name: '分开',
    description: '你们因为无法建立亲密而分开。',
    goldSentence: '不合适就放手。',
    probability: 0.10,
  },
];
