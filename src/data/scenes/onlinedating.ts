import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'onlinedating',
  name: '网恋奔现',
  description: '网恋3个月的"小可爱"要见面了，见面后发现...',
  icon: '💻',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['网恋', '奔现', '期待'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '网恋3个月，今天终于要见面了。对方说"我穿白裙子，戴帽子，很好认"。你提前10分钟到，看到一个白裙子背影，走过去拍肩膀："嗨！"她转头，你发现...这是你公司的女同事，还是已婚的。',
      choices: [
        { id: 'A', text: '打招呼', resultText: '你假装不认识...', nextStepId: 'step2_greet' },
        { id: 'B', text: '逃跑', resultText: '你转身就跑...', nextStepId: 'step2_run' },
        { id: 'C', text: '确认', resultText: '你确认一下...', nextStepId: 'step2_confirm' },
        { id: 'D', text: '发消息', resultText: '你发消息问...', nextStepId: 'step2_message' },
      ],
    },
    'step2_greet': {
      id: 'step2_greet',
      content: '"好巧啊，在这里遇到你。"你假装偶遇。她也很惊讶："你也来相亲啊？"',
      choices: [
        { id: 'A', text: '承认', resultText: '你承认了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '否认', resultText: '你说不是...', nextStepId: 'ending_normal' },
        { id: 'C', text: '约下次', resultText: '你说改天聊...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_run': {
      id: 'step2_run',
      content: '你转身就跑，她在后面喊"喂，你谁啊？"。你跑出三条街才敢停下来。',
      choices: [
        { id: 'A', text: '发消息解释', resultText: '你发消息说明了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '删除拉黑', resultText: '你决定消失...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_confirm': {
      id: 'step2_confirm',
      content: '你试探性地问："请问你是...'小可爱'吗？"她笑了："你怎么知道我的网名？"',
      choices: [
        { id: 'A', text: '坦白', resultText: '你坦白身份...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '编理由', resultText: '你说是朋友告诉的...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_message': {
      id: 'step2_message',
      content: '你发消息："你到哪了？"手机在她包里响了。她掏出来看，然后抬头看你。',
      choices: [
        { id: 'A', text: '走过去', resultText: '你走过去...', nextStepId: 'ending_normal' },
        { id: 'B', text: '等她过来', resultText: '你等她走过来...', nextStepId: 'ending_good' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'onlinedating',
    type: 'perfect',
    name: '天作之合',
    description: '原来她就是你命中注定的那个人，你们在一起了！',
    goldSentence: '缘，妙不可言。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'onlinedating',
    type: 'good',
    name: '意外惊喜',
    description: '她觉得你很真诚，决定给你一次机会。',
    goldSentence: '真诚打动人心。',
    probability: 0.20,
  },
  {
    id: 'ending_normal',
    sceneId: 'onlinedating',
    type: 'normal',
    name: '和平收场',
    description: '你们互相尴尬地笑了笑，决定当朋友处。',
    goldSentence: '不强求。',
    probability: 0.30,
  },
  {
    id: 'ending_awkward',
    sceneId: 'onlinedating',
    type: 'awkward',
    name: '超级尴尬',
    description: '整个公司都知道了这件事，你成了八卦的主角。',
    goldSentence: '网恋有风险，奔现需谨慎。',
    probability: 0.27,
  },
  {
    id: 'ending_bad',
    sceneId: 'onlinedating',
    type: 'bad',
    name: '彻底翻车',
    description: '她觉得你骗了她，再也不理你了。',
    goldSentence: '谎言是关系的毒药。',
    probability: 0.15,
  },
];
