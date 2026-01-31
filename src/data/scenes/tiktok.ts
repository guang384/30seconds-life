import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'tiktok',
  name: '误发抖音',
  description: '你本想私发给暗恋的人，结果发到了...',
  icon: '🎵',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['抖音', '社死', '暗恋'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你暗恋的人发了一条抖音，你评论了一句"好想你"，然后手滑点成了"艾特"并发送。你发现时，已经发出去了2分钟，点赞数在增加。',
      choices: [
        { id: 'A', text: '删除评论', resultText: '你疯狂点删除...', nextStepId: 'step2_delete' },
        { id: 'B', text: '评论区解释', resultText: '你评论说"发错了"...', nextStepId: 'step2_explain' },
        { id: 'C', text: '注销账号', resultText: '你想注销账号...', nextStepId: 'step2_deleteaccount' },
        { id: 'D', text: '装死', resultText: '你假装没看到...', nextStepId: 'step2_ignore' },
      ],
    },
    'step2_delete': {
      id: 'step2_delete',
      content: '你删除了评论，但有人已经截图了。评论区开始有人问"谁好想你？"。',
      choices: [
        { id: 'A', text: '评论区澄清', resultText: '你说是手滑...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '不管了', resultText: '你放弃了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_explain': {
      id: 'step2_explain',
      content: '你评论说"发错了，不好意思"。有人回复"懂的都懂"。你脸红了。',
      choices: [
        { id: 'A', text: '删除所有', resultText: '你把评论全删了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '接受现实', resultText: '你接受了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_deleteaccount': {
      id: 'step2_deleteaccount',
      content: '你正要注销账号，收到一条私信——是她发的："我也想你了"。',
      choices: [
        { id: 'A', text: '确认', resultText: '你确认了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '惊讶', resultText: '你很惊讶...', nextStepId: 'ending_good' },
      ],
    },
    'step2_ignore': {
      id: 'step2_ignore',
      content: '你假装没看到。但3分钟后，她回复了你私信："看到了哦～"',
      choices: [
        { id: 'A', text: '表白', resultText: '你趁机表白了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '装傻', resultText: '你装傻...', nextStepId: 'ending_awkward' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'tiktok',
    type: 'perfect',
    name: '因祸得福',
    description: '她其实也喜欢你，你们在一起了！',
    goldSentence: '暗恋变明恋。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'tiktok',
    type: 'good',
    name: '意外收获',
    description: '她没有生气，反而觉得有意思。',
    goldSentence: '傻人有傻福。',
    probability: 0.20,
  },
  {
    id: 'ending_normal',
    sceneId: 'tiktok',
    type: 'normal',
    name: '小事故',
    description: "虽然尴尬，但生活继续。",
    goldExpression: '互联网是有记忆的。',
    probability: 0.30,
  },
  {
    id: 'ending_awkward',
    sceneId: 'tiktok',
    type: 'awkward',
    name: '有点丢人',
    description: '朋友后来经常拿这件事开玩笑。',
    goldSentence: '手滑一时爽。',
    probability: 0.27,
  },
  {
    id: 'ending_bad',
    sceneId: 'tiktok',
    type: 'bad',
    name: '彻底社死',
    description: '她觉得你很尴尬，开始躲着你。',
    goldSentence: '暗恋失败。',
    probability: 0.15,
  },
];
