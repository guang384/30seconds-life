import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'trauma',
  name: '心理创伤',
  description: '你经历过一件很糟糕的事，现在偶尔还会想起...',
  icon: '💭',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['心理创伤', 'PTSD', '疗愈'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你曾经经历过一件很糟糕的事。表面上你好了，但有时候晚上一个人时，那些画面还是会突然涌上来。你不知道该怎么办。',
      choices: [
        { id: 'A', text: '就医', resultText: '你去看心理医生...', nextStepId: 'step2_doctor' },
        { id: 'B', text: '忍着', resultText: '你忍着...', nextStepId: 'step2_endure' },
        { id: 'C', text: '找人', resultText: '你找信任的人倾诉...', nextStepId: 'step2_talk' },
        { id: 'D', text: '转移', resultText: '你让自己忙起来...', nextStepId: 'step2_busy' },
      ],
    },
    'step2_doctor': {
      id: 'step2_doctor',
      content: '你鼓起勇气去看心理医生。医生说："这不是你的错，你已经很勇敢了。"你哭了。',
      choices: [
        { id: 'A', text: '开始疗愈', resultText: '你开始疗愈了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '轻松', resultText: '你轻松了一些...', nextStepId: 'ending_good' },
      ],
    },
    'step2_endure': {
      id: 'step2_endure',
      content: '你告诉自己"会过去的"，然后继续忍着。',
      choices: [
        { id: 'A', text: '严重', resultText: '越来越严重...', nextStepId: 'ending_bad' },
        { id: 'B', text: '自愈', resultText: '你自愈了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '你找最信任的朋友倾诉。朋友没有评价，只是抱着你。',
      choices: [
        { id: 'A', text: '感谢', resultText: '你很感谢...', nextStepId: 'ending_good' },
        { id: 'B', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_busy': {
      id: 'step2_busy',
      content: '你让自己忙起来，不去想。但夜深人静时，还是会想起。',
      choices: [
        { id: 'A', text: '治标', resultText: '你只是治标...', nextStepId: 'ending_normal' },
        { id: 'B', text: '面对', resultText: '你决定面对...', nextStepId: 'ending_good' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'trauma',
    type: 'perfect',
    name: '疗愈成功',
    description: '你通过专业帮助，走出了阴影。',
    goldSentence: '阳光总在风雨后。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'trauma',
    type: 'good',
    name: '开始面对',
    description: '你学会了面对，而不是逃避。',
    goldSentence: '面对是疗愈的开始。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'trauma',
    type: 'normal',
    name: '小插曲',
    description: "创伤还在，但你学会了与之共存。",
    goldSentence: '时间会治愈一切。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'trauma',
    type: 'awkward',
    name: '有点难',
    description: '你还没完全好，但已经在努力。',
    goldSentence: '慢慢来。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'trauma',
    type: 'bad',
    name: '忽视后果',
    description: '你忽视了心理创伤，后果越来越严重。',
    goldSentence: '正视问题是第一步。',
    probability: 0.10,
  },
];
