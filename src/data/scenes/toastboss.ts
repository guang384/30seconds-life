import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'toastboss',
  name: '领导敬酒',
  description: '年会聚餐，领导端着酒杯向你走来："来，小X，说两句"',
  icon: '👔',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['职场', '酒桌', '压力'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '公司年会，你正埋头干饭。突然感觉有人站在旁边，抬头发现大领导端着酒杯，笑眯眯地看着你："小X啊，过来也不说两句？来，说两句听听。"全桌的目光都看向你。',
      choices: [
        { id: 'A', text: '硬着头皮说', resultText: '你站起来...', nextStepId: 'step2_speak' },
        { id: 'B', text: '借口不会', resultText: '你谦虚地说...', nextStepId: 'step2_refuse' },
        { id: 'C', text: '转移话题', resultText: '你指着菜说...', nextStepId: 'step2_divert' },
        { id: 'D', text: '敬回去', resultText: '你反过来敬酒...', nextStepId: 'step2_return' },
      ],
    },
    'step2_speak': {
      id: 'step2_speak',
      content: '你站起来，脑子一片空白："那个...感谢公司给我机会，我会继续努力的！"说完一饮而尽。领导点点头："不错，继续加油。"',
      choices: [
        { id: 'A', text: '多说几句', resultText: '你又补充了几句...', nextStepId: 'ending_good' },
        { id: 'B', text: '见好就收', resultText: '你赶紧坐下...', nextStepId: 'ending_normal' },
        { id: 'C', text: '说错话', resultText: '你不小心说错...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_refuse': {
      id: 'step2_refuse',
      content: '"领导，我真的不太会说话..."你尴尬地笑着。领导拍拍你："那也得练练啊，来，就说一句。"',
      choices: [
        { id: 'A', text: '说一句', resultText: '你勉强说了一句...', nextStepId: 'ending_normal' },
        { id: 'B', text: '再推脱', resultText: '你继续推脱...', nextStepId: 'ending_awkward' },
        { id: 'C', text: '喝一杯代替', resultText: '你说"我敬您"...', nextStepId: 'ending_good' },
      ],
    },
    'step2_divert': {
      id: 'step2_divert',
      content: '"领导您尝尝这个菜，特别好吃！"你指着桌上的菜。领导笑了："行，先吃饭，不急。"你松了口气。',
      choices: [
        { id: 'A', text: '继续陪笑', resultText: '你陪领导吃饭...', nextStepId: 'ending_normal' },
        { id: 'B', text: '找机会开溜', resultText: '你找借口去了厕所...', nextStepId: 'ending_bad' },
        { id: 'C', text: '回来再说', resultText: '你吃完回来主动说...', nextStepId: 'ending_good' },
      ],
    },
    'step2_return': {
      id: 'step2_return',
      content: '你站起来，倒满酒："领导，应该是晚辈敬您才对！感谢您这一年对我的照顾，我敬您！"说完一饮而尽。领导眼睛一亮。',
      choices: [
        { id: 'A', text: '多说好话', resultText: '你说了很多感谢的话...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '点到为止', resultText: '你说完就坐下...', nextStepId: 'ending_good' },
        { id: 'C', text: '被继续灌', resultText: '领导说"来，再来一杯"...', nextStepId: 'ending_bad' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'toastboss',
    type: 'perfect',
    name: '高光时刻',
    description: '你的表现赢得了领导的赏识，年后你被提拔为主管！',
    goldSentence: '机会是留给有准备的人的。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'toastboss',
    type: 'good',
    name: '印象不错',
    description: '领导对你印象不错，后来有重要项目交给了你。',
    goldSentence: '职场礼仪也是生产力。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'toastboss',
    type: 'normal',
    name: '平安度过',
    description: '这件事很快就被遗忘了，你依然是普通打工人。',
    goldSentence: '大多数时候，做好自己就够了。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'toastboss',
    type: 'awkward',
    name: '有点尴尬',
    description: '你说的话让气氛有点微妙，领导没说什么，但眼神有点复杂。',
    goldSentence: '说多错多。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'toastboss',
    type: 'bad',
    name: '社死+后果',
    description: '你喝多了，说了不该说的话。第二天醒来，你很后悔。',
    goldSentence: '小酌怡情，大醉伤身。',
    probability: 0.10,
  },
];
