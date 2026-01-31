import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'anger',
  name: '愤怒管理',
  description: '你气得说不出话，差点摔东西...',
  icon: '😤',
  color: '#EF4444',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['愤怒', '情绪管理', '冲动'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '刚才有人故意插队，你很生气。气得手都在抖，差点冲上去理论。你深呼吸，告诉自己要冷静，但怒火还是在燃烧。',
      choices: [
        { id: 'A', text: '理论', resultText: '你冲上去理论...', nextStepId: 'step2_confront' },
        { id: 'B', text: '走开', resultText: '你转身走开...', nextStepId: 'step2_leave' },
        { id: 'C', text: '发泄', resultText: '你找别的出口发泄...', nextStepId: 'step2_vent' },
        { id: 'D', text: '冷静', resultText: '你强迫自己冷静...', nextStepId: 'step2_calm' },
      ],
    },
    'step2_confront': {
      id: 'step2_confront',
      content: '你上前说："请排队。"对方瞪了你一眼，但还是让开了。',
      choices: [
        { id: 'A', text: '胜利', resultText: '你胜利了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '吵架', resultText: '你们吵起来了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_leave': {
      id: 'step2_leave',
      content: '你走开了。虽然有点窝囊，但避免了冲突。',
      choices: [
        { id: 'A', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_good' },
        { id: 'B', text: '生气', resultText: '你还在生气...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_vent': {
      id: 'step2_vent',
      content: '你给朋友发消息吐槽。朋友说："太气人了！"你感觉好多了。',
      choices: [
        { id: 'A', text: '释放', resultText: '你释放了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是气', resultText: '你还是很气...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_calm': {
      id: 'step2_calm',
      content: '你深呼吸，数到10。慢慢平静下来。',
      choices: [
        { id: 'A', text: '冷静', resultText: '你冷静了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '还是气', resultText: '你还是很气...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'anger',
    type: 'perfect',
    name: '情绪掌控',
    description: '你学会了掌控愤怒，而不是被愤怒掌控。',
    goldSentence: '冷静是力量。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'anger',
    type: 'good',
    name: '合理发泄',
    description: '你找到了合理的发泄方式。',
    goldSentence: '发泄要合理。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'anger',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'anger',
    type: 'awkward',
    name: '有点冲动',
    description: '你有点冲动了。',
    goldSentence: '冲动是魔鬼。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'anger',
    type: 'bad',
    name: '失控',
    description: '你失控了，后果很严重。',
    goldSentence: '愤怒要付出代价。',
    probability: 0.10,
  },
];
