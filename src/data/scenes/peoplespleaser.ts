import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'peoplespleaser',
  name: '讨好型人格',
  description: '同事又要你帮忙，但你已经连续加班一周了...',
  icon: '🙇',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['讨好型', '职场', '拒绝'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '快下班了，同事走过来说："小张，我这个表急着要，你帮我做一下呗？"连续加班一周了你已经，今晚还约了女朋友。你内心挣扎，但嘴已经张开："好啊..."',
      choices: [
        { id: 'A', text: '接受', resultText: '你接受了...', nextStepId: 'step2_accept' },
        { id: 'B', text: '拒绝', resultText: '你拒绝了...', nextStepId: 'step2_refuse' },
        { id: 'C', text: '委婉', resultText: '你说今晚有事...', nextStepId: 'step2委婉' },
        { id: 'D', text: '发火', resultText: '你发火了...', nextStepId: 'step2_angry' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你接受了。加班到晚上11点，女朋友很生气。你回家解释，但她不听。',
      choices: [
        { id: 'A', text: '道歉', resultText: '你道歉了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '后悔', resultText: '你很后悔...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_refuse': {
      id: 'step2_refuse',
      content: '你鼓起勇气说："不好意思，我今晚有事。"同事愣了一下，然后说"好吧"。',
      choices: [
        { id: 'A', text: '轻松', resultText: '你感觉很轻松...', nextStepId: 'ending_good' },
        { id: 'B', text: '内疚', resultText: '你有点内疚...', nextStepId: 'ending_normal' },
      ],
    },
    'step2委婉': {
      id: 'step2委婉',
      content: '"我今晚有点事，明早帮你弄行吗？"同事说"也行"，你松了口气。',
      choices: [
        { id: 'A', text: '平衡', resultText: '你平衡了关系...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是累', resultText: '你还是很累...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_angry': {
      id: 'step2_angry',
      content: '"我凭什么帮你做？我不欠你的！"你说完，整个办公室安静了。',
      choices: [
        { id: 'A', text: '爽', resultText: '你感觉很爽...', nextStepId: 'ending_good' },
        { id: 'B', text: '后悔', resultText: '你有点后悔...', nextStepId: 'ending_awkward' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'peoplespleaser',
    type: 'perfect',
    name: '学会拒绝',
    description: '你学会了合理拒绝，同事也学会了尊重你的时间。',
    goldSentence: '善良要有锋芒。',
    probability: 0.10,
  },
  {
    id: 'ending_good',
    sceneId: 'peoplespleaser',
    type: 'good',
    name: '找到平衡',
    description: '你学会了在帮助他人和照顾自己之间找到平衡。',
    goldSentence: '己所不欲，勿施于人。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'peoplespleaser',
    type: 'normal',
    name: '尽力了',
    description: '你做了选择，无论对错都是成长。',
    goldSentence: '成长需要过程。',
    probability: 0.30,
  },
  {
    id: 'ending_awkward',
    sceneId: 'peoplespleaser',
    type: 'awkward',
    name: '有点后悔',
    description: '你发火后有点后悔，但至少说出了心里话。',
    goldSentence: '压抑终会爆发。',
    probability: 0.25,
  },
  {
    id: 'ending_bad',
    sceneId: 'peoplespleaser',
    type: 'bad',
    name: '失去更多',
    description: '你为了帮助别人，失去了更重要的人。',
    goldSentence: '讨好别人，委屈自己。',
    probability: 0.10,
  },
];
