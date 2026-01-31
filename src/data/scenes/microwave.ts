import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'microwave',
  name: '微波炉灾难',
  description: '你用微波炉热饭，结果热了个"炸弹"...',
  icon: '🔌',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['厨房', '微波炉', '灾难'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '公司微波炉热饭，你把饭放进去，设置了3分钟。然后你开始看手机。3分钟后，你打开微波炉，一股焦味扑面而来——你把别人的饭热焦了。旁边一个同事正拿着饭盒看着你。',
      choices: [
        { id: 'A', text: '道歉', resultText: '你连忙道歉...', nextStepId: 'step2_apology' },
        { id: 'B', text: '甩锅', resultText: '你说是微波炉的问题...', nextStepId: 'step2_blame' },
        { id: 'C', text: '赔偿', resultText: '你说赔一份...', nextStepId: 'step2_compensate' },
        { id: 'D', text: '假装不是你的', resultText: '你假装路过...', nextStepId: 'step2_ignore' },
      ],
    },
    'step2_apology': {
      id: 'step2_apology',
      content: '"不好意思，我看错时间了..."你很尴尬。同事叹了口气："算了，我叫外卖吧。"',
      choices: [
        { id: 'A', text: '转钱', resultText: '你转了饭钱...', nextStepId: 'ending_good' },
        { id: 'B', text: '下次请客', resultText: '你说下次请...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_blame': {
      id: 'step2_blame',
      content: '"这微波炉是不是坏了？"你说。同事翻了个白眼："我刚热完没问题。"',
      choices: [
        { id: 'A', text: '继续甩', resultText: '你继续辩解...', nextStepId: 'ending_bad' },
        { id: 'B', text: '道歉', resultText: '你道歉了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_compensate': {
      id: 'step2_compensate',
      content: '"我赔你一份吧。"你很大气。同事说"不用了"，但你坚持转了钱。',
      choices: [
        { id: 'A', text: '坚持', resultText: '你转了钱...', nextStepId: 'ending_good' },
        { id: 'B', text: '被拒绝', resultText: '对方没收...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_ignore': {
      id: 'step2_ignore',
      content: '"这不是我的饭。"你说完想走，同事拉住你："我看见你放进去的。"',
      choices: [
        { id: 'A', text: '道歉', resultText: '你道歉了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '尴尬', resultText: '你很尴尬...', nextStepId: 'ending_awkward' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'microwave',
    type: 'perfect',
    name: '因祸得福',
    description: '同事觉得你很真诚，后来你们成了好朋友。',
    goldSentence: '真诚是最好的通行证。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'microwave',
    type: 'good',
    name: '顺利解决',
    description: '你赔了饭钱，同事原谅了你。',
    goldSentence: '敢作敢当。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'microwave',
    type: 'normal',
    name: '小事故',
    description: "微波炉事故经常发生，大家习以为常。",
    goldSentence: '职场生存法则。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'microwave',
    type: 'awkward',
    name: '有点丢人',
    description: '同事们后来经常拿这件事开玩笑。',
    goldSentence: '好事不出门。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'microwave',
    type: 'bad',
    name: '人设崩塌',
    description: '同事觉得你人品有问题，后来都不怎么理你。',
    goldSentence: '甩锅一时爽。',
    probability: 0.10,
  },
];
