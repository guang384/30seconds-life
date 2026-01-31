import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'trustissues',
  name: '信任问题',
  description: '你很难相信别人，总觉得会被骗...',
  icon: '🔒',
  color: '#1E40AF',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['信任', '防备', '关系'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你曾经被信任的人伤害过。现在很难再相信别人。新朋友对你好，你觉得有目的；伴侣说爱你，你觉得是假的。',
      choices: [
        { id: 'A', text: '防备', resultText: '你继续防备...', nextStepId: 'step2_guard' },
        { id: 'B', text: '尝试', resultText: '你尝试信任...', nextStepId: 'step2_try' },
        { id: 'C', text: '疗愈', resultText: '你寻求疗愈...', nextStepId: 'step2_heal' },
        { id: 'D', text: '接受', resultText: '你接受过去...', nextStepId: 'step2_accept' },
      ],
    },
    'step2_guard': {
      id: 'step2_guard',
      content: '你保持防备。关系无法深入。',
      choices: [
        { id: 'A', text: '孤独', resultText: '你很孤独...', nextStepId: 'ending_bad' },
        { id: 'B', text: '安全', resultText: '你有安全感...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_try': {
      id: 'step2_try',
      content: '你决定冒险信任一次。对方没有辜负你。',
      choices: [
        { id: 'A', text: '突破', resultText: '你突破了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '受伤', resultText: '你又受伤了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_heal': {
      id: 'step2_heal',
      content: '你通过心理咨询处理过去的创伤。',
      choices: [
        { id: 'A', text: '疗愈', resultText: '你被疗愈了...', nextStepId: 'ending_good' },
        { id: 'B', text: '困难', resultText: '很困难...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你对自己说：过去不能定义未来。',
      choices: [
        { id: 'A', text: '释然', resultText: '你释然了...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续', resultText: '你继续生活...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'trustissues',
    type: 'perfect',
    name: '重新信任',
    description: '你学会了重新信任他人。',
    goldSentence: '信任是勇气。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'trustissues',
    type: 'good',
    name: '开始疗愈',
    description: '你开始疗愈过去的创伤。',
    goldSentence: '疗愈是可能的。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'trustissues',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'trustissues',
    type: 'awkward',
    name: '有防备',
    description: '你还是有防备心。',
    goldSentence: '防备是保护。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'trustissues',
    type: 'bad',
    name: '无法信任',
    description: '你无法建立信任关系。',
    goldSentence: '信任需要勇气。',
    probability: 0.10,
  },
];
