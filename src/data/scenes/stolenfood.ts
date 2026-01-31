import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'stolenfood',
  name: '外卖被偷',
  description: '你下楼取外卖，外卖架上你的餐被人拿走了',
  icon: '🚪',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['生活', '离谱', '维权'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '中午12点，你哼着小曲下楼取外卖。到了外卖架，你找了3遍——麻辣香锅没了。旁边的煎饺侠还在。你看看监控提示"请自取"，再看看空空的外卖架，怒火中烧。',
      choices: [
        { id: 'A', text: '打电话投诉', resultText: '你拿起手机...', nextStepId: 'step2_complain' },
        { id: 'B', text: '默默再买', resultText: '你叹了口气...', nextStepId: 'step2_restock' },
        { id: 'C', text: '查看监控', resultText: '你去找物业...', nextStepId: 'step2_monitor' },
        { id: 'D', text: '发朋友圈', resultText: '你拍了照...', nextStepId: 'step2_post' },
      ],
    },
    'step2_complain': {
      id: 'step2_complain',
      content: '你打电话给外卖平台："我的外卖被偷了！"客服说："亲，您可以重新下一单，我们给您配送。"你问："那偷外卖的人呢？"客服沉默了两秒。',
      choices: [
        { id: 'A', text: '重新下单', resultText: '你重新下了单...', nextStepId: 'ending_normal' },
        { id: 'B', text: '要求赔偿', resultText: '你要全额退款...', nextStepId: 'ending_good' },
        { id: 'C', text: '追问到底', resultText: '你非要个说法...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_restock': {
      id: 'step2_restock',
      content: '你默默打开外卖APP，又点了一份。等待的30分钟里，你一直在想：到底是誰拿的？',
      choices: [
        { id: 'A', text: '算了', resultText: '你决定不想了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '越想越气', resultText: '你很生气...', nextStepId: 'ending_bad' },
        { id: 'C', text: '下次注意', resultText: '你决定下次早点取...', nextStepId: 'ending_good' },
      ],
    },
    'step2_monitor': {
      id: 'step2_monitor',
      content: '你找到物业要看监控。物业说："可以，但需要业主授权。"你找到楼管，楼管说："这个...不太好调。"',
      choices: [
        { id: 'A', text: '坚持要看', resultText: '你非要看到...', nextStepId: 'ending_bad' },
        { id: 'B', text: '放弃', resultText: '你放弃了...', nextStepId: 'ending_normal' },
        { id: 'C', text: '自己排查', resultText: '你回去看电梯监控...', nextStepId: 'ending_good' },
      ],
    },
    'step2_post': {
      id: 'step2_post',
      content: '你发了朋友圈："谁拿了我的麻辣香锅？外卖员不容易，请做个人吧！"发完5分钟，你邻居私信你："是不是那家四川口味？我看到有人拿错了。"',
      choices: [
        { id: 'A', text: '找到人了', resultText: '你联系了邻居...', nextStepId: 'ending_good' },
        { id: 'B', text: '引发讨论', resultText: '邻居们都在讨论...', nextStepId: 'ending_normal' },
        { id: 'C', text: '没人回应', resultText: '没有人承认...', nextStepId: 'ending_awkward' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'stolenfood',
    type: 'perfect',
    name: '结局舒适',
    description: '原来是对门邻居拿错了，他不仅还了你外卖，还赔了你一杯奶茶。',
    goldSentence: '人间还是有真情在的。',
    probability: 0.10,
  },
  {
    id: 'ending_good',
    sceneId: 'stolenfood',
    type: 'good',
    name: '成功维权',
    description: '外卖平台全额退款，还给了你一张优惠券。',
    goldSentence: '维护自己的权益是对的。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'stolenfood',
    type: 'normal',
    name: '生活常态',
    description: '你又点了一份外卖，生活继续。这种事，谁没遇到过呢？',
    goldSentence: '成年人的崩溃，从外卖被偷开始。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'stolenfood',
    type: 'awkward',
    name: '引发争议',
    description: '你的朋友圈引发了邻居们的热烈讨论，有人说你小题大做，有人说偷外卖的人太过分。',
    goldSentence: '互联网时代的邻里关系。',
    probability: 0.20,
  },
  {
    id: 'ending_bad',
    sceneId: 'stolenfood',
    type: 'bad',
    name: '越想越气',
    description: '你一整天都在想这件事，越想越气，工作都没心情了。',
    goldSentence: '有些事，放下就是放过自己。',
    probability: 0.10,
  },
];
