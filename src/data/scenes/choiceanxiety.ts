import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'choiceanxiety',
  name: '选择困难',
  description: '餐厅点餐，菜单看了30分钟还没决定...',
  icon: '🤔',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['选择困难', '决策', '焦虑'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你和朋友在餐厅吃饭，菜单看了3遍还没决定。服务员站在旁边等你，朋友也看着你。你内心纠结：A牛排 B披萨 C意面 D沙拉——每一个看起来都不错，每一个都可能后悔。',
      choices: [
        { id: 'A', text: '牛排', resultText: '你选择了牛排...', nextStepId: 'step2_steak' },
        { id: 'B', text: '让朋友选', resultText: '你让朋友决定...', nextStepId: 'step2_friend' },
        { id: 'C', text: '问推荐', resultText: '你问服务员推荐...', nextStepId: 'step2_server' },
        { id: 'D', text: '都不选', resultText: '你说"我再看看"...', nextStepId: 'step2_wait' },
      ],
    },
    'step2_steak': {
      id: 'step2_steak',
      content: '你点了牛排。上菜后你一直在想：披萨是不是更好吃？',
      choices: [
        { id: 'A', text: '吃完', resultText: '你吃完了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '后悔', resultText: '你很后悔...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_friend': {
      id: 'step2_friend',
      content: '你让朋友帮你选。她翻了白眼，帮你点了意面。',
      choices: [
        { id: 'A', text: '感谢', resultText: '你感谢了她...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是纠结', resultText: '你还想换...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_server': {
      id: 'step2_server',
      content: '"请问有什么推荐的吗？"服务员说："我们的招牌是牛排。"你如释重负。',
      choices: [
        { id: 'A', text: '牛排', resultText: '你点了牛排...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是纠结', resultText: '你还想问...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_wait': {
      id: 'step2_wait',
      content: '"我再看看..."服务员走了。朋友说："你点个外卖这么难吗？"',
      choices: [
        { id: 'A', text: '快点', resultText: '你快点决定...', nextStepId: 'ending_normal' },
        { id: 'B', text: '崩溃', resultText: '你很崩溃...', nextStepId: 'ending_awkward' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'choiceanxiety',
    type: 'perfect',
    name: '决策自由',
    description: '你学会了一个技巧：让专业的人帮你做决定。',
    goldSentence: '借力使力。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'choiceanxiety',
    type: 'good',
    name: '顺利解决',
    description: '你吃到了不错的饭，朋友也没再催你。',
    goldSentence: '船到桥头自然直。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'choiceanxiety',
    type: 'normal',
    name: '小插曲',
    description: "只是一顿饭的选择，下次还会这样。",
    goldSentence: '选择是种习惯。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'choiceanxiety',
    type: 'awkward',
    name: '被嫌弃',
    description: '朋友疯狂吐槽你的选择困难症。',
    goldSentence: '当局者迷。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'choiceanxiety',
    type: 'bad',
    name: '越选越乱',
    description: '你纠结到最后，什么都没点成。',
    goldSentence: '犹豫就会败北。',
    probability: 0.10,
  },
];
