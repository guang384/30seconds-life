import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'separationanxiety',
  name: '分离焦虑',
  description: '你很怕和亲密的人分开...',
  icon: '🥺',
  color: '#8B5CF6',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['分离', '焦虑', '依恋'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你的伴侣要出差一周。虽然理智告诉你只是一周，但你已经开始焦虑了：他要是不联系我怎么办？他会不会出事？',
      choices: [
        { id: 'A', text: '追问', resultText: '你追问具体安排...', nextStepId: 'step2_ask' },
        { id: 'B', text: '联系', resultText: '你要求多联系...', nextStepId: 'step2_contact' },
        { id: 'C', text: '分散', resultText: '你分散注意力...', nextStepId: 'step2_distract' },
        { id: 'D', text: '接受', resultText: '你接受分开...', nextStepId: 'step2_accept' },
      ],
    },
    'step2_ask': {
      id: 'step2_ask',
      content: '你问了很多细节。他笑着说："我又不是不回来了。"',
      choices: [
        { id: 'A', text: '安心', resultText: '你安心了一点...', nextStepId: 'ending_normal' },
        { id: 'B', text: '还是担心', resultText: '你还是很担心...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_contact': {
      id: 'step2_contact',
      content: '你要求他每天至少打3个电话。他答应了。',
      choices: [
        { id: 'A', text: '满足', resultText: '你满足了...', nextStepId: 'ending_good' },
        { id: 'B', text: '过分', resultText: '你有点过分了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_distract': {
      id: 'step2_distract',
      content: '你约了朋友吃饭、看剧，让自己忙起来。',
      choices: [
        { id: 'A', text: '有效', resultText: '有效...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是想', resultText: '你还是很想...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你深呼吸，告诉自己：他爱我，会平安回来的。',
      choices: [
        { id: 'A', text: '平静', resultText: '你平静了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '还是焦虑', resultText: '你还是很焦虑...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'separationanxiety',
    type: 'perfect',
    name: '学会信任',
    description: '你学会了信任和独立。',
    goldSentence: '信任是爱的基础。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'separationanxiety',
    type: 'good',
    name: '找到平衡',
    description: '你找到了表达需求和信任的平衡。',
    goldSentence: '平衡是艺术。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'separationanxiety',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'separationanxiety',
    type: 'awkward',
    name: '依赖过重',
    description: '你可能有点依赖过重了。',
    goldSentence: '独立是成长。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'separationanxiety',
    type: 'bad',
    name: '恶性循环',
    description: '分离焦虑越来越严重。',
    goldSentence: '寻求专业帮助。',
    probability: 0.10,
  },
];
