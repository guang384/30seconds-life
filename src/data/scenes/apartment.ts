import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'apartment',
  name: '邻居装修',
  description: '周末想睡懒觉，楼上开始电钻钻墙...',
  icon: '🔨',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['邻居', '装修', '噪音'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '周六早上8点，你正在被窝里做美梦。突然"嗡嗡嗡——"的电钻声把你吵醒。你看了眼手机——才8点！你蒙上被子，但声音越来越大。',
      choices: [
        { id: 'A', text: '忍了', resultText: '你蒙头继续睡...', nextStepId: 'step2_endure' },
        { id: 'B', text: '上楼', resultText: '你上楼敲门...', nextStepId: 'step2_knock' },
        { id: 'C', text: '投诉', resultText: '你打电话给物业...', nextStepId: 'step2_complain' },
        { id: 'D', text: '发疯', resultText: '你对着天花板喊...', nextStepId: 'step2_shout' },
      ],
    },
    'step2_endure': {
      id: 'step2_endure',
      content: '你忍了半小时，声音越来越大。你实在受不了了。',
      choices: [
        { id: 'A', text: '还是去说', resultText: '你最终上楼了...', nextStepId: 'step2_knock' },
        { id: 'B', text: '出门', resultText: '你出门躲了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_knock': {
      id: 'step2_knock',
      content: '你上楼敲门，开门的是个装修师傅。他说"周末施工违规吗？"你不知道怎么说。',
      choices: [
        { id: 'A', text: '要求暂停', resultText: '你要求暂停...', nextStepId: 'ending_good' },
        { id: 'B', text: '吵架', resultText: '你和他吵了起来...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_complain': {
      id: 'step2_complain',
      content: '物业说"我们处理一下"。10分钟后，声音停了。',
      choices: [
        { id: 'A', text: '感谢', resultText: '你感谢了物业...', nextStepId: 'ending_good' },
        { id: 'B', text: '担心', resultText: '担心被邻居知道...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_shout': {
      id: 'step2_shout',
      content: '你对着天花板大喊"还让不让人活了！"楼上停了5分钟，然后继续。',
      choices: [
        { id: 'A', text: '崩溃', resultText: '你很崩溃...', nextStepId: 'ending_bad' },
        { id: 'B', text: '放弃', resultText: '你放弃了...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'apartment',
    type: 'perfect',
    name: '和平解决',
    description: '邻居很抱歉，请了你一顿饭作为补偿。',
    goldSentence: '远亲不如近邻。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'apartment',
    type: 'good',
    name: '顺利解决',
    description: '装修暂停，你继续睡了回笼觉。',
    goldSentence: '沟通是桥梁。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'apartment',
    type: 'normal',
    name: '小插曲',
    description: "装修总会结束，生活继续。",
    goldSentence: '忍一时风平浪静。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'apartment',
    type: 'awkward',
    name: '有点尴尬',
    description: '邻居可能知道了是你投诉的，见面有点不自然。',
    goldSentence: '邻里关系微妙。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'apartment',
    type: 'bad',
    name: '邻里纠纷',
    description: '你们大吵一架，后来互相找麻烦。',
    goldSentence: '冤家宜解不宜结。',
    probability: 0.10,
  },
];
