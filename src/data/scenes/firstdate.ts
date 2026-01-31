import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'firstdate',
  name: '第一次约会',
  description: '相亲第一次见面，对方比你想象中还...',
  icon: '💕',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['约会', '相亲', '期待'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你在咖啡厅等相亲对象。门推开，你发现...照片是5年前的吧？现在至少重了30斤。你内心挣扎，是礼貌应对还是找借口开溜？',
      choices: [
        { id: 'A', text: '礼貌应对', resultText: '你决定好好聊聊...', nextStepId: 'step2_polite' },
        { id: 'B', text: '委婉离开', resultText: '你找借口...', nextStepId: 'step2_leave' },
        { id: 'C', text: '直接说', resultText: '你说了心里话...', nextStepId: 'step2_direct' },
        { id: 'D', text: '发消息给朋友', resultText: '你偷偷发消息...', nextStepId: 'step2_message' },
      ],
    },
    'step2_polite': {
      id: 'step2_polite',
      content: '你决定先聊聊。聊着聊着，发现对方挺有意思的，胖点也无所谓了。',
      choices: [
        { id: 'A', text: '继续深入', resultText: '你聊了很多...', nextStepId: 'ending_good' },
        { id: 'B', text: '保持距离', resultText: '你礼貌地结束了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_leave': {
      id: 'step2_leave',
      content: '"不好意思，我突然有点不舒服..."你站起来，对方脸色有点失落。',
      choices: [
        { id: 'A', text: '快速离开', resultText: '你跑出了咖啡厅...', nextStepId: 'ending_bad' },
        { id: 'B', text: '有点愧疚', resultText: '你有点于心不忍...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_direct': {
      id: 'step2_direct',
      content: '"照片和本人不太一样啊。"你说完就后悔了。对方愣住了，眼眶有点红。',
      choices: [
        { id: 'A', text: '道歉', resultText: '你连忙道歉...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '硬着头皮', resultText: '你坚持说完...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_message': {
      id: 'step2_message',
      content: '你偷偷给闺蜜发消息："救我！"结果手机响了，消息发到了相亲对象手机里。',
      choices: [
        { id: 'A', text: '被发现', resultText: '对方看到了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '圆谎', resultText: '你说是发错人了...', nextStepId: 'ending_awkward' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'firstdate',
    type: 'perfect',
    name: '真爱无敌',
    description: '你们在一起了，后来发现性格非常合拍。',
    goldSentence: '内在比外在更重要。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'firstdate',
    type: 'good',
    name: '意外惊喜',
    description: '对方比照片有意思，你们成了朋友。',
    goldSentence: '不要以貌取人。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'firstdate',
    type: 'normal',
    name: '礼貌收场',
    description: '你们和平分开，各自寻找幸福。',
    goldSentence: '不合适就是不合适。',
    probability: 0.30,
  },
  {
    id: 'ending_awkward',
    sceneId: 'firstdate',
    type: 'awkward',
    name: '有点愧疚',
    description: '你有点后悔当初的决定，但已经太迟了。',
    goldSentence: '错过了就是错过了。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'firstdate',
    type: 'bad',
    name: '后悔莫及',
    description: '你的拒绝方式伤害了对方，也让自己后悔。',
    goldSentence: '善良是一种选择。',
    probability: 0.15,
  },
];
