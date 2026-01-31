import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'toxicrelationship',
  name: '有毒关系',
  description: '这段感情让你很累，但你舍不得...',
  icon: '💔',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['感情', '有毒', '分手'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '这段感情让你很累。他忽冷忽热，有时候对你很好，有时候又很冷淡。你提了3次分手，但每次都被挽回。然后继续循环。你很痛苦。',
      choices: [
        { id: 'A', text: '分手', resultText: '你决定分手...', nextStepId: 'step2_breakup' },
        { id: 'B', text: '沟通', resultText: '你尝试沟通...', nextStepId: 'step2_talk' },
        { id: 'C', text: '朋友', resultText: '你问朋友意见...', nextStepId: 'step2_friend' },
        { id: 'D', text: '忍着', resultText: '你继续忍着...', nextStepId: 'step2_endure' },
      ],
    },
    'step2_breakup': {
      id: 'step2_breakup',
      content: '你鼓起勇气说："我们分手吧。"他说："又来了，这次我改。"',
      choices: [
        { id: 'A', text: '坚持', resultText: '你坚持分手...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '心软', resultText: '你心软了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '你认真地说出了你的感受。他说："你想太多了。"',
      choices: [
        { id: 'A', text: '失望', resultText: '你很失望...', nextStepId: 'ending_normal' },
        { id: 'B', text: '离开', resultText: '你决定离开...', nextStepId: 'ending_good' },
      ],
    },
    'step2_friend': {
      id: 'step2_friend',
      content: '朋友说："这种人不分留着过年吗？"你沉默了。',
      choices: [
        { id: 'A', text: '分手', resultText: '你决定分手...', nextStepId: 'ending_good' },
        { id: 'B', text: '纠结', resultText: '你很纠结...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_endure': {
      id: 'step2_endure',
      content: '你决定再给他一次机会。然后循环继续。',
      choices: [
        { id: 'A', text: '循环', resultText: '你继续循环...', nextStepId: 'ending_bad' },
        { id: 'B', text: '某天', resultText: '某天你会醒悟...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'toxicrelationship',
    type: 'perfect',
    name: '重获新生',
    description: '你终于离开了有毒的关系，重新找回自己。',
    goldSentence: '离开是为了更好的自己。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'toxicrelationship',
    type: 'good',
    name: '及时止损',
    description: '你学会了在适当的时候放手。',
    goldSentence: '止损是一种智慧。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'toxicrelationship',
    type: 'normal',
    name: '尽力了',
    description: '你做了选择，问心无愧。',
    goldSentence: '无愧于心。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'toxicrelationship',
    type: 'awkward',
    name: '有点纠结',
    description: '你还在纠结，但已经意识到问题。',
    goldSentence: '意识到问题是第一步。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'toxicrelationship',
    type: 'bad',
    name: '越陷越深',
    description: '你越陷越深，无法自拔。',
    goldSentence: '及时止损。',
    probability: 0.10,
  },
];
