import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'bumpintostranger',
  name: '撞到路人',
  description: '走路看手机，突然撞到一个大汉...',
  icon: '📱',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['走路', '尴尬', '社死'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你边走边刷手机，突然"砰"的一声，你撞到了一个人。抬头一看，是个比你高一个头的壮汉。他正皱着眉看着你。',
      choices: [
        { id: 'A', text: '连忙道歉', resultText: '你点头哈腰...', nextStepId: 'step2_apology' },
        { id: 'B', text: '低头就跑', resultText: '你说"不好意思"...', nextStepId: 'step2_run' },
        { id: 'C', text: '反向指责', resultText: '你怪对方没看路...', nextStepId: 'step2_blame' },
        { id: 'D', text: '装没发生', resultText: '你拍拍灰继续走...', nextStepId: 'step2_ignore' },
      ],
    },
    'step2_apology': {
      id: 'step2_apology',
      content: '"对不起对不起！"你连连道歉。壮汉叹了口气："没事，下次别看手机了。"你松了口气。',
      choices: [
        { id: 'A', text: '再次感谢', resultText: '你说"谢谢您"...', nextStepId: 'ending_good' },
        { id: 'B', text: '快速离开', resultText: '你赶紧走了...', nextStepId: 'ending_normal' },
        { id: 'C', text: '聊两句', resultText: '你随便聊了几句...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_run': {
      id: 'step2_run',
      content: '你道完歉转身就走，总觉得背后有目光追着你。你越走越快，差点又撞到电线杆。',
      choices: [
        { id: 'A', text: '回头看', resultText: '你偷偷回头...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '跑远点', resultText: '你小跑起来...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_blame': {
      id: 'step2_blame',
      content: '"你走路不长眼吗？"你刚说完就后悔了。壮汉往前跨一步，你才发现事情不太妙。',
      choices: [
        { id: 'A', text: '继续硬刚', resultText: '你继续说...', nextStepId: 'ending_bad' },
        { id: 'B', text: '认怂', resultText: '你连忙道歉...', nextStepId: 'ending_awkward' },
        { id: 'C', text: '找借口跑', resultText: '你说我赶时间...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_ignore': {
      id: 'step2_ignore',
      content: '你拍拍身上的灰，头也不抬继续走。壮汉拉住你肩膀："撞了人连句道歉都没有？".',
      choices: [
        { id: 'A', text: '道歉', resultText: '你连忙道歉...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '装傻', resultText: '你说"什么？"...', nextStepId: 'ending_bad' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'bumpintostranger',
    type: 'perfect',
    name: '不打不相识',
    description: '壮汉是你失散多年的小学同学，你们相认了！',
    goldSentence: '世界真小。',
    probability: 0.05,
  },
  {
    id: 'ending_good',
    sceneId: 'bumpintostranger',
    type: 'good',
    name: '化解尴尬',
    description: '对方很大度，你们聊了几句，各自离开。',
    goldSentence: '礼貌是最好的通行证。',
    probability: 0.30,
  },
  {
    id: 'ending_normal',
    sceneId: 'bumpintostranger',
    type: 'normal',
    name: '小事一桩',
    description: '撞人道歉，各走各路。这种事谁都会遇到。',
    goldSentence: '别太放在心上。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'bumpintostranger',
    type: 'awkward',
    name: '有点尴尬',
    description: '气氛有点微妙，你发誓以后走路不玩手机了。',
    goldSentence: '低头族的代价。',
    probability: 0.20,
  },
  {
    id: 'ending_bad',
    sceneId: 'bumpintostranger',
    type: 'bad',
    name: '祸从口出',
    description: '对方很生气，你道歉半天才平息。',
    goldSentence: '忍一时风平浪静。',
    probability: 0.10,
  },
];
