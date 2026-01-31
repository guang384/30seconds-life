import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'addiction',
  name: '成瘾行为',
  description: '你明知道不好，但停不下来...',
  icon: '🎰',
  color: '#7C3AED',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['成瘾', '戒除', '自控'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你每天要刷3小时短视频，知道这样很浪费时间，但就是停不下来。每次刷完都很空虚，但下次还是会继续。你意识到自己可能上瘾了。',
      choices: [
        { id: 'A', text: '卸载', resultText: '你卸载了App...', nextStepId: 'step2_uninstall' },
        { id: 'B', text: '限制', resultText: '你设置了使用限制...', nextStepId: 'step2_limit' },
        { id: 'C', text: '替代', resultText: '你找别的事做...', nextStepId: 'step2_replace' },
        { id: 'D', text: '接受', resultText: '你接受了...', nextStepId: 'step2_accept' },
      ],
    },
    'step2_uninstall': {
      id: 'step2_uninstall',
      content: '你卸载了App。但一天后又装回来了。',
      choices: [
        { id: 'A', text: '失败', resultText: '失败了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '再试', resultText: '你再试一次...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_limit': {
      id: 'step2_limit',
      content: '你设置了每日使用限制。被打断时很难受。',
      choices: [
        { id: 'A', text: '坚持', resultText: '你坚持住了...', nextStepId: 'ending_good' },
        { id: 'B', text: '绕过', resultText: '你绕过了限制...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_replace': {
      id: 'step2_replace',
      content: '你开始运动、读书。慢慢忘记了刷视频。',
      choices: [
        { id: 'A', text: '成功', resultText: '你成功了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '还想', resultText: '你还是想刷...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你想：算了，这就是现代生活。',
      choices: [
        { id: 'A', text: '继续', resultText: '你继续刷...', nextStepId: 'ending_bad' },
        { id: 'B', text: '改变', resultText: '你决定改变...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'addiction',
    type: 'perfect',
    name: '成功戒除',
    description: '你用替代法成功戒除了成瘾行为。',
    goldSentence: '替代比戒除更容易。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'addiction',
    type: 'good',
    name: '学会控制',
    description: '你学会了控制成瘾行为。',
    goldSentence: '自控是力量。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'addiction',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'addiction',
    type: 'awkward',
    name: '反复',
    description: '你反复在戒除和复发之间。',
    goldSentence: '改变需要时间。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'addiction',
    type: 'bad',
    name: '深陷其中',
    description: '你完全被成瘾控制。',
    goldSentence: '成瘾是种病。',
    probability: 0.10,
  },
];
