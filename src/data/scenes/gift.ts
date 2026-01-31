import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'gift',
  name: '礼物被嫌弃',
  description: '你精心准备的礼物，被对方嫌弃了...',
  icon: '🎁',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['礼物', '嫌弃', '尴尬'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '朋友生日，你精心挑选了一条围巾作为礼物。她打开后，表情有点微妙："这颜色...挺特别的。"你心里咯噔一下。',
      choices: [
        { id: 'A', text: '问', resultText: '你问她喜不喜欢...', nextStepId: 'step2_ask' },
        { id: 'B', text: '说', resultText: '你说"我觉得挺好"...', nextStepId: 'step2_say' },
        { id: 'C', text: '换', resultText: '你提出换礼物...', nextStepId: 'step2_change' },
        { id: 'D', text: '不在意', resultText: '你假装不在意...', nextStepId: 'step2_ignore' },
      ],
    },
    'step2_ask': {
      id: 'step2_ask',
      content: '"喜欢吗？"你问。她犹豫了一下："喜欢..."但表情出卖了她。',
      choices: [
        { id: 'A', text: '追问', resultText: '你追问...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '接受', resultText: '你接受了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_say': {
      id: 'step2_say',
      content: '"我觉得挺好看的，XX同款。"她笑了笑没说话，然后把围巾收起来了。',
      choices: [
        { id: 'A', text: '失落', resultText: '你很失落...', nextStepId: 'ending_normal' },
        { id: 'B', text: '无所谓', resultText: '你无所谓...', nextStepId: 'ending_good' },
      ],
    },
    'step2_change': {
      id: 'step2_change',
      content: '"要不我带你去换个别的？"你说。她如释重负："好呀好呀。"',
      choices: [
        { id: 'A', text: '换', resultText: '你们去换了...', nextStepId: 'ending_good' },
        { id: 'B', text: '尴尬', resultText: '你很尴尬...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_ignore': {
      id: 'step2_ignore',
      content: '你假装不在意，但心里很不是滋味。后来你发现她把围巾挂到了二手平台。',
      choices: [
        { id: 'A', text: '生气', resultText: '你很生气...', nextStepId: 'ending_bad' },
        { id: 'B', text: '释然', resultText: '你释然了...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'gift',
    type: 'perfect',
    name: '理解万岁',
    description: '她后来主动道歉，说当时脑子抽了，你们还是好朋友。',
    goldSentence: '真正的朋友。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'gift',
    type: 'good',
    name: '及时止损',
    description: '你们换了个她喜欢的礼物，皆大欢喜。',
    goldSentence: '沟通很重要。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'gift',
    type: 'normal',
    name: '小插曲',
    description: "礼物风波很快过去了，你们还是朋友。",
    goldSentence: '不斤斤计较。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'gift',
    type: 'awkward',
    name: '有点尴尬',
    description: '后来送礼物，你都会先问问她的喜好。',
    goldSentence: '吃一堑长一智。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'gift',
    type: 'bad',
    name: '友情危机',
    description: '你很受伤，后来不怎么联系了。',
    goldSentence: '礼物见人心。',
    probability: 0.10,
  },
];
