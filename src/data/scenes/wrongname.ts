import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'wrongname',
  name: '叫错名字',
  description: '公司年会上，你把领导叫成了"老王"...',
  icon: '🏢',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['职场', '尴尬', '年会'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '公司年会，你代表部门上台发言。领导就坐在第一排，你对着他说："感谢王总的指导..."等等，他不姓王啊！你大脑一片空白。',
      choices: [
        { id: 'A', text: '硬着头皮继续', resultText: '你假装没事...', nextStepId: 'step2_continue' },
        { id: 'B', text: '当场道歉', resultText: '你停下来道歉...', nextStepId: 'step2_apology' },
        { id: 'C', text: '转移话题', resultText: '你赶紧换话题...', nextStepId: 'step2_divert' },
        { id: 'D', text: '自嘲化解', resultText: '你开了个玩笑...', nextStepId: 'step2_joke' },
      ],
    },
    'step2_continue': {
      id: 'step2_continue',
      content: '你硬着头皮继续说，但领导的表情有点微妙。台下的同事们开始交头接耳。',
      choices: [
        { id: 'A', text: '坚持说完', resultText: '你快速说完...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '越来越紧张', resultText: '你说错更多了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_apology': {
      id: 'step2_apology',
      content: '"不好意思，我口误..."你道歉后继续。领导摆摆手："没事，继续吧。"',
      choices: [
        { id: 'A', text: '感谢领导', resultText: '你说了谢谢...', nextStepId: 'ending_good' },
        { id: 'B', text: '快速结束', resultText: '你赶紧结束了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_divert': {
      id: 'step2_divert',
      content: '"感谢...呃...各位同事的支持！"你试图转移话题，但气氛更尴尬了。',
      choices: [
        { id: 'A', text: '继续硬撑', resultText: '你说完了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '下台跑路', resultText: '你快速下台...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_joke': {
      id: 'step2_joke',
      content: '"抱歉领导，我最近武侠小说看多了，把您当成隐世高手了！"你开了个玩笑。领导笑了，全场也笑了。',
      choices: [
        { id: 'A', text: '顺势发挥', resultText: '你继续开玩笑...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '见好就收', resultText: '你说完就继续...', nextStepId: 'ending_good' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'wrongname',
    type: 'perfect',
    name: '高光时刻',
    description: '你的幽默化解了尴尬，领导当众表扬你反应快。',
    goldSentence: '急中生智也是一种能力。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'wrongname',
    type: 'good',
    name: '顺利化解',
    description: '领导没在意，你顺利完成了发言。',
    goldSentence: '真诚是最好的武器。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'wrongname',
    type: 'normal',
    name: '小插曲',
    description: '事后有人拿这件事开玩笑，但你已经释然了。',
    goldSentence: '谁还没出过糗呢。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'wrongname',
    type: 'awkward',
    name: '有点丢人',
    description: '这件事成了同事们茶余饭后的谈资，你决定低调一段时间。',
    goldSentence: '职场如戏，全靠演技。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'wrongname',
    type: 'bad',
    name: '彻底搞砸',
    description: '你越来越紧张，说错了更多话。领导的表情很微妙。',
    goldSentence: '越慌越乱。',
    probability: 0.10,
  },
];
