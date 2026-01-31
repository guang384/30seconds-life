import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'wedding',
  name: '婚礼社死',
  description: '你被邀请当伴郎，结果致辞时...',
  icon: '💒',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['婚礼', '致辞', '社死'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '兄弟结婚，你被拉去当伴郎。敬酒环节，你作为伴郎要致辞。你站起来，清清嗓子，突然大脑一片空白，然后把新娘的名字叫成了前女友的名字。',
      choices: [
        { id: 'A', text: '道歉', resultText: '你说"不好意思"...', nextStepId: 'step2_apology' },
        { id: 'B', text: '圆场', resultText: '你开了个玩笑...', nextStepId: 'step2_joke' },
        { id: 'C', text: '继续', resultText: '你继续说完...', nextStepId: 'step2_continue' },
        { id: 'D', text: '喝酒', resultText: '你喝酒掩饰...', nextStepId: 'step2_drink' },
      ],
    },
    'step2_apology': {
      id: 'step2_apology',
      content: '"叫错了叫错了，自罚三杯！"你尴尬地喝酒。全场哄堂大笑。',
      choices: [
        { id: 'A', text: '三杯', resultText: '你干了三杯...', nextStepId: 'ending_good' },
        { id: 'B', text: '逃走', resultText: '你跑下了台...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_joke': {
      id: 'step2_joke',
      content: '"不好意思，脑子里还在想前任...开玩笑开玩笑！"你强行圆场。气氛缓和了一些。',
      choices: [
        { id: 'A', text: '继续', resultText: '你继续说完...', nextStepId: 'ending_normal' },
        { id: 'B', text: '尴尬', resultText: '你很尴尬...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_continue': {
      id: 'step2_continue',
      content: '你硬着头皮继续说，但越来越乱，最后不知道自己在说什么。',
      choices: [
        { id: 'A', text: '结束', resultText: '你快速结束了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '乱说', resultText: '你说了一堆胡话...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_drink': {
      id: 'step2_drink',
      content: '你端起酒杯一饮而尽，然后把杯子倒扣在头上："我自罚！"全场笑翻。',
      choices: [
        { id: 'A', text: '被原谅', resultText: '大家原谅了你...', nextStepId: 'ending_good' },
        { id: 'B', text: '喝多了', resultText: '你喝多了...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'wedding',
    type: 'perfect',
    name: '化解尴尬',
    description: '你的幽默化解了尴尬，成了全场最亮的星！',
    goldSentence: '幽默是最好的武器。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'wedding',
    type: 'good',
    name: '顺利过关',
    description: '大家一笑而过，继续欢乐的婚礼。',
    goldSentence: '一笑泯恩仇。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'wedding',
    type: 'normal',
    name: '小插曲',
    description: "这件事成了婚礼的插曲，后来被经常提起。",
    goldSentence: '婚礼趣事。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'wedding',
    type: 'awkward',
    name: '有点丢人',
    description: '你成了婚礼的笑柄，兄弟说你要请客补偿。',
    goldSentence: '好事不出门。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'wedding',
    type: 'bad',
    name: '社死现场',
    description: '全场鸦雀无声，你尴尬到想挖洞。',
    goldSentence: '一失足成千古恨。',
    probability: 0.10,
  },
];
