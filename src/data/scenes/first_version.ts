import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'first_version',
  name: '用回第一版',
  description: '甲方说"还是用回第一版吧"...',
  icon: '💼',
  color: '#4ECDC4',
  playCount: 34521,
  rating: 4.7,
  endingCount: 4,
  estimatedTime: 30,
  tags: ['职场', '甲方', '短剧'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '周五晚上11点，甲方爸爸发来消息："还是用回第一版吧。"你盯着屏幕，深吸一口气。',
      choices: [
        { id: 'A', text: '好的收到', resultText: '你回复"好的"...', nextStepId: 'step1_a' },
        { id: 'B', text: '询问原因', resultText: '你问为什么...', nextStepId: 'step1_b' },
        { id: 'C', text: '表达不满', resultText: '你忍不住吐槽...', nextStepId: 'step1_c' },
        { id: 'D', text: '假装没看到', resultText: '你假装没看到...', nextStepId: 'step1_d' },
      ],
    },
    'step1_a': {
      id: 'step1_a',
      content: '"好的"发送成功。你开始默默改回第一版。改着改着，你突然意识到：这已经是第12版了。',
      choices: [
        { id: 'A', text: '继续改', resultText: '你继续改...', nextStepId: 'step2_a' },
        { id: 'B', text: '发朋友圈吐槽', resultText: '你发了条朋友圈...', nextStepId: 'ending_bad' },
        { id: 'C', text: '问甲方', resultText: '你问甲方...', nextStepId: 'step2_b' },
        { id: 'D', text: '提出建议', resultText: '你提出了优化建议...', nextStepId: 'ending_good' },
      ],
    },
    'step1_b': {
      id: 'step1_b',
      content: '"没什么原因，就是感觉第一版好。"甲方如是说。你压抑着怒火，试图讲道理。',
      choices: [
        { id: 'A', text: '说明成本', resultText: '你说明改版成本...', nextStepId: 'step2_c' },
        { id: 'B', text: '好的没问题', resultText: '你接受了...', nextStepId: 'step2_d' },
        { id: 'C', text: '直接开怼', resultText: '你忍不住了...', nextStepId: 'ending_bad' },
      ],
    },
    'step1_c': {
      id: 'step1_c',
      content: '"这已经是我们第13版了，您能明确说明需求吗？"你颤抖着发出这句话。甲方已读不回。',
      choices: [
        { id: 'A', text: '等待回复', resultText: '你等待回复...', nextStepId: 'step2_e' },
        { id: 'B', text: '主动打电话', resultText: '你打了电话过去...', nextStepId: 'ending_good' },
        { id: 'C', text: '撤回消息', resultText: '你撤回了消息...', nextStepId: 'ending_awkward' },
      ],
    },
    'step1_d': {
      id: 'step1_d',
      content: '周六早上，甲方消息："周末怎么没改？"你愣住了，这才想起自己根本没有改。',
      choices: [
        { id: 'A', text: '道歉并承诺', resultText: '你连忙道歉...', nextStepId: 'step2_f' },
        { id: 'B', text: '说明没看到', resultText: '你说没看到...', nextStepId: 'step2_g' },
        { id: 'C', text: '说周末有灵感', resultText: '你说周末有灵感...', nextStepId: 'step2_h' },
      ],
    },
    'step2_a': {
      id: 'step2_a',
      content: '你改到凌晨2点，终于改完了。甲方回复："还是第一版好。"你沉默了。',
      choices: [
        { id: 'A', text: '默默接受', resultText: '你默默接受了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '提出建议', resultText: '你提出建议...', nextStepId: 'ending_good' },
        { id: 'C', text: '发疯', resultText: '你崩溃了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_b': {
      id: 'step2_b',
      content: '你鼓起勇气问甲方："可以不改吗？"甲方秒回："不行。"',
      choices: [
        { id: 'A', text: '接受现实', resultText: '你接受了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '继续争取', resultText: '你继续争取...', nextStepId: 'ending_good' },
        { id: 'C', text: '开摆', resultText: '你开摆了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_c': {
      id: 'step2_c',
      content: '你发了一段小作文说明改版成本。甲方回复："我不懂技术，你看着办吧。"',
      choices: [
        { id: 'A', text: '好的收到', resultText: '你回复好的...', nextStepId: 'ending_normal' },
        { id: 'B', text: '坚持建议', resultText: '你坚持建议...', nextStepId: 'ending_good' },
        { id: 'C', text: '怼回去', resultText: '你怼回去了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_d': {
      id: 'step2_d',
      content: '你接受了。改完发给甲方，甲方说："还是用回第一版吧。"',
      choices: [
        { id: 'A', text: '好的', resultText: '你接受了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '问为什么', resultText: '你问为什么...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_e': {
      id: 'step2_e',
      content: '等了半小时，甲方终于回复："用回第一版吧。"你吐血。',
      choices: [
        { id: 'A', text: '好的', resultText: '你接受了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '开怼', resultText: '你开怼了...', nextStepId: 'ending_bad' },
        { id: 'C', text: '哭诉', resultText: '你哭诉了...', nextStepId: 'ending_good' },
      ],
    },
    'step2_f': {
      id: 'step2_f',
      content: '你承诺周一交。甲方说："周五就要。"你发现这周有7天。',
      choices: [
        { id: 'A', text: '通宵改', resultText: '你通宵改...', nextStepId: 'ending_normal' },
        { id: 'B', text: '说明困难', resultText: '你说明困难...', nextStepId: 'ending_good' },
        { id: 'C', text: '拒绝', resultText: '你拒绝了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_g': {
      id: 'step2_g',
      content: '甲方回复："我周五发的，你周六没看到？"你无言以对。',
      choices: [
        { id: 'A', text: '道歉', resultText: '你道歉...', nextStepId: 'ending_normal' },
        { id: 'B', text: '解释', resultText: '你解释了...', nextStepId: 'ending_awkward' },
        { id: 'C', text: '开摆', resultText: '你开摆了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_h': {
      id: 'step2_h',
      content: '甲方说："灵感不能当饭吃，周一交。"你默默流泪。',
      choices: [
        { id: 'A', text: '好的', resultText: '你接受了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '吐槽', resultText: '你吐槽了...', nextStepId: 'ending_bad' },
        { id: 'C', text: '离职', resultText: '你离职了...', nextStepId: 'ending_perfect' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'first_version',
    type: 'perfect',
    name: '开窍了',
    description: '你终于忍不住离职了。面试时你把这故事讲给面试官听，他笑得前仰后合，直接给了你offer！',
    goldSentence: '此处不留爷，自有留爷处。',
    probability: 0.10,
  },
  {
    id: 'ending_good',
    sceneId: 'first_version',
    type: 'good',
    name: '成功说服',
    description: '你的专业意见终于打动了甲方，他同意按你的方案来。你保住了周末，也保住了头发。',
    goldSentence: '专业，是最好的武器。',
    probability: 0.20,
  },
  {
    id: 'ending_normal',
    sceneId: 'first_version',
    type: 'normal',
    name: '默默接受',
    description: '你改回了第一版。甲方的回复永远是"还是第一版好"。你学会了微笑。',
    goldSentence: '成年人的崩溃，从"好的收到"开始。',
    probability: 0.40,
  },
  {
    id: 'ending_awkward',
    sceneId: 'first_version',
    type: 'awkward',
    name: '撤回消息',
    description: '你撤回了那条消息，但甲方已经看到了。',
    goldSentence: '覆水难收。',
    probability: 0.10,
  },
  {
    id: 'ending_bad',
    sceneId: 'first_version',
    type: 'bad',
    name: '彻底爆发',
    description: '你怼了甲方，甲方也怼了你。项目黄了，但你终于睡了个好觉。',
    goldSentence: '有些人，不值得你温柔以待。',
    probability: 0.20,
  },
];
