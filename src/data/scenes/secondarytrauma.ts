import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'secondarytrauma',
  name: '替代性创伤',
  description: '你看了太多负面新闻，感觉自己也在经历创伤...',
  icon: '📺',
  color: '#1E293B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['替代性创伤', '新闻', '心理'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你看了很多负面新闻：灾难、暴力、不公。你开始做噩梦，心情低落，好像自己亲身经历过一样。',
      choices: [
        { id: 'A', text: '继续', resultText: '你继续刷新闻...', nextStepId: 'step2_continue' },
        { id: 'B', text: '停止', resultText: '你停止刷新闻...', nextStepId: 'step2_stop' },
        { id: 'C', text: '调节', resultText: '你做些别的事调节...', nextStepId: 'step2_distract' },
        { id: 'D', text: '求助', resultText: '你找人聊聊...', nextStepId: 'step2_talk' },
      ],
    },
    'step2_continue': {
      id: 'step2_continue',
      content: '你继续刷。越来越难受。',
      choices: [
        { id: 'A', text: '严重', resultText: '越来越严重...', nextStepId: 'ending_bad' },
        { id: 'B', text: '麻木', resultText: '你麻木了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_stop': {
      id: 'step2_stop',
      content: '你卸载了新闻App。感觉好多了。',
      choices: [
        { id: 'A', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_good' },
        { id: 'B', text: '无聊', resultText: '你感觉很无聊...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_distract': {
      id: 'step2_distract',
      content: '你出门走走，看喜剧，和朋友聊天。',
      choices: [
        { id: 'A', text: '恢复', resultText: '你恢复了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '还是难受', resultText: '你还是很难受...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '朋友说："新闻看看就好，别往心里去。"',
      choices: [
        { id: 'A', text: '被安慰', resultText: '你被安慰了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是难受', resultText: '你还是很难受...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'secondarytrauma',
    type: 'perfect',
    name: '学会调节',
    description: '你学会了调节替代性创伤。',
    goldSentence: '调节是种能力。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'secondarytrauma',
    type: 'good',
    name: '及时止损',
    description: '你及时停止了信息摄入。',
    goldSentence: '止损是智慧。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'secondarytrauma',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'secondarytrauma',
    type: 'awkward',
    name: '有影响',
    description: '负面新闻对你有影响。',
    goldSentence: '信息要筛选。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'secondarytrauma',
    type: 'bad',
    name: '创伤加重',
    description: '替代性创伤越来越严重。',
    goldSentence: '远离负面信息。',
    probability: 0.10,
  },
];
