import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'groupphoto',
  name: '集体照C位',
  description: '拍集体照时，你不知不觉站到了C位...',
  icon: '📸',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['拍照', '集体照', '尴尬'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '公司年会集体照，摄影师喊"往中间站"。你本来站在边上，被人潮挤到了正中间。摄影师说"中间那位笑得灿烂点"。你发现领导们都在你两边。',
      choices: [
        { id: 'A', text: '让位', resultText: '你想往旁边挪...', nextStepId: 'step2_yield' },
        { id: 'B', text: '站着', resultText: '你决定站着...', nextStepId: 'step2_stand' },
        { id: 'C', text: '蹲下', resultText: '你蹲下来...', nextStepId: 'step2_squat' },
        { id: 'D', text: '比耶', resultText: '你比了个耶...', nextStepId: 'step2_peace' },
      ],
    },
    'step2_yield': {
      id: 'step2_yield',
      content: '你刚想往旁边挪，摄影师说"别动，就这个位置"。你尴尬地站着。',
      choices: [
        { id: 'A', text: '接受', resultText: '你接受了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '表情僵硬', resultText: '你很紧张...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_stand': {
      id: 'step2_stand',
      content: '你大大方方站着。摄影师按下快门。你发现领导的脸色有点微妙。',
      choices: [
        { id: 'A', text: '得意', resultText: '你挺得意...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '后悔', resultText: '你有点后悔...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_squat': {
      id: 'step2_squat',
      content: '你突然蹲下，领导们成了C位。摄影师一脸困惑，但还是拍了。',
      choices: [
        { id: 'A', text: '被注意到', resultText: '领导看了你一眼...', nextStepId: 'ending_normal' },
        { id: 'B', text: '没人注意', resultText: '没人注意到...', nextStepId: 'ending_good' },
      ],
    },
    'step2_peace': {
      id: 'step2_peace',
      content: '你比了个耶，"咔嚓"。照片里你笑得最灿烂，领导们在你身后。',
      choices: [
        { id: 'A', text: '发朋友圈', resultText: '你发了照片...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '删除', resultText: '你没敢发...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'groupphoto',
    type: 'perfect',
    name: '意外出圈',
    description: '照片在网上红了，因为你太抢镜了。你成了网红。',
    goldSentence: '无心插柳柳成荫。',
    probability: 0.05,
  },
  {
    id: 'ending_good',
    sceneId: 'groupphoto',
    type: 'good',
    name: '平安无事',
    description: '领导没说什么，照片很正常。',
    goldSentence: '虚惊一场。',
    probability: 0.30,
  },
  {
    id: 'ending_normal',
    sceneId: 'groupphoto',
    type: 'normal',
    name: '小插曲',
    description: '照片里你的位置有点微妙，但没人说什么。',
    goldSentence: '无心之举。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'groupphoto',
    type: 'awkward',
    name: '成为谈资',
    description: '同事们开玩笑说你是"C位哥/姐"。',
    goldSentence: '枪打出头鸟。',
    probability: 0.20,
  },
  {
    id: 'ending_bad',
    sceneId: 'groupphoto',
    type: 'bad',
    name: '领导不满',
    description: '领导觉得你不懂事，后来有什么机会都不带你。',
    goldSentence: '职场潜规则。',
    probability: 0.10,
  },
];
