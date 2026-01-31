import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'suspiciouslove',
  name: '暗恋被戳穿',
  description: '你暗恋的人突然当着朋友面问你："你是不是喜欢我？"',
  icon: '👀',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['暗恋', '尴尬', '心跳'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '周末的朋友局，你暗恋的人也在。聊着聊着，她突然转头看着你，当着所有人的面问："你是不是喜欢我？"空气突然安静了。',
      choices: [
        { id: 'A', text: '承认', resultText: '你深吸一口气...', nextStepId: 'step2_confess' },
        { id: 'B', text: '否认', resultText: '你连忙摇头...', nextStepId: 'step2_deny' },
        { id: 'C', text: '沉默', resultText: '你张了张嘴...', nextStepId: 'step2_silence' },
        { id: 'D', text: '反问', resultText: '你机智地反问...', nextStepId: 'step2_counter' },
      ],
    },
    'step2_confess': {
      id: 'step2_confess',
      content: '"是。"你说完心跳加速。她愣了一下，然后笑了。',
      choices: [
        { id: 'A', text: '追问感受', resultText: '你鼓起勇气问...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '等待回应', resultText: '你紧张地看着她...', nextStepId: 'ending_good' },
        { id: 'C', text: '尴尬转移', resultText: '你假装喝水...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_deny': {
      id: 'step2_deny',
      content: '"没有没有，你想多了。"你笑着说。但她的眼神有点失望。',
      choices: [
        { id: 'A', text: '继续解释', resultText: '你越解释越乱...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '转移话题', resultText: '你赶紧说别的...', nextStepId: 'ending_normal' },
        { id: 'C', text: '心里后悔', resultText: '你后悔没说真话...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_silence': {
      id: 'step2_silence',
      content: '你什么都没说，脸红得像个苹果。她看着你，若有所思。',
      choices: [
        { id: 'A', text: '点头示意', resultText: '你轻轻点头...', nextStepId: 'ending_good' },
        { id: 'B', text: '低头沉默', resultText: '你低下头...', nextStepId: 'ending_normal' },
        { id: 'C', text: '落荒而逃', resultText: '你找个借口走了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_counter': {
      id: 'step2_counter',
      content: '"为什么这么问？你是不是对我有什么想法？"你反客为主。她脸红了。',
      choices: [
        { id: 'A', text: '追问到底', resultText: '你继续追问...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '开玩笑化解', resultText: '你开了个玩笑...', nextStepId: 'ending_good' },
        { id: 'C', text: '点到为止', resultText: '你没说破...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'suspiciouslove',
    type: 'perfect',
    name: '双向奔赴',
    description: '原来她也喜欢你！你们当场在一起了！',
    goldSentence: '爱要勇敢说出口。',
    probability: 0.10,
  },
  {
    id: 'ending_good',
    sceneId: 'suspiciouslove',
    type: 'good',
    name: '有了希望',
    description: '她没有拒绝，给了你们一个了解彼此的机会。',
    goldSentence: '有时候，沉默也是一种回答。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'suspiciouslove',
    type: 'normal',
    name: '止步于友',
    description: '你们都假装什么都没发生，但彼此心里都有了数。',
    goldSentence: '有些人，注定只能做朋友。',
    probability: 0.30,
  },
  {
    id: 'ending_awkward',
    sceneId: 'suspiciouslove',
    type: 'awkward',
    name: '彻底尴尬',
    description: '场面一度非常尴尬，后面的饭局你们都没怎么说话。',
    goldSentence: '空气突然安静了。',
    probability: 0.25,
  },
  {
    id: 'ending_bad',
    sceneId: 'suspiciouslove',
    type: 'bad',
    name: '遗憾收场',
    description: '你错过了最好的机会，后来她渐渐疏远了你。',
    goldSentence: '有些话，错过了就再也说不出口。',
    probability: 0.10,
  },
];
