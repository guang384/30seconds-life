import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'breakup',
  name: '分手现场',
  description: '你在餐厅听到隔壁桌在分手，女方是你认识的...',
  icon: '💔',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['分手', '餐厅', '尴尬'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你在餐厅吃饭，突然听到隔壁桌传来争吵声。你转头一看——这不是你大学室友小美吗？她正在和男友吵架，而且越来越激烈。最后她站起来说"分手吧"，然后跑了出去。',
      choices: [
        { id: 'A', text: '追出去', resultText: '你追了出去...', nextStepId: 'step2_chase' },
        { id: 'B', text: '继续吃', resultText: '你假装没看到...', nextStepId: 'step2_ignore' },
        { id: 'C', text: '安慰', resultText: '你走过去安慰...', nextStepId: 'step2_comfort' },
        { id: 'D', text: '买单走人', resultText: '你赶紧买单...', nextStepId: 'step2_leave' },
      ],
    },
    'step2_chase': {
      id: 'step2_chase',
      content: '你追了出去，看到小美在门口哭。你走过去说"没事吧？"她抬头看到是你，哭得更厉害了。',
      choices: [
        { id: 'A', text: '陪她', resultText: '你陪她聊天...', nextStepId: 'ending_good' },
        { id: 'B', text: '送她回家', resultText: '你送她回家...', nextStepId: 'ending_perfect' },
      ],
    },
    'step2_ignore': {
      id: 'step2_ignore',
      content: '你继续吃饭，但一直关注着那边。后来她男友买单走了，她一个人坐着哭。你有点于心不忍。',
      choices: [
        { id: 'A', text: '还是去安慰', resultText: '你走过去...', nextStepId: 'ending_normal' },
        { id: 'B', text: '直接走', resultText: '你买单走了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_comfort': {
      id: 'step2_comfort',
      content: '你走过去说"小美，你没事吧？"她抬头看到你，愣住了，然后扑到你怀里哭。',
      choices: [
        { id: 'A', text: '拍她背', resultText: '你安慰她...', nextStepId: 'ending_good' },
        { id: 'B', text: '尴尬', resultText: '你很尴尬...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_leave': {
      id: 'step2_leave',
      content: '你赶紧买单走人，但出门时正好碰到小美。她看到你，眼神复杂。',
      choices: [
        { id: 'A', text: '打招呼', resultText: '你打了个招呼...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '低头走', resultText: '你低头走了...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'breakup',
    type: 'perfect',
    name: '意外收获',
    description: '小美后来发现你是她的真命天子，你们在一起了。',
    goldSentence: '失之东隅，收之桑榆。',
    probability: 0.05,
  },
  {
    id: 'ending_good',
    sceneId: 'breakup',
    type: 'good',
    name: '暖心时刻',
    description: '你的安慰让小美好受很多，你们成了更好的朋友。',
    goldSentence: '患难见真情。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'breakup',
    type: 'normal',
    name: '尽力了',
    description: '你尽力帮助朋友，虽然结果不确定，但无愧于心。',
    goldSentence: '无愧于心。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'breakup',
    type: 'awkward',
    name: '有点尴尬',
    description: '场面有点微妙，你们后来见面都有点不自然。',
    goldSentence: '尴尬是暂时的。',
    probability: 0.25,
  },
  {
    id: 'ending_bad',
    sceneId: 'breakup',
    type: 'bad',
    name: '里外不是人',
    description: '她男友以为你是她的新欢，你们都很尴尬。',
    goldSentence: '好心办坏事。',
    probability: 0.10,
  },
];
