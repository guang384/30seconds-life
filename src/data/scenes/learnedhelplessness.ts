import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'learnedhelplessness',
  name: '习得性无助',
  description: '你觉得自己怎么努力都没用，所以不再努力了...',
  icon: '🪤',
  color: '#6B7280',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['习得性无助', '抑郁', '动力'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你曾经很努力，但每次都失败。慢慢地，你开始觉得：努力有什么用？反正结果都一样。现在有新的机会，但你已经没有动力去争取了。',
      choices: [
        { id: 'A', text: '尝试', resultText: '你决定再试一次...', nextStepId: 'step2_try' },
        { id: 'B', text: '放弃', resultText: '你决定放弃...', nextStepId: 'step2_giveup' },
        { id: 'C', text: '反思', resultText: '你反思过去...', nextStepId: 'step2_reflect' },
        { id: 'D', text: '找人', resultText: '你找朋友聊聊...', nextStepId: 'step2_talk' },
      ],
    },
    'step2_try': {
      id: 'step2_try',
      content: '你决定再试一次。虽然心里没底，但你迈出了第一步。',
      choices: [
        { id: 'A', text: '成功', resultText: '竟然成功了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '失败', resultText: '又失败了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_giveup': {
      id: 'step2_giveup',
      content: '你想："算了，不挣扎了。"',
      choices: [
        { id: 'A', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '空虚', resultText: '你感觉很空虚...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_reflect': {
      id: 'step2_reflect',
      content: '你想：过去的失败，是因为方法不对，还是真的不行？你开始分析。',
      choices: [
        { id: 'A', text: '发现', resultText: '你发现了问题...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是迷茫', resultText: '你还是很迷茫...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '朋友说："你之前失败，不代表这次也会失败。试试看？"',
      choices: [
        { id: 'A', text: '被鼓励', resultText: '你被鼓励了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是怀疑', resultText: '你还是很怀疑...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'learnedhelplessness',
    type: 'perfect',
    name: '打破循环',
    description: '你打破了习得性无助的循环，重新找回自信。',
    goldSentence: '行动打破恐惧。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'learnedhelplessness',
    type: 'good',
    name: '找到原因',
    description: '你找到了过去失败的原因，准备重新开始。',
    goldSentence: '反思是成长的开始。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'learnedhelplessness',
    type: 'normal',
    name: '尽力了',
    description: '你做了选择，无论结果如何。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'learnedhelplessness',
    type: 'awkward',
    name: '还在挣扎',
    description: '你还在和习得性无助作斗争。',
    goldSentence: '斗争是长期的。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'learnedhelplessness',
    type: 'bad',
    name: '深陷其中',
    description: '你完全放弃了挣扎。',
    goldSentence: '别放弃自己。',
    probability: 0.10,
  },
];
