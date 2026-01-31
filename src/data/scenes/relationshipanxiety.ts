import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'relationshipanxiety',
  name: '恋爱焦虑',
  description: '恋爱3个月，对方已读不回3小时...',
  icon: '💔',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['恋爱', '焦虑', '已读不回'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '晚上9点你发了消息"在干嘛呀"，显示已读。3小时过去了，对方没有回复。你开始胡思乱想：是不是我说错话了？是不是感情淡了？是不是有别人了？',
      choices: [
        { id: 'A', text: '再发', resultText: '你又发了一条...', nextStepId: 'step2_send' },
        { id: 'B', text: '等待', resultText: '你继续等待...', nextStepId: 'step2_wait' },
        { id: 'C', text: '打电话', resultText: '你打了电话...', nextStepId: 'step2_call' },
        { id: 'D', text: '找事做', resultText: '你让自己忙起来...', nextStepId: 'step2_busy' },
      ],
    },
    'step2_send': {
      id: 'step2_send',
      content: '你发了第二条："在忙吗？"还是没有回复。你更焦虑了。',
      choices: [
        { id: 'A', text: '继续发', resultText: '你还想发...', nextStepId: 'ending_bad' },
        { id: 'B', text: '停止', resultText: '你停止了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_wait': {
      id: 'step2_wait',
      content: '你等了1小时，看了20次手机。11点半，对方终于回复："刚才在加班，不好意思。"',
      choices: [
        { id: 'A', text: '原谅', resultText: '你原谅了她...', nextStepId: 'ending_good' },
        { id: 'B', text: '抱怨', resultText: '你抱怨了几句...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_call': {
      id: 'step2_call',
      content: '你打了电话，她接了："在开会，怎么了？"你突然觉得自己太敏感了。',
      choices: [
        { id: 'A', text: '道歉', resultText: '你道歉了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '轻松', resultText: '你松了口气...', nextStepId: 'ending_good' },
      ],
    },
    'step2_busy': {
      id: 'step2_busy',
      content: '你开始追剧，1小时后忘了这件事。她回复你时，你已经睡着了。',
      choices: [
        { id: 'A', text: '正常', resultText: '你正常回复...', nextStepId: 'ending_good' },
        { id: 'B', text: '失眠', resultText: '你失眠了...', nextStepId: 'ending_bad' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'relationshipanxiety',
    type: 'perfect',
    name: '成熟面对',
    description: '你学会了给彼此空间，不再过度焦虑。',
    goldSentence: '信任是爱情的基石。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'relationshipanxiety',
    type: 'good',
    name: '顺利解决',
    description: '对方解释了，你们的关系更稳固了。',
    goldSentence: '沟通化解误会。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'relationshipanxiety',
    type: 'normal',
    name: '小插曲',
    description: "只是恋爱中的一个小插曲。",
    goldSentence: '爱情需要包容。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'relationshipanxiety',
    type: 'awkward',
    name: '有点过分',
    description: '你表现得有点太焦虑，对方觉得你不够成熟。',
    goldSentence: '过犹不及。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'relationshipanxiety',
    type: 'bad',
    name: '恶性循环',
    description: '你越来越焦虑，对方也越来越有压力。',
    goldSentence: '相爱需要空间。',
    probability: 0.10,
  },
];
