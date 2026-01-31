import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'bodyimage',
  name: '身体形象',
  description: '你对自己的身材很不满意...',
  icon: '🪞',
  color: '#EC4899',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['身体形象', '自尊', '外貌'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你照镜子，觉得自己哪里都不好看。腿太粗、腰太圆、脸太大。你开始节食、疯狂运动，甚至想整形。',
      choices: [
        { id: 'A', text: '改变', resultText: '你疯狂改变...', nextStepId: 'step2_change' },
        { id: 'B', text: '节食', resultText: '你开始节食...', nextStepId: 'step2_diet' },
        { id: 'C', text: '接纳', resultText: '你尝试接纳...', nextStepId: 'step2_accept' },
        { id: 'D', text: '找人', resultText: '你找人聊聊...', nextStepId: 'step2_talk' },
      ],
    },
    'step2_change': {
      id: 'step2_change',
      content: '你疯狂运动、节食。身体出了问题。',
      choices: [
        { id: 'A', text: '健康', resultText: '健康受损...', nextStepId: 'ending_bad' },
        { id: 'B', text: '见效', resultText: '有效果...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_diet': {
      id: 'step2_diet',
      content: '你节食。经常饿得头晕。',
      choices: [
        { id: 'A', text: '瘦了', resultText: '你瘦了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '反弹', resultText: '又反弹了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你对自己说：我的身体让我活着，这就够了。',
      choices: [
        { id: 'A', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '还是在意', resultText: '你还是很在意...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '朋友说："我觉得你很好看啊，别想太多。"',
      choices: [
        { id: 'A', text: '被安慰', resultText: '你被安慰了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是在意', resultText: '你还是很在意...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'bodyimage',
    type: 'perfect',
    name: '自我接纳',
    description: '你学会了接纳自己的身体。',
    goldSentence: '身体是家。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'bodyimage',
    type: 'good',
    name: '获得支持',
    description: '你获得了朋友的认可。',
    goldSentence: '他人的认可。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'bodyimage',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'bodyimage',
    type: 'awkward',
    name: '恶性循环',
    description: '你对身体的焦虑越来越严重。',
    goldSentence: '别被外貌绑架。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'bodyimage',
    type: 'bad',
    name: '影响健康',
    description: '身体形象问题影响了健康。',
    goldSentence: '健康第一。',
    probability: 0.10,
  },
];
