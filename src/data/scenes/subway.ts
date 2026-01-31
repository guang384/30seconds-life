import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'subway',
  name: '地铁让座',
  description: '地铁上有人让你让座，但你很累...',
  icon: '🚇',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['地铁', '让座', '道德'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '下班高峰期的地铁上，你终于抢到一个座位。刚坐下，一个带着小孩的女士站在你旁边，周围的人都看着你。你今天站了8小时，脚已经快断了。',
      choices: [
        { id: 'A', text: '让座', resultText: '你站了起来...', nextStepId: 'step2_yield' },
        { id: 'B', text: '假装没看到', resultText: '你低头看手机...', nextStepId: 'step2_ignore' },
        { id: 'C', text: '解释', resultText: '你说我也很累...', nextStepId: 'step2_explain' },
        { id: 'D', text: '找借口', resultText: '你说下一站就下...', nextStepId: 'step2_excuse' },
      ],
    },
    'step2_yield': {
      id: 'step2_yield',
      content: '你站起来让座。女士说"谢谢"，小孩说"谢谢哥哥"。你站着到了终点，虽然很累，但心里暖暖的。',
      choices: [
        { id: 'A', text: '开心', resultText: '你很开心...', nextStepId: 'ending_good' },
        { id: 'B', text: '后悔', resultText: '你有点后悔...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_ignore': {
      id: 'step2_ignore',
      content: '你假装看手机，余光感觉周围的人在看你。你浑身不自在。',
      choices: [
        { id: 'A', text: '让', resultText: '你最终让了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '不让', resultText: '你没让...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_explain': {
      id: 'step2_explain',
      content: '"不好意思，我今天站了一天了..."你说完，女士愣了一下，然后说"没关系"。周围的目光让你很不自在。',
      choices: [
        { id: 'A', text: '让', resultText: '你最终让了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '不让', resultText: '你没让...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_excuse': {
      id: 'step2_excuse',
      content: '"我下一站就下了。"你说完又坐了两站才下。旁边的阿姨翻了个白眼。',
      choices: [
        { id: 'A', text: '心虚', resultText: '你很心虚...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '理直气壮', resultText: '你觉得没错...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'subway',
    type: 'perfect',
    name: '雷锋精神',
    description: '你让座的行为被网友发到网上，成了"正能量代表"。',
    goldSentence: '善良终有回报。',
    probability: 0.05,
  },
  {
    id: 'ending_good',
    sceneId: 'subway',
    type: 'good',
    name: '问心无愧',
    description: '你做了觉得对的事，虽然很累，但心里舒服。',
    goldSentence: '助人为乐。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'subway',
    type: 'normal',
    name: '尽力了',
    description: "你做出了自己的选择，不后悔。",
    goldSentence: '无愧于心。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'subway',
    type: 'awkward',
    name: '有点内疚',
    description: '虽然没让座，但你一直内疚。',
    goldSentence: '良心发现。',
    probability: 0.25,
  },
  {
    id: 'ending_bad',
    sceneId: 'subway',
    type: 'bad',
    name: '被谴责',
    description: '有人拍了你发到网上，被网暴了。',
    goldSentence: '网络暴力。',
    probability: 0.10,
  },
];
