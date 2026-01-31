import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'selfidentity',
  name: '自我认同',
  description: '你30岁，还在找自己到底想要什么...',
  icon: '🧭',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['自我认同', '30岁', '迷茫'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你30岁了。同学有的已经结婚生子，有的已经事业有成，有的已经找到人生方向。你呢？还不知道自己真正想要什么。每次别人问"你以后想做什么"，你都无法回答。',
      choices: [
        { id: 'A', text: '焦虑', resultText: '你很焦虑...', nextStepId: 'step2_anxious' },
        { id: 'B', text: '探索', resultText: '你开始探索...', nextStepId: 'step2_explore' },
        { id: 'C', text: '接受', resultText: '你接受迷茫...', nextStepId: 'step2_accept' },
        { id: 'D', text: '问人', resultText: '你问别人的意见...', nextStepId: 'step2_ask' },
      ],
    },
    'step2_anxious': {
      id: 'step2_anxious',
      content: '你越想越焦虑，觉得自己是个失败者。',
      choices: [
        { id: 'A', text: '陷进去', resultText: '你陷进去了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '停止', resultText: '你停止想了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_explore': {
      id: 'step2_explore',
      content: '你开始尝试新事物：学画画、烘焙、健身、编程...',
      choices: [
        { id: 'A', text: '发现', resultText: '你发现了兴趣...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '还是迷茫', resultText: '你还是很迷茫...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你突然想通了：迷茫就迷茫吧，人生本来就没有标准答案。',
      choices: [
        { id: 'A', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续', resultText: '你继续生活...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_ask': {
      id: 'step2_ask',
      content: '你问身边的人。有人说你应该稳定下来，有人说应该追求梦想。你更乱了。',
      choices: [
        { id: 'A', text: '自己决定', resultText: '你决定自己决定...', nextStepId: 'ending_good' },
        { id: 'B', text: '更乱', resultText: '你更乱了...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'selfidentity',
    type: 'perfect',
    name: '找到方向',
    description: '你在探索中找到了自己热爱的事。',
    goldSentence: '答案在路上。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'selfidentity',
    type: 'good',
    name: '自我接纳',
    description: '你学会了接纳迷茫，与自己和解。',
    goldSentence: '和过去的自己和解。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'selfidentity',
    type: 'normal',
    name: '小插曲',
    description: "只是人生的一个阶段。",
    goldSentence: '30而已。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'selfidentity',
    type: 'awkward',
    name: '有点焦虑',
    description: '你还是会迷茫，但已经学会面对。',
    goldSentence: '承认迷茫是勇敢的。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'selfidentity',
    type: 'bad',
    name: '迷失方向',
    description: '你陷入了自我怀疑中无法自拔。',
    goldSentence: '不要否定自己。',
    probability: 0.10,
  },
];
