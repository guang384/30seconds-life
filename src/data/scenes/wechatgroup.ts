import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'wechatgroup',
  name: '群聊踢人',
  description: '你手滑把领导踢出了群聊...',
  icon: '👥',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['微信', '群聊', '尴尬'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你在家庭群吐槽领导，突然发现——你发错地方了，发到了公司大群。更糟糕的是，领导就在这个群里。你手忙脚乱想撤回消息，却手滑点成了"移除群成员"。领导被踢出去了。',
      choices: [
        { id: 'A', text: '加回来', resultText: '你把领导加了回来...', nextStepId: 'step2_addback' },
        { id: 'B', text: '道歉', resultText: '你发消息道歉...', nextStepId: 'step2_apology' },
        { id: 'C', text: '假装没事', resultText: '你假装没事...', nextStepId: 'step2_ignore' },
        { id: 'D', text: '注销账号', resultText: '你想注销...', nextStepId: 'step2_deleteaccount' },
      ],
    },
    'step2_addback': {
      id: 'step2_addback',
      content: '你把领导加了回来。领导说"什么情况？"你说是误操作。',
      choices: [
        { id: 'A', text: '道歉', resultText: '你道歉了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '编理由', resultText: '你编了个理由...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_apology': {
      id: 'step2_apology',
      content: '你私聊领导："领导不好意思，手滑把您踢出去了..."领导回复了一个"？"。',
      choices: [
        { id: 'A', text: '继续解释', resultText: '你继续解释...', nextStepId: 'ending_normal' },
        { id: 'B', text: '等待', resultText: '你等待回复...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_ignore': {
      id: 'step2_ignore',
      content: '你假装什么都没发生。群里有人问"领导呢？"你不敢说话。',
      choices: [
        { id: 'A', text: '有人发现', resultText: '有人发现了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '领导回来', resultText: '领导自己加回来了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_deleteaccount': {
      id: 'step2_deleteaccount',
      content: '你正要注销账号，收到领导消息："你把我踢出去的？"你愣住了。',
      choices: [
        { id: 'A', text: '承认', resultText: '你承认了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '装傻', resultText: '你装傻...', nextStepId: 'ending_awkward' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'wechatgroup',
    type: 'perfect',
    name: '因祸得福',
    description: '领导觉得你很有趣，不仅没生气，还给你升职了。',
    goldSentence: '傻人有傻福。',
    probability: 0.05,
  },
  {
    id: 'ending_good',
    sceneId: 'wechatgroup',
    type: 'good',
    name: '化解危机',
    description: '领导原谅了你，说"下次注意点"。',
    goldSentence: '知错能改。',
    probability: 0.20,
  },
  {
    id: 'ending_normal',
    sceneId: 'wechatgroup',
    type: 'normal',
    name: '小插曲',
    description: "这件事很快就被遗忘了。",
    goldSentence: '互联网记忆短暂。',
    probability: 0.30,
  },
  {
    id: 'ending_awkward',
    sceneId: 'wechatgroup',
    type: 'awkward',
    name: '有点丢人',
    description: '同事们后来经常拿这件事开玩笑。',
    goldSentence: '好事不出门。',
    probability: 0.30,
  },
  {
    id: 'ending_bad',
    sceneId: 'wechatgroup',
    type: 'bad',
    name: '后果严重',
    description: '领导很生气，后果很严重。',
    goldSentence: '职场无小事。',
    probability: 0.15,
  },
];
