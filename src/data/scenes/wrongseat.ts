import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'wrongseat',
  name: '坐错位置',
  description: '你坐了别人的位置，还不肯让...',
  icon: '💺',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['公共交通', '座位', '尴尬'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '高铁上，你找到了自己的座位号坐下。刚想闭眼休息，一个大汉走过来："这是我的位置。"你低头看票——没错啊。你抬头看他，他也低头看票。',
      choices: [
        { id: 'A', text: '让座', resultText: '你站起来...', nextStepId: 'step2_yield' },
        { id: 'B', text: '核对', resultText: '你说"我看看"...', nextStepId: 'step2_check' },
        { id: 'C', text: '坚持', resultText: '你说"是我的位置"...', nextStepId: 'step2_insist' },
        { id: 'D', text: '找乘务员', resultText: '你说"找乘务员来"...', nextStepId: 'step2_staff' },
      ],
    },
    'step2_yield': {
      id: 'step2_yield',
      content: '你站起来让他。大汉说"谢谢"，然后坐下了。你发现旁边有个空座，虽然不是你的，但没人，你坐下了。',
      choices: [
        { id: 'A', text: '接受', resultText: '你坐下了...', nextStepId: 'ending_good' },
        { id: 'B', text: '心里不舒服', resultText: '你有点不爽...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_check': {
      id: 'step2_check',
      content: '你拿出票核对，发现...你坐的是5车5A，他的是5车5B。你们是邻座。你指向旁边："5B在这里。"',
      choices: [
        { id: 'A', text: '道歉', resultText: '你说"不好意思"...', nextStepId: 'ending_normal' },
        { id: 'B', text: '开玩笑', resultText: '你开了个玩笑...', nextStepId: 'ending_good' },
      ],
    },
    'step2_insist': {
      id: 'step2_insist',
      content: '"这就是我的位置。"你坚持。大汉也急了，叫来了乘务员。',
      choices: [
        { id: 'A', text: '让乘务员判断', resultText: '你让乘务员看...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '继续争论', resultText: '你继续争论...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_staff': {
      id: 'step2_staff',
      content: '乘务员来了，看了看你们的票，说："先生，您的票是明天的。"你一看——果然。',
      choices: [
        { id: 'A', text: '道歉', resultText: '你连忙道歉...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '下车', resultText: '你赶紧下车...', nextStepId: 'ending_bad' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'wrongseat',
    type: 'perfect',
    name: '意外之喜',
    description: '大汉是老乡，你们聊了一路，还交换了联系方式。',
    goldSentence: '缘分妙不可言。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'wrongseat',
    type: 'good',
    name: '和平解决',
    description: '你们互相理解，各自坐下，旅途顺利。',
    goldSentence: '退一步海阔天空。',
    probability: 0.30,
  },
  {
    id: 'ending_normal',
    sceneId: 'wrongseat',
    type: 'normal',
    name: '小误会',
    description: '说清楚就好了，没人受伤。',
    goldSentence: '沟通很重要。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'wrongseat',
    type: 'awkward',
    name: '有点丢人',
    description: '整个车厢都在看你们，你脸红了半路。',
    goldSentence: '尴尬是旅途的调味剂。',
    probability: 0.20,
  },
  {
    id: 'ending_bad',
    sceneId: 'wrongseat',
    type: 'bad',
    name: '超级尴尬',
    description: '你发现自己错了，而且错的离谱。',
    goldSentence: '确认再确认。',
    probability: 0.07,
  },
];
