import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'dissociation',
  name: '解离体验',
  description: '你突然感觉不真实，像在做梦...',
  icon: '😵‍💫',
  color: '#6366F1',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['解离', '不真实', '创伤'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你正在走路，突然感觉周围的一切都不真实了。像在做梦，像隔着一层玻璃。你很害怕，但动不了。',
      choices: [
        { id: 'A', text: '恐慌', resultText: '你很恐慌...', nextStepId: 'step2_panic' },
        { id: 'B', text: '镇定', resultText: '你强迫自己镇定...', nextStepId: 'step2_calm' },
        { id: 'C', text: '找人', resultText: '你找人求助...', nextStepId: 'step2_help' },
        { id: 'D', text: '接受', resultText: '你接受这种感觉...', nextStepId: 'step2_accept' },
      ],
    },
    'step2_panic': {
      id: 'step2_panic',
      content: '你很害怕，心跳加速。解离感更强了。',
      choices: [
        { id: 'A', text: '严重', resultText: '越来越严重...', nextStepId: 'ending_bad' },
        { id: 'B', text: '缓解', resultText: '你试着缓解...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_calm': {
      id: 'step2_calm',
      content: '你深呼吸，告诉自己：这是解离，不会伤害我。',
      choices: [
        { id: 'A', text: '缓解', resultText: '你缓解了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还在', resultText: '还在持续...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_help': {
      id: 'step2_help',
      content: '你给朋友打电话。朋友说："我在，你没事的。"',
      choices: [
        { id: 'A', text: '安心', resultText: '你安心了...', nextStepId: 'ending_good' },
        { id: 'B', text: '没接', resultText: '朋友没接...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你接受这种感觉，不反抗。慢慢缓解了。',
      choices: [
        { id: 'A', text: '缓解', resultText: '你缓解了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '还在', resultText: '还在持续...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'dissociation',
    type: 'perfect',
    name: '学会应对',
    description: '你学会了应对解离体验。',
    goldSentence: '接纳就是疗愈。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'dissociation',
    type: 'good',
    name: '获得支持',
    description: '你获得了朋友的支持。',
    goldSentence: '有人陪真好。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'dissociation',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'dissociation',
    type: 'awkward',
    name: '很害怕',
    description: '你很害怕这种感觉。',
    goldSentence: '害怕是正常的。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'dissociation',
    type: 'bad',
    name: '恶性循环',
    description: '解离越来越频繁。',
    goldSentence: '寻求专业帮助。',
    probability: 0.10,
  },
];
