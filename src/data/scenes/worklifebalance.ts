import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'worklifebalance',
  name: '工作与生活失衡',
  description: '你每天工作12小时，已经没有生活了...',
  icon: '⚖️',
  color: '#F59E0B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['平衡', '工作', '生活'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你已经连续加班3个月了。每天晚上10点下班，周末也要工作。你感觉身体被掏空，女朋友也快跑了。你问自己：这样值得吗？',
      choices: [
        { id: 'A', text: '继续', resultText: '你决定继续...', nextStepId: 'step2_continue' },
        { id: 'B', text: '改变', resultText: '你决定改变...', nextStepId: 'step2_change' },
        { id: 'C', text: '沟通', resultText: '你找领导沟通...', nextStepId: 'step2_talk' },
        { id: 'D', text: '辞职', resultText: '你想辞职...', nextStepId: 'step2_quit' },
      ],
    },
    'step2_continue': {
      id: 'step2_continue',
      content: '你想：再忍忍就好了。身体越来越差。',
      choices: [
        { id: 'A', text: '崩溃', resultText: '你崩溃了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '习惯', resultText: '你习惯了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_change': {
      id: 'step2_change',
      content: '你开始设定界限：晚上9点后不工作，周末不加班。',
      choices: [
        { id: 'A', text: '有效', resultText: '生活变好了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '困难', resultText: '很难做到...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '你跟领导说："工作量太大了，我需要支持。"领导说考虑一下。',
      choices: [
        { id: 'A', text: '改善', resultText: '情况改善了...', nextStepId: 'ending_good' },
        { id: 'B', text: '无效', resultText: '没有改善...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_quit': {
      id: 'step2_quit',
      content: '你想辞职，但想到房租和生活费，又犹豫了。',
      choices: [
        { id: 'A', text: '决定', resultText: '你决定了...', nextStepId: 'ending_good' },
        { id: 'B', text: '留下', resultText: '你留下了...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'worklifebalance',
    type: 'perfect',
    name: '找到平衡',
    description: '你成功找到了工作与生活的平衡。',
    goldSentence: '平衡是种能力。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'worklifebalance',
    type: 'good',
    name: '改善环境',
    description: '你通过沟通改善了工作环境。',
    goldSentence: '沟通带来改变。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'worklifebalance',
    type: 'normal',
    name: '尽力了',
    description: '你做了选择。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'worklifebalance',
    type: 'awkward',
    name: '还在挣扎',
    description: '你还在和工作生活平衡作斗争。',
    goldSentence: '斗争是长期的。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'worklifebalance',
    type: 'bad',
    name: '身心俱疲',
    description: '你身体和心理都出了问题。',
    goldSentence: '健康是本钱。',
    probability: 0.10,
  },
];
