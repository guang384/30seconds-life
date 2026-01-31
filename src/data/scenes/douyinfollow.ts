import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'douyinfollow',
  name: '抖音互关',
  description: '你刷到暗恋的人抖音，忍不住点了关注...',
  icon: '❤️',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['抖音', '暗恋', '关注'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你刷抖音，突然刷到暗恋的人的账号。她的最新视频是3天前的，点赞有1万。你手滑点了关注，然后发现——她有陌生人关注验证，你点了"允许"。',
      choices: [
        { id: 'A', text: '完蛋', resultText: '你知道完了...', nextStepId: 'step2_bad' },
        { id: 'B', text: '期待', resultText: '你期待她回关...', nextStepId: 'step2_expect' },
        { id: 'C', text: '取消', resultText: '你取消关注...', nextStepId: 'step2_unfollow' },
        { id: 'D', text: '看', resultText: '你继续看她视频...', nextStepId: 'step2_watch' },
      ],
    },
    'step2_bad': {
      id: 'step2_bad',
      content: '5分钟后，她发来消息："你也玩抖音啊？"你心跳加速。',
      choices: [
        { id: 'A', text: '回复', resultText: '你回复了...', nextStepId: 'ending_good' },
        { id: 'B', text: '不敢回', resultText: '你不敢回...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_expect': {
      id: 'step2_expect',
      content: '你等啊等，等了1小时，她没有回关你。你有点失落。',
      choices: [
        { id: 'A', text: '继续等', resultText: '你继续等...', nextStepId: 'ending_normal' },
        { id: 'B', text: '放弃', resultText: '你放弃了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_unfollow': {
      id: 'step2_unfollow',
      content: '你刚想取消关注，发现手滑点成了"举报"。你愣住了。',
      choices: [
        { id: 'A', text: '取消', resultText: '你真的取消关注了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '崩溃', resultText: '你很崩溃...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_watch': {
      id: 'step2_watch',
      content: '你继续看她以前的视频，从3年前刷到最新。你突然发现——她3年前的一条视频里，出现了你。',
      choices: [
        { id: 'A', text: '惊讶', resultText: '你很惊讶...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '好奇', resultText: '你很想知道...', nextStepId: 'ending_good' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'douyinfollow',
    type: 'perfect',
    name: '发现秘密',
    description: '原来她3年前就注意到你了。你们在一起了！',
    goldSentence: '缘分天注定。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'douyinfollow',
    type: 'good',
    name: '破冰成功',
    description: '她回了关，你们聊了起来。关系更进一步。',
    goldSentence: '勇敢迈出第一步。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'douyinfollow',
    type: 'normal',
    name: '小插曲',
    description: "只是个小插曲，生活继续。",
    goldSentence: '暗恋是一个人的事。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'douyinfollow',
    type: 'awkward',
    name: '有点丢人',
    description: '她可能知道你暗恋她了，有点尴尬。',
    goldSentence: '暗恋失败。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'douyinfollow',
    type: 'bad',
    name: '尴尬收场',
    description: '她觉得你侵犯了隐私，把你删了。',
    goldSentence: '暗恋需谨慎。',
    probability: 0.10,
  },
];
