import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'careerburnout',
  name: '职业倦怠',
  description: '你工作没有热情了，只想躺平...',
  icon: '💼',
  color: '#64748B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['职业', '倦怠', '动力'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你在这家公司工作5年了。每天上班像行尸走肉，做什么都提不起劲。你知道这样不对，但就是改变不了。',
      choices: [
        { id: 'A', text: '坚持', resultText: '你决定继续坚持...', nextStepId: 'step2_persist' },
        { id: 'B', text: '跳槽', resultText: '你准备跳槽...', nextStepId: 'step2_change' },
        { id: 'C', text: '休息', resultText: '你申请休假...', nextStepId: 'step2_rest' },
        { id: 'D', text: '寻找', resultText: '你寻找意义...', nextStepId: 'step2_search' },
      ],
    },
    'step2_persist': {
      id: 'step2_persist',
      content: '你继续坚持。但越来越痛苦。',
      choices: [
        { id: 'A', text: '崩溃', resultText: '你崩溃了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '麻木', resultText: '你麻木了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_change': {
      id: 'step2_change',
      content: '你开始投简历。面试时找到了久违的热情。',
      choices: [
        { id: 'A', text: '跳槽', resultText: '你跳槽了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '困难', resultText: '跳槽很难...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_rest': {
      id: 'step2_rest',
      content: '你休假一周。回来时感觉好多了。',
      choices: [
        { id: 'A', text: '恢复', resultText: '你恢复了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是倦怠', resultText: '还是倦怠...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_search': {
      id: 'step2_search',
      content: '你问自己：工作的意义是什么？你开始重新思考。',
      choices: [
        { id: 'A', text: '找到', resultText: '你找到了...', nextStepId: 'ending_good' },
        { id: 'B', text: '迷茫', resultText: '你很迷茫...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'careerburnout',
    type: 'perfect',
    name: '重新开始',
    description: '你找到了新的方向，重新出发。',
    goldSentence: '改变是成长。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'careerburnout',
    type: 'good',
    name: '恢复活力',
    description: '你通过休息或思考找回了动力。',
    goldSentence: '休息是为了走更远。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'careerburnout',
    type: 'normal',
    name: '尽力了',
    description: '你做了选择。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'careerburnout',
    type: 'awkward',
    name: '还在挣扎',
    description: '你还在和倦怠作斗争。',
    goldSentence: '斗争是长期的。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'careerburnout',
    type: 'bad',
    name: '身心俱疲',
    description: '你完全被倦怠击垮。',
    goldSentence: '健康是本钱。',
    probability: 0.10,
  },
];
