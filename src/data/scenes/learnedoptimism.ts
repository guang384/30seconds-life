import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'learnedoptimism',
  name: '习得性乐观',
  description: '你遇到挫折，总能积极看待...',
  icon: '🌈',
  color: '#10B981',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['乐观', '积极', '心态'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你失业了。别人觉得你很惨，但你觉得：正好休息一下，重新思考方向。你总是能从小事中找到积极的一面。',
      choices: [
        { id: 'A', text: '庆祝', resultText: '你庆祝一下...', nextStepId: 'step2_celebrate' },
        { id: 'B', text: '计划', resultText: '你制定计划...', nextStepId: 'step2_plan' },
        { id: 'C', text: '分享', resultText: '你分享乐观...', nextStepId: 'step2_share' },
        { id: 'D', text: '反思', resultText: '你反思成长...', nextStepId: 'step2_reflect' },
      ],
    },
    'step2_celebrate': {
      id: 'step2_celebrate',
      content: '你给自己放个假，出去旅行。',
      choices: [
        { id: 'A', text: '充电', resultText: '你充电了...', nextStepId: 'ending_good' },
        { id: 'B', text: '回来', resultText: '你回来了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_plan': {
      id: 'step2_plan',
      content: '你开始找工作、学新技能。很快找到了新机会。',
      choices: [
        { id: 'A', text: '成功', resultText: '你成功了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '继续', resultText: '你继续努力...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_share': {
      id: 'step2_share',
      content: '你把乐观分享给朋友。朋友也被你感染了。',
      choices: [
        { id: 'A', text: '影响', resultText: '你影响了别人...', nextStepId: 'ending_good' },
        { id: 'B', text: '开心', resultText: '你很开心...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_reflect': {
      id: 'step2_reflect',
      content: '你想：这次经历让我学到了什么？',
      choices: [
        { id: 'A', text: '成长', resultText: '你成长了...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续', resultText: '你继续生活...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'learnedoptimism',
    type: 'perfect',
    name: '乐观成功',
    description: '你的乐观帮助你度过了难关。',
    goldSentence: '乐观是力量。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'learnedoptimism',
    type: 'good',
    name: '积极影响',
    description: '你的乐观影响了身边的人。',
    goldSentence: '乐观会传染。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'learnedoptimism',
    type: 'normal',
    name: '尽力了',
    description: '你做了选择。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'learnedoptimism',
    type: 'awkward',
    name: '盲目乐观',
    description: '你的乐观可能有点盲目。',
    goldSentence: '现实要面对。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'learnedoptimism',
    type: 'bad',
    name: '盲目乐观的后果',
    description: '盲目乐观导致问题积累。',
    goldSentence: '乐观要适度。',
    probability: 0.10,
  },
];
