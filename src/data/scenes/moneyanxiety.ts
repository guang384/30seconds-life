import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'moneyanxiety',
  name: '金钱焦虑',
  description: '你总是担心钱不够用，存款不够多...',
  icon: '💰',
  color: '#10B981',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['金钱', '焦虑', '安全感'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你月入2万，但总是担心钱不够。看看存款，再看看房价，你觉得遥遥无期。每花一笔钱，你都有罪恶感。',
      choices: [
        { id: 'A', text: '存钱', resultText: '你开始疯狂存钱...', nextStepId: 'step2_save' },
        { id: 'B', text: '理财', resultText: '你开始学习理财...', nextStepId: 'step2_invest' },
        { id: 'C', text: '调整', resultText: '你调整心态...', nextStepId: 'step2_adjust' },
        { id: 'D', text: '找人', resultText: '你找人聊聊...', nextStepId: 'step2_talk' },
      ],
    },
    'step2_save': {
      id: 'step2_save',
      content: '你省吃俭用，存款增加了。但你越来越不快乐。',
      choices: [
        { id: 'A', text: '安心', resultText: '你安心了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '空虚', resultText: '你感觉很空虚...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_invest': {
      id: 'step2_invest',
      content: '你学习理财知识，开始做投资规划。',
      choices: [
        { id: 'A', text: '掌握', resultText: '你掌握了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '亏损', resultText: '你亏损了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_adjust': {
      id: 'step2_adjust',
      content: '你对自己说：钱不是最重要的，健康和快乐才是。',
      choices: [
        { id: 'A', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是担心', resultText: '你还是很担心...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '朋友说："你已经比很多人好了，别太焦虑。"',
      choices: [
        { id: 'A', text: '被安慰', resultText: '你被安慰了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是焦虑', resultText: '你还是很焦虑...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'moneyanxiety',
    type: 'perfect',
    name: '财务自由',
    description: '你学会了理财，减轻了金钱焦虑。',
    goldSentence: '知识就是力量。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'moneyanxiety',
    type: 'good',
    name: '调整心态',
    description: '你学会了调整对金钱的心态。',
    goldSentence: '心态决定一切。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'moneyanxiety',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'moneyanxiety',
    type: 'awkward',
    name: '有损失',
    description: '你在理财上有损失。',
    goldSentence: '投资有风险。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'moneyanxiety',
    type: 'bad',
    name: '恶性循环',
    description: '金钱焦虑越来越严重。',
    goldSentence: '别让金钱定义你。',
    probability: 0.10,
  },
];
