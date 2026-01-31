import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'postpartum',
  name: '产后情绪',
  description: '生完孩子后，你经常莫名想哭...',
  icon: '👶',
  color: '#EC4899',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['产后', '抑郁', '情绪'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你刚生完孩子2周。大家都很开心，但你却经常想哭。半夜喂奶时，你突然觉得自己很失败。你知道这样不对，但控制不住。',
      choices: [
        { id: 'A', text: '压抑', resultText: '你选择压抑...', nextStepId: 'step2_suppress' },
        { id: 'B', text: '倾诉', resultText: '你找老公倾诉...', nextStepId: 'step2_talk' },
        { id: 'C', text: '就医', resultText: '你去看医生...', nextStepId: 'step2_doctor' },
        { id: 'D', text: '接受', resultText: '你接受这种情绪...', nextStepId: 'step2_accept' },
      ],
    },
    'step2_suppress': {
      id: 'step2_suppress',
      content: '你告诉自己：要坚强，不能哭。但情绪越来越糟。',
      choices: [
        { id: 'A', text: '严重', resultText: '越来越严重...', nextStepId: 'ending_bad' },
        { id: 'B', text: '爆发', resultText: '你爆发了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '老公说："产后情绪波动是正常的，我陪你。"你感觉好一点了。',
      choices: [
        { id: 'A', text: '被支持', resultText: '你被支持了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是难过', resultText: '你还是很难过...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_doctor': {
      id: 'step2_doctor',
      content: '医生说是产后抑郁初期，建议休息和心理辅导。',
      choices: [
        { id: 'A', text: '接受治疗', resultText: '你接受治疗...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '担心', resultText: '你很担心...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你对自己说：这是激素变化，不是我的错。',
      choices: [
        { id: 'A', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续', resultText: '你继续生活...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'postpartum',
    type: 'perfect',
    name: '及时求助',
    description: '你及时就医，产后情绪得到了缓解。',
    goldSentence: '求助是勇敢的。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'postpartum',
    type: 'good',
    name: '获得支持',
    description: '你获得了家人的支持。',
    goldSentence: '家是港湾。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'postpartum',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'postpartum',
    type: 'awkward',
    name: '独自承受',
    description: '你在独自承受。',
    goldSentence: '别独自承受。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'postpartum',
    type: 'bad',
    name: '越来越严重',
    description: '产后情绪越来越严重。',
    goldSentence: '要照顾好自己。',
    probability: 0.10,
  },
];
