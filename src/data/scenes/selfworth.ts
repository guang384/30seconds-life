import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'selfworth',
  name: '自我价值',
  description: '你努力工作，但感觉领导不认可你...',
  icon: '💪',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['自我价值', '职场', '认可'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你在这个项目上熬了3个月，加班无数，领导却在年会上表扬了别人。你很失落，开始怀疑自己：是不是我不够好？是不是我不够聪明？是不是选错了行业？',
      choices: [
        { id: 'A', text: '找领导', resultText: '你去找领导谈...', nextStepId: 'step2_talk' },
        { id: 'B', text: '努力', resultText: '你更努力了...', nextStepId: 'step2_work' },
        { id: 'C', text: '放弃', resultText: '你想放弃了...', nextStepId: 'step2_giveup' },
        { id: 'D', text: '自我肯定', resultText: '你肯定自己的价值...', nextStepId: 'step2_affirm' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '你找领导谈心。领导说："其实我很认可你，只是没当众说。下次有机会。"',
      choices: [
        { id: 'A', text: '感谢', resultText: '你感谢了领导...', nextStepId: 'ending_good' },
        { id: 'B', text: '不满意', resultText: '你不太满意...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_work': {
      id: 'step2_work',
      content: '你更拼命了，每天第一个来最后一个走。同事说你是"卷王"。',
      choices: [
        { id: 'A', text: '被认可', resultText: '你终于被认可了...', nextStepId: 'ending_good' },
        { id: 'B', text: '累', resultText: '你很累...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_giveup': {
      id: 'step2_giveup',
      content: '你想："算了，不值得这么拼。"你开始摸鱼。',
      choices: [
        { id: 'A', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '空虚', resultText: '你感觉很空虚...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_affirm': {
      id: 'step2_affirm',
      content: '你对自己说："我做了我能做的一切，我的价值不由别人定义。"你突然释然了。',
      choices: [
        { id: 'A', text: '自信', resultText: '你变得自信了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '继续', resultText: '你继续努力...', nextStepId: 'ending_good' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'selfworth',
    type: 'perfect',
    name: '自我觉醒',
    description: '你学会了自我认可，不再依赖别人的评价。',
    goldSentence: '你就是你，独一无二。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'selfworth',
    type: 'good',
    name: '找到平衡',
    description: '你学会了在努力和自我认可之间找到平衡。',
    goldSentence: '尽人事听天命。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'selfworth',
    type: 'normal',
    name: '尽力了',
    description: '你知道自己尽力了，问心无愧。',
    goldSentence: '无愧于心。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'selfworth',
    type: 'awkward',
    name: '有点遗憾',
    description: '你的努力没有被看到，有点遗憾。',
    goldSentence: '是金子总会发光的。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'selfworth',
    type: 'bad',
    name: '迷失自我',
    description: '你在追求认可中迷失了自己。',
    goldSentence: '不要活在别人眼里。',
    probability: 0.10,
  },
];
