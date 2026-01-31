import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'wronggift',
  name: '送错礼物',
  description: '你准备了礼物要送人，结果送给了...',
  icon: '🎁',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['礼物', '尴尬', '乌龙'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你精心准备了礼物要送给生日的闺蜜。聚会上，你看到一个"熟悉"的背影，直接把礼物递过去："生日快乐！"对方转头，你发现...认错人了。',
      choices: [
        { id: 'A', text: '道歉', resultText: '你连忙道歉...', nextStepId: 'step2_apology' },
        { id: 'B', text: '硬着头皮', resultText: '你假装没事...', nextStepId: 'step2_pretend' },
        { id: 'C', text: '找闺蜜', resultText: '你到处找闺蜜...', nextStepId: 'step2_search' },
        { id: 'D', text: '把礼物要回来', resultText: '你试图要回来...', nextStepId: 'step2_takeback' },
      ],
    },
    'step2_apology': {
      id: 'step2_apology',
      content: '"不好意思，我认错人了..."你很尴尬。对方笑着说"没事"，把礼物还给了你。',
      choices: [
        { id: 'A', text: '感谢', resultText: '你说了谢谢...', nextStepId: 'ending_good' },
        { id: 'B', text: '快速离开', resultText: '你去找闺蜜了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_pretend': {
      id: 'step2_pretend',
      content: '你硬着头皮说"就是送给你的"。对方一脸困惑，但还是收下了。',
      choices: [
        { id: 'A', text: '将错就错', resultText: '你说是预谋已久...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '事后解释', resultText: '你后来说明了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_search': {
      id: 'step2_search',
      content: '你到处找闺蜜，却发现她在角落看着你的一切，笑得前仰后合。',
      choices: [
        { id: 'A', text: '求助', resultText: '你向她求助...', nextStepId: 'ending_good' },
        { id: 'B', text: '尴尬', resultText: '你很尴尬...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_takeback': {
      id: 'step2_takeback',
      content: '"那个...能还给我吗？"你伸手要礼物。对方愣住了，然后笑了。',
      choices: [
        { id: 'A', text: '拿回礼物', resultText: '你拿回了礼物...', nextStepId: 'ending_bad' },
        { id: 'B', text: '对方不给', resultText: '对方不给你...', nextStepId: 'ending_bad' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'wronggift',
    type: 'perfect',
    name: '不打不相识',
    description: '认错的人后来成了你的新朋友，缘分呐！',
    goldSentence: '失之东隅，收之桑榆。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'wronggift',
    type: 'good',
    name: '化解尴尬',
    description: '对方很大度，你们相视一笑，各自离开。',
    goldSentence: '善良的人会遇到善良。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'wronggift',
    type: 'normal',
    name: '小插曲',
    description: '你找到了闺蜜，把礼物送出去了。',
    goldSentence: '有惊无险。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'wronggift',
    type: 'awkward',
    name: '成为笑柄',
    description: '这件事被闺蜜笑了整整一个月。',
    goldSentence: '好事不出门，坏事传千里。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'wronggift',
    type: 'bad',
    name: '尴尬收场',
    description: '礼物要不回来，你还搭进去一份礼物钱。',
    goldSentence: '乌龙年年有，今年特别多。',
    probability: 0.10,
  },
];
