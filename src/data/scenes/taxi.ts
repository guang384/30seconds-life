import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'taxi',
  name: '出租车司机',
  description: '你打车回家，司机一直在吐槽...',
  icon: '🚕',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['出租车', '司机', '吐槽'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你打车回家，司机一上来就开始吐槽："现在这世道...乘客素质越来越差...平台抽成太狠..."你只想安静地听歌，但他的吐槽越来越激动。',
      choices: [
        { id: 'A', text: '附和', resultText: '你点头附和...', nextStepId: 'step2_agree' },
        { id: 'B', text: '沉默', resultText: '你沉默...', nextStepId: 'step2_silence' },
        { id: 'C', text: '打断', resultText: '你打断他...', nextStepId: 'step2_interrupt' },
        { id: 'D', text: '下车', resultText: '你提前下车...', nextStepId: 'step2_getoff' },
      ],
    },
    'step2_agree': {
      id: 'step2_agree',
      content: '"是啊是啊。"你附和着。他更来劲了，从平台骂到乘客，从乘客骂到交通。',
      choices: [
        { id: 'A', text: '继续', resultText: '你继续附和...', nextStepId: 'ending_normal' },
        { id: 'B', text: '后悔', resultText: '你后悔了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_silence': {
      id: 'step2_silence',
      content: '你沉默着，听他吐槽了20分钟。你的耳机就在口袋里，但你没好意思戴。',
      choices: [
        { id: 'A', text: '忍', resultText: '你忍到了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '崩溃', resultText: '你很崩溃...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_interrupt': {
      id: 'step2_interrupt',
      content: '"师傅，我有点累，能安静会吗？"他愣了一下，然后不说话了。气氛有点尴尬。',
      choices: [
        { id: 'A', text: '感谢', resultText: '你说了谢谢...', nextStepId: 'ending_good' },
        { id: 'B', text: '尴尬', resultText: '你很尴尬...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_getoff': {
      id: 'step2_getoff',
      content: '还有一公里，你就说"我到了"，然后下车多走了一公里回家。',
      choices: [
        { id: 'A', text: '累', resultText: '你很累...', nextStepId: 'ending_normal' },
        { id: 'B', text: '解脱', resultText: '你解脱了...', nextStepId: 'ending_good' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'taxi',
    type: 'perfect',
    name: '和平解决',
    description: '司机理解你，后来还给你推荐了一家好吃的店。',
    goldSentence: '互相理解。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'taxi',
    type: 'good',
    name: '顺利到达',
    description: '你成功下车，到家后洗了个热水澡。',
    goldSentence: '终于到家了。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'taxi',
    type: 'normal',
    name: '小插曲',
    description: "只是一次普通的打车经历。",
    goldSentence: '人生百态。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'taxi',
    type: 'awkward',
    name: '有点后悔',
    description: '你后悔没早点打断他，或者应该给个差评。',
    goldSentence: '下次注意。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'taxi',
    type: 'bad',
    name: '影响心情',
    description: '他的吐槽让你心情不好了一整天。',
    goldSentence: '坏情绪会传染。',
    probability: 0.10,
  },
];
