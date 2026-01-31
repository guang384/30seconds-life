import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'lowselfesteem',
  name: '低自尊',
  description: '你觉得自己不够好，不值得被爱...',
  icon: '💔',
  color: '#64748B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['自尊', '自我价值', '心理'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你觉得自己什么都不如别人。别人夸你，你觉得是客气；别人对你好，你觉得不配。你经常怀疑自己的价值。',
      choices: [
        { id: 'A', text: '努力', resultText: '你更努力了...', nextStepId: 'step2_work' },
        { id: 'B', text: '比较', resultText: '你继续比较...', nextStepId: 'step2_compare' },
        { id: 'C', text: '求助', resultText: '你寻求帮助...', nextStepId: 'step2_help' },
        { id: 'D', text: '肯定', resultText: '你尝试自我肯定...', nextStepId: 'step2_affirm' },
      ],
    },
    'step2_work': {
      id: 'step2_work',
      content: '你更努力了，但无论怎么做都觉得不够。',
      choices: [
        { id: 'A', text: '疲惫', resultText: '你很疲惫...', nextStepId: 'ending_bad' },
        { id: 'B', text: '进步', resultText: '你有了进步...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_compare': {
      id: 'step2_compare',
      content: '你继续和厉害的人比较，越来越自卑。',
      choices: [
        { id: 'A', text: '低落', resultText: '你很低落...', nextStepId: 'ending_bad' },
        { id: 'B', text: '停止', resultText: '你决定停止...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_help': {
      id: 'step2_help',
      content: '你去看心理咨询。咨询师帮你看到了自己的价值。',
      choices: [
        { id: 'A', text: '疗愈', resultText: '你被疗愈了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '困难', resultText: '很困难...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_affirm': {
      id: 'step2_affirm',
      content: '你每天对自己说：我值得被爱。刚开始不信，慢慢开始相信了。',
      choices: [
        { id: 'A', text: '自信', resultText: '你自信了...', nextStepId: 'ending_good' },
        { id: 'B', text: '一般', resultText: '你感觉一般...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'lowselfesteem',
    type: 'perfect',
    name: '自我疗愈',
    description: '你通过专业帮助提升了自尊。',
    goldSentence: '你值得。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'lowselfesteem',
    type: 'good',
    name: '自我肯定',
    description: '你学会了自我肯定。',
    goldSentence: '肯定自己是第一步。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'lowselfesteem',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'lowselfesteem',
    type: 'awkward',
    name: '还在挣扎',
    description: '你还在和低自尊作斗争。',
    goldSentence: '斗争是长期的。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'lowselfesteem',
    type: 'bad',
    name: '深陷其中',
    description: '低自尊越来越严重。',
    goldSentence: '寻求专业帮助。',
    probability: 0.10,
  },
];
