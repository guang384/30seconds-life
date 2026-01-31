import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'taobaorefund',
  name: '淘宝退货',
  description: '你买的"显瘦"衣服到了，穿上像...',
  icon: '📦',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['淘宝', '买家秀', '退货'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你网上买的"显瘦气质款"到了。迫不及待穿上，照镜子——这和卖家秀是同一件衣服吗？朋友在旁边憋笑。你决定退货。',
      choices: [
        { id: 'A', text: '正常退货', resultText: '你申请了退货...', nextStepId: 'step2_refund' },
        { id: 'B', text: '硬穿', resultText: '你决定硬穿...', nextStepId: 'step2_wear' },
        { id: 'C', text: '给差评', resultText: '你给了差评...', nextStepId: 'step2_review' },
        { id: 'D', text: '转卖', resultText: '你挂二手平台...', nextStepId: 'step2_sell' },
      ],
    },
    'step2_refund': {
      id: 'step2_refund',
      content: '你申请了退货，理由"与描述不符"。卖家秒回："亲，可以换一款哦，我们新上了..."',
      choices: [
        { id: 'A', text: '接受换货', resultText: '你换了另一款...', nextStepId: 'ending_good' },
        { id: 'B', text: '坚持退货', resultText: '你坚持退货...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_wear': {
      id: 'step2_wear',
      content: '你穿着出门了。一路上回头率很高，但你不知道是衣服太丑还是太好看。',
      choices: [
        { id: 'A', text: '自信', resultText: '你很自信...', nextStepId: 'ending_normal' },
        { id: 'B', text: '后悔', resultText: '你很后悔...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_review': {
      id: 'step2_review',
      content: '你认真写了差评："卖家秀是刘亦菲，买家秀是贾玲。"配图对比。卖家回复："您太幽默了，退款给您。"',
      choices: [
        { id: 'A', text: '开心', resultText: '你很开心...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续', resultText: '你继续吐槽...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_sell': {
      id: 'step2_sell',
      content: '你挂上二手平台："仅试穿，尺码不合适。"有人来问："能便宜点吗？"你咬咬牙打了5折。',
      choices: [
        { id: 'A', text: '卖出', resultText: '你卖出去了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '没人买', resultText: '一直没人买...', nextStepId: 'ending_bad' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'taobaorefund',
    type: 'perfect',
    name: '意外收获',
    description: '换的那款特别好看，还被同事要了链接。',
    goldSentence: '塞翁失马。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'taobaorefund',
    type: 'good',
    name: '顺利解决',
    description: '卖家服务态度很好，退款顺利。',
    goldSentence: '消费者权益。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'taobaorefund',
    type: 'normal',
    name: '小损失',
    description: "亏了运费，但至少不用穿那件衣服。",
    goldSentence: '吃一堑长一智。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'taobaorefund',
    type: 'awkward',
    name: '成为笑柄',
    description: '你穿那件衣服的照片被朋友笑了好久。',
    goldSentence: '买家秀的痛。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'taobaorefund',
    type: 'bad',
    name: '双重损失',
    description: '衣服没卖出去，也退不了。你损失了双倍的钱。',
    goldSentence: '贪小便宜吃大亏。',
    probability: 0.10,
  },
];
