import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'loneliness',
  name: '孤独感',
  description: '周末一个人在家，朋友圈都在晒旅游...',
  icon: '🏠',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['孤独', '周末', '社交'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '周六下午，你一个人在家。刷朋友圈，看到大学室友们去了三亚旅游，发了9宫格照片。你看着自己的房间，突然感觉很孤独——上次和朋友见面是什么时候？',
      choices: [
        { id: 'A', text: '约人', resultText: '你试着约朋友...', nextStepId: 'step2_invite' },
        { id: 'B', text: '出门', resultText: '你一个人出门...', nextStepId: 'step2_out' },
        { id: 'C', text: '在家', resultText: '你继续在家...', nextStepId: 'step2_stay' },
        { id: 'D', text: '社交软件', resultText: '你打开了社交软件...', nextStepId: 'step2_app' },
      ],
    },
    'step2_invite': {
      id: 'step2_invite',
      content: '你给3个朋友发了消息："周末有空吗？"1个小时过去了，没有一个人回复。',
      choices: [
        { id: 'A', text: '失落', resultText: '你很失落...', nextStepId: 'ending_bad' },
        { id: 'B', text: '再试', resultText: '你再试一次...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_out': {
      id: 'step2_out',
      content: '你一个人去了咖啡厅。旁边一桌人在聊天，你突然觉得一个人也没关系。',
      choices: [
        { id: 'A', text: '享受', resultText: '你享受独处...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是孤独', resultText: '你还是很孤独...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_stay': {
      id: 'step2_stay',
      content: '你继续在家躺着，看剧、刷手机、睡觉。傍晚时，你突然觉得很空虚。',
      choices: [
        { id: 'A', text: '改变', resultText: '你决定明天要改变...', nextStepId: 'ending_normal' },
        { id: 'B', text: '继续', resultText: '你继续这样...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_app': {
      id: 'step2_app',
      content: '你打开了社交软件，看到"附近的人"。有人打招呼，你聊了起来。',
      choices: [
        { id: 'A', text: '见面', resultText: '你约了见面...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '聊天', resultText: '你只是聊天...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'loneliness',
    type: 'perfect',
    name: '突破孤独',
    description: '你迈出了第一步，认识了新朋友，生活有了变化。',
    goldSentence: '孤独是暂时的。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'loneliness',
    type: 'good',
    name: '学会独处',
    description: '你学会了享受独处的时光，内心更强大。',
    goldSentence: '独处是一种能力。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'loneliness',
    type: 'normal',
    name: '小插曲',
    description: "只是一个普通的周末。",
    goldSentence: '生活有起有落。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'loneliness',
    type: 'awkward',
    name: '有点难过',
    description: '你意识到自己确实有点孤独，需要改变。',
    goldSentence: '意识到问题是第一步。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'loneliness',
    type: 'bad',
    name: '恶性循环',
    description: '你越来越封闭，孤独感越来越重。',
    goldSentence: '走出舒适区。',
    probability: 0.10,
  },
];
