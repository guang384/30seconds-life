import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'deathanxiety',
  name: '死亡焦虑',
  description: '你突然意识到人终有一死，很害怕...',
  icon: '💀',
  color: '#374151',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['死亡', '存在', '焦虑'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '凌晨3点，你突然想到：人会死。我会死，我的家人会死。这个想法让你无法呼吸，心跳加速。你很害怕。',
      choices: [
        { id: 'A', text: '逃避', resultText: '你强迫自己不想...', nextStepId: 'step2_avoid' },
        { id: 'B', text: '思考', resultText: '你开始思考...', nextStepId: 'step2_think' },
        { id: 'C', text: '找人', resultText: '你找人倾诉...', nextStepId: 'step2_talk' },
        { id: 'D', text: '接受', resultText: '你接受死亡...', nextStepId: 'step2_accept' },
      ],
    },
    'step2_avoid': {
      id: 'step2_avoid',
      content: '你打开手机刷视频，想转移注意力。',
      choices: [
        { id: 'A', text: '睡着', resultText: '你睡着了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '又来', resultText: '想法又来了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_think': {
      id: 'step2_think',
      content: '你想：既然终有一死，那活着的意义是什么？',
      choices: [
        { id: 'A', text: '找到', resultText: '你找到了意义...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '更怕', resultText: '你更怕了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '朋友说："每个人都会想这个问题。接受它就好。"',
      choices: [
        { id: 'A', text: '被安慰', resultText: '你被安慰了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是怕', resultText: '你还是很怕...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你深呼吸，告诉自己：死亡是生命的一部分。',
      choices: [
        { id: 'A', text: '平静', resultText: '你平静了...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续', resultText: '你继续生活...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'deathanxiety',
    type: 'perfect',
    name: '坦然面对',
    description: '你学会了坦然面对死亡。',
    goldSentence: '向死而生。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'deathanxiety',
    type: 'good',
    name: '获得平静',
    description: '你获得了内心的平静。',
    goldSentence: '平静是力量。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'deathanxiety',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'deathanxiety',
    type: 'awkward',
    name: '还在害怕',
    description: '你还是害怕死亡。',
    goldSentence: '害怕是正常的。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'deathanxiety',
    type: 'bad',
    name: '深陷恐惧',
    description: '你被死亡恐惧困扰。',
    goldSentence: '寻求专业帮助。',
    probability: 0.10,
  },
];
