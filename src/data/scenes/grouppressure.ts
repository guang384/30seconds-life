import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'grouppressure',
  name: '群体压力',
  description: '大家都在喝酒，你其实不能喝...',
  icon: '🍺',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['群体压力', '拒绝', '酒精'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '部门聚餐，大家都在敬酒。你其实酒精过敏，但同事说"不喝不给面子"，领导也在看着你。你内心挣扎。',
      choices: [
        { id: 'A', text: '喝', resultText: '你喝了...', nextStepId: 'step2_drink' },
        { id: 'B', text: '不喝', resultText: '你拒绝了...', nextStepId: 'step2_refuse' },
        { id: 'C', text: '少喝', resultText: '你说我只能喝一点...', nextStepId: 'step2_little' },
        { id: 'D', text: '借口', resultText: '你说你开车了...', nextStepId: 'step2_excuse' },
      ],
    },
    'step2_drink': {
      id: 'step2_drink',
      content: '你喝了一杯，脸立刻红了。同事说"继续继续"。你感觉越来越不舒服。',
      choices: [
        { id: 'A', text: '硬撑', resultText: '你硬撑着...', nextStepId: 'ending_bad' },
        { id: 'B', text: '去医院', resultText: '你去了医院...', nextStepId: 'ending_perfect' },
      ],
    },
    'step2_refuse': {
      id: 'step2_refuse',
      content: '"不好意思，我酒精过敏。"你说完，空气安静了两秒。领导说"哦，那喝饮料吧"。',
      choices: [
        { id: 'A', text: '轻松', resultText: '你松了口气...', nextStepId: 'ending_good' },
        { id: 'B', text: '尴尬', resultText: '你有点尴尬...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_little': {
      id: 'step2_little',
      content: '你说我只能喝一点点。同事说"行，喝一杯意思意思"。',
      choices: [
        { id: 'A', text: '喝', resultText: '你喝了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '坚持', resultText: '你说真的不能喝...', nextStepId: 'ending_good' },
      ],
    },
    'step2_excuse': {
      id: 'step2_excuse',
      content: '"我开车了，不能喝酒。"同事说"叫代驾呗"。你发现这个借口不管用。',
      choices: [
        { id: 'A', text: '坦白', resultText: '你坦白了...', nextStepId: 'ending_good' },
        { id: 'B', text: '无奈', resultText: '你很无奈...', nextStepId: 'ending_awkward' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'grouppressure',
    type: 'perfect',
    name: '健康第一',
    description: '你坚持原则，保护了自己的身体。同事也理解了。',
    goldSentence: '身体是本钱。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'grouppressure',
    type: 'good',
    name: '学会拒绝',
    description: '你学会了在不伤害关系的情况下拒绝。',
    goldSentence: '善良要有锋芒。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'grouppressure',
    type: 'normal',
    name: '小插曲',
    description: "聚餐继续，你没喝太多。",
    goldSentence: '中庸之道。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'grouppressure',
    type: 'awkward',
    name: '有点尴尬',
    description: '气氛有点尴尬，但你坚持了原则。',
    goldSentence: '少数服从多数。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'grouppressure',
    type: 'bad',
    name: '身体受伤',
    description: '你为了迎合别人，伤害了自己的身体。',
    goldSentence: '不要为别人伤害自己。',
    probability: 0.10,
  },
];
